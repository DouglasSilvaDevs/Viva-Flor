(() => {
  'use strict';
  const descriptions = {
    1: [
      'Cubos de contrafilé, lombo suíno e galeto, com linguiça calabresa, cebola e pimentão verde.',
      'Cubos de contrafilé com linguiça calabresa, cebola e pimentão verde.',
      'Carne suína embutida, curada e defumada.',
      'Carne suína embutida, curada e defumada.',
      'Carne suína magra, equivalente ao contrafilé bovino, temperada com limão.',
      'Carne suína com capa de gordura. Muito macia.',
      'Duas unidades de carne suína fresca embutida e cozida.',
      'Assados e servidos abertos.', 'Servidos abertos.',
      'Queijo regional assado, levemente salgado e ácido.',
      'Três bananas assadas, servidas com canela e açúcar.',
      'Baguete fatiada, temperada com pasta de alho.'
    ],
    4: [
      'Frita tradicional, portuguesa, cozida, corada, sauté, prussiana ou palito.',
      'Batata cozida e amassada, preparada com leite e manteiga.',
      'Batata cozida em pequenos pedaços, misturada com maionese e salsinha.',
      'Mix de cebola e presunto em tiras, batata palha, ervilha e pimenta-do-reino.',
      'Arroz branco misturado com brócolis cozido e triturado.',
      'Arroz branco com pimentão, cenoura, ervilha, uvas-passas e presunto.',
      'Arroz branco com ovos mexidos, bacon, batata palha e cebolinha.',
      'Arroz branco.', 'Arroz com creme de leite, parmesão e cogumelos.',
      'Arroz integral.', 'Feijão preto temperado com alho e cebola.',
      'Farinha de mandioca refogada. Escolha o tipo de farofa.',
      'Tomate, pimentão e cebola em cubos, temperados com vinagre e azeite.',
      'Três bananas empanadas à milanesa e fritas.',
      'Ovos batidos e recheados. Escolha o recheio.'
    ],
    5: [
      'Dois ovos. Escolha o preparo.', 'Cebola refogada no molho madeira.',
      'Porção de barriga suína fresca frita, cortada em cubos.',
      'Refogado e temperado no alho e óleo.', 'Refogada e temperada no alho e óleo.',
      'Porção de alho frito, seco e crocante.',
      'Tomate em rodelas, alface crespa e cebola.',
      'Cenoura, beterraba, brócolis, batata e chuchu cozidos, servidos quentes ou frios.',
      'Cenoura, beterraba, palmito, pepino, tomate, cebola, pimentão, ervilha, kani-kama, presunto e salada de batata.',
      'Mix de folhas verdes: rúcula, alface roxa, alface americana, agrião e acelga.',
      'Alface americana, alface roxa, crouton e lascas de parmesão com molho.',
      'Palmito pupunha em rodelas, puro ou com tomate.',
      'Palmito pupunha refogado e flambado no conhaque.',
      'Folhas de rúcula com tomate seco e palmito.',
      'Berinjela, abobrinha, pimentão e cebola em cubos, refogados no molho shoyu.'
    ],
    6: [
      'Escolha o acompanhamento para o prato executivo.',
      'Escolha o acompanhamento para o prato executivo.',
      'Escolha o acompanhamento para o prato executivo.',
      'Escolha o acompanhamento para o prato executivo.',
      'Escolha o acompanhamento para o prato executivo.',
      'Acompanha arroz à grega e salada de maionese.',
      'Acompanha arroz à grega e salada de maionese.',
      'Acompanha salada de maionese e arroz à grega.',
      'Spaghetti com molho à bolonhesa de tomate e carne moída, com parmesão.',
      'Cubos de filé mignon em molho de creme de leite, tomate e champignon, com batata sauté e arroz branco.',
      'Cubos de peito de frango em molho de creme de leite, tomate e champignon, com batata sauté e arroz branco.'
    ],
    7: [
      'Filé de salmão grelhado com alcaparras, batata sauté e arroz à grega.',
      'Salmão, alface americana, kani-kama, manga fatiada e molho de mostarda.',
      'Camarão médio sem casca empanado, com arroz à grega, salada de maionese e molho tártaro.',
      'Lombo de bacalhau assado na brasa, com arroz de brócolis, batata, cebola e tomate na brasa.',
      'Filé de tilápia grelhada com legumes no vapor e arroz de brócolis.',
      'Filé de tilápia empanada com farinha panko, acompanhado de purê de batatas.',
      'Posta de dourado grelhado com pirão, batata sauté e arroz à grega.',
      'Filé de truta com molho de champignon e arroz de brócolis.',
      'Arroz de brócolis com polvo fatiado, temperado com vinho e servido com alho frito.'
    ],
    8: [
      'Preparados na hora. Escolha o recheio e a porção de 6 ou 3 unidades.',
      'Porção de 300 g com 6 unidades, fritas na hora e servidas com azeite de oliva.',
      'Petisco de formato cilíndrico, recheado com carne temperada.',
      'Porção de 500 g de aipim cozido ou frito, com manteiga de garrafa.',
      'Porção de 600 g, cortada em palitos e frita na hora.',
      'Frango em pedaços, temperado, servido com alho frito e salsinha.',
      'Carne seca desfiada com aipim, farofa brasileira e cebola em tiras, com manteiga de garrafa.',
      'Tiras de filé mignon no molho madeira, com cebola e porção de pães.',
      'Cebola em rodelas, temperada, empanada à milanesa e frita na hora.',
      'Porção de peixe ou frango empanados e fritos, servidos com molho tártaro.',
      'Camarões sem casca à milanesa, servidos com molho tártaro.',
      'Camarões inteiros com casca, fritos no alho e óleo e servidos com limão.',
      'Seis sardinhas levemente empanadas com cebolas.',
      'Porção de 400 g de polvo em pedaços, temperado com tomate, pimentão e cebola.',
      'Lulas em rodelas, temperadas com limão e pimenta-do-reino, empanadas e fritas na hora.'
    ],
    9: [
      'Legumes cozidos com carne bovina, feijão vermelho, alho e salsinha.',
      'Frango desfiado e coração de frango com cenoura, macarrão, arroz, alho e salsinha.',
      'Sopa de batata com linguiça calabresa e couve, temperada com alho.',
      'Ervilha seca com bacon, alho e cebola.',
      'Abóbora com carne seca, temperada com alho e cebola.',
      'Feijão preto batido, temperado com alho e servido com salsinha e torresmo.',
      'Camarão cozido com aipim, dendê, tomate, cebola, alho e coentro.',
      'Pata bovina cozida com costela de porco, calabresa, batata, cenoura e alho.',
      'Caldo de peixe com tomate, cebola, alho, coentro e salsinha.'
    ],
    12: {
      17:'Tequila, suco de limão e licor de laranja.',
      18:'Rum, hortelã e suco de limão.',
      19:'Rum, abacaxi, leite de coco e leite condensado.',
      20:'Tequila, suco de laranja e frutas vermelhas.',
      21:'Conhaque, creme de leite e licor de cacau.',
      22:'Martini e gin.',
      23:'Rum, suco de limão e frutas vermelhas.',
      24:'Vodka, suco de laranja, licor de pêssego e frutas vermelhas.',
      25:'Vodka, licor de laranja e soda limonada.',
      26:'Gin, limão e água tônica.',
      27:'Vodka, Fanta laranja e gelo.',
      28:'Rum, Coca-Cola e limão.'
    },
    14: { 13:'Serve duas pessoas.', 18:'Serve duas pessoas.' }
  };
  const portions = {};
  function portionsFor(page, indexes, full, half) {
    indexes.forEach((index, i) => {
      portions['pdf:' + page + ':' + index] = {
        label:'Porção', options:[['Inteira', full[i]], ['Meia porção', half[i]]]
      };
    });
  }
  portionsFor(4, [0,1,2,4,5,7,10,11], [25,25,25,25,22,18,15,20], [15,15,15,16,16,12,8,14]);
  portionsFor(5, [8,11], [29,29], [19,19]);
  portionsFor(8, [0], [27], [16]);
  const cupAndJug = [[8,23],[11,32],[10,29]];
  cupAndJug.forEach((price, index) => {
    portions['pdf:10:' + (12 + index)] = {
      label:'Tamanho', options:[['Copo (300 ml)',price[0]],['Jarra (1 litro)',price[1]]]
    };
  });
  for (let i = 0; i < 11; i++) {
    portions['pdf:11:' + i] = {
      label:'Tamanho', options:[['Garrafa (500 / 600 ml)',null],['Long neck (300 ml)',null]],
      hint:'Garrafa: R$ 15 a R$ 20 · Long neck: R$ 12 a R$ 13. Valor conforme marca.'
    };
  }
  for (let i = 0; i < 12; i++) {
    const vodka = i % 2 === 1;
    const lime = i < 2;
    portions['pdf:12:' + i] = {
      label: vodka ? 'Vodka' : 'Cachaça',
      options: vodka
        ? [['Tradicional',lime ? 24 : 29],['Absolut',40]]
        : [['Tradicional',lime ? 20 : 24],['Seleta ou Salinas',lime ? 25 : 29]]
    };
  }
  const choices = {
    'pdf:4:0': ['Preparo',['Frita tradicional','Portuguesa','Cozida','Corada','Sauté','Prussiana','Palito']],
    'pdf:4:11': ['Tipo de farofa',['Ovo','Brasileira','Ovo com banana','Com alho']],
    'pdf:4:14': ['Recheio',['Queijo com presunto','Calabresa','Vegetariano']],
    'pdf:5:0': ['Preparo',['Estrelados','Mexidos','Cozidos']],
    'pdf:8:0': ['Recheio',['Camarão','Carne','Queijo']],
    'pdf:8:3': ['Preparo',['Frito','Cozido']],
    'pdf:8:9': ['Escolha',['Peixe','Frango']],
    'pdf:6:5': ['Preparo',['Milanesa','Parmegiana']],
    'pdf:6:6': ['Preparo',['Milanesa','Parmegiana']]
  };
  for (let i = 0; i < 5; i++) {
    choices['pdf:6:' + i] = ['Acompanhamento',[
      'Padrão — fritas, farofa de ovo, arroz branco e feijão',
      'Light — arroz de brócolis e legumes',
      'Oswaldo Aranha — alho, batata portuguesa, farofa de ovo e arroz branco'
    ]];
  }
  window.MENU_DETAILS = { descriptions, portions, choices };
})();
