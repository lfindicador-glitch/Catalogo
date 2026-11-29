(function () {
  'use strict';
  var C = window.CONFIG || {}, D = window.GRAVACOES || { PRONTAS: [], MATERIAIS: [], NAO_ACEITAMOS: [] };
  var painel = document.getElementById('painel');
  var aba = 'prontas', sel = { pronta: null, material: '' };

  function h(tag, attrs) {
    var el = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'text') el.textContent = attrs[k];
      else if (k.indexOf('on') === 0) el.addEventListener(k.slice(2), attrs[k]);
      else el.setAttribute(k, attrs[k]);
    });
    for (var i = 2; i < arguments.length; i++) { var c = arguments[i]; if (c == null) continue; el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); }
    return el;
  }
  function aviso(t) { var a = h('div', { class: 'aviso', text: t }); document.getElementById('avisos').appendChild(a); setTimeout(function () { a.remove(); }, 2400); }

  document.getElementById('aviso-nao').textContent = (D.NAO_ACEITAMOS && D.NAO_ACEITAMOS.length)
    ? 'Não gravamos: ' + D.NAO_ACEITAMOS.join('; ') + '.' : '';

  function campos(f, rotuloArte) {
    f.nome = h('input', { class: 'campo', type: 'text', placeholder: 'Seu nome', autocomplete: 'name', maxlength: '60', 'aria-label': 'Seu nome' });
    f.arte = h('textarea', { class: 'campo', placeholder: 'Ex.: Nome “Ana Clara”, ou descreva a arte/logotipo (você pode enviar a imagem no WhatsApp)', maxlength: '400', 'aria-label': rotuloArte });
    f.qtd = h('input', { class: 'campo', type: 'number', min: '1', max: '999', value: '1', inputmode: 'numeric', 'aria-label': 'Quantidade' });
    f.obs = h('textarea', { class: 'campo', placeholder: 'Observações (opcional)', maxlength: '300', 'aria-label': 'Observações' });
    f.erro = h('p', { class: 'erro', role: 'alert' });
    return [
      h('div', { class: 'bloco' }, h('label', { text: rotuloArte }), f.arte),
      h('div', { class: 'bloco' }, h('label', { text: 'Quantidade de peças' }), f.qtd),
      h('div', { class: 'bloco' }, h('label', { text: 'Seu nome' }), f.nome),
      h('div', { class: 'bloco' }, h('label', { text: 'Observações' }), f.obs),
      f.erro
    ];
  }
  function enviar(linhas, f) {
    var q = Math.min(999, Math.max(1, parseInt(f.qtd.value, 10) || 1));
    var msg = ['Olá! Quero um orçamento de GRAVAÇÃO A LASER:', ''].concat(linhas);
    msg.push('Gravação: ' + (f.arte.value.trim() || '—'));
    msg.push('Quantidade: ' + q);
    if (f.obs.value.trim()) msg.push('Obs.: ' + f.obs.value.trim());
    if (f.nome.value.trim()) { msg.push(''); msg.push('Cliente: ' + f.nome.value.trim()); }
    msg.push(''); msg.push(C.MENSAGEM_FINAL || '');
    var n = String(C.WHATSAPP || '').replace(/\D/g, '');
    if (!n) { f.erro.textContent = 'WhatsApp da loja não configurado.'; return; }
    window.open('https://wa.me/' + n + '?text=' + encodeURIComponent(msg.join('\n')), '_blank', 'noopener');
  }

  function telaProntas() {
    painel.textContent = '';
    if (!D.PRONTAS.length) { painel.appendChild(h('p', { class: 'vazio', text: 'Em breve: peças prontas para gravar.' })); return; }
    var grade = h('ul', { class: 'grade' }); painel.appendChild(grade);
    var form = h('div', { class: 'grav-form', hidden: '' }); painel.appendChild(form);
    D.PRONTAS.forEach(function (p) {
      var img = p.foto ? h('img', { src: p.foto, alt: p.nome, loading: 'lazy' }) : h('div', { class: 'etq', text: p.material });
      grade.appendChild(h('li', { class: 'cartao' },
        h('button', { type: 'button', class: 'foto', 'aria-label': 'Escolher ' + p.nome, onclick: function () { escolher(p); } }, img),
        h('div', { class: 'corpo' },
          h('span', { class: 'cat-rot', text: p.material }),
          h('h3', { class: 'nome', text: p.nome }),
          p.medidas ? h('span', { class: 'med', text: p.medidas }) : null,
          h('button', { type: 'button', class: 'btn btn-sec btn-peq', text: 'Escolher', onclick: function () { escolher(p); } }))));
    });
    function escolher(p) {
      sel.pronta = p; form.hidden = false; form.textContent = '';
      var f = {};
      form.appendChild(h('div', { class: 'grav-sel', text: 'Peça: ' + p.nome + ' (' + p.material + ')' }));
      if (p.descricao) form.appendChild(h('p', { class: 'med', text: p.descricao }));
      campos(f, p.rotulo || 'O que gravar (nome, frase ou arte)').forEach(function (x) { form.appendChild(x); });
      form.appendChild(h('button', { type: 'button', class: 'btn btn-wa btn-grande', text: 'Pedir orçamento no WhatsApp', onclick: function () {
        enviar(['Tipo: peça pronta da loja', 'Peça: ' + p.nome, 'Material: ' + p.material].concat(p.medidas ? ['Medidas: ' + p.medidas] : []), f); } }));
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function telaCliente() {
    painel.textContent = '';
    var f = {}, form = h('div', { class: 'grav-form' }); painel.appendChild(form);
    form.appendChild(h('div', { class: 'bloco' }, h('span', { class: 'rot', text: 'Material da sua peça' }),
      h('div', { class: 'opcoes', id: 'opc' })));
    var box = form.querySelector('#opc');
    D.MATERIAIS.forEach(function (m) {
      box.appendChild(h('button', { type: 'button', class: 'opcao', 'aria-pressed': String(sel.material === m.nome),
        onclick: function () { sel.material = m.nome; box.querySelectorAll('.opcao').forEach(function (b) { b.setAttribute('aria-pressed', String(b.firstChild.textContent === m.nome)); }); } },
        h('b', { text: m.nome }), h('small', { text: m.dica || '' })));
    });
    f.peca = h('input', { class: 'campo', type: 'text', placeholder: 'Ex.: garrafa térmica, faca, tábua, chaveiro', maxlength: '80', 'aria-label': 'Que peça você vai trazer' });
    f.med = h('input', { class: 'campo', type: 'text', placeholder: 'Ex.: 10 x 5 cm (área a gravar)', maxlength: '60', 'aria-label': 'Medidas da área de gravação' });
    form.appendChild(h('div', { class: 'bloco' }, h('label', { text: 'Que peça é?' }), f.peca));
    form.appendChild(h('div', { class: 'bloco' }, h('label', { text: 'Tamanho da área a gravar' }), f.med));
    campos(f, 'O que gravar (nome, frase ou arte)').forEach(function (x) { form.appendChild(x); });
    form.appendChild(h('button', { type: 'button', class: 'btn btn-wa btn-grande', text: 'Pedir orçamento no WhatsApp', onclick: function () {
      if (!sel.material) { f.erro.textContent = 'Escolha o material da sua peça.'; return; }
      if (!f.peca.value.trim()) { f.erro.textContent = 'Diga qual é a peça.'; return; }
      f.erro.textContent = '';
      enviar(['Tipo: gravação no material do cliente', 'Material: ' + sel.material, 'Peça: ' + f.peca.value.trim(), 'Área a gravar: ' + (f.med.value.trim() || '—')], f); } }));
  }

  function mostrar(qual) {
    aba = qual;
    document.getElementById('aba-prontas').setAttribute('aria-selected', String(qual === 'prontas'));
    document.getElementById('aba-cliente').setAttribute('aria-selected', String(qual === 'cliente'));
    (qual === 'prontas' ? telaProntas : telaCliente)();
  }
  document.getElementById('aba-prontas').addEventListener('click', function () { mostrar('prontas'); });
  document.getElementById('aba-cliente').addEventListener('click', function () { mostrar('cliente'); });
  if (!D.PRONTAS.length) { document.querySelector('.abas').hidden = true; mostrar('cliente'); } else mostrar('prontas');
})();
