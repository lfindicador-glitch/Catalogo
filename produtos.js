// Lista de produtos do catálogo. O campo "id" não pode mudar nunca (os links de orçamento usam ele).
// Produtos novos recebem o próximo número livre.
window.PRODUTOS = [
 {
  "id": 2,
  "codigo": "caixa_luminaria",
  "nome": "Caixa Luminária MDF Led Presente Criativo Namoro Proposta Cubo Box",
  "nomeCompleto": "Caixa Luminária MDF Led Presente Criativo Namoro Proposta Cubo Box Lightbox Abajur Casal Namorados",
  "categoria": "Luminárias",
  "personalizavel": true,
  "medidas": null,
  "foto": "fotos/caixa_luminaria.jpg",
  "descricao": []
 },
 {
  "id": 4,
  "codigo": "enfeite_de_maternidade",
  "nome": "Enfeite De Maternidade Nuvem Com Nome Bebê Led Porta Maternidade",
  "nomeCompleto": "Enfeite De Maternidade Nuvem Com Nome Bebê Led Porta Maternidade",
  "categoria": "Maternidade",
  "personalizavel": true,
  "medidas": null,
  "foto": "fotos/enfeite_de_maternidade.jpg",
  "descricao": []
 },
 {
  "id": 5,
  "codigo": "escultura",
  "nome": "Escultura Decorativa de Parede em Metal Folhas Ginkgo",
  "nomeCompleto": "Escultura Decorativa de Parede em Metal Folhas Ginkgo – Jardim Coberto, Varanda e Sala",
  "categoria": "Esculturas",
  "personalizavel": true,
  "medidas": null,
  "foto": "fotos/escultura.jpg",
  "descricao": []
 },
 {
  "id": 6,
  "codigo": "frase_de_parede",
  "nome": "Frase de Parede Seja Forte e Corajosa Decorativo Casa Sala + Coração",
  "nomeCompleto": "Frase de Parede Seja Forte e Corajosa Decorativo Casa Sala + Coração Geometrico Mdf Cabeceira",
  "categoria": "Placas e frases",
  "personalizavel": false,
  "medidas": null,
  "foto": "fotos/frase_de_parede.jpg",
  "descricao": []
 },
 {
  "id": 7,
  "codigo": "kit_3_lum",
  "nome": "Kit 3 Luminária Nuvem Led Quarto Infantil Neném Mdf 3mm 30*20 CADA",
  "nomeCompleto": "Kit 3 Luminária Nuvem Led Quarto Infantil Neném Mdf 3mm 30*20 CADA",
  "categoria": "Luminárias",
  "personalizavel": true,
  "medidas": "30 x 20 cm cada",
  "foto": "fotos/kit_3_lum.jpg",
  "descricao": []
 },
 {
  "id": 22,
  "codigo": "luminaria_borboleta_1",
  "nome": "Kit 3 Luminárias Borboleta em MDF com LED",
  "nomeCompleto": "Kit 3 Luminárias Borboleta em MDF com LED – Decoração Infantil Parede Quarto Sala 25x17",
  "categoria": "Luminárias",
  "personalizavel": true,
  "medidas": "25 x 17 cm",
  "foto": "fotos/luminaria_borboleta_1.jpg",
  "descricao": []
 },
 {
  "id": 8,
  "codigo": "kit_3_luminarias_safari",
  "nome": "Kit 3 Luminárias Infantil Safari MDF LED",
  "nomeCompleto": "Kit 3 Luminárias Infantil Safari MDF LED – Leão, Girafa e Elefante | 32x20cm cada",
  "categoria": "Luminárias",
  "personalizavel": true,
  "medidas": "32 x 20 cm cada",
  "foto": "fotos/kit_3_luminarias_safari.jpg",
  "descricao": []
 },
 {
  "id": 9,
  "codigo": "kit_3_luminarias_sem_fio",
  "nome": "KIT 3 Luminárias Sem Fio Lua/Estrela/Nuvem MDF LED Branco Frio",
  "nomeCompleto": "KIT 3 Luminárias Sem Fio Lua/Estrela/Nuvem MDF LED Branco Frio",
  "categoria": "Luminárias",
  "personalizavel": true,
  "medidas": null,
  "foto": "fotos/kit_3_luminarias_sem_fio.jpg",
  "descricao": []
 },
 {
  "id": 10,
  "codigo": "kit_3_prateleiras",
  "nome": "Kit 3 Prateleiras Dinossauro MDF Infantil",
  "nomeCompleto": "Kit 3 Prateleiras Dinossauro MDF Infantil – Decoração Quarto Bebê/Menino/Menina",
  "categoria": "Prateleiras",
  "personalizavel": true,
  "medidas": null,
  "foto": "fotos/kit_3_prateleiras.jpg",
  "descricao": []
 },
 {
  "id": 11,
  "codigo": "kit_3_prateleiras_safari_infantil",
  "nome": "Kit 3 Prateleiras Safari Infantil MDF Laminado Organização Quarto Bebê",
  "nomeCompleto": "Kit 3 Prateleiras Safari Infantil MDF Laminado Organização Quarto Bebê",
  "categoria": "Prateleiras",
  "personalizavel": true,
  "medidas": null,
  "foto": "fotos/kit_3_prateleiras_safari_infantil.jpg",
  "descricao": []
 },
 {
  "id": 12,
  "codigo": "kit_3_quadros_vazados",
  "nome": "Kit 3 Quadros Vazados Cactos Decoração Quarto Sala Mdf 3mm Preto",
  "nomeCompleto": "Kit 3 Quadros Vazados Cactos Decoração Quarto Sala Mdf 3mm Preto C/Dupla Face 45*25",
  "categoria": "Quadros",
  "personalizavel": true,
  "medidas": "45 x 25 cm",
  "foto": "fotos/kit_3_quadros_vazados.jpg",
  "descricao": []
 },
 {
  "id": 13,
  "codigo": "kit_com_2",
  "nome": "Kit Com 2 Luminária Decorativa Lua e Estrela 50x26cm",
  "nomeCompleto": "Kit Com 2 Luminária Decorativa Lua e Estrela 50x26cm – Luz LED Quente Infantil",
  "categoria": "Luminárias",
  "personalizavel": true,
  "medidas": "50 x 26 cm",
  "foto": "fotos/kit_com_2.jpg",
  "descricao": []
 },
 {
  "id": 14,
  "codigo": "kit_com_2_quadros",
  "nome": "KIT COM 2 Quadros Geométricos Vazados Mdf Preto 45x60cm",
  "nomeCompleto": "KIT COM 2 Quadros Geométricos Vazados Mdf Preto 45x60cm",
  "categoria": "Quadros",
  "personalizavel": true,
  "medidas": "45 x 60 cm",
  "foto": "fotos/kit_com_2_quadros.jpg",
  "descricao": []
 },
 {
  "id": 15,
  "codigo": "kit_com_3",
  "nome": "KIT COM 3",
  "nomeCompleto": "KIT COM 3 - Luminárias Infantil Balão e Nuvens em MDF com LED – Criativa para Quarto de Criança",
  "categoria": "Luminárias",
  "personalizavel": true,
  "medidas": null,
  "foto": "fotos/kit_com_3.jpg",
  "descricao": []
 },
 {
  "id": 3,
  "codigo": "castelo",
  "nome": "KIT COM 3 Luminárias Decorativas Infantil Castelo Coroa Carruagem",
  "nomeCompleto": "KIT COM 3 Luminárias Decorativas Infantil Castelo Coroa Carruagem – MDF 3mm",
  "categoria": "Luminárias",
  "personalizavel": true,
  "medidas": null,
  "foto": "fotos/castelo.jpg",
  "descricao": []
 },
 {
  "id": 21,
  "codigo": "luminaria_bichos",
  "nome": "KIT COM 3 LUMINÁRIAS Decorativas Infantil MDF 60x20 com Luz LED",
  "nomeCompleto": "KIT COM 3 LUMINÁRIAS Decorativas Infantil MDF 60x20 com Luz LED – Animais Fofos, Quarto de Criança",
  "categoria": "Luminárias",
  "personalizavel": false,
  "medidas": "Kit 60 x 20 cm (peça compacta 20 x 20 cm)",
  "foto": "fotos/luminaria_bichos.jpg",
  "descricao": []
 },
 {
  "id": 24,
  "codigo": "luminaria_dinossauro",
  "nome": "KIT COM 3 LUMINÁRIAS Dinossauros com Iluminação LED",
  "nomeCompleto": "KIT COM 3 LUMINÁRIAS Dinossauros com Iluminação LED – 60x18 cm – Infantil",
  "categoria": "Luminárias",
  "personalizavel": false,
  "medidas": "60 x 18 cm",
  "foto": "fotos/luminaria_dinossauro.jpg",
  "descricao": []
 },
 {
  "id": 16,
  "codigo": "kit_com_3_quadros",
  "nome": "KIT COM 3 Quadro Vazado Balões Decorativos Infantil MDF 3mm CRU",
  "nomeCompleto": "KIT COM 3 Quadro Vazado Balões Decorativos Infantil MDF 3mm CRU",
  "categoria": "Quadros",
  "personalizavel": false,
  "medidas": "Balão grande 35 x 25,5 cm; médio 25 x 19 cm; pequeno 18,5 x 14 cm",
  "foto": "fotos/kit_com_3_quadros.jpg",
  "descricao": []
 },
 {
  "id": 41,
  "codigo": "vazado_folhas",
  "nome": "KIT COM 3 QUADROS Vazado Folhas Decoração Quarto Sala Mdf 3mm Preto",
  "nomeCompleto": "KIT COM 3 QUADROS Vazado Folhas Decoração Quarto Sala Mdf 3mm Preto 60X30",
  "categoria": "Quadros",
  "personalizavel": false,
  "medidas": "60 x 30 cm cada quadro",
  "foto": "fotos/vazado_folhas.jpg",
  "descricao": []
 },
 {
  "id": 17,
  "codigo": "kit_com_4_quadros",
  "nome": "KIT COM 4 Quadros Decorativos MDF Branco DE TRANSPORTES (CARRO, AVIÃO E",
  "nomeCompleto": "KIT COM 4 Quadros Decorativos MDF Branco DE TRANSPORTES (CARRO, AVIÃO E BARCO)",
  "categoria": "Quadros",
  "personalizavel": true,
  "medidas": null,
  "foto": "fotos/kit_com_4_quadros.jpg",
  "descricao": []
 },
 {
  "id": 20,
  "codigo": "lembrancinha_casamento",
  "nome": "KIT COM 50 Lembrancinhas Personalizadas Casamento e Noivado MDF Branco",
  "nomeCompleto": "KIT COM 50 Lembrancinhas Personalizadas Casamento e Noivado MDF Branco",
  "categoria": "Lembrancinhas",
  "personalizavel": true,
  "medidas": null,
  "foto": "fotos/lembrancinha_casamento.jpg",
  "descricao": []
 },
 {
  "id": 18,
  "codigo": "kit_de_luminarias",
  "nome": "Kit de luminárias 2 Balão e 3 Nuvens Decorativas em MDF com LED",
  "nomeCompleto": "Kit de luminárias 2 Balão e 3 Nuvens Decorativas em MDF com LED – Quarto Infantil Bebê",
  "categoria": "Luminárias",
  "personalizavel": true,
  "medidas": "Balões G 40 x 26 cm, M 28 x 18 cm; nuvens G 40 x 25 cm, M 33 x 20 cm, P 25 x 17 cm",
  "foto": "fotos/kit_de_luminarias.jpg",
  "descricao": []
 },
 {
  "id": 19,
  "codigo": "kit_luminaria_led_1",
  "nome": "Kit Luminária LED Quarto Bebê Avião e Nuvens MDF Decoração Completa 5",
  "nomeCompleto": "Kit Luminária LED Quarto Bebê Avião e Nuvens MDF Decoração Completa 5 Peças Luz Quente",
  "categoria": "Luminárias",
  "personalizavel": true,
  "medidas": null,
  "foto": "fotos/kit_luminaria_led_1.jpg",
  "descricao": []
 },
 {
  "id": 1,
  "codigo": "LUMINARIA_BORBOLETA",
  "nome": "Luminária Borboleta MDF Personalizada com Nome Infantil",
  "nomeCompleto": "Luminária Borboleta MDF Personalizada com Nome Infantil – Decor Quarto Bebê",
  "categoria": "Luminárias",
  "personalizavel": true,
  "medidas": null,
  "foto": "fotos/LUMINARIA_BORBOLETA.jpg",
  "descricao": []
 },
 {
  "id": 23,
  "codigo": "luminaria_decorativa_borboleta",
  "nome": "Luminária Decorativa Borboleta com Nome Personalizado em MDF com LED +",
  "nomeCompleto": "Luminária Decorativa Borboleta com Nome Personalizado em MDF com LED + Flores – Quarto Infantil",
  "categoria": "Luminárias",
  "personalizavel": true,
  "medidas": null,
  "foto": "fotos/luminaria_decorativa_borboleta.jpg",
  "descricao": []
 },
 {
  "id": 27,
  "codigo": "luminaria_infantil",
  "nome": "Luminária Infantil Astronauta Foguete MDF com LED 30x40cm",
  "nomeCompleto": "Luminária Infantil Astronauta Foguete MDF com LED 30x40cm – Quarto Bebê e Criança, Decoração Parede",
  "categoria": "Luminárias",
  "personalizavel": true,
  "medidas": "30 x 40 cm",
  "foto": "fotos/luminaria_infantil.jpg",
  "descricao": []
 },
 {
  "id": 25,
  "codigo": "luminaria_dinossauro_com_nome_personalizado",
  "nome": "Luminária Infantil Dinossauros com Nome Personalizado em MDF com LED",
  "nomeCompleto": "Luminária Infantil Dinossauros com Nome Personalizado em MDF com LED - Quarto Menino 50*20",
  "categoria": "Luminárias",
  "personalizavel": true,
  "medidas": "50 x 20 cm",
  "foto": "fotos/luminaria_dinossauro_com_nome_personalizado.jpg",
  "descricao": []
 },
 {
  "id": 32,
  "codigo": "luminaria_timao_nautico",
  "nome": "Luminária Infantil Timão Náutico em MDF 33cm",
  "nomeCompleto": "Luminária Infantil Timão Náutico em MDF 33cm – Decoração Marítima com LED para Quarto",
  "categoria": "Luminárias",
  "personalizavel": true,
  "medidas": "33 cm",
  "foto": "fotos/luminaria_timao_nautico.jpg",
  "descricao": []
 },
 {
  "id": 26,
  "codigo": "luminaria_goleiro",
  "nome": "Luminária LED Goleiro Personalizada Com Nome Enfeite de Parede Camisa e",
  "nomeCompleto": "Luminária LED Goleiro Personalizada Com Nome Enfeite de Parede Camisa e Luva 40cm",
  "categoria": "Luminárias",
  "personalizavel": true,
  "medidas": "40 cm",
  "foto": "fotos/luminaria_goleiro.jpg",
  "descricao": []
 },
 {
  "id": 28,
  "codigo": "luminaria_mdf",
  "nome": "Luminária MDF Personalizada 12x9cm Presente Casal Com Frase e Iniciais",
  "nomeCompleto": "Luminária MDF Personalizada 12x9cm Presente Casal Com Frase e Iniciais Decoração Quarto Namorados",
  "categoria": "Luminárias",
  "personalizavel": true,
  "medidas": "12 x 9 cm",
  "foto": "fotos/luminaria_mdf.jpg",
  "descricao": []
 },
 {
  "id": 29,
  "codigo": "luminaria_nossa_senhora",
  "nome": "Luminária Nossa Senhora Aparecida MDF com LED e Oração Ave Maria",
  "nomeCompleto": "Luminária Nossa Senhora Aparecida MDF com LED e Oração Ave Maria – Decoração Religiosa Parede 30cm",
  "categoria": "Luminárias",
  "personalizavel": true,
  "medidas": "30 cm",
  "foto": "fotos/luminaria_nossa_senhora.jpg",
  "descricao": []
 },
 {
  "id": 30,
  "codigo": "luminaria_nuvem",
  "nome": "Luminária Nuvem Futebol Personalizada LED MDF Infantil Decoração Quarto",
  "nomeCompleto": "Luminária Nuvem Futebol Personalizada LED MDF Infantil Decoração Quarto Menino",
  "categoria": "Luminárias",
  "personalizavel": true,
  "medidas": null,
  "foto": "fotos/luminaria_nuvem.jpg",
  "descricao": []
 },
 {
  "id": 31,
  "codigo": "luminaria_sagrada_famlia",
  "nome": "Luminária Sagrada Família em MDF Decorativa",
  "nomeCompleto": "Luminária Sagrada Família em MDF Decorativa | Luz LED | Decoração Religiosa Personalizada",
  "categoria": "Luminárias",
  "personalizavel": true,
  "medidas": null,
  "foto": "fotos/luminaria_sagrada_famlia.jpg",
  "descricao": []
 },
 {
  "id": 33,
  "codigo": "nuvem_com_led",
  "nome": "Nuvem Com Led E Nome Do Bebe Enfeite porta de maternidade e quarto bebe",
  "nomeCompleto": "Nuvem Com Led E Nome Do Bebe Enfeite porta de maternidade e quarto bebe",
  "categoria": "Maternidade",
  "personalizavel": true,
  "medidas": null,
  "foto": "fotos/nuvem_com_led.jpg",
  "descricao": []
 },
 {
  "id": 35,
  "codigo": "placa_decorativa",
  "nome": "Placa Decorativa Frase: \"Para todo o sempre!\" com Coração Decoração de",
  "nomeCompleto": "Placa Decorativa Frase: \"Para todo o sempre!\" com Coração Decoração de Ambientes",
  "categoria": "Placas e frases",
  "personalizavel": false,
  "medidas": null,
  "foto": "fotos/placa_decorativa.jpg",
  "descricao": []
 },
 {
  "id": 36,
  "codigo": "placa_nome_personalizado",
  "nome": "Placa Nome Personalizado em MDF",
  "nomeCompleto": "Placa Nome Personalizado em MDF – Letreiro Decorativo Parede Quarto Infantil",
  "categoria": "Placas e frases",
  "personalizavel": true,
  "medidas": null,
  "foto": "fotos/placa_nome_personalizado.jpg",
  "descricao": []
 },
 {
  "id": 37,
  "codigo": "prateleira_luminaria_borboleta",
  "nome": "Prateleira Luminária Borboleta em MDF com Iluminação LED",
  "nomeCompleto": "Prateleira Luminária Borboleta em MDF com Iluminação LED – Decoração Quarto Infantil",
  "categoria": "Prateleiras",
  "personalizavel": true,
  "medidas": null,
  "foto": "fotos/prateleira_luminaria_borboleta.jpg",
  "descricao": []
 },
 {
  "id": 38,
  "codigo": "quadro_decorativo",
  "nome": "Quadro Decorativo Dama e o Cavalo em MDF 3mm Preto Fosco 42cm x 40cm",
  "nomeCompleto": "Quadro Decorativo Dama e o Cavalo em MDF 3mm Preto Fosco 42cm x 40cm",
  "categoria": "Quadros",
  "personalizavel": true,
  "medidas": "42 x 40 cm",
  "foto": "fotos/quadro_decorativo.jpg",
  "descricao": []
 },
 {
  "id": 34,
  "codigo": "pai_nosso",
  "nome": "Quadro Pai Nosso em MDF Preto",
  "nomeCompleto": "Quadro Pai Nosso em MDF Preto – Decorativo Parede Sala Quarto Escritório Religioso Moderno",
  "categoria": "Quadros",
  "personalizavel": true,
  "medidas": null,
  "foto": "fotos/pai_nosso.jpg",
  "descricao": []
 },
 {
  "id": 39,
  "codigo": "regua_de_crescimento",
  "nome": "Régua de Crescimento Infantil Girafa em MDF Decoração e Medição de",
  "nomeCompleto": "Régua de Crescimento Infantil Girafa em MDF Decoração e Medição de Altura",
  "categoria": "Decoração infantil",
  "personalizavel": true,
  "medidas": null,
  "foto": "fotos/regua_de_crescimento.jpg",
  "descricao": []
 },
 {
  "id": 40,
  "codigo": "trio_quadros",
  "nome": "Trio Quadros Caminhonete Carro Chevy 3D decoração MDF 3mm",
  "nomeCompleto": "Trio Quadros Caminhonete Carro Chevy 3D decoração MDF 3mm",
  "categoria": "Quadros",
  "personalizavel": false,
  "medidas": null,
  "foto": "fotos/trio_quadros.jpg",
  "descricao": []
 },
 {
  "id": 42,
  "codigo": "cod1_ursinho_principe",
  "nome": "Porta Maternidade Ursinho Príncipe Personalizado com Nome",
  "nomeCompleto": "COD1 - Enfeite Porta Maternidade Ursinho Príncipe Personalizado com Nome - Placa Flâmula Redonda (1 porta maternidade + 1 pendurador, MDF Premium)",
  "categoria": "Maternidade",
  "personalizavel": true,
  "medidas": "Porta maternidade 25 cm + pendurador 8 cm",
  "persRotulo": "Nome do bebê",
  "persExemplo": "Ex.: Benjamin",
  "persPergunta": "Personalizar com nome?",
  "descricao": [
   "Enfeite de porta de maternidade Ursinho Príncipe, personalizado com o nome – placa flâmula redonda (GUPM:05).",
   "## Conteúdo",
   "- 1 porta maternidade + 1 pendurador",
   "- Material: MDF Premium",
   "Observação: a opção do nome espelhado em 3D acompanha o desenho em 3D.",
   "## Medidas",
   "- Porta maternidade: 25 cm",
   "- Pendurador: 8 cm"
  ],
  "cod": "COD1",
  "foto": "fotos/cod1_ursinho_principe-geral.jpg",
  "variacoes": [
   {
    "n": 1,
    "nome": "Costura 1",
    "foto": "fotos/cod1_ursinho_principe-v1.jpg"
   },
   {
    "n": 2,
    "nome": "Costura 2",
    "foto": "fotos/cod1_ursinho_principe-v2.jpg"
   },
   {
    "n": 3,
    "nome": "Príncipe",
    "foto": "fotos/cod1_ursinho_principe-v3.jpg"
   },
   {
    "n": 4,
    "nome": "Aquarelado",
    "foto": "fotos/cod1_ursinho_principe-v4.jpg"
   },
   {
    "n": 5,
    "nome": "Amadeirado",
    "foto": "fotos/cod1_ursinho_principe-v5.jpg"
   }
  ]
 },
 {
  "id": 43,
  "codigo": "cod2_placa_crista",
  "nome": "Kit Placa Decorativa Cristã + Suporte Redondo MDF Branco",
  "nomeCompleto": "COD2 - Kit Placa Decorativa Cristã + Suporte Redondo MDF Branco 20x20 - Tudo Posso Naquele que Me Fortalece, Filipenses 4:13",
  "categoria": "Placas e frases",
  "personalizavel": false,
  "medidas": "20 x 20 cm",
  "descricao": [
   "Placa decorativa em MDF branco – \"Tudo posso naquele que me fortalece\", Filipenses 4:13. Leve fé, inspiração e elegância para o seu ambiente. Com acabamento delicado, gravação a laser e cordão de sisal para pendurar, é perfeita para salas, quartos, escritórios, espaços de oração e ambientes cristãos.",
   "## Características",
   "- Fabricada em MDF branco de alta qualidade",
   "- Gravação a laser com excelente acabamento",
   "- Frase bíblica: \"Tudo posso naquele que me fortalece\" – Filipenses 4:13",
   "- Cordão de sisal para fácil instalação",
   "- Design delicado e atemporal",
   "- Ideal para decoração ou presente especial",
   "Excelente opção de presente para amigos, familiares, aniversários, batizados, casamentos e outras ocasiões especiais."
  ],
  "cod": "COD2",
  "foto": "fotos/cod2_placa_crista-geral.jpg",
  "fotosExtra": [
   "fotos/cod2_placa_crista-f2.jpg"
  ]
 },
 {
  "id": 44,
  "codigo": "cod3_arco_iris_boho",
  "nome": "Porta Maternidade Arco-Íris Boho com Nome Personalizado",
  "nomeCompleto": "COD3 - Enfeite Porta Maternidade Arco-Íris Boho - Nome personalizado - Guirlanda (MDF 3 mm, redondo, com suporte e cordão)",
  "categoria": "Maternidade",
  "personalizavel": true,
  "medidas": "25 cm",
  "persRotulo": "Nome do bebê",
  "persExemplo": "Ex.: Amelie",
  "persPergunta": "Personalizar com nome?",
  "descricao": [
   "Dê mais vida ao quarto do seu baby com esta plaquinha em MDF: uma peça alegre e moderna, ideal para decorar o quartinho, a porta da maternidade, festa infantil e ensaio fotográfico. Também é uma ótima opção para presentear quem está esperando um bebê.",
   "## Descrição do produto",
   "- Material: MDF 3 mm",
   "- Forma: redonda",
   "- Medida: 25 cm",
   "- Impressão: adesivo vinílico laminado, de alta qualidade e resolução",
   "## Especial",
   "- Enviamos o suporte redondo do porta maternidade para pendurar",
   "- Acompanha o cordão para pendurar",
   "- Acompanha fita dupla face no pendurador, para melhor fixação (sem furos)"
  ],
  "cod": "COD3",
  "foto": "fotos/cod3_arco_iris_boho-v1.jpg",
  "variacoes": [
   {
    "n": 1,
    "nome": "Impresso",
    "foto": "fotos/cod3_arco_iris_boho-v1.jpg"
   },
   {
    "n": 2,
    "nome": "Alto Relevo",
    "foto": "fotos/cod3_arco_iris_boho-v2.jpg"
   },
   {
    "n": 3,
    "nome": "Impresso",
    "foto": "fotos/cod3_arco_iris_boho-v3.jpg"
   }
  ]
 },
 {
  "id": 45,
  "codigo": "casinha_led",
  "nome": "Casinha Decorativa com Luz LED em MDF",
  "nomeCompleto": "COD23 - Casinha Decorativa com Luz LED – Enfeite Iluminado em MDF para Sala de Estar, Quarto ou Escritório",
  "categoria": "Luminárias",
  "personalizavel": false,
  "medidas": "17 cm de altura x 12 cm de largura x 12 cm de comprimento",
  "descricao": [
   "Deixe sua decoração ainda mais encantadora com essa linda casinha iluminada, em MDF com LED.",
   "Ideal para: decoração de Natal, salas, aparadores e ambientes aconchegantes.",
   "## Medidas",
   "- Altura: 17 cm",
   "- Largura: 12 cm",
   "- Comprimento: 12 cm",
   "Um charme especial para decorar ou presentear!"
  ],
  "cod": "COD23",
  "foto": "fotos/casinha_led-geral.jpg",
  "fotosExtra": [
   "fotos/casinha_led-f2.jpg",
   "fotos/casinha_led-f3.jpg",
   "fotos/casinha_led-f4.jpg"
  ]
 },
 {
  "id": 46,
  "codigo": "kit_3_quadros_flores",
  "nome": "Quadros Decoração Kit 3 Faces Clínica De Estética Mdf 3mm",
  "nomeCompleto": "COD24 - Quadros Decoração Kit 3 Faces Clínica De Estética Mdf 3mm – Kit 3 Quadros Decorativos em MDF Flores",
  "categoria": "Quadros",
  "personalizavel": false,
  "medidas": "3 peças de 50 x 25 cm cada",
  "descricao": [
   "Deixe seu ambiente mais elegante e delicado! Um design moderno com recortes florais que transforma a decoração do quarto, sala ou cantinho especial.",
   "## O kit contém",
   "- 3 peças decorativas em MDF",
   "- Tamanho de cada peça: 50 x 25 cm",
   "- Modelo com recortes vazados de flores",
   "Ideal para quartos, salas, corredores e ambientes decorativos. Um diferencial: decoração moderna, delicada e cheia de personalidade."
  ],
  "cod": "COD24",
  "foto": "fotos/kit_3_quadros_flores-geral.jpg",
  "fotosExtra": [
   "fotos/kit_3_quadros_flores-f2.jpg",
   "fotos/kit_3_quadros_flores-f3.jpg"
  ]
 },
 {
  "id": 47,
  "codigo": "kit_lua_nuvens_estrelas",
  "nome": "Aplique Lua, Nuvens e Estrelas Brancas MDF (1 lua, 3 nuvens e 5 estrelas)",
  "nomeCompleto": "COD25 - Aplique Lua, Nuvens e Estrelas Brancas MDF (1 lua, 3 nuvens e 5 estrelas) – Kit com 9 peças, MDF 3 mm, acompanha fita dupla face",
  "categoria": "Decoração infantil",
  "personalizavel": false,
  "medidas": "Lua 20 cm de altura; nuvem G 32 x 21 cm; nuvem M 27 x 17,5 cm; nuvem P 20 x 13 cm; 5 estrelas de 10 cm de altura",
  "descricao": [
   "Transforme o quarto infantil em um ambiente mágico, delicado e aconchegante! Ideal para decorar quartos de bebê, berços e paredes.",
   "## O kit contém 9 peças",
   "- 1 lua – 20 cm de altura",
   "- 1 nuvem G – 32 x 21 cm",
   "- 1 nuvem M – 27 x 17,5 cm",
   "- 1 nuvem P – 20 x 13 cm",
   "- 5 estrelas – 10 cm de altura cada",
   "## Material",
   "- MDF de qualidade, espessura 3 mm",
   "- Instruções de uso: usar a fita dupla face enviada",
   "Perfeito para criar uma composição linda e personalizada no quartinho do seu bebê!"
  ],
  "cod": "COD25",
  "foto": "fotos/kit_lua_nuvens_estrelas-geral.jpg",
  "fotosExtra": [
   "fotos/kit_lua_nuvens_estrelas-f2.jpg"
  ]
 },
 {
  "id": 48,
  "codigo": "cod8_nome_personalizado",
  "nome": "Nome Personalizado em MDF 3mm 60cm de Largura – Quarto de Bebê",
  "nomeCompleto": "COD8 - Nome Personalizado em MDF 3mm 60cm de Largura - Decoração Quarto de Bebê",
  "categoria": "Decoração infantil",
  "personalizavel": true,
  "medidas": "60 cm de largura",
  "persRotulo": "Nome que será recortado",
  "persExemplo": "Ex.: Aurora",
  "persPergunta": "Escolher o nome?",
  "descricao": [
   "Deixe o quarto ainda mais especial com a Placa de Nome Personalizado em MDF. Um item moderno e exclusivo para destacar o nome da criança, trazendo charme e identidade ao ambiente.",
   "## Detalhes do produto",
   "- Material: MDF de alta qualidade",
   "- Nome totalmente personalizado",
   "- Acabamento liso e elegante",
   "- Cor: Preto (podendo ser pintado conforme sua preferência)",
   "- Ideal para parede, porta, prateleiras ou cabeceira",
   "## Indicado para",
   "- Decoração de quarto infantil e de bebê",
   "- Porta de maternidade",
   "- Presente criativo e exclusivo"
  ],
  "cod": "COD8",
  "foto": "fotos/cod8_nome_personalizado-geral.jpg",
  "fotosExtra": [
   "fotos/cod8_nome_personalizado-f2.jpg",
   "fotos/cod8_nome_personalizado-f3.jpg"
  ],
  "variacoes": [
   {
    "n": 1,
    "nome": "MDF - 35",
    "foto": "fotos/cod8_nome_personalizado-v1.jpg"
   },
   {
    "n": 2,
    "nome": "MDF - 40",
    "foto": "fotos/cod8_nome_personalizado-v2.jpg"
   },
   {
    "n": 3,
    "nome": "MDF Cru - 45",
    "foto": "fotos/cod8_nome_personalizado-v3.jpg"
   },
   {
    "n": 4,
    "nome": "MDF Cru - 50",
    "foto": "fotos/cod8_nome_personalizado-v4.jpg"
   },
   {
    "n": 5,
    "nome": "Preto - 35",
    "foto": "fotos/cod8_nome_personalizado-v5.jpg"
   },
   {
    "n": 6,
    "nome": "Preto - 40",
    "foto": "fotos/cod8_nome_personalizado-v6.jpg"
   },
   {
    "n": 7,
    "nome": "Preto - 50",
    "foto": "fotos/cod8_nome_personalizado-v7.jpg"
   }
  ]
 },
 {
  "id": 49,
  "codigo": "cod9_placa_entrada_casamento",
  "nome": "Placa de Entrada Casamento Nada Antes Nada Depois",
  "nomeCompleto": "COD9 - Placa de Entrada Casamento Nada Antes Nada Depois Entrada Noiva Pajem Daminha Festa Comemoração Decoração Cerimonial MDF",
  "categoria": "Casamento e festas",
  "personalizavel": true,
  "medidas": "30 x 23 cm",
  "persRotulo": "Mensagem da placa",
  "persExemplo": "Ex.: Nada antes, nada depois",
  "persPergunta": "Escrever a sua mensagem?",
  "descricao": [
   "Plaquinha de casamento personalizada.",
   "Medidas: 30 x 23 cm.",
   "Fazemos com a sua mensagem!"
  ],
  "cod": "COD9",
  "foto": "fotos/cod9_placa_entrada_casamento-geral.jpg",
  "fotosExtra": [
   "fotos/cod9_placa_entrada_casamento-f2.jpg",
   "fotos/cod9_placa_entrada_casamento-f3.jpg"
  ]
 },
 {
  "id": 50,
  "codigo": "cod10_em_tudo_dai_gracas",
  "nome": "Frase Decorativa Em Tudo Dai Graças com Coração em MDF 3mm",
  "nomeCompleto": "COD10 - Frase Decorativa Em Tudo Dai Graças Com Coração Decorativo em Mdf 3mm",
  "categoria": "Placas e frases",
  "personalizavel": false,
  "medidas": "100 cm de comprimento x 10 cm de altura",
  "descricao": [
   "Quadro frase \"Em Tudo Dai Graças\" + coração decorativo em MDF preto, 100 x 10 cm – decoração com fé e estilo.",
   "Leve mais amor, gratidão e fé para sua casa! Este lindo quadro decorativo em MDF na cor preta traz a frase \"Em Tudo Dai Graças\" acompanhada de um delicado coração, perfeito para deixar qualquer ambiente mais acolhedor, elegante e cheio de significado.",
   "## Detalhes do produto",
   "- Material: MDF preto de 3 mm de alta qualidade",
   "- Medidas: 100 cm de comprimento x 10 cm de altura",
   "- Corte a laser, com excelente acabamento",
   "- Leve e fácil de instalar (fita dupla face, cola ou preguinhos já inclusos)",
   "- Ideal para sala, quarto, hall, escritório, área gourmet ou aquele cantinho especial",
   "Uma peça que transmite boas energias, gratidão e fé, além de deixar seu espaço mais bonito e elegante. Ótima opção para presentear quem você ama."
  ],
  "cod": "COD10",
  "foto": "fotos/cod10_em_tudo_dai_gracas-geral.jpg",
  "fotosExtra": [
   "fotos/cod10_em_tudo_dai_gracas-f2.jpg",
   "fotos/cod10_em_tudo_dai_gracas-f3.jpg"
  ]
 },
 {
  "id": 51,
  "codigo": "cod11_kit_safari",
  "nome": "Kit Safari Infantil 4 Peças – Macaco, Girafa, Elefante e Leão",
  "nomeCompleto": "COD11 - Kit Safari Infantil 4 Peças Decoração Parede Quarto Bebê Leão Elefante Girafa Macaco Minimalista",
  "categoria": "Decoração infantil",
  "personalizavel": false,
  "medidas": "Macaco 11 x 11 cm; girafa 9 x 18 cm; elefante 14 x 12 cm; leão 12 x 12 cm (largura x altura)",
  "descricao": [
   "Transforme o quartinho do seu pequeno em uma verdadeira aventura Safari! Este Kit Safari Decorativo em MDF laminado traz charme, delicadeza e personalidade para o quarto do bebê ou das crianças, com macaco, girafa, elefante e leão.",
   "## Principais benefícios",
   "- Decoração moderna e encantadora para quartos infantis",
   "- Tema Safari que estimula a criatividade e a imaginação",
   "- MDF laminado com acabamento refinado e alta durabilidade",
   "- Fácil instalação na parede",
   "- Excelente opção para chá de bebê, nascimento ou aniversário",
   "- Acompanha fita dupla face para fixação",
   "## Características técnicas",
   "- Material: MDF laminado de alta qualidade",
   "- Espessura: 3 mm",
   "- Corte a laser de alta precisão",
   "- Produto fabricado no Brasil",
   "## Como instalar",
   "- Escolha a posição desejada na parede e limpe a superfície",
   "- Use a fita dupla face enviada junto ao produto",
   "- Fixe os animais na disposição que preferir",
   "## Conteúdo da embalagem",
   "- Macaco: 11 cm de largura x 11 cm de altura",
   "- Girafa: 9 cm de largura x 18 cm de altura",
   "- Elefante: 14 cm de largura x 12 cm de altura",
   "- Leão: 12 cm de largura x 12 cm de altura",
   "As cores foram cuidadosamente escolhidas para uma decoração alegre, moderna e harmoniosa."
  ],
  "cod": "COD11",
  "foto": "fotos/cod11_kit_safari-geral.jpg",
  "fotosExtra": [
   "fotos/cod11_kit_safari-f2.jpg",
   "fotos/cod11_kit_safari-f3.jpg",
   "fotos/cod11_kit_safari-f4.jpg"
  ]
 },
 {
  "id": 52,
  "codigo": "cod12_jogador_futebol",
  "nome": "Enfeite Jogador de Futebol em MDF com Nome e Número 30cm",
  "nomeCompleto": "COD12 - Enfeite Jogador de Futebol em MDF com Nome e Número Personalizado 30cm Decoração Quarto Infantil – Display de Mesa Jogador Futebol Personalizado",
  "categoria": "Decoração infantil",
  "personalizavel": true,
  "medidas": "15 cm de largura x 30 cm de altura",
  "persRotulo": "Nome e número do jogador",
  "persExemplo": "Ex.: Pedro, número 10",
  "persPergunta": "Personalizar com nome e número?",
  "descricao": [
   "Display de mesa de jogador de futebol personalizado, em MDF 3 mm. Transforme a decoração da festa ou do quarto infantil em um verdadeiro campo de futebol!",
   "## Ficha técnica",
   "- Material: MDF 3 mm laminado de alta qualidade",
   "- Largura: 15 cm",
   "- Altura: 30 cm",
   "- Cores disponíveis: Azul, Preto, Branco, Rosa, Verde, Laranja e Cru",
   "- Produto leve, resistente e durável, com corte preciso e excelente acabamento",
   "- Personalizável com nome e número",
   "## Principais benefícios",
   "- Deixa a decoração mais temática e profissional",
   "- Ideal para aniversários, festas e decoração de quarto infantil",
   "- Ótima opção de presente personalizado",
   "## Como usar",
   "- Perfeito sobre mesas principais, mesas de doces ou decoração de quarto",
   "- Combine com outros itens do tema futebol",
   "## Conteúdo da embalagem",
   "- 1 display de mesa jogador de futebol em MDF personalizado"
  ],
  "cod": "COD12",
  "foto": "fotos/cod12_jogador_futebol-v1.jpg",
  "variacoes": [
   {
    "n": 1,
    "nome": "Modelo 1",
    "foto": "fotos/cod12_jogador_futebol-v1.jpg"
   },
   {
    "n": 2,
    "nome": "Modelo 2",
    "foto": "fotos/cod12_jogador_futebol-v2.jpg"
   },
   {
    "n": 3,
    "nome": "Modelo 3",
    "foto": "fotos/cod12_jogador_futebol-v3.jpg"
   },
   {
    "n": 4,
    "nome": "Modelo Goleiro",
    "foto": "fotos/cod12_jogador_futebol-v4.jpg"
   },
   {
    "n": 5,
    "nome": "Modelo Feminino",
    "foto": "fotos/cod12_jogador_futebol-v5.jpg"
   }
  ]
 },
 {
  "id": 53,
  "codigo": "cod13_luminaria_letra_nome",
  "nome": "Luminária Infantil Personalizada com Nome e Letra Inicial – MDF LED",
  "nomeCompleto": "COD13 - Luminária Infantil Personalizada com Nome MDF LED – Letra Inicial Decorativa Quarto",
  "categoria": "Luminárias",
  "personalizavel": true,
  "medidas": "30 x 30 cm",
  "persRotulo": "Nome (a letra inicial é feita a partir do nome)",
  "persExemplo": "Ex.: Ayla",
  "persPergunta": "Personalizar com nome?",
  "descricao": [
   "O toque de magia que faltava no quartinho do seu bebê! Imagine ver o nome do seu maior amor iluminado com um brilho suave e acolhedor. Uma luminária personalizada que é símbolo de carinho e transforma o ambiente.",
   "Disponível nas cores: rosa, azul, vermelho, preto, branco, cru e verde. Acabamento laminado de alta qualidade – não utilizamos MDF pintado, o que garante mais durabilidade e melhor acabamento.",
   "## Principais benefícios",
   "- Exclusividade total: personalizada com o nome e a inicial",
   "- Luz de LED suave, ideal para amamentação ou para crianças que têm medo do escuro",
   "- Presente inesquecível para chás de bebê e visitas de maternidade",
   "- MDF laminado de alta durabilidade, com corte preciso a laser",
   "## Detalhes do produto",
   "- Material: MDF laminado (fácil limpeza e resistência)",
   "- Medidas: 30 cm x 30 cm",
   "- Iluminação: LED de alto brilho já instalado",
   "- Funciona a bateria (inclusa): não consome energia elétrica e não precisa de tomada por perto",
   "- Botão liga/desliga discreto",
   "## Indicação de uso",
   "- Quarto infantil e berçários: fixada na parede ou apoiada em nichos",
   "- Porta de maternidade",
   "- Presente para afilhados, sobrinhos e filhos de amigos",
   "- Cenário de fotos e ensaios mensais",
   "## Conteúdo da embalagem",
   "- 1 luminária personalizada (letra + nome) em MDF com LED",
   "- Baterias inclusas (pronto para ligar)"
  ],
  "cod": "COD13",
  "foto": "fotos/cod13_luminaria_letra_nome-v1.jpg",
  "variacoes": [
   {
    "n": 1,
    "nome": "",
    "foto": "fotos/cod13_luminaria_letra_nome-v1.jpg"
   },
   {
    "n": 2,
    "nome": "",
    "foto": "fotos/cod13_luminaria_letra_nome-v2.jpg"
   },
   {
    "n": 4,
    "nome": "",
    "foto": "fotos/cod13_luminaria_letra_nome-v4.jpg"
   },
   {
    "n": 5,
    "nome": "",
    "foto": "fotos/cod13_luminaria_letra_nome-v5.jpg"
   },
   {
    "n": 6,
    "nome": "",
    "foto": "fotos/cod13_luminaria_letra_nome-v6.jpg"
   }
  ]
 },
 {
  "id": 54,
  "codigo": "cod14_luminaria_camisa_futebol",
  "nome": "Luminária Camisa de Futebol Personalizada em MDF com LED",
  "nomeCompleto": "COD14 - Luminária Camisa de Futebol Personalizada em MDF com LED | Nome e Número | Decoração Esportiva",
  "categoria": "Luminárias",
  "personalizavel": true,
  "medidas": "39 cm de altura x 36 cm de largura",
  "persRotulo": "Nome e número da camisa",
  "persExemplo": "Ex.: Luis, número 7",
  "persPergunta": "Personalizar com nome e número?",
  "descricao": [
   "Decore o quarto dos pequenos craques com muito estilo! A Camisa Futebol Personalizada em MDF laminado deixa o ambiente moderno, aconchegante e cheio de personalidade. Ideal para quartos infantis, cantinho gamer, área esportiva ou para presentear quem ama futebol.",
   "Tamanho: altura 39 cm – largura 36 cm.",
   "Produto feito sob encomenda: prazo de até 5 dias úteis para produção, após a confirmação do pedido.",
   "## Personalização",
   "- Nome e número personalizados",
   "- A cor do MDF pode ser escolhida na hora do pedido",
   "## O que você recebe",
   "- 1 camisa decorativa personalizada",
   "- Detalhes vazados em tema futebol",
   "- Fita dupla face inclusa para fixação na parede",
   "- Produto pronto para instalar",
   "## Material",
   "- MDF laminado de alta qualidade",
   "- Acabamento moderno e elegante",
   "- Material resistente e durável",
   "## Diferenciais",
   "- Decoração exclusiva e personalizada",
   "- Ideal para quarto infantil e decoração temática",
   "- Ótima opção para presente",
   "- Fácil instalação",
   "- Funciona com pilhas"
  ],
  "cod": "COD14",
  "foto": "fotos/cod14_luminaria_camisa_futebol-geral.jpg",
  "fotosExtra": [
   "fotos/cod14_luminaria_camisa_futebol-f2.jpg",
   "fotos/cod14_luminaria_camisa_futebol-f3.jpg",
   "fotos/cod14_luminaria_camisa_futebol-f4.jpg"
  ]
 },
 {
  "id": 55,
  "codigo": "cod15_kit_displays_futebol",
  "nome": "Kit 4 Displays de Mesa Futebol MDF Vazado – Festa Infantil",
  "nomeCompleto": "COD15 - Kit 4 Displays de Mesa Futebol MDF Vazado Decoração Festa Infantil",
  "categoria": "Decoração infantil",
  "personalizavel": false,
  "medidas": "Aproximadamente 20 cm cada peça",
  "descricao": [
   "Quer transformar a festa do seu pequeno craque em um verdadeiro espetáculo? Com o Kit de Displays Futebol da Corte e Cria Decor, você leva para a mesa do bolo o acabamento profissional das grandes festas. Feitos com corte a laser de alta precisão.",
   "## Principais benefícios",
   "- Cenário de estádio: design moderno e vazado, que traz profundidade e beleza à decoração",
   "- MDF laminado (não é pintura): brilho constante e maior durabilidade",
   "- O acabamento fosco/acetinado não reflete o flash, garantindo fotos perfeitas",
   "- Mais durável que papelão: aguenta a festa inteira e depois decora o quarto",
   "## Características técnicas",
   "- Material: MDF laminado de alta qualidade, nas cores Vermelho, Azul, Rosa, Cru, Branco, Verde e Preto",
   "- Kit com 4 unidades: camisa 10, chuteira, escrita \"GOOL\" e bola de futebol",
   "- Dimensões: aproximadamente 20 cm cada",
   "- Corte a laser (bordas perfeitas, sem rebarbas)",
   "## Como usar",
   "- Ideal para mesas de aniversário, estantes de quartos infantis ou painéis de festa",
   "- Por serem grandes (20 cm), funcionam como peças centrais na mesa do bolo ou no chão, perto do painel",
   "## Conteúdo da embalagem",
   "- 1 display camisa 10",
   "- 1 display chuteira",
   "- 1 display letreiro \"GOOL\"",
   "- 1 display bola de futebol",
   "Os itens são enviados desmontados para chegarem intactos; a montagem é simples e intuitiva."
  ],
  "cod": "COD15",
  "foto": "fotos/cod15_kit_displays_futebol-geral.jpg",
  "fotosExtra": [
   "fotos/cod15_kit_displays_futebol-f2.jpg",
   "fotos/cod15_kit_displays_futebol-f3.jpg",
   "fotos/cod15_kit_displays_futebol-f4.jpg"
  ]
 },
 {
  "id": 56,
  "codigo": "cod16_kit_nichos_nuvem",
  "nome": "Kit Três Nichos Modelo Nuvem em MDF – Quarto de Bebê",
  "nomeCompleto": "COD16 - Kit Três Nichos Modelo Nuvem Em Mdf Quarto De Bebê",
  "categoria": "Prateleiras",
  "personalizavel": false,
  "medidas": "Cada prateleira: 29,5 cm de comprimento x 18 cm de largura x 8 cm de altura",
  "descricao": [
   "Transforme o quarto do seu pequeno em um refúgio de ternura e organização! As prateleiras em formato de nuvem unem a funcionalidade de que você precisa à doçura que seu bebê merece.",
   "## Principais benefícios",
   "- Decoração instantânea, sem reformas",
   "- Instalação sem furos: acompanha fita dupla face de alta resistência",
   "- MDF laminado de alta qualidade em várias cores, para combinar com o enxoval",
   "- Ideal para expor bichinhos de pelúcia ou a naninha favorita",
   "- Fácil de limpar e com acabamento impecável, sem rebarbas",
   "## Características técnicas",
   "- Fabricação própria – Corte e Cria Decor",
   "- Material: MDF laminado premium",
   "- Cores: Vermelho, Azul, Rosa, Cru, Branco, Verde e Preto",
   "- Instalação: fita dupla face de alta aderência (já inclusa)",
   "- Dimensões: comprimento 29,5 cm, largura 18 cm, altura 8 cm (prateleira)",
   "## Para quem é",
   "- Mamães e papais que buscam um quarto digno de revista",
   "- Quem mora em imóvel alugado e não quer furar paredes",
   "- Presente de chá de bebê inesquecível e útil",
   "## Conteúdo da embalagem",
   "- Itens selecionados no pedido (prateleira)",
   "- Fita dupla face aplicada no produto"
  ],
  "cod": "COD16",
  "foto": "fotos/cod16_kit_nichos_nuvem-geral.jpg",
  "fotosExtra": [
   "fotos/cod16_kit_nichos_nuvem-f2.jpg",
   "fotos/cod16_kit_nichos_nuvem-f3.jpg"
  ]
 },
 {
  "id": 57,
  "codigo": "cod17_palavras_mdf",
  "nome": "Palavras em MDF – Happy Birthday, Boy or Girl, Chá de Panela e mais",
  "nomeCompleto": "COD17 - Palavras em MDF plaquinha decorativas aniversário happy birthday decoração",
  "categoria": "Casamento e festas",
  "personalizavel": false,
  "medidas": null,
  "descricao": [
   "Deixe sua festa muito mais bonita com esse lindo aplique em MDF 3 mm! Traga vida para o ambiente com uma decoração simples, barata e moderna.",
   "Palavras disponíveis: Happy Birthday, Boy or Girl, Chá de Panela, Chá Revelação e Oh Baby. Escolha a palavra na variação e a cor logo abaixo.",
   "Fácil de instalar: não precisa furar a parede nem fazer sujeira. É só escolher bem o local e fixar, sem pregos e parafusos.",
   "Vai super bem embalado: nossa equipe é treinada para você receber o item na mais perfeita condição.",
   "## Conteúdo da embalagem",
   "- 1 aplique em MDF",
   "- 1 fita 3M"
  ],
  "cod": "COD17",
  "foto": "fotos/cod17_palavras_mdf-geral.jpg",
  "fotosExtra": [
   "fotos/cod17_palavras_mdf-f2.jpg",
   "fotos/cod17_palavras_mdf-f3.jpg"
  ],
  "variacoes": [
   {
    "n": 1,
    "nome": "Boy or Girl"
   },
   {
    "n": 2,
    "nome": "Chá de Panela"
   },
   {
    "n": 3,
    "nome": "Chá Revelação"
   },
   {
    "n": 4,
    "nome": "Happy Birthday"
   },
   {
    "n": 5,
    "nome": "Oh Baby"
   }
  ]
 },
 {
  "id": 58,
  "codigo": "cod18_porta_alianca_jesus",
  "nome": "Porta Aliança Branco Casamento – Até Que Ele Jesus Venha",
  "nomeCompleto": "COD18 - Porta Aliança Branco Casamento Até Que Ele Jesus Venha MDF Minimalista Luxo Cristão",
  "categoria": "Casamento e festas",
  "personalizavel": false,
  "medidas": null,
  "descricao": [
   "O momento do \"sim\" merece um detalhe que carregue toda a fé e o amor do casal. Nossa placa porta alianças une a delicadeza do MDF laminado com uma mensagem que transborda propósito. A peça perfeita para eternizar a união e depois decorar o novo lar.",
   "## Principais benefícios",
   "- Design exclusivo: gravação precisa com detalhes florais e frase romântica religiosa",
   "- Versátil: serve para a entrada das alianças e fica linda como quadro decorativo depois do evento",
   "- Acabamento premium: MDF laminado de alta qualidade, em várias cores",
   "## Características técnicas",
   "- Material: MDF laminado de alta resistência",
   "- Cores: Branco, Cru, Preto, Vermelho, Azul, Rosa e Verde",
   "- Formato: redondo, com furo central para laço",
   "- Gravação a laser de alta definição",
   "## Como usar",
   "- No dia do casamento, amarre as alianças no furo central com a fita de sua preferência",
   "- Depois da cerimônia, use a fita dupla face inclusa para fixar a placa na parede do quarto, sala ou cantinho de oração",
   "## Conteúdo da embalagem",
   "- 1 placa decorativa/porta alianças em MDF laminado",
   "- Fita dupla face já aplicada no produto"
  ],
  "cod": "COD18",
  "foto": "fotos/cod18_porta_alianca_jesus-geral.jpg",
  "fotosExtra": [
   "fotos/cod18_porta_alianca_jesus-f2.jpg",
   "fotos/cod18_porta_alianca_jesus-f3.jpg"
  ]
 },
 {
  "id": 59,
  "codigo": "cod19_nichos_bola_futebol",
  "nome": "Kit 3 Nichos Redondos Bola de Futebol MDF – Quarto Infantil",
  "nomeCompleto": "COD19 - Kit 3 Nichos Redondos Bola De Futebol MDF Decoração Quarto Infantil Bebê Menino Prateleira Organizadora",
  "categoria": "Prateleiras",
  "personalizavel": false,
  "medidas": null,
  "descricao": [
   "Transforme o quarto do seu pequeno em um refúgio de ternura e organização! As prateleiras unem a funcionalidade de que você precisa e um design moderno que encanta à primeira vista.",
   "## Principais benefícios",
   "- Decoração instantânea, sem reformas",
   "- Instalação sem furos: acompanha fita dupla face de alta resistência",
   "- MDF laminado de alta qualidade em diversas cores, para combinar com o enxoval",
   "- Ideal para expor bichinhos de pelúcia ou a naninha favorita",
   "- Fácil de limpar, com acabamento impecável e sem rebarbas",
   "## Características técnicas",
   "- Fabricação própria – Corte e Cria Decor",
   "- Material: MDF laminado premium",
   "- Cores: Vermelho, Azul, Rosa, Cru, Branco, Verde e Preto",
   "- Instalação: fita dupla face de alta aderência (já inclusa)",
   "## Para quem é",
   "- Mamães e papais que buscam um quarto digno de revista",
   "- Quem mora em imóvel alugado e não quer furar paredes",
   "- Presente de chá de bebê inesquecível e útil",
   "## Conteúdo da embalagem",
   "- Itens selecionados no pedido (prateleira)",
   "- Fita dupla face aplicada no produto"
  ],
  "cod": "COD19",
  "foto": "fotos/cod19_nichos_bola_futebol-geral.jpg",
  "fotosExtra": [
   "fotos/cod19_nichos_bola_futebol-f2.jpg",
   "fotos/cod19_nichos_bola_futebol-f3.jpg"
  ]
 },
 {
  "id": 60,
  "codigo": "cod20_placa_foto_casal",
  "nome": "Placa Decorativa Personalizada com Foto do Casal em MDF",
  "nomeCompleto": "COD20 - Placa Decorativa Personalizada com Foto do Casal MDF Dia dos Namorados Casamento Presente Romântico",
  "categoria": "Casamento e festas",
  "personalizavel": true,
  "medidas": null,
  "persRotulo": "Nomes do casal, data e frase (a foto do casal é enviada pelo WhatsApp)",
  "persExemplo": "Ex.: Yasmin & Rafael, 01/05/26",
  "persPergunta": "Personalizar a placa?",
  "descricao": [
   "Transforme sua foto em uma lembrança inesquecível! Surpreenda quem você ama com uma placa decorativa personalizada com a foto do casal, nomes e data especial. Um presente exclusivo para celebrar o amor e eternizar momentos importantes.",
   "## Personalize do seu jeito",
   "- Nomes do casal",
   "- Data especial",
   "- Foto do casal transformada em ilustração",
   "- Frase ou versículo personalizado (opcional)",
   "## Ideal para presentear",
   "- Dia dos Namorados",
   "- Casamento e aniversário de namoro",
   "- Noivado e bodas",
   "- Presente romântico e decoração",
   "## Como fazer o pedido",
   "- Informe os nomes, a data e a frase no pedido",
   "- Depois de enviar o pedido pelo WhatsApp, mande também a foto do casal na conversa",
   "- Aguarde a nossa confirmação \"OK, RECEBIDO\"",
   "Importante: envie todas as informações e a foto no momento do pedido para evitar atrasos na produção.",
   "## Prazo de fabricação",
   "Produto feito sob encomenda e personalizado especialmente para você. O prazo de fabricação é de 5 dias úteis, além do prazo de transporte.",
   "## Sobre o produto",
   "- Placa decorativa personalizada em MDF",
   "- Arte exclusiva com nomes, data e foto",
   "- Peça produzida sob encomenda"
  ],
  "cod": "COD20",
  "foto": "fotos/cod20_placa_foto_casal-geral.jpg",
  "fotosExtra": [
   "fotos/cod20_placa_foto_casal-f2.jpg",
   "fotos/cod20_placa_foto_casal-f3.jpg"
  ]
 },
 {
  "id": 61,
  "codigo": "cod21_porta_alianca_personalizado",
  "nome": "Porta Aliança MDF Branco Personalizado Gravado a Laser",
  "nomeCompleto": "COD21 - Porta Aliança MDF Branco Personalizado Gravado a Laser Casamento Nome dos Noivos Suporte Alianças",
  "categoria": "Casamento e festas",
  "personalizavel": true,
  "medidas": "20 cm de diâmetro",
  "persRotulo": "Nomes dos noivos e data",
  "persExemplo": "Ex.: Marcela e André, 03/08/24",
  "persPergunta": "Personalizar com nomes e data?",
  "descricao": [
   "Placa decorativa personalizada em MDF 20 cm – um toque especial para o seu momento. Perfeita para eternizar momentos únicos como casamentos, noivados, aniversários ou datas especiais. Com design delicado e gravação de alta precisão, traz um visual elegante e sofisticado.",
   "## Diferenciais",
   "- Personalização com nomes e data",
   "- Corte e gravação a laser de alta precisão",
   "- Acabamento fino e elegante",
   "- Design delicado e atemporal",
   "- Ideal para decoração ou presente especial",
   "## Especificações",
   "- Material: MDF de alta qualidade",
   "- Formato: redondo",
   "- Medida: 20 cm de diâmetro",
   "- Espessura: aproximadamente 3 mm",
   "- Cor: natural (pode variar conforme a iluminação)",
   "## Perfeito para",
   "- Decoração de casamento",
   "- Noivado e bodas",
   "- Presente personalizado",
   "- Decoração de ambientes e lembranças especiais",
   "Dica: combine com flores, suporte ou cavalete para uma apresentação ainda mais encantadora!"
  ],
  "cod": "COD21",
  "foto": "fotos/cod21_porta_alianca_personalizado-geral.jpg",
  "fotosExtra": [
   "fotos/cod21_porta_alianca_personalizado-f2.jpg",
   "fotos/cod21_porta_alianca_personalizado-f3.jpg"
  ]
 },
 {
  "id": 62,
  "codigo": "cod22_luminaria_basquete",
  "nome": "Luminária Painel LED Camisa de Basquete Personalizada 40cm",
  "nomeCompleto": "COD22 - Luminária Painel LED Personalizado Camisa Basquete Nome e Número - Decoração Quarto Infantil 40cm",
  "categoria": "Luminárias",
  "personalizavel": true,
  "medidas": "40 cm de altura",
  "persRotulo": "Nome e número da camisa",
  "persExemplo": "Ex.: Michael Jordan, número 1",
  "persPergunta": "Personalizar com nome e número?",
  "descricao": [
   "Dê um \"Slam Dunk\" na decoração do quarto do seu pequeno craque! Luminária de parede personalizada em formato de camisa de basquete, perfeita para crianças e jovens apaixonados por esporte. Traz um toque de exclusividade e iluminação aconchegante ao quarto, sala de jogos ou área gourmet.",
   "## Por que escolher esta luminária",
   "- Totalmente personalizável: você escolhe o nome e o número",
   "- Design exclusivo: corte a laser com a silhueta da camisa e o detalhe da mão com a bola",
   "- Efeito de luz indireta, que cria um ambiente acolhedor: ideal como luz noturna ou peça de destaque",
   "- Tamanho ideal: 40 cm de altura, para ganhar destaque na parede sem ocupar espaço excessivo",
   "## Ficha técnica",
   "- Material: MDF de alta qualidade com acabamento em preto fosco",
   "- Iluminação: LED integrado (econômico e durável)",
   "- Dimensões: 40 cm de altura (largura proporcional ao modelo)",
   "- Instalação: super simples, como pendurar um quadro",
   "Garanta já um presente inesquecível para quem vive e respira basquete!"
  ],
  "cod": "COD22",
  "foto": "fotos/cod22_luminaria_basquete-geral.jpg",
  "fotosExtra": [
   "fotos/cod22_luminaria_basquete-f2.jpg",
   "fotos/cod22_luminaria_basquete-f3.jpg"
  ]
 },
 {
  "id": 63,
  "codigo": "cod4_porta_retrato_formatura",
  "nome": "Porta-Retrato Formatura ABC Personalizado",
  "nomeCompleto": "COD4 - Porta-Retrato Formatura ABC Personalizado com Nome e Ano",
  "categoria": "Decoração infantil",
  "personalizavel": true,
  "medidas": null,
  "persRotulo": "Nome e ano",
  "persExemplo": "Ex.: Ana Luiza, 2025",
  "persPergunta": "Personalizar com nome e ano?",
  "cod": "COD4",
  "foto": "fotos/cod4_porta_retrato_formatura-geral.jpg",
  "variacoes": [
   {
    "n": 1,
    "nome": "Modelo Nome",
    "foto": "fotos/cod4_porta_retrato_formatura-v1.jpg"
   },
   {
    "n": 2,
    "nome": "Modelo Chapeu",
    "foto": "fotos/cod4_porta_retrato_formatura-v2.jpg"
   }
  ],
  "descricao": []
 },
 {
  "id": 64,
  "codigo": "cod35_santo_anjo_batismo",
  "nome": "Kit 10 Lembrancinhas Batismo Menina Santo Anjo MDF Branco 10cm",
  "nomeCompleto": "COD59 - Kit 10 Lembrancinhas Batismo Menina Santo Anjo MDF Branco 10cm Personalizada",
  "categoria": "Lembrancinhas",
  "personalizavel": true,
  "medidas": "10 cm de altura",
  "persRotulo": "Nome do batizado",
  "persExemplo": "Ex.: Eloá",
  "persPergunta": "Personalizar com o nome?",
  "descricao": [
   "Torne o batizado da sua menina ainda mais especial com uma lembrancinha delicada e cheia de significado! A peça tem o formato de menina rezando, acompanhada da oração do Santo Anjo, e é uma linda recordação para presentear familiares e convidados.",
   "## O kit contém",
   "- 10 unidades de lembrancinhas",
   "- Modelo: Menina Rezando",
   "- Altura: 10 cm",
   "- Material: MDF Branco",
   "- Oração: Santo Anjo",
   "## Perfeita para",
   "- Lembrancinha de batizado e batismo de menina",
   "- Primeira comunhão",
   "- Decoração da mesa",
   "- Presente para padrinhos e familiares",
   "## Importante",
   "- Produto confeccionado em MDF Branco; o kit contém 10 unidades.",
   "- Por ser produzido em MDF, podem existir pequenas variações naturais do material."
  ],
  "cod": "COD59",
  "foto": "fotos/cod35_santo_anjo_batismo-geral.jpg",
  "fotosExtra": [
   "fotos/cod35_santo_anjo_batismo-f2.jpg"
  ]
 },
 {
  "id": 65,
  "codigo": "cod36_cabide_divisoria_bebe",
  "nome": "Kit Cabide Divisória Bebê MDF 3mm – RN a 18 Meses",
  "nomeCompleto": "COD60 - Kit Cabide Divisória Bebê MDF 3mm Tamanho Roupinhas RN a 18 Meses",
  "categoria": "Maternidade",
  "personalizavel": false,
  "medidas": "8,5 x 17 cm cada peça",
  "descricao": [
   "Organize as roupinhas do seu bebê de forma prática, linda e delicada! O kit de cabides divisórias em MDF organiza o guarda-roupa infantil por tamanhos e facilita encontrar as roupinhas.",
   "## Opções de kit (escolha na variação)",
   "- Kit 6 peças: RN, 0 a 3, 3 a 6, 6 a 9, 9 a 12 e 12 a 18 meses",
   "- Kit 3 peças: 0 a 3, 3 a 6 e 12 a 18 meses",
   "## Tamanho de cada peça",
   "- Largura: 8,5 cm",
   "- Altura: 17 cm",
   "- Espessura: 3 mm",
   "- Material: MDF",
   "## Perfeito para",
   "- Organização do quarto do bebê e enxoval",
   "- Presente para chá de bebê",
   "- Decoração de guarda-roupa infantil",
   "## Atenção",
   "- Produto produzido em MDF 3mm.",
   "- As peças são enviadas conforme a opção de kit selecionada."
  ],
  "cod": "COD60",
  "foto": "fotos/cod36_cabide_divisoria_bebe-geral.jpg",
  "fotosExtra": [
   "fotos/cod36_cabide_divisoria_bebe-f2.jpg",
   "fotos/cod36_cabide_divisoria_bebe-f3.jpg"
  ],
  "variacoes": [
   {
    "n": 1,
    "nome": "KIT COM 6 PEÇAS",
    "foto": "fotos/cod36_cabide_divisoria_bebe-v1.jpg"
   },
   {
    "n": 2,
    "nome": "KIT COM 3 PEÇAS",
    "foto": "fotos/cod36_cabide_divisoria_bebe-v2.jpg"
   }
  ]
 },
 {
  "id": 66,
  "codigo": "cod37_placa_nuvem_porta",
  "nome": "Porta Maternidade Placa Nuvem Personalizada com Nome MDF",
  "nomeCompleto": "COD61 - Porta Maternidade Placa Nuvem Personalizada com Nome MDF Decoração Porta Quarto Infantil",
  "categoria": "Maternidade",
  "personalizavel": true,
  "medidas": "25 x 15 cm",
  "persRotulo": "Nome na placa",
  "persExemplo": "Ex.: Helena",
  "persPergunta": "Personalizar com nome?",
  "descricao": [
   "Deixe o cantinho do seu bebê ainda mais encantador e personalizado! A placa nuvem personalizada com nome é perfeita para decorar portas de quartos, paredes, maternidade, quarto infantil e espaços especiais.",
   "## Especificações",
   "- Largura: 25 cm",
   "- Altura: 15 cm (medida referente apenas à nuvem)",
   "- Material: MDF",
   "- Produto personalizado conforme o nome escolhido",
   "## Ideal para",
   "- Quarto de bebê e quarto infantil",
   "- Decoração de porta",
   "- Presente para nascimento, chá de bebê e aniversário",
   "## Atenção",
   "- Produto personalizado e produzido sob encomenda."
  ],
  "cod": "COD61",
  "foto": "fotos/cod37_placa_nuvem_porta-geral.jpg",
  "fotosExtra": [
   "fotos/cod37_placa_nuvem_porta-f2.jpg",
   "fotos/cod37_placa_nuvem_porta-f3.jpg"
  ]
 },
 {
  "id": 67,
  "codigo": "cod26_porta_celular",
  "nome": "Porta Celular Personalizado em MDF",
  "nomeCompleto": "COD26 - Porta Celular Personalizado em MDF – Corte e Cria",
  "categoria": "Quadros",
  "personalizavel": true,
  "medidas": "10 x 15 cm",
  "persRotulo": "Logotipo, nome ou frase",
  "persExemplo": "Ex.: Nome da empresa",
  "persPergunta": "Personalizar com logotipo, nome ou frase?",
  "descricao": [
   "Praticidade, funcionalidade e personalização em um só produto! O porta celular mantém seu smartphone apoiado com segurança no dia a dia, em mesas de trabalho, escritórios, estudos e ambientes domésticos.",
   "O grande diferencial é o rasgo na base, que permite conectar o carregador e usar o celular enquanto ele carrega, sem tirar o aparelho do suporte.",
   "## Características",
   "- Medidas: 10 cm de largura x 15 cm de altura",
   "- Produzido em MDF",
   "- Design compacto, moderno e funcional",
   "- Base com abertura para passagem do cabo do carregador",
   "- Personalizável com logotipo, nome, frase ou arte exclusiva",
   "## Ideal para",
   "- Brindes corporativos, empresas e escritórios",
   "- Eventos, presentes personalizados e uso pessoal"
  ],
  "cod": "COD26",
  "foto": "fotos/cod26_porta_celular-geral.jpg",
  "fotosExtra": [
   "fotos/cod26_porta_celular-f2.jpg"
  ]
 },
 {
  "id": 68,
  "codigo": "cod27_porta_lapis",
  "nome": "Porta-Lápis Personalizado em MDF",
  "nomeCompleto": "COD27 - Porta-Lápis Personalizado em MDF – Corte e Cria",
  "categoria": "Quadros",
  "personalizavel": true,
  "medidas": "8 x 8 x 8 cm (referência)",
  "persRotulo": "Logotipo, nome ou frase",
  "persExemplo": "Ex.: Nome da empresa",
  "persPergunta": "Personalizar com logotipo, nome ou frase?",
  "descricao": [
   "Organização, praticidade e personalidade para deixar qualquer ambiente mais bonito! Perfeito para organizar canetas, lápis, marcadores e acessórios de escritório, com design moderno e acabamento elegante.",
   "## Características",
   "- Material: MDF de qualidade",
   "- Modelo compacto e funcional",
   "- Medidas de referência: 8 x 8 x 8 cm (podem variar conforme o modelo)",
   "- Personalização com logotipo, nome ou identidade visual",
   "## Ideal para",
   "- Escritórios, empresas, escolas e home office",
   "- Brindes corporativos, eventos e presentes personalizados"
  ],
  "cod": "COD27",
  "foto": "fotos/cod27_porta_lapis-geral.jpg"
 },
 {
  "id": 69,
  "codigo": "cod28_chaveiros",
  "nome": "Chaveiros Personalizados em MDF",
  "nomeCompleto": "COD28 - Chaveiros Personalizados em MDF – Corte e Cria",
  "categoria": "Lembrancinhas",
  "personalizavel": true,
  "medidas": null,
  "persRotulo": "Logotipo, nome ou frase",
  "persExemplo": "Ex.: Nome da empresa",
  "persPergunta": "Personalizar com logotipo, nome ou frase?",
  "descricao": [
   "Pequenos detalhes, grandes significados! Chaveiros em MDF para divulgar sua marca, presentear pessoas especiais ou criar lembranças exclusivas, com acabamento caprichado e diferentes formatos e estilos.",
   "## Características",
   "- Material: MDF",
   "- Diferentes formatos e modelos",
   "- Personalização com logotipo, nomes, frases ou imagens",
   "- Argola metálica para uso como chaveiro",
   "- Leves, práticos e versáteis",
   "## Ideal para",
   "- Brindes corporativos e divulgação de empresas",
   "- Lembrancinhas de eventos, aniversários e casamentos",
   "- Datas comemorativas e presentes personalizados"
  ],
  "cod": "COD28",
  "foto": "fotos/cod28_chaveiros-geral.jpg"
 },
 {
  "id": 70,
  "codigo": "cod29_letreiro_cha_casa_nova",
  "nome": "Letreiro Chá de Casa Nova em MDF",
  "nomeCompleto": "COD29 - Letreiro Chá de Casa Nova em MDF – Decoração de Festa",
  "categoria": "Placas e frases",
  "personalizavel": false,
  "medidas": null,
  "descricao": [
   "Letreiro \"Chá de Casa Nova\" recortado em MDF, perfeito para decorar a mesa do bolo, o painel ou a parede da festa.",
   "## Tamanhos (escolha na variação)",
   "- 30 x 14 cm",
   "- 50 x 24 cm",
   "- 60 x 28 cm",
   "- Material: MDF"
  ],
  "cod": "COD29",
  "foto": "fotos/cod29_letreiro_cha_casa_nova-geral.jpg",
  "variacoes": [
   {
    "n": 1,
    "nome": "30 x 14 cm"
   },
   {
    "n": 2,
    "nome": "50 x 24 cm"
   },
   {
    "n": 3,
    "nome": "60 x 28 cm"
   }
  ]
 },
 {
  "id": 71,
  "codigo": "cod30_expositor_joias",
  "nome": "Expositor de Joias em MDF",
  "nomeCompleto": "COD30 - Expositor de Joias em MDF – Busto para Colares, Brincos e Bijuterias",
  "categoria": "Prateleiras",
  "personalizavel": false,
  "medidas": null,
  "descricao": [
   "Expositor em MDF em formato de busto, ideal para exibir colares, brincos e bijuterias com elegância em lojas, feiras e vitrines.",
   "## Características",
   "- Material: MDF",
   "- Base estável",
   "- Valoriza a apresentação das peças"
  ],
  "cod": "COD30",
  "foto": "fotos/cod30_expositor_joias-geral.jpg",
  "fotosExtra": [
   "fotos/cod30_expositor_joias-f2.jpg"
  ]
 },
 {
  "id": 72,
  "codigo": "cod31_placa_gnomo_natal",
  "nome": "Placa Decorativa Gnomo Feliz Natal",
  "nomeCompleto": "COD31 - Placa Decorativa Redonda Gnomo Feliz Natal em MDF",
  "categoria": "Placas e frases",
  "personalizavel": false,
  "medidas": null,
  "descricao": [
   "Placa redonda decorativa em MDF com estampa de gnomo e a mensagem \"Feliz Natal\". Vem com cordão para pendurar e deixa a porta ou a parede da sua casa com clima natalino.",
   "## Características",
   "- Material: MDF",
   "- Formato redondo com cordão para pendurar",
   "- Estampa colorida"
  ],
  "cod": "COD31",
  "foto": "fotos/cod31_placa_gnomo_natal-geral.jpg",
  "fotosExtra": [
   "fotos/cod31_placa_gnomo_natal-f2.jpg"
  ]
 },
 {
  "id": 73,
  "codigo": "cod32_presepio_mdf",
  "nome": "Presépio de Natal em MDF",
  "nomeCompleto": "COD32 - Presépio de Natal em MDF – Sagrada Família com Estrela",
  "categoria": "Esculturas",
  "personalizavel": false,
  "medidas": null,
  "descricao": [
   "Presépio em MDF com a Sagrada Família sob a estrela, para enfeitar a mesa, o aparador ou a árvore na época do Natal.",
   "## Características",
   "- Material: MDF cru, pronto para decorar",
   "- Peças encaixáveis"
  ],
  "cod": "COD32",
  "foto": "fotos/cod32_presepio_mdf-geral.jpg",
  "fotosExtra": [
   "fotos/cod32_presepio_mdf-f2.jpg"
  ]
 },
 {
  "id": 74,
  "codigo": "cod33_luminaria_castelo",
  "nome": "Luminária Castelo com Nome em MDF e LED",
  "nomeCompleto": "COD33 - Luminária Painel Castelo Personalizada com Nome MDF e LED – Quarto Infantil",
  "categoria": "Luminárias",
  "personalizavel": true,
  "medidas": null,
  "persRotulo": "Nome na luminária",
  "persExemplo": "Ex.: Maria Luisa",
  "persPergunta": "Personalizar com nome?",
  "descricao": [
   "Luminária painel em formato de castelo com o nome da criança, com luz LED que cria um ambiente acolhedor. Ótima para quarto infantil, como luz noturna ou peça de destaque na parede.",
   "## Características",
   "- Material: MDF",
   "- Iluminação: LED",
   "- Personalizada com o nome escolhido",
   "- Instalação simples, como pendurar um quadro"
  ],
  "cod": "COD33",
  "foto": "fotos/cod33_luminaria_castelo-geral.jpg",
  "fotosExtra": [
   "fotos/cod33_luminaria_castelo-f2.jpg"
  ]
 },
 {
  "id": 75,
  "codigo": "cod34_placa_nuvem_redonda",
  "nome": "Placa Redonda Nuvem Personalizada com Nome",
  "nomeCompleto": "COD34 - Placa Redonda Nuvem Personalizada com Nome – Porta Maternidade e Quarto Infantil",
  "categoria": "Maternidade",
  "personalizavel": true,
  "medidas": null,
  "persRotulo": "Nome na placa",
  "persExemplo": "Ex.: Manuela",
  "persPergunta": "Personalizar com nome?",
  "descricao": [
   "Placa redonda com nuvem e nome personalizado, perfeita para a porta da maternidade e para decorar o quarto do bebê.",
   "## Opções (escolha na variação)",
   "- Impresso na arte",
   "- Em alto relevo",
   "- Personalizada com o nome escolhido"
  ],
  "cod": "COD34",
  "foto": "fotos/cod34_placa_nuvem_redonda-geral.jpg",
  "variacoes": [
   {
    "n": 1,
    "nome": "IMPRESSO NA ARTE",
    "foto": "fotos/cod34_placa_nuvem_redonda-v1.jpg"
   },
   {
    "n": 2,
    "nome": "EM ALTO RELEVO",
    "foto": "fotos/cod34_placa_nuvem_redonda-v2.jpg"
   },
   {
    "n": 3,
    "nome": "IMPRESSO NA ARTE – Modelo 2",
    "foto": "fotos/cod34_placa_nuvem_redonda-v3.jpg"
   }
  ]
 },
 {
  "id": 76,
  "codigo": "cod35_placa_astronauta",
  "nome": "Placa Decorativa Astronauta Personalizada com Nome MDF",
  "nomeCompleto": "COD35 - Placa Decorativa Personalizada Astronauta Espaço MDF – Nome Personalizado | Decoração Infantil",
  "categoria": "Maternidade",
  "personalizavel": true,
  "medidas": "20 cm",
  "persRotulo": "Nome na placa",
  "persExemplo": "Ex.: Arthur",
  "persPergunta": "Personalizar com o nome da criança?",
  "descricao": [
   "Transforme o quarto do seu pequeno explorador em uma aventura espacial! A placa decorativa personalizada de astronauta deixa o ambiente alegre, acolhedor e cheio de personalidade, com o nome da criança em destaque.",
   "## Características",
   "- Material: MDF laminado de alta qualidade",
   "- Tema: astronauta e espaço",
   "- Personalizada com o nome da criança",
   "- Dimensões: 20 cm",
   "- Acabamento de alta qualidade",
   "## Ideal para",
   "- Portas de quartos infantis",
   "- Maternidade e quarto de bebê",
   "- Brinquedotecas e cantinhos temáticos",
   "- Decoração de festas e ensaios fotográficos",
   "- Presente personalizado",
   "## Conteúdo da embalagem",
   "- 01 placa decorativa astronauta personalizada",
   "- Fita dupla face (nos itens que necessitam)",
   "- Embalagem reforçada para transporte seguro"
  ],
  "cod": "COD35",
  "foto": "fotos/cod35_placa_astronauta-geral.jpg",
  "variacoes": [
   {
    "n": 1,
    "nome": "FEMININO",
    "foto": "fotos/cod35_placa_astronauta-v1.jpg"
   },
   {
    "n": 2,
    "nome": "MASCULINO",
    "foto": "fotos/cod35_placa_astronauta-v2.jpg"
   }
  ]
 },
 {
  "id": 77,
  "codigo": "cod36_luminaria_nuvem_astronauta",
  "nome": "Luminária Nuvem Astronauta com Nome em MDF e LED",
  "nomeCompleto": "COD36 - Luminária Nuvem Astronauta com Nome Personalizado em MDF e LED – Quarto Infantil",
  "categoria": "Luminárias",
  "personalizavel": true,
  "medidas": null,
  "persRotulo": "Nome na luminária",
  "persExemplo": "Ex.: Anthony",
  "persPergunta": "Personalizar com o nome da criança?",
  "descricao": [
   "Luminária em formato de nuvem com astronauta e o nome da criança em destaque, com luz LED que cria um ambiente acolhedor no quarto infantil.",
   "## Características",
   "- Material: MDF",
   "- Iluminação: LED",
   "- Tema: nuvem e astronauta",
   "- Personalizada com o nome escolhido",
   "## Ideal para",
   "- Quarto de bebê e quarto infantil",
   "- Luz noturna e decoração de parede",
   "- Presente personalizado"
  ],
  "cod": "COD36",
  "foto": "fotos/cod36_luminaria_nuvem_astronauta-geral.jpg"
 },
 {
  "id": 78,
  "codigo": "cod37_kit_prateleiras_borboleta",
  "nome": "Kit 3 Prateleiras Borboleta em MDF",
  "nomeCompleto": "COD37 - Kit 3 Prateleiras Borboleta em MDF – Decoração Quarto Infantil",
  "categoria": "Prateleiras",
  "personalizavel": false,
  "medidas": "Cada borboleta: 35 x 35 cm",
  "descricao": [
   "Kit com 3 prateleiras em formato de borboleta, para organizar e decorar o quarto infantil com delicadeza.",
   "## Medidas",
   "- Cada borboleta: 35 x 35 cm",
   "- Base da prateleira: 22 cm x 10 cm de profundidade",
   "- Material: MDF",
   "## Ideal para",
   "- Quarto de bebê e quarto infantil",
   "- Exibir bonecas, bichinhos e lembranças"
  ],
  "cod": "COD37",
  "foto": "fotos/cod37_kit_prateleiras_borboleta-geral.jpg",
  "fotosExtra": [
   "fotos/cod37_kit_prateleiras_borboleta-f2.jpg",
   "fotos/cod37_kit_prateleiras_borboleta-f3.jpg"
  ]
 },
 {
  "id": 79,
  "codigo": "cod38_quadros_barbearia",
  "nome": "Kit 3 Quadros Barbearia Barber Shop em MDF Vazado",
  "nomeCompleto": "COD38 - Kit 3 Quadros Decorativos Barbearia Barber Shop em MDF Vazado",
  "categoria": "Quadros",
  "personalizavel": false,
  "medidas": null,
  "descricao": [
   "Kit com 3 quadros vazados em MDF com tema de barbearia: tesoura e pente, rosto com barba e óculos, e máquina de cortar cabelo.",
   "## Características",
   "- 3 quadros temáticos",
   "- Material: MDF vazado, acabamento preto",
   "## Ideal para",
   "- Barbearias e salões",
   "- Decoração de ambientes masculinos"
  ],
  "cod": "COD38",
  "foto": "fotos/cod38_quadros_barbearia-geral.jpg",
  "fotosExtra": [
   "fotos/cod38_quadros_barbearia-f2.jpg",
   "fotos/cod38_quadros_barbearia-f3.jpg",
   "fotos/cod38_quadros_barbearia-f4.jpg"
  ]
 },
 {
  "id": 80,
  "codigo": "cod39_marcos_mesversario",
  "nome": "Kit 12 Marcos de Mesversário em MDF",
  "nomeCompleto": "COD39 - Kit com 12 Marcos de Mesversário Bebê em MDF – Números e Palavras em Alto Relevo",
  "categoria": "Maternidade",
  "personalizavel": false,
  "medidas": null,
  "descricao": [
   "Kit com 12 placas redondas de mesversário, de 1 a 12 meses, com números e palavras em alto relevo, para registrar o crescimento do bebê nas fotos.",
   "## Características",
   "- 12 peças (1 a 12 meses)",
   "- Números e palavras em alto relevo",
   "- Material: MDF",
   "## Ideal para",
   "- Fotos de mesversário",
   "- Presente para mamães e chá de bebê"
  ],
  "cod": "COD39",
  "foto": "fotos/cod39_marcos_mesversario-geral.jpg",
  "fotosExtra": [
   "fotos/cod39_marcos_mesversario-f2.jpg"
  ]
 },
 {
  "id": 81,
  "codigo": "cod40_quadros_led_bichinhos",
  "nome": "Kit 3 Quadros Nicho com LED Bichinhos na Banheira",
  "nomeCompleto": "COD40 - Kit 3 Quadros Nicho com LED – Leão, Girafa e Elefante na Banheira – Quarto Infantil",
  "categoria": "Luminárias",
  "personalizavel": false,
  "medidas": "Conjunto: 50 cm de largura x 17 cm de altura",
  "descricao": [
   "Kit com 3 quadros em formato de nicho com luz de LED, com leão, girafa e elefante em banheirinhas, para dar um clima aconchegante ao quarto infantil.",
   "## Características",
   "- 3 quadros: leão, girafa e elefante",
   "- Iluminação: LED",
   "- Medida do conjunto: 50 cm de largura x 17 cm de altura",
   "- Material: MDF",
   "## Ideal para",
   "- Quarto de bebê e quarto infantil",
   "- Decoração de parede e presente"
  ],
  "cod": "COD40",
  "foto": "fotos/cod40_quadros_led_bichinhos-geral.jpg",
  "fotosExtra": [
   "fotos/cod40_quadros_led_bichinhos-f2.jpg",
   "fotos/cod40_quadros_led_bichinhos-f3.jpg",
   "fotos/cod40_quadros_led_bichinhos-f4.jpg"
  ]
 },
 {
  "id": 82,
  "codigo": "cod41_frase_proverbios",
  "nome": "Frase de Parede Provérbios 16:3 em MDF",
  "nomeCompleto": "COD41 - Frase de Parede Provérbios 16:3 \"Consagre ao Senhor tudo o que fazes\" em MDF",
  "categoria": "Placas e frases",
  "personalizavel": false,
  "medidas": null,
  "descricao": [
   "Frase de parede em MDF com o versículo \"Consagre ao Senhor tudo o que fazes e os seus planos serão bem-sucedidos\" (Provérbios 16:3), com um coração geométrico acima do texto.",
   "## Ideal para",
   "- Escritórios, consultórios e salões",
   "- Sala, quarto e ambientes religiosos",
   "- Presente"
  ],
  "cod": "COD41",
  "foto": "fotos/cod41_frase_proverbios-geral.jpg",
  "fotosExtra": [
   "fotos/cod41_frase_proverbios-f2.jpg",
   "fotos/cod41_frase_proverbios-f3.jpg"
  ]
 },
 {
  "id": 83,
  "codigo": "cod42_caixa_frase",
  "nome": "Caixa de MDF com Frase na Tampa",
  "nomeCompleto": "COD42 - Caixa de MDF com Tampa e Frase Gravada – Presente Personalizado",
  "categoria": "Lembrancinhas",
  "personalizavel": false,
  "medidas": null,
  "descricao": [
   "Caixa de MDF com tampa e frase gravada, em acabamento cru, com cantos lixados e pronta para pintar ou decorar. Ótima para presentear.",
   "## Opções de frase (escolha na variação)",
   "- Eu te amo, mas…",
   "- Eu te amo do tamanho…",
   "- Rep Bardei",
   "## Características",
   "- Material: MDF de alta qualidade",
   "- Cantos tupiados e lixados",
   "- Fácil de pintar"
  ],
  "cod": "COD42",
  "foto": "fotos/cod42_caixa_frase-geral.jpg",
  "fotosExtra": [
   "fotos/cod42_caixa_frase-f2.jpg",
   "fotos/cod42_caixa_frase-f3.jpg"
  ],
  "variacoes": [
   {
    "n": 1,
    "nome": "EU TE AMO, MAS",
    "foto": "fotos/cod42_caixa_frase-v1.jpg"
   },
   {
    "n": 2,
    "nome": "EU TE AMO DO TAMANHO",
    "foto": "fotos/cod42_caixa_frase-v2.jpg"
   },
   {
    "n": 3,
    "nome": "REP BARDEI",
    "foto": "fotos/cod42_caixa_frase-v3.jpg"
   }
  ]
 },
 {
  "id": 84,
  "codigo": "cod44_porta_alianca_coracao",
  "nome": "Porta-Alianças Coração Personalizado em MDF",
  "nomeCompleto": "COD44 - Porta-Alianças Personalizado em Formato de Coração – MDF 3 mm",
  "categoria": "Casamento e festas",
  "personalizavel": true,
  "medidas": "16 cm de altura x 17 cm de largura",
  "persRotulo": "Nomes e data",
  "persExemplo": "Ex.: L & D – 25/07/2026",
  "persPergunta": "Personalizar com nomes e data?",
  "descricao": [
   "Porta-alianças em formato de coração, personalizado com as iniciais do casal e a data, para apresentar as alianças na cerimônia.",
   "## Características",
   "- Material: MDF com 3 mm de espessura",
   "- Acabamento frontal: face branca",
   "- Acabamento traseiro: verso cru",
   "- Altura aproximada: 16 cm",
   "- Largura aproximada: 17 cm",
   "## Atenção",
   "- As alianças e demais acessórios decorativos não acompanham o produto."
  ],
  "cod": "COD44",
  "foto": "fotos/cod44_porta_alianca_coracao-geral.jpg",
  "fotosExtra": [
   "fotos/cod44_porta_alianca_coracao-f2.jpg",
   "fotos/cod44_porta_alianca_coracao-f3.jpg"
  ]
 },
 {
  "id": 85,
  "codigo": "cod45_placa_osso_save_date",
  "nome": "Placa Osso Pet Mamãe e Papai Vão se Casar",
  "nomeCompleto": "COD45 - Placa em Formato de Osso para Pet – \"Mamãe e Papai vão se casar!\" – Save the Date",
  "categoria": "Casamento e festas",
  "personalizavel": true,
  "medidas": null,
  "persRotulo": "Frase na placa",
  "persExemplo": "Ex.: Mamãe e Papai vão se casar!",
  "persPergunta": "Personalizar a frase?",
  "descricao": [
   "Placa em formato de osso com a frase \"Mamãe e Papai vão se casar!\", para o pet participar do anúncio de casamento e das fotos de save the date.",
   "## Características",
   "- Formato de osso com furos para fita ou cordão",
   "- Material: MDF"
  ],
  "cod": "COD45",
  "foto": "fotos/cod45_placa_osso_save_date-geral.jpg"
 },
 {
  "id": 86,
  "codigo": "cod46_arvore_mandamentos",
  "nome": "Árvore 10 Mandamentos do Lar em MDF",
  "nomeCompleto": "COD46 - Árvore 10 Mandamentos Do Lar Em Mdf – Lembrancinhas",
  "categoria": "Lembrancinhas",
  "personalizavel": false,
  "medidas": "Altura: 15 cm · Comprimento: 17 cm",
  "descricao": [
   "Deixe sua decoração ainda mais especial com a Árvore Decorativa dos 10 Mandamentos do Lar, produzida em MDF com acabamento em corte a laser. Elegante, significativa e com ótimo custo-benefício.",
   "## Ideal para",
   "- Brindes corporativos",
   "- Lembrancinhas de eventos (casamentos, cultos, datas especiais)",
   "- Presentes criativos",
   "- Decoração de lares, escritórios ou espaços religiosos",
   "## Dimensões",
   "- Altura: 15 cm",
   "- Comprimento: 17 cm",
   "## Envio",
   "- O produto é enviado desmontado, garantindo maior segurança no transporte."
  ],
  "cod": "COD46",
  "foto": "fotos/cod46_arvore_mandamentos-geral.jpg",
  "fotosExtra": [
   "fotos/cod46_arvore_mandamentos-f2.jpg"
  ],
  "variacoes": [
   {
    "n": 1,
    "nome": "5 UNIDADES"
   },
   {
    "n": 2,
    "nome": "10 UNIDADES"
   },
   {
    "n": 3,
    "nome": "15 UNIDADES"
   }
  ]
 },
 {
  "id": 87,
  "codigo": "cod47_quadros_basquete",
  "nome": "Kit 3 Quadros Basquete em MDF Vazado",
  "nomeCompleto": "COD47 - Kit 3 Quadros Decorativos Basquete MDF Vazado Decoração Quarto Infantil Sala Esporte Parede",
  "categoria": "Quadros",
  "personalizavel": false,
  "medidas": "Quadros montados: 60 cm de largura x 20 cm de altura",
  "descricao": [
   "Leve a paixão pelo basquete para a decoração com este kit de 3 quadros em MDF preto, com design moderno e recortes precisos para compor ambientes com personalidade e estilo esportivo.",
   "## Características",
   "- Design exclusivo: silhuetas de jogador, bola e ação em quadros temáticos",
   "- Material: MDF 3 mm com corte a laser (MDF Pinus ecológico)",
   "- Quadros montados: 60 cm de largura x 20 cm de altura",
   "- Peso: 500 g",
   "- Fita dupla face de alta fixação e qualidade",
   "- Tinta de alto contraste e sem cheiro",
   "## Instalação",
   "- Pode ser fixado com fita dupla face ou pendurado com pregos (não inclusos)",
   "## Ideal para",
   "- Quartos, salas, áreas de lazer, academias, escritórios ou estúdios esportivos"
  ],
  "cod": "COD47",
  "foto": "fotos/cod47_quadros_basquete-geral.jpg",
  "fotosExtra": [
   "fotos/cod47_quadros_basquete-f2.jpg",
   "fotos/cod47_quadros_basquete-f3.jpg",
   "fotos/cod47_quadros_basquete-f4.jpg"
  ],
  "variacoes": [
   {
    "n": 1,
    "nome": "20 X 20 CADA"
   },
   {
    "n": 2,
    "nome": "30 X 30 CADA"
   },
   {
    "n": 3,
    "nome": "40 X 40 CADA"
   }
  ]
 },
 {
  "id": 88,
  "codigo": "cod48_bandeja_nuvem_higiene",
  "nome": "Bandeja Decorativa Nuvem para Kit Higiene de Bebê",
  "nomeCompleto": "COD48 - Bandeja Decorativa Nuvem MDF para Kit Higiene de Bebê – Decoração Quarto",
  "categoria": "Maternidade",
  "personalizavel": false,
  "medidas": "35 x 24 cm",
  "descricao": [
   "Deixe o cantinho do bebê ainda mais encantador e organizado! A bandeja em formato de nuvem é perfeita para compor o kit higiene, decorar o quarto e manter os itens essenciais sempre à mão.",
   "## Destaques",
   "- Formato delicado de nuvem",
   "- Ideal para kit higiene e decoração do quarto do bebê",
   "- Perfeita para organizar fraldas, pomadas, algodão e outros acessórios",
   "- Material resistente e de ótima qualidade",
   "- Design moderno e delicado",
   "## Medidas",
   "- Comprimento: 35 cm",
   "- Largura: 24 cm",
   "## Observação",
   "- As bandejas são pintadas somente na parte de cima e laterais. As cores podem sofrer pequenas variações por lote de tinta e por serem artesanais."
  ],
  "cod": "COD48",
  "foto": "fotos/cod48_bandeja_nuvem_higiene-geral.jpg",
  "fotosExtra": [
   "fotos/cod48_bandeja_nuvem_higiene-f2.jpg",
   "fotos/cod48_bandeja_nuvem_higiene-f3.jpg",
   "fotos/cod48_bandeja_nuvem_higiene-f4.jpg"
  ]
 },
 {
  "id": 89,
  "codigo": "cod49_mini_bandeja_dia_dos_pais",
  "nome": "Kit 10 Mini Bandejas Cesta 20x15 MDF Dia dos Pais",
  "nomeCompleto": "COD49 - Kit 10 Mini Bandejas Cesta 20x15 cm em MDF – Dia dos Pais, Lembrancinha e Presente",
  "categoria": "Lembrancinhas",
  "personalizavel": false,
  "medidas": "20 x 15 cm",
  "descricao": [
   "Dê ao papai um presente com cara de carinho! Este conjunto reúne 10 mini cestas em MDF 20x15 cm, com estilo rústico que deixa qualquer lembrancinha mais bonita e marcante. Ótima escolha para montar kits masculinos e brindes de Dia dos Pais.",
   "## Detalhes do produto",
   "- Tamanho útil: 20 cm de comprimento por 15 cm de largura",
   "- Material: MDF cru natural cortado a laser com precisão",
   "- Acabamento limpo, sem rebarbas, com visual rústico e elegante",
   "## Conteúdo do kit",
   "- 10 mini bandejas (20x15 cm)",
   "- Brinde: 1 tubo de cola para fixar as peças",
   "## Use para acomodar",
   "- Relógios, carteiras, chaveiros e perfumes pequenos",
   "- Itens de barbear e produtos de cuidado pessoal",
   "- Bombons, trufas e mini bebidas",
   "- Lembrancinhas corporativas no tema paterno",
   "## Envio e montagem",
   "- As bandejas são enviadas desmontadas, para o frete ficar mais barato e evitar quebras.",
   "- A montagem é rápida, por sistema de encaixe, usando a cola que acompanha o kit."
  ],
  "cod": "COD49",
  "foto": "fotos/cod49_mini_bandeja_dia_dos_pais-geral.jpg",
  "variacoes": [
   {
    "n": 1,
    "nome": "GOOGLE PRA QUÊ? MEU PAI SABE TUDO!",
    "foto": "fotos/cod49_mini_bandeja_dia_dos_pais-v1.jpg"
   },
   {
    "n": 2,
    "nome": "EU TE AMO, PAI!",
    "foto": "fotos/cod49_mini_bandeja_dia_dos_pais-v2.jpg"
   },
   {
    "n": 3,
    "nome": "SUPER PAI",
    "foto": "fotos/cod49_mini_bandeja_dia_dos_pais-v3.jpg"
   },
   {
    "n": 4,
    "nome": "VOCÊ É O MELHOR PAI DO MUNDO",
    "foto": "fotos/cod49_mini_bandeja_dia_dos_pais-v4.jpg"
   },
   {
    "n": 5,
    "nome": "FELIZ DIA DOS PAIS",
    "foto": "fotos/cod49_mini_bandeja_dia_dos_pais-v5.jpg"
   },
   {
    "n": 6,
    "nome": "ALEATÓRIA (MIX DAS FRASES)",
    "foto": "fotos/cod49_mini_bandeja_dia_dos_pais-v6.jpg"
   }
  ]
 },
 {
  "id": 90,
  "codigo": "cod50_kit_festa_futebol",
  "nome": "Kit Festa Futebol em MDF Laminado – 5 Peças para Mesa",
  "nomeCompleto": "COD50 - Kit Festa Futebol em MDF Laminado – 5 Peças para Decoração de Mesa",
  "categoria": "Decoração infantil",
  "personalizavel": false,
  "medidas": "5 peças (camisa 22x22 cm)",
  "descricao": [
   "Transforme a festa em um verdadeiro estádio! Kit decorativo em MDF com os elementos clássicos do futebol, para deixar a mesa principal mais bonita, organizada e cheia de personalidade.",
   "## Principais benefícios",
   "- Decoração temática completa para festas de futebol",
   "- Ideal para aniversários infantis e comemorações esportivas",
   "- Acabamento em MDF laminado de alta qualidade",
   "- Produto leve, resistente e fácil de montar",
   "- Perfeito para fotos da decoração",
   "## Características técnicas",
   "- Material: MDF laminado",
   "- Tema: futebol",
   "- Cor: MDF natural",
   "- Quantidade: 5 peças",
   "## Medidas aproximadas",
   "- Camisa: 22 x 22 cm",
   "- Chuteira: 17 x 8 cm",
   "- Bola de futebol: 17 x 18 cm",
   "- Palavra GOOL: 22 x 8 cm",
   "- Jogador: 14 x 22 cm",
   "## Conteúdo da embalagem",
   "- 01 camisa de futebol",
   "- 01 chuteira",
   "- 01 palavra GOOL",
   "- 01 bola de futebol",
   "- 01 jogador",
   "- Bases de encaixe para todas as peças",
   "## Envio",
   "- Enviado desmontado para melhor transporte."
  ],
  "cod": "COD50",
  "foto": "fotos/cod50_kit_festa_futebol-geral.jpg",
  "fotosExtra": [
   "fotos/cod50_kit_festa_futebol-f2.jpg"
  ]
 },
 {
  "id": 91,
  "codigo": "cod51_kit_16_moldes_estencil",
  "nome": "Kit 16 Moldes Estêncil em MDF 3mm com Caixa",
  "nomeCompleto": "COD51 - Kit 16 Moldes Estêncil Placas em MDF 3mm Simétricos Estrela Triângulo com Caixa",
  "categoria": "Decoração infantil",
  "personalizavel": false,
  "medidas": "Grande 28 x 14 cm · Pequeno 14 x 14 cm",
  "descricao": [
   "Kit com 16 moldes de desenhos simétricos diversos, conforme as imagens, acompanha caixa para guardar.",
   "## Medidas (MDF 3 mm)",
   "- Grande: 28 cm x 14 cm",
   "- Pequeno: 14 cm x 14 cm",
   "## Como usar",
   "- Pode ser usado com tintas, lápis de cor e canetinhas",
   "- Ideal para artesanato, atividades para crianças, decorações personalizadas, eventos e lembrancinhas"
  ],
  "cod": "COD51",
  "foto": "fotos/cod51_kit_16_moldes_estencil-geral.jpg",
  "fotosExtra": [
   "fotos/cod51_kit_16_moldes_estencil-f2.jpg",
   "fotos/cod51_kit_16_moldes_estencil-f3.jpg",
   "fotos/cod51_kit_16_moldes_estencil-f4.jpg"
  ]
 },
 {
  "id": 92,
  "codigo": "cod52_enfeite_mesa_trator",
  "nome": "Kit 20 Enfeites de Mesa Trator Personalizado – Tema Fazendinha",
  "nomeCompleto": "COD52 - Kit 20 Enfeites de Mesa Trator Personalizado em MDF Laminado – Tema Fazendinha",
  "categoria": "Decoração infantil",
  "personalizavel": true,
  "medidas": "12 cm de altura x 17 cm de largura",
  "persRotulo": "Nome no enfeite",
  "persExemplo": "Ex.: Pedro",
  "persPergunta": "Personalizar com o nome?",
  "descricao": [
   "Deixe sua festa Fazendinha ainda mais encantadora! Kit com 20 enfeites de mesa em formato de trator, com o nome escolhido, em MDF laminado com toque rústico e delicado.",
   "## Principais benefícios",
   "- Personalização com o nome desejado",
   "- Tema Fazendinha que encanta crianças e adultos",
   "- MDF laminado resistente e com ótimo acabamento",
   "- Ideal para mesa principal, doces e lembranças",
   "- Fácil montagem e utilização",
   "## Características técnicas",
   "- Altura: 12 cm",
   "- Largura: 17 cm",
   "- Material: MDF laminado",
   "- Quantidade: kit com 20 unidades",
   "## Ideal para",
   "- Aniversários, chá de bebê e mesversários",
   "- Festas Fazendinha e Trator",
   "- Decoradores e organizadores de eventos"
  ],
  "cod": "COD52",
  "foto": "fotos/cod52_enfeite_mesa_trator-geral.jpg",
  "fotosExtra": [
   "fotos/cod52_enfeite_mesa_trator-f2.jpg"
  ]
 },
 {
  "id": 93,
  "codigo": "cod53_kit_3_plaquinhas_biblicas",
  "nome": "Kit 3 Plaquinhas Decorativas Frases Bíblicas Cristãs com Cordinha",
  "nomeCompleto": "COD53 - Kit 3 Plaquinhas Decorativas MDF Frases Bíblicas Cristãs – Decoração de Parede com Cordinha",
  "categoria": "Placas e frases",
  "personalizavel": false,
  "medidas": "Cada plaquinha: 25 x 10 cm · Montado: 42 x 25 cm",
  "descricao": [
   "Leve a Palavra de Deus e paz para o seu lar com elegância! Kit com 3 plaquinhas decorativas cristãs, delicadas e cheias de significado, para renovar a decoração e manter as bênçãos sempre presentes.",
   "## Escolha a sua mensagem de fé",
   "- Várias opções de versículos e frases cristãs, direto nas variações",
   "## Especificações técnicas",
   "- Material: MDF de alta resistência com 3 mm de espessura",
   "- Acabamento: corte a laser de alta precisão, bordas limpas e estampa adesiva de alta definição",
   "- As peças já vão unidas por corda de sisal de 6 mm, prontas para pendurar",
   "- Não acompanha o gancho de parede",
   "## Medidas",
   "- Cada plaquinha: 25 cm de comprimento x 10 cm de altura",
   "- Espaçamento entre as peças: aprox. 2 cm",
   "- Medida total montada (com a corda): 42 cm de altura x 25 cm de largura",
   "## Onde usar",
   "- Salas, quartos, hall de entrada, corredores ou cantinhos de oração",
   "- Presente para amigos, família e chá de casa nova"
  ],
  "cod": "COD53",
  "foto": "fotos/cod53_kit_3_plaquinhas_biblicas-geral.jpg",
  "fotosExtra": [
   "fotos/cod53_kit_3_plaquinhas_biblicas-f2.jpg",
   "fotos/cod53_kit_3_plaquinhas_biblicas-f3.jpg"
  ],
  "variacoes": [
   {
    "n": 1,
    "nome": "O SENHOR É MEU PASTOR – SALMO 23",
    "foto": "fotos/cod53_kit_3_plaquinhas_biblicas-v1.jpg"
   },
   {
    "n": 2,
    "nome": "A FÉ MOVE MONTANHAS – MATEUS 17:20",
    "foto": "fotos/cod53_kit_3_plaquinhas_biblicas-v2.jpg"
   },
   {
    "n": 3,
    "nome": "QUEM PLANTA FÉ COLHE MILAGRES",
    "foto": "fotos/cod53_kit_3_plaquinhas_biblicas-v3.jpg"
   },
   {
    "n": 4,
    "nome": "TUDO POSSO NAQUELE QUE ME FORTALECE – FILIPENSES 4:13",
    "foto": "fotos/cod53_kit_3_plaquinhas_biblicas-v4.jpg"
   },
   {
    "n": 5,
    "nome": "BEM-VINDO! AO ENTRAR DEUS TE ABENÇOE",
    "foto": "fotos/cod53_kit_3_plaquinhas_biblicas-v5.jpg"
   },
   {
    "n": 6,
    "nome": "EU E A MINHA CASA SERVIREMOS AO SENHOR – JOSUÉ 24:15",
    "foto": "fotos/cod53_kit_3_plaquinhas_biblicas-v6.jpg"
   },
   {
    "n": 7,
    "nome": "NUNCA FOI SORTE, SEMPRE FOI DEUS",
    "foto": "fotos/cod53_kit_3_plaquinhas_biblicas-v7.jpg"
   },
   {
    "n": 8,
    "nome": "DEUS É O NOSSO REFÚGIO E FORTALEZA – SALMO 46:1",
    "foto": "fotos/cod53_kit_3_plaquinhas_biblicas-v8.jpg"
   },
   {
    "n": 9,
    "nome": "O CHORO PODE DURAR UMA NOITE – SALMOS 30:5",
    "foto": "fotos/cod53_kit_3_plaquinhas_biblicas-v9.jpg"
   },
   {
    "n": 10,
    "nome": "AQUI TEM DEUS EM CADA DETALHE",
    "foto": "fotos/cod53_kit_3_plaquinhas_biblicas-v10.jpg"
   },
   {
    "n": 11,
    "nome": "CONSAGRE AO SENHOR TUDO O QUE FAZES – PROVÉRBIOS 16:3",
    "foto": "fotos/cod53_kit_3_plaquinhas_biblicas-v11.jpg"
   },
   {
    "n": 12,
    "nome": "ELE DÁ FORÇA AO CANSADO – ISAÍAS 40:29",
    "foto": "fotos/cod53_kit_3_plaquinhas_biblicas-v12.jpg"
   }
  ]
 },
 {
  "id": 94,
  "codigo": "cod54_prateleira_coroa",
  "nome": "Kit 3 Prateleiras Coroa Decorativa em MDF Laminado",
  "nomeCompleto": "COD54 - Prateleira Coroa Decorativa MDF Laminado – Kit com 3 Tamanhos para Quarto Infantil",
  "categoria": "Prateleiras",
  "personalizavel": false,
  "medidas": "Coroa G 53 x 30 cm · M 37 x 23,5 cm · P 30 x 17,5 cm",
  "descricao": [
   "Transforme o quarto do seu pequeno em um verdadeiro reino encantado! Kit de prateleiras em formato de coroa, em 3 tamanhos, para organizar e decorar ao mesmo tempo.",
   "## Principais benefícios",
   "- Design em formato de coroa que deixa o ambiente mais sofisticado",
   "- Ajuda a organizar objetos decorativos",
   "- Ótima para quarto de bebê, menino ou menina",
   "- MDF laminado de alta qualidade e ótimo acabamento",
   "- Fácil instalação na parede",
   "## Medidas",
   "- Coroa G: altura 30 cm, largura 53 cm, base 35 x 10 cm",
   "- Coroa M: altura 23,5 cm, largura 37 cm, base 24 x 10 cm",
   "- Coroa P: altura 17,5 cm, largura 30 cm, base 18 x 10 cm",
   "## Conteúdo da embalagem",
   "- 01 prateleira Coroa G",
   "- 01 prateleira Coroa M",
   "- 01 prateleira Coroa P",
   "- Fita dupla face para os itens que necessitam instalação com adesivação",
   "## Atenção",
   "- Os itens decorativos das fotos não acompanham o produto."
  ],
  "cod": "COD54",
  "foto": "fotos/cod54_prateleira_coroa-geral.jpg",
  "fotosExtra": [
   "fotos/cod54_prateleira_coroa-f2.jpg",
   "fotos/cod54_prateleira_coroa-f3.jpg"
  ]
 },
 {
  "id": 95,
  "codigo": "cod55_kit_palavras_fe_familia_gratidao",
  "nome": "Kit 3 Palavras Fé, Família e Gratidão em MDF",
  "nomeCompleto": "COD55 - Kit 3 Palavras em MDF Decorativo Família, Fé e Gratidão",
  "categoria": "Placas e frases",
  "personalizavel": false,
  "medidas": "Cada palavra: 31 x 12 cm",
  "descricao": [
   "Deixe seu ambiente mais acolhedor e cheio de significado com este kit decorativo em MDF, com as palavras “Fé”, “Família” e “Gratidão”.",
   "## Destaques",
   "- Kit com 3 palavras decorativas",
   "- Design moderno e cheio de significado",
   "- Ótima opção para presente",
   "## Medidas (aproximadas de cada palavra)",
   "- Comprimento: 31 cm",
   "- Altura: 12 cm",
   "## Especificações",
   "- Material: MDF de alta qualidade",
   "- Quantidade: 3 peças (Fé, Família e Gratidão)",
   "## Ideal para",
   "- Salas, quartos, escritórios, halls de entrada, eventos ou ambientes religiosos"
  ],
  "cod": "COD55",
  "foto": "fotos/cod55_kit_palavras_fe_familia_gratidao-geral.jpg",
  "fotosExtra": [
   "fotos/cod55_kit_palavras_fe_familia_gratidao-f2.jpg",
   "fotos/cod55_kit_palavras_fe_familia_gratidao-f3.jpg",
   "fotos/cod55_kit_palavras_fe_familia_gratidao-f4.jpg"
  ]
 },
 {
  "id": 96,
  "codigo": "cod56_kit_10_caixas_ferramentas",
  "nome": "Kit 10 Caixas de Ferramentas Lembrancinha em MDF",
  "nomeCompleto": "COD56 - Kit com 10 Unidades Caixas de Ferramentas Lembrancinhas Decoração – Presente Dia dos Pais",
  "categoria": "Lembrancinhas",
  "personalizavel": false,
  "medidas": "21 x 11 x 20 cm (comprimento x largura x altura)",
  "descricao": [
   "Lembrancinha criativa e funcional para o Dia dos Pais, feita em MDF com acabamento rústico e corte a laser. Pode organizar utensílios, chaves de fenda, parafusos, materiais de artesanato ou até doces e bebidas.",
   "## Estrutura",
   "- MDF de alta qualidade com 2,8 mm de espessura",
   "- Pegador reforçado em MDF de 6 mm, mais firme e durável",
   "## Personalização",
   "- Pode ser pintada, envernizada ou decorada com adesivos",
   "## Detalhes do produto",
   "- Quantidade por embalagem: 10 unidades",
   "- Dimensões: 21 cm (comprimento) x 11 cm (largura) x 20 cm (altura)",
   "## Envio e montagem",
   "- Enviada desmontada, o que facilita o transporte e reduz o frete",
   "- Montagem simples com cola branca escolar ou de secagem rápida (cola não inclusa)",
   "## Conservação",
   "- Evite contato com água; limpe com pano seco ou levemente umedecido"
  ],
  "cod": "COD56",
  "foto": "fotos/cod56_kit_10_caixas_ferramentas-geral.jpg",
  "fotosExtra": [
   "fotos/cod56_kit_10_caixas_ferramentas-f2.jpg"
  ]
 },
 {
  "id": 97,
  "codigo": "cod57_kit_10_cachepos_encanto",
  "nome": "Kit 10 Cachepôs Encanto em MDF Cru para Centro de Mesa",
  "nomeCompleto": "COD57 - Kit com 10 Encanto Cachepôs MDF Cru para Centro de Mesa – Festa, Aniversário e Casamento",
  "categoria": "Casamento e festas",
  "personalizavel": false,
  "medidas": "14 x 10 x 18 cm (altura x largura x comprimento)",
  "descricao": [
   "Transforme sua decoração em um verdadeiro encanto! Os cachepôs em MDF deixam a mesa principal e as mesas dos convidados mais bonitas e organizadas, para festas infantis, aniversários, chás revelação, casamentos e eventos especiais.",
   "## Principais benefícios",
   "- Deixa a decoração mais bonita e sofisticada",
   "- Ideal para centro de mesa, doces, lembrancinhas e brindes",
   "- MDF de alta qualidade com excelente acabamento",
   "- Estrutura resistente e fácil de montar",
   "## Características técnicas",
   "- Altura: 14 cm",
   "- Largura: 10 cm",
   "- Comprimento: 18 cm",
   "- Material: MDF cru",
   "- Quantidade: kit com 10 unidades",
   "## Ideal para",
   "- Festas infantis, aniversários, casamentos, chá de bebê e chá revelação",
   "- Arranjos com flores artificiais, doces e lembrancinhas"
  ],
  "cod": "COD57",
  "foto": "fotos/cod57_kit_10_cachepos_encanto-geral.jpg"
 },
 {
  "id": 98,
  "codigo": "cod58_cachepo_castelo_princesa",
  "nome": "Kit Centro de Mesa Castelo da Princesa Cachepô em MDF Cru",
  "nomeCompleto": "COD58 - Kit Centro de Mesa Castelo da Princesa Cachepô – Aniversários e Festas MDF Cru",
  "categoria": "Casamento e festas",
  "personalizavel": false,
  "medidas": "15 x 8 x 14 cm (altura x largura x comprimento)",
  "descricao": [
   "Cachepô Castelo da Princesa em MDF cru, peça delicada e charmosa para complementar a decoração de festas de aniversário. MDF de 3 mm com corte a laser de alta precisão, com design que destaca a elegância clássica dos castelos de princesa.",
   "## Quantidades (escolha na variação)",
   "- 5, 10 ou 15 unidades",
   "## Medidas",
   "- Altura: 15 cm",
   "- Largura: 8 cm",
   "- Comprimento: 14 cm",
   "## Envio e montagem",
   "- Enviado desmontado, para um envio mais econômico e seguro",
   "- Montagem simples: encaixe as peças e cole com cola branca escolar"
  ],
  "cod": "COD58",
  "foto": "fotos/cod58_cachepo_castelo_princesa-geral.jpg",
  "fotosExtra": [
   "fotos/cod58_cachepo_castelo_princesa-f2.jpg",
   "fotos/cod58_cachepo_castelo_princesa-f3.jpg"
  ],
  "variacoes": [
   {
    "n": 1,
    "nome": "5 UNIDADES"
   },
   {
    "n": 2,
    "nome": "10 UNIDADES"
   },
   {
    "n": 3,
    "nome": "15 UNIDADES"
   }
  ]
 }
];
