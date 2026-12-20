/* Administrador do catálogo: cadastrar/editar produtos e salvar direto no GitHub. */
(function () {
  'use strict';
  var CFG = window.CONFIG || {}, SB = CFG.SUPABASE || {};
  var GH = Object.assign({ DONO: 'lfindicador-glitch', REPO: 'Catalogo', RAMO: 'main' }, CFG.GITHUB || {});
  var SESSAO = 'cec_sessao_demandas', TOK = 'cec_github_token';
  var raiz = document.getElementById('adm');
  var CATS_BASE = ['Luminárias', 'Maternidade', 'Esculturas', 'Placas e frases', 'Prateleiras', 'Quadros', 'Lembrancinhas', 'Decoração infantil', 'Casamento e festas'];
  var ST = { produtos: [], cores: [], coresExtra: [], sha: null, cab: '' };

  function h(tag, attrs) {
    var el = document.createElement(tag), k, i, c;
    if (attrs) for (k in attrs) {
      if (attrs[k] == null || attrs[k] === false) continue;
      if (k === 'text') el.textContent = attrs[k];
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), attrs[k]);
      else if (k === 'class') el.className = attrs[k];
      else if (k === 'value') el.value = attrs[k];
      else el.setAttribute(k, attrs[k] === true ? '' : attrs[k]);
    }
    for (i = 2; i < arguments.length; i++) { c = arguments[i]; if (c == null || c === false) continue; el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); }
    return el;
  }
  function limpar(n) { while (n.firstChild) n.removeChild(n.firstChild); }
  function lerLS(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function gravarLS(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* ok */ } }
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function slug(s) { return norm(s).replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 30).replace(/_+$/, ''); }

  /* ---------- login (mesmo usuário e senha das Demandas) ---------- */
  function base() { return SB.URL; }
  function cabSB(t) { var c = { apikey: SB.CHAVE_PUBLICA, 'Content-Type': 'application/json' }; if (t) c.Authorization = 'Bearer ' + t; return c; }
  function sessao() { try { return JSON.parse(lerLS(SESSAO) || 'null'); } catch (e) { return null; } }
  function guardar(r) { var s = { access_token: r.access_token, refresh_token: r.refresh_token, expira: Date.now() + (r.expires_in || 3600) * 1000 - 60000 }; gravarLS(SESSAO, JSON.stringify(s)); return s; }
  function entrar(email, senha) {
    return fetch(base() + '/auth/v1/token?grant_type=password', { method: 'POST', headers: cabSB(), body: JSON.stringify({ email: email, password: senha }) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.access_token) throw new Error('login'); return guardar(j); }); });
  }
  function sessaoValida() {
    var s = sessao(); if (!s) return Promise.reject(new Error('sem'));
    // confirma no servidor que a sessão é real (e renova se preciso)
    function conferir(t) { return fetch(base() + '/auth/v1/user', { headers: cabSB(t) }).then(function (r) { if (!r.ok) throw new Error('inv'); return true; }); }
    if (Date.now() < s.expira) return conferir(s.access_token);
    return fetch(base() + '/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: cabSB(), body: JSON.stringify({ refresh_token: s.refresh_token }) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.access_token) throw new Error('inv'); return guardar(j); }); })
      .then(function (n) { return conferir(n.access_token); });
  }
  function telaLogin() {
    limpar(raiz); document.getElementById('acoes-topo').hidden = true;
    var email = h('input', { type: 'email', id: 'f-email', autocomplete: 'username' }), senha = h('input', { type: 'password', id: 'f-senha', autocomplete: 'current-password' });
    var erro = h('p', { class: 'aviso erro', hidden: true }), btn = h('button', { type: 'submit', class: 'btn btn-pri btn-grande', text: 'Entrar' });
    var f = h('form', { class: 'card' }, h('h1', { text: 'Área do administrador' }),
      h('p', { class: 'ajuda', text: 'Use o mesmo e-mail e a mesma senha do sistema de Demandas.' }),
      h('label', { class: 'rot', for: 'f-email', text: 'E-mail' }), email, h('label', { class: 'rot', for: 'f-senha', text: 'Senha' }), senha, erro, h('div', { style: 'margin-top:14px' }, btn));
    f.addEventListener('submit', function (e) {
      e.preventDefault(); btn.disabled = true; erro.hidden = true;
      entrar(email.value.trim(), senha.value).then(iniciar, function () { btn.disabled = false; erro.textContent = 'E-mail ou senha incorretos.'; erro.hidden = false; });
    });
    raiz.appendChild(f); email.focus();
  }
  document.getElementById('b-sair').addEventListener('click', function () { gravarLS(SESSAO, null); telaLogin(); });

  /* ---------- GitHub ---------- */
  function ghUrl(p) { return 'https://api.github.com/repos/' + GH.DONO + '/' + GH.REPO + '/contents/' + p; }
  function ghCab() { return { Authorization: 'Bearer ' + lerLS(TOK), Accept: 'application/vnd.github+json', 'Content-Type': 'application/json' }; }
  function ghErro(r, j) {
    if (r.status === 401) return new Error('A chave do GitHub não é válida ou venceu. Clique em "Trocar chave do GitHub" e cole uma nova.');
    if (r.status === 403 || r.status === 404) return new Error('O GitHub não deixou salvar. Confira se a chave foi criada só para o repositório "' + GH.REPO + '" com permissão "Contents: Read and write".');
    return new Error((j && j.message) || ('Erro ' + r.status));
  }
  function ghLer(p) {
    return fetch(ghUrl(p) + '?ref=' + GH.RAMO + '&t=' + Date.now(), { headers: ghCab(), cache: 'no-store' }).then(function (r) { return r.json().then(function (j) { if (!r.ok) throw ghErro(r, j); return j; }); });
  }
  function ghGravar(p, conteudoB64, sha, msg) {
    var corpo = { message: msg, content: conteudoB64, branch: GH.RAMO }; if (sha) corpo.sha = sha;
    return fetch(ghUrl(p), { method: 'PUT', headers: ghCab(), body: JSON.stringify(corpo) }).then(function (r) { return r.json().then(function (j) { if (!r.ok) { var e = ghErro(r, j); e.status = r.status; throw e; } return j; }); });
  }
  function utf8b64(s) { return btoa(unescape(encodeURIComponent(s))); }
  function b64utf8(b) { return decodeURIComponent(escape(atob(b.replace(/\s/g, '')))); }

  function carregar() {
    return ghLer('produtos.js').then(function (j) {
      var txt = j.content ? b64utf8(j.content) : null;
      function ler(t) {
        var w = {}; new Function('window', t + '\n;')(w);
        var i = t.indexOf('window.PRODUTOS');
        ST.cab = i > 0 ? t.slice(0, i) : '';
        ST.produtos = w.PRODUTOS || []; ST.coresExtra = w.CORES_EXTRA || []; ST.sha = j.sha;
        ST.cores = (CFG.CORES || []).concat(ST.coresExtra);
      }
      if (txt) return ler(txt);
      return fetch(j.download_url).then(function (r) { return r.text(); }).then(ler);
    });
  }
  function serializar() {
    return ST.cab + 'window.PRODUTOS = ' + JSON.stringify(ST.produtos, null, 1) + ';\n' +
      'window.CORES_EXTRA = ' + JSON.stringify(ST.coresExtra, null, 1) + ';\n';
  }

  /* ---------- imagens ---------- */
  function processar(file) {
    return new Promise(function (ok, no) {
      var fr = new FileReader();
      fr.onload = function () {
        var im = new Image();
        im.onload = function () {
          var w = im.naturalWidth, hh = im.naturalHeight, s = Math.max(w, hh), alvo = Math.min(s, 900), esc = alvo / s;
          var c = document.createElement('canvas'); c.width = c.height = alvo; var g = c.getContext('2d');
          g.fillStyle = '#fff'; g.fillRect(0, 0, alvo, alvo);
          g.drawImage(im, (alvo - w * esc) / 2, (alvo - hh * esc) / 2, w * esc, hh * esc);
          ok(c.toDataURL('image/jpeg', 0.85));
        };
        im.onerror = function () { no(new Error('Não consegui ler a imagem ' + file.name)); };
        im.src = fr.result;
      };
      fr.onerror = function () { no(new Error('Não consegui abrir ' + file.name)); };
      fr.readAsDataURL(file);
    });
  }

  /* ---------- descrição ---------- */
  function descParaTexto(a) { return (a || []).join('\n'); }
  function textoParaDesc(t) { return String(t || '').split('\n').map(function (l) { return l.replace(/\s+$/, ''); }).filter(function (l) { return l.trim(); }); }
  function prevDesc(box, t) {
    limpar(box); var L = textoParaDesc(t), ul = null;
    if (!L.length) { box.appendChild(h('span', { class: 'pequeno', text: 'A descrição aparece aqui como o cliente vai ver.' })); return; }
    L.forEach(function (l) {
      if (l.indexOf('## ') === 0) { ul = null; box.appendChild(h('h4', { text: l.slice(3) })); }
      else if (l.indexOf('- ') === 0) { if (!ul) { ul = h('ul'); box.appendChild(ul); } ul.appendChild(h('li', { text: l.slice(2) })); }
      else { ul = null; box.appendChild(h('p', { text: l })); }
    });
  }

  /* ---------- telas ---------- */
  function telaGitHub(msg) {
    limpar(raiz); document.getElementById('acoes-topo').hidden = false;
    var tok = h('input', { type: 'password', id: 'f-tok', placeholder: 'Cole aqui a chave (começa com github_pat_ ou ghp_)', autocomplete: 'off' });
    var erro = h('p', { class: 'aviso erro', hidden: !msg, text: msg || '' }), btn = h('button', { type: 'submit', class: 'btn btn-pri btn-grande', text: 'Conectar ao GitHub' });
    var f = h('form', { class: 'card' }, h('h1', { text: 'Conectar ao GitHub (só uma vez)' }),
      h('p', { class: 'ajuda', text: 'Para os produtos irem direto para a memória do catálogo, esta tela precisa de uma "chave" do GitHub. Você cria a chave uma única vez e ela fica guardada neste aparelho. Siga o passo a passo:' }),
      h('ol', { class: 'how' },
        h('li', {}, 'Abra ', h('a', { href: 'https://github.com/settings/personal-access-tokens/new', target: '_blank', rel: 'noopener', text: 'github.com/settings/personal-access-tokens/new' }), ' (entre na sua conta do GitHub se pedir).'),
        h('li', { text: 'Em "Token name" escreva: Catalogo admin.' }),
        h('li', { text: 'Em "Expiration" escolha "No expiration" (sem vencimento) ou a maior data possível.' }),
        h('li', { text: 'Em "Repository access" marque "Only select repositories" e escolha só o repositório Catalogo.' }),
        h('li', { text: 'Em "Permissions", clique em "Add permissions" → escolha "Contents" → mude para "Read and write".' }),
        h('li', { text: 'Clique em "Generate token", copie a chave que aparece (ela só aparece uma vez) e cole abaixo.' })),
      h('label', { class: 'rot', for: 'f-tok', text: 'Chave do GitHub' }), tok, erro,
      h('p', { class: 'pequeno', text: 'Guarde a chave como senha: quem tiver a chave consegue alterar o seu catálogo. Ela fica salva só neste navegador.' }),
      h('div', { style: 'margin-top:12px' }, btn));
    f.addEventListener('submit', function (e) {
      e.preventDefault(); erro.hidden = true; btn.disabled = true; btn.textContent = 'Conferindo…';
      gravarLS(TOK, tok.value.trim());
      carregar().then(telaPainel, function (er) { gravarLS(TOK, null); btn.disabled = false; btn.textContent = 'Conectar ao GitHub'; erro.textContent = er.message; erro.hidden = false; });
    });
    raiz.appendChild(f); tok.focus();
  }

  function telaPainel() {
    limpar(raiz); document.getElementById('acoes-topo').hidden = false;
    var busca = h('input', { type: 'text', placeholder: 'Procurar produto pelo nome ou código…', 'aria-label': 'Procurar produto' });
    var lista = h('ul', { class: 'lista-prod' });
    function desenhar() {
      limpar(lista); var q = norm(busca.value);
      ST.produtos.slice().sort(function (a, b) { return b.id - a.id; }).filter(function (p) { return !q || norm(p.nome + ' ' + (p.cod || '') + ' ' + p.categoria).indexOf(q) >= 0; }).slice(0, 80).forEach(function (p) {
        lista.appendChild(h('li', {}, h('img', { src: p.foto, alt: '', loading: 'lazy' }),
          h('span', { class: 'tx' }, h('b', { text: p.nome }), h('small', { text: (p.cod || 'sem código') + ' · ' + p.categoria })),
          h('button', { type: 'button', class: 'btn btn-sec btn-peq', text: 'Editar', onclick: function () { telaEditor(p); } })));
      });
      if (!lista.firstChild) lista.appendChild(h('li', { text: 'Nenhum produto encontrado.' }));
    }
    busca.addEventListener('input', desenhar);
    raiz.appendChild(h('div', { class: 'card' }, h('h1', { text: 'Seus produtos' }),
      h('p', { class: 'ajuda', text: 'Aqui você cadastra produtos novos ou corrige os que já estão no catálogo. Tudo o que você salvar vai direto para o site, sem precisar mexer no GitHub.' }),
      h('button', { type: 'button', class: 'btn btn-pri btn-grande', text: '+ Cadastrar produto novo', onclick: function () { telaEditor(null); } })));
    raiz.appendChild(h('div', { class: 'card' }, h('h2', { text: 'Editar um produto que já existe' }), h('p', { class: 'ajuda', text: ST.produtos.length + ' produtos no catálogo. Mostrando os mais recentes primeiro; use a busca para achar outro.' }), busca, h('div', { style: 'height:8px' }), lista));
    raiz.appendChild(h('p', { class: 'pequeno' }, h('a', { href: '#', text: 'Trocar chave do GitHub', onclick: function (e) { e.preventDefault(); gravarLS(TOK, null); telaGitHub(); } })));
    desenhar();
  }

  function proximoCod() { var m = 0; ST.produtos.forEach(function (p) { var n = parseInt(String(p.cod || '').replace(/\D/g, ''), 10); if (n > m) m = n; }); return m + 1; }

  function telaEditor(orig) {
    limpar(raiz); window.scrollTo(0, 0);
    var novo = !orig, P = orig ? JSON.parse(JSON.stringify(orig)) : { personalizavel: false };
    var fotos = [];   // {src, novo:dataURL|null, orig: caminho|null}
    if (orig) [orig.foto].concat(orig.fotosExtra || []).forEach(function (f) { if (f) fotos.push({ src: f, orig: f }); });
    var vars = (P.variacoes || []).map(function (v) { return { n: v.n, nome: v.nome, src: v.foto || null, orig: v.foto || null, novo: null }; });
    var coresNovas = []; // {nome,hex}

    var nome = h('input', { type: 'text', id: 'f-nome', value: P.nome || '', maxlength: 120, placeholder: 'Ex.: Luminária Nuvem com Nome' });
    var cod = h('input', { type: 'text', id: 'f-cod', value: P.cod || ('COD' + proximoCod()), readonly: true, 'aria-readonly': 'true', style: 'background:#F1EADA;color:var(--muted);cursor:not-allowed' });
    var catSel = h('select', { id: 'f-cat' }), catOut = h('input', { type: 'text', placeholder: 'Escreva o nome da nova categoria', hidden: true });
    var cats = CATS_BASE.slice(); ST.produtos.forEach(function (p) { if (p.categoria && cats.indexOf(p.categoria) < 0) cats.push(p.categoria); });
    cats.forEach(function (c) { catSel.appendChild(h('option', { value: c, text: c })); });
    catSel.appendChild(h('option', { value: '__nova', text: '+ Criar categoria nova…' }));
    catSel.value = P.categoria && cats.indexOf(P.categoria) >= 0 ? P.categoria : cats[0];
    catSel.addEventListener('change', function () { catOut.hidden = catSel.value !== '__nova'; if (!catOut.hidden) catOut.focus(); });

    /* fotos */
    var boxFotos = h('div', { class: 'pfotos' }), inpFotos = h('input', { type: 'file', accept: 'image/*', multiple: true, hidden: true });
    function desenharFotos() {
      limpar(boxFotos);
      fotos.forEach(function (f, i) {
        boxFotos.appendChild(h('div', { class: 'pfoto' + (i === 0 ? ' principal' : '') }, i === 0 ? h('span', { class: 'sel', text: 'Principal' }) : null, h('img', { src: f.novo || f.src, alt: '' }),
          h('div', { class: 'bts' },
            h('button', { type: 'button', title: 'Mover para a esquerda', text: '←', disabled: i === 0, onclick: function () { fotos.splice(i - 1, 0, fotos.splice(i, 1)[0]); desenharFotos(); } }),
            h('button', { type: 'button', title: 'Mover para a direita', text: '→', disabled: i === fotos.length - 1, onclick: function () { fotos.splice(i + 1, 0, fotos.splice(i, 1)[0]); desenharFotos(); } }),
            h('button', { type: 'button', title: 'Tirar esta foto', text: '✕', onclick: function () { fotos.splice(i, 1); desenharFotos(); } }))));
      });
      if (!fotos.length) boxFotos.appendChild(h('p', { class: 'pequeno', text: 'Nenhuma foto ainda.' }));
    }
    inpFotos.addEventListener('change', function () {
      var L = Array.prototype.slice.call(inpFotos.files); inpFotos.value = '';
      Promise.all(L.map(processar)).then(function (R) { R.forEach(function (d) { fotos.push({ novo: d, src: d }); }); desenharFotos(); }, function (e) { aviso(e.message, 'erro'); });
    });

    /* descrição */
    var desc = h('textarea', { id: 'f-desc', placeholder: 'Escreva a descrição do produto…' }); desc.value = descParaTexto(P.descricao);
    var prev = h('div', { class: 'prev' });
    function ins(t) { var s = desc.selectionStart, v = desc.value, ini = v.lastIndexOf('\n', s - 1) + 1; desc.value = v.slice(0, ini) + t + v.slice(ini); desc.focus(); desc.selectionStart = desc.selectionEnd = s + t.length; prevDesc(prev, desc.value); }
    desc.addEventListener('input', function () { prevDesc(prev, desc.value); }); prevDesc(prev, desc.value);

    var medidas = h('input', { type: 'text', id: 'f-med', value: P.medidas || '', placeholder: 'Ex.: 30 x 20 cm' });

    /* personalização */
    var persChk = h('input', { type: 'checkbox', id: 'f-pers' }); persChk.checked = !!P.personalizavel;
    var persRot = h('input', { type: 'text', value: P.persRotulo || 'Nome', id: 'f-prot' }), persEx = h('input', { type: 'text', value: P.persExemplo || 'Ex.: Miguel', id: 'f-pex' }), persPer = h('input', { type: 'text', value: P.persPergunta || 'Personalizar com nome?', id: 'f-ppe' });
    var persBox = h('div', { hidden: !persChk.checked }, h('label', { class: 'rot', for: 'f-prot', text: 'O que o cliente vai escrever?' }), persRot, h('label', { class: 'rot', for: 'f-pex', text: 'Exemplo que aparece no campo' }), persEx, h('label', { class: 'rot', for: 'f-ppe', text: 'Pergunta feita ao cliente' }), persPer);
    persChk.addEventListener('change', function () { persBox.hidden = !persChk.checked; });

    /* cores */
    var coresTodas = !P.cores, coresSel = (P.cores || []).slice();
    var rTodas = h('input', { type: 'radio', name: 'cores', id: 'c-todas' }), rEsc = h('input', { type: 'radio', name: 'cores', id: 'c-esc' });
    rTodas.checked = coresTodas; rEsc.checked = !coresTodas;
    var boxCores = h('div', { class: 'chips' });
    function todasCores() { return ST.cores.concat(coresNovas); }
    function desenharCores() {
      limpar(boxCores); boxCores.hidden = rTodas.checked;
      todasCores().forEach(function (c) {
        var cb = h('input', { type: 'checkbox' }); cb.checked = coresSel.indexOf(c.nome) > -1;
        var lb = h('label', { class: cb.checked ? 'on' : '' }, cb, h('i', { style: 'background:' + c.hex }), c.nome);
        cb.addEventListener('change', function () { var k = coresSel.indexOf(c.nome); if (cb.checked && k < 0) coresSel.push(c.nome); if (!cb.checked && k > -1) coresSel.splice(k, 1); lb.className = cb.checked ? 'on' : ''; });
        boxCores.appendChild(lb);
      });
    }
    rTodas.addEventListener('change', desenharCores); rEsc.addEventListener('change', desenharCores);
    var cNome = h('input', { type: 'text', placeholder: 'Nome da cor (ex.: Lilás)', maxlength: 20 }), cHex = h('input', { type: 'color', value: '#9C6ADE', 'aria-label': 'Escolher a cor', style: 'width:56px;height:46px;border:2px solid var(--line);border-radius:12px;padding:2px;background:#fff' });
    var cAv = h('p', { class: 'aviso erro', hidden: true });
    var boxNovaCor = h('div', { hidden: true }, h('div', { class: 'lin' }, h('div', { class: 'cresce' }, cNome), cHex, h('button', { type: 'button', class: 'btn btn-sec btn-peq', text: 'Adicionar cor', onclick: function () {
      var n = cNome.value.trim(); cAv.hidden = true;
      if (!n) { cAv.textContent = 'Escreva o nome da cor.'; cAv.hidden = false; return; }
      if (todasCores().some(function (c) { return norm(c.nome) === norm(n); })) { cAv.textContent = 'Essa cor já existe na lista.'; cAv.hidden = false; return; }
      coresNovas.push({ nome: n, hex: cHex.value }); coresSel.push(n); cNome.value = ''; desenharCores();
    } })), cAv);
    var bNovaCor = h('button', { type: 'button', class: 'btn btn-sec btn-peq', text: '+ Criar uma cor nova (opcional)', onclick: function () { boxNovaCor.hidden = !boxNovaCor.hidden; } });
    desenharCores();

    /* variações */
    var boxVars = h('div');
    function desenharVars() {
      limpar(boxVars);
      vars.forEach(function (v, i) {
        var ni = h('input', { type: 'text', value: v.nome || '', placeholder: 'Nome da variação (ex.: 30 cm, Modelo 2)', 'aria-label': 'Nome da variação ' + (i + 1) }); ni.addEventListener('input', function () { v.nome = ni.value; });
        var fi = h('input', { type: 'file', accept: 'image/*', hidden: true });
        fi.addEventListener('change', function () { if (!fi.files[0]) return; processar(fi.files[0]).then(function (d) { v.novo = d; v.src = d; desenharVars(); }, function (e) { aviso(e.message, 'erro'); }); });
        boxVars.appendChild(h('div', { class: 'pvar' }, v.src ? h('img', { class: 'vfoto', src: v.novo || v.src, alt: '' }) : h('span', { class: 'vfoto', style: 'display:grid;place-items:center;font-size:.7rem;color:var(--muted);text-align:center', text: 'sem foto' }),
          ni, fi, h('button', { type: 'button', class: 'btn btn-sec btn-peq', text: v.src ? 'Trocar foto' : 'Foto (opcional)', onclick: function () { fi.click(); } }),
          h('button', { type: 'button', class: 'btn btn-sec btn-peq', title: 'Remover variação', text: '✕', onclick: function () { vars.splice(i, 1); desenharVars(); } })));
      });
    }
    desenharVars();

    var msg = h('div'), prog = h('p', { class: 'prog' });
    function aviso(t, tipo) { limpar(msg); msg.appendChild(h('p', { class: 'aviso ' + (tipo || 'info'), text: t })); msg.scrollIntoView({ block: 'center' }); }

    var btnSalvar = h('button', { type: 'button', class: 'btn btn-pri btn-grande', text: novo ? 'Salvar produto no catálogo' : 'Salvar alterações no catálogo' });
    btnSalvar.addEventListener('click', salvar);

    function salvar() {
      limpar(msg);
      var nm = nome.value.trim(), cd = cod.value.trim().toUpperCase().replace(/\s+/g, ''), ct = catSel.value === '__nova' ? catOut.value.trim() : catSel.value;
      if (!nm) return aviso('Escreva o nome do produto (passo 1).', 'erro');
      if (!/^COD\d+$/.test(cd)) return aviso('O código precisa ser assim: COD200 (a palavra COD e o número).', 'erro');
      if (!ct) return aviso('Escolha ou crie a categoria.', 'erro');
      if (ST.produtos.some(function (p) { return p !== orig && p.cod === cd; }) && (!orig || orig.cod !== cd)) return aviso('Já existe outro produto com o código ' + cd + '. Use outro número.', 'erro');
      if (!fotos.length) return aviso('Coloque pelo menos uma foto (passo 2).', 'erro');
      if (vars.some(function (v) { return !String(v.nome || '').trim(); })) return aviso('Toda variação precisa de um nome. Preencha ou remova a linha vazia.', 'erro');
      if (!rTodas.checked && !coresSel.length) return aviso('Você escolheu "só algumas cores", mas não marcou nenhuma.', 'erro');
      btnSalvar.disabled = true; prog.textContent = 'Salvando… não feche esta página.';
      var passos = [];
      var codigo = novo ? ('cod' + cd.slice(3) + '_' + (slug(nm) || 'produto')) : P.codigo;
      var stamp = Date.now().toString(36);
      var envios = []; // {path,dataURL}
      var fPaths = fotos.map(function (f, i) {
        if (f.orig) return f.orig;
        var p = 'fotos/' + codigo + '-' + (i === 0 ? 'geral' : 'f' + (i + 1)) + '-' + stamp + i + '.jpg'; envios.push({ path: p, d: f.novo }); return p;
      });
      var maxN = vars.reduce(function (m, v) { return Math.max(m, v.n || 0); }, 0);
      var vOut = vars.map(function (v) {
        if (!v.n) v.n = ++maxN;
        var o = { n: v.n, nome: v.nome.trim() };
        if (v.novo) { var p = 'fotos/' + codigo + '-v' + v.n + '-' + stamp + '.jpg'; envios.push({ path: p, d: v.novo }); o.foto = p; }
        else if (v.orig) o.foto = v.orig;
        return o;
      });
      var R = Object.assign({}, P);
      R.codigo = codigo; R.nome = nm; R.nomeCompleto = cd + ' - ' + nm; R.categoria = ct; R.cod = cd;
      R.personalizavel = persChk.checked;
      if (medidas.value.trim()) R.medidas = medidas.value.trim(); else delete R.medidas;
      R.descricao = textoParaDesc(desc.value);
      R.foto = fPaths[0]; R.fotosExtra = fPaths.slice(1);
      if (vOut.length) R.variacoes = vOut; else delete R.variacoes;
      if (persChk.checked) { R.persRotulo = persRot.value.trim() || 'Nome'; R.persExemplo = persEx.value.trim(); R.persPergunta = persPer.value.trim() || 'Personalizar com nome?'; }
      else { delete R.persRotulo; delete R.persExemplo; delete R.persPergunta; }
      if (rTodas.checked) delete R.cores; else R.cores = coresSel.slice();
      var usadas = coresNovas.filter(function (c) { return !rTodas.checked ? coresSel.indexOf(c.nome) > -1 : true; });

      var feito = 0;
      function enviarFotos() {
        return envios.reduce(function (pr, e) {
          return pr.then(function () {
            prog.textContent = 'Enviando foto ' + (++feito) + ' de ' + envios.length + '…';
            return ghGravar(e.path, e.d.split(',')[1], null, 'Foto do produto ' + cd);
          });
        }, Promise.resolve());
      }
      function gravarLista(tentativa) {
        prog.textContent = 'Gravando o produto no catálogo…';
        var jaTem = ST.produtos.filter(function (p) { return orig && p.id === orig.id; })[0];
        if (jaTem) ST.produtos[ST.produtos.indexOf(jaTem)] = Object.assign(R, { id: orig.id });
        else { R.id = ST.produtos.reduce(function (m, p) { return Math.max(m, p.id); }, 0) + 1; ST.produtos.push(R); }
        usadas.forEach(function (c) { if (!ST.coresExtra.some(function (x) { return x.nome === c.nome; })) ST.coresExtra.push(c); });
        ST.cores = (CFG.CORES || []).concat(ST.coresExtra);
        return ghGravar('produtos.js', utf8b64(serializar()), ST.sha, (novo ? 'Novo produto ' : 'Edita produto ') + cd + ' (painel administrador)').then(function (j) { ST.sha = j.content.sha; });
      }
      enviarFotos().then(function () { return gravarLista(); }).catch(function (e) {
        if (e && e.status === 409) { // alguém mudou o arquivo no meio: recarrega e tenta de novo uma vez
          return carregar().then(function () {
            if (orig) orig = ST.produtos.filter(function (p) { return p.id === orig.id; })[0] || orig;
            return gravarLista();
          });
        }
        throw e;
      }).then(function () {
        limpar(raiz); window.scrollTo(0, 0);
        raiz.appendChild(h('div', { class: 'card' }, h('h1', { text: 'Pronto! Produto salvo ✔' }),
          h('p', { class: 'aviso ok', text: cd + ' – ' + nm + ' foi gravado na memória do catálogo.' }),
          h('p', { class: 'ajuda', text: 'O GitHub leva de 1 a 10 minutos para atualizar o site. Depois aperte Ctrl+F5 (ou puxe a tela para baixo no celular) para ver o produto no catálogo.' }),
          h('div', { class: 'lin' }, h('button', { type: 'button', class: 'btn btn-pri', text: 'Cadastrar outro produto', onclick: function () { telaEditor(null); } }),
            h('button', { type: 'button', class: 'btn btn-sec', text: 'Voltar à lista', onclick: telaPainel }), h('a', { class: 'btn btn-sec', href: './', text: 'Ver catálogo' }))));
      }).catch(function (e) {
        btnSalvar.disabled = false; prog.textContent = '';
        aviso('Não consegui salvar: ' + e.message + ' Nada foi perdido: corrija e clique em salvar de novo.', 'erro');
      });
    }

    function excluir() {
      if (!orig || !window.confirm('Excluir o produto ' + orig.cod + ' do catálogo? Isso não pode ser desfeito.')) return;
      prog.textContent = 'Excluindo…';
      function fazer() { ST.produtos = ST.produtos.filter(function (p) { return p.id !== orig.id; }); return ghGravar('produtos.js', utf8b64(serializar()), ST.sha, 'Exclui produto ' + orig.cod + ' (painel administrador)').then(function (j) { ST.sha = j.content.sha; }); }
      fazer().catch(function (e) { if (e.status === 409) return carregar().then(fazer); throw e; }).then(telaPainel, function (e) { prog.textContent = ''; aviso('Não consegui excluir: ' + e.message, 'erro'); });
    }

    function cartao(n, tit, aj) { var c = h('section', { class: 'card' }, h('h2', {}, h('span', { class: 'passo', text: String(n) }), tit)); if (aj) c.appendChild(h('p', { class: 'ajuda', text: aj })); for (var i = 3; i < arguments.length; i++) c.appendChild(arguments[i]); return c; }

    raiz.appendChild(h('p', {}, h('a', { href: '#', text: '← Voltar à lista de produtos', onclick: function (e) { e.preventDefault(); telaPainel(); } })));
    raiz.appendChild(h('h1', { text: novo ? 'Cadastrar produto novo' : 'Editar ' + (orig.cod || 'produto') }));
    raiz.appendChild(h('p', { class: 'ajuda', text: 'Preencha de cima para baixo. Só o nome, a categoria e a foto são obrigatórios; o resto você completa se quiser.' }));
    raiz.appendChild(cartao(1, 'Nome e código', 'O nome é o título que o cliente vê. O código (COD) já vem preenchido com o próximo número livre.',
      h('label', { class: 'rot', for: 'f-nome', text: 'Título do produto' }), nome,
      h('div', { class: 'grade2' }, h('div', {}, h('label', { class: 'rot', for: 'f-cod', text: 'Código (automático, não precisa mexer)' }), cod), h('div', {}, h('label', { class: 'rot', for: 'f-cat', text: 'Categoria' }), catSel, h('div', { style: 'height:6px' }), catOut))));
    raiz.appendChild(cartao(2, 'Fotos', 'A primeira foto é a principal (a que aparece na lista). Use as setas para mudar a ordem e o ✕ para tirar. As fotos são ajustadas automaticamente.',
      boxFotos, inpFotos, h('button', { type: 'button', class: 'btn btn-sec', text: '+ Adicionar fotos', onclick: function () { inpFotos.click(); } })));
    raiz.appendChild(cartao(3, 'Descrição', 'Escreva normalmente, uma linha para cada ideia. Para criar um subtítulo comece a linha com "## ". Para fazer uma lista comece a linha com "- ". Os botões abaixo ajudam.',
      h('div', { class: 'lin' }, h('button', { type: 'button', class: 'btn btn-sec btn-peq', text: '+ Subtítulo', onclick: function () { ins('## '); } }), h('button', { type: 'button', class: 'btn btn-sec btn-peq', text: '+ Item de lista', onclick: function () { ins('- '); } })),
      h('div', { style: 'height:8px' }), desc, h('p', { class: 'rot', style: 'margin:10px 0 0;font-weight:800', text: 'Como vai aparecer:' }), prev));
    raiz.appendChild(cartao(4, 'Medidas (opcional)', 'Aparece no cartão do produto.', medidas));
    raiz.appendChild(cartao(5, 'Personalização com nome ou frase (opcional)', 'Marque se o cliente pode pedir o produto com nome, frase ou número.',
      h('label', { class: 'lin', style: 'font-weight:800;cursor:pointer' }, persChk, ' Este produto é personalizável'), persBox));
    raiz.appendChild(cartao(6, 'Cores', 'Por padrão o produto usa todas as cores que o catálogo já tem. Se quiser, limite a algumas ou crie uma cor nova.',
      h('label', { class: 'lin', style: 'font-weight:800;cursor:pointer' }, rTodas, ' Todas as cores do catálogo (recomendado)'),
      h('label', { class: 'lin', style: 'font-weight:800;cursor:pointer;margin-top:6px' }, rEsc, ' Só algumas cores'), boxCores,
      h('div', { style: 'margin-top:8px' }, bNovaCor), boxNovaCor));
    raiz.appendChild(cartao(7, 'Variações (opcional)', 'Use quando o mesmo produto tem versões diferentes, como tamanhos ou modelos. O cliente escolhe uma antes de pedir. A foto da variação é opcional.',
      boxVars, h('button', { type: 'button', class: 'btn btn-sec', text: '+ Adicionar variação', onclick: function () { vars.push({ n: 0, nome: '', src: null }); desenharVars(); } })));
    desenharFotos();
    raiz.appendChild(msg);
    raiz.appendChild(h('div', { class: 'barra-salvar' }, prog, btnSalvar,
      novo ? null : h('div', { style: 'margin-top:10px;text-align:center' }, h('button', { type: 'button', class: 'btn btn-perigo btn-peq', text: 'Excluir este produto', onclick: excluir }))));
  }

  /* ---------- início ---------- */
  function iniciar() {
    document.getElementById('acoes-topo').hidden = false;
    if (!lerLS(TOK)) return telaGitHub();
    limpar(raiz); raiz.appendChild(h('p', { text: 'Carregando o catálogo…' }));
    carregar().then(telaPainel, function (e) { telaGitHub(e.message); });
  }
  if (!SB.URL) { limpar(raiz); raiz.appendChild(h('p', { class: 'aviso erro', text: 'O sistema de login não está configurado (config.js).' })); }
  else sessaoValida().then(iniciar, telaLogin);
})();
