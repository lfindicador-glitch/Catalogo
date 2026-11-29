// ============================================================
//  GRAVAÇÕES A LASER — edite só este arquivo
// ============================================================
// 1) PEÇAS PRONTAS PARA GRAVAR (produtos que você já tem em estoque).
//    Para cada peça, copie um bloco { ... } e preencha. "foto" é opcional (ex.: "fotos/grav-chaveiro-aco.jpg").
window.GRAVACOES = {
  PRONTAS: [
    // {
    //   id: "chaveiro-aco",
    //   nome: "Chaveiro de aço para gravar",
    //   material: "Aço",
    //   medidas: "4 x 2 cm",
    //   foto: "",
    //   descricao: "Chaveiro de aço inox, pronto para receber nome, frase ou logotipo.",
    //   rotulo: "O que gravar (nome, frase ou arte)"
    // }
  ],

  // 2) MATERIAIS QUE O CLIENTE PODE TRAZER
  MATERIAIS: [
    { nome: "Aço",       dica: "Inox, facas, copos, garrafas térmicas, canetas" },
    { nome: "Alumínio",  dica: "Chaveiros, placas, garrafas, canecas" },
    { nome: "Ferro",     dica: "Ferramentas, placas, peças metálicas" },
    { nome: "Madeira",   dica: "Tábuas, caixas, bambu, MDF" },
    { nome: "Acrílico",  dica: "Somente acrílico colorido/opaco (não transparente)" }
  ],

  // Materiais que NÃO gravamos (aparecem como aviso)
  NAO_ACEITAMOS: ["Couro", "Materiais transparentes (vidro, acrílico transparente, plástico transparente)"]
};
