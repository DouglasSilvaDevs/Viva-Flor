(() => {
  'use strict';
  const pages = [
    {title:'Na Brasa', short:'Na Brasa', items:[
      ['Galeto','galeto'],['Galeto desossado','galeto-desossado'],['Filé de peito de frango (450 g)','file-frango'],
      ['Coração de frango (300 g)','coracao'],['Picanha maturada (600 g)','picanha'],['Filé mignon (450 g)','file-mignon'],
      ['Maminha maturada (500 g)','maminha'],['Contra filé grill (450 g)','contra-file'],['Bife de ancho (400 g)','ancho'],
      ['Prime rib','prime-rib'],['T-Bone','t-bone']
    ]},
    {title:'Na Brasa · continuação', short:'Na Brasa · 2', items:[
      'Churrasco misto (450 g)','Churrasqueto (250 g)','Linguiça de pernil (100 g)','Linguiça calabresa (250 g)',
      'Lombo suíno (500 g)','Picanha suína (500 g)','Salsichão','Cebola / pimentão verde / tomate',
      'Pimentão vermelho / amarelo','Queijo coalho','Banana assada','Pão de alho'
    ]},
    {title:'Sugestões, milanesa e parmegiana', short:'Sugestões', items:[
      'Galeto para 2 à moda','Galeto para 2 à francesa','Galeto para 2 Viva Flor','Galeto para 3 à moda',
      'Peito de frango à moda','Peito de frango à francesa','Peito de frango Viva Flor',
      'Contra filé grill à moda','Contra filé grill à francesa','Contra filé grill Viva Flor',
      'Picanha à moda','Picanha à francesa','Picanha Viva Flor','Filé mignon à moda','Filé mignon à francesa',
      'Filé mignon Viva Flor','Filé mignon à milanesa','Filé mignon à parmegiana','Contra filé à milanesa',
      'Contra filé à parmegiana','Peito de frango à milanesa','Peito de frango à parmegiana'
    ]},
    {title:'Peixes grelhados e bacalhau', short:'Peixes', items:[
      ['Salmão','salmao'],['Tilápia','tilapia'],['Truta','truta'],['Dourado','dourado'],
      ['Bacalhau à moda','bacalhau-moda'],['Bacalhau à portuguesa','bacalhau-portuguesa'],['Bacalhau ao Porto','bacalhau-porto']
    ]},
    {title:'Guarnições e molhos', short:'Guarnições', items:[
      'Batatas','Purê','Salada de maionese','Guarnição à francesa','Arroz de brócolis','Arroz à grega','Arroz maluco',
      'Arroz branco','Arroz à piamontese','Arroz integral','Feijão','Farofas','Molho à campanha','Banana à milanesa','Omelete'
    ]},
    {title:'Guarnições, molhos e saladas', short:'Saladas', items:[
      'Ovos','Molho acebolado','Torresmo','Brócolis refogado','Couve refogada','Alho e óleo',
      'Salada simples','Salada de legumes','Salada mista','Salada verde','Salada Caesar','Palmito','Palmito flambado',
      'Rúcula, tomate seco e palmito','Ratatouille'
    ]},
    {title:'Pratos executivos tradicionais', short:'Executivos', items:[
      'Executivo de picanha maturada','Executivo de filé mignon','Executivo de contra filé grill','Executivo de maminha',
      'Executivo de peito de frango','Executivo de contra filé à milanesa / parmegiana',
      'Executivo de peito de frango à milanesa / parmegiana','Executivo de galeto desossado',
      'Spaghetti à bolognesa','Strogonoff de mignon','Strogonoff de frango'
    ]},
    {title:'Executivos de frutos do mar', short:'Frutos do mar', items:[
      'Salmão grelhado executivo','Salmão da estação','Camarão à milanesa executivo','Bacalhau na brasa executivo',
      'Tilápia grelhada executiva','Tilápia crispy','Dourado grelhado executivo','Truta grelhada executiva','Arroz de polvo'
    ]},
    {title:'Petiscos', short:'Petiscos', items:[
      'Pastéis','Bolinho de bacalhau','Croquete alemão','Aipim frito ou cozido','Polenta frita','Frango à passarinho',
      'Carne seca e aipim','Filé mignon acebolado','Cebolas à milanesa','Gurjão de peixe ou frango','Camarão à milanesa',
      'Camarão frito','Sardinhas à milanesa','Polvo à vinagrete','Lulas à dorê'
    ]},
    {title:'Sopas e caldos', short:'Sopas', items:[
      'Sopa de legumes','Canja','Caldo verde','Creme de ervilha','Creme de abóbora','Feijão amigo',
      'Bobó de camarão','Mocotó','Caldo de peixe'
    ]},
    {title:'Bebidas e sobremesas', short:'Bebidas', items:[
      'Chopp Brahma claro','Chopp Brahma escuro','Coca-Cola lata','Guaraná e outros refrigerantes',
      'KS - Coca, Guaraná e outros','H2O / Tônica','Matte Leão e outros','Água mineral','Energético','Café expresso','Café expresso com creme e chantilly',
      null,'Suco de laranja','Suco de frutas diversas','Água de coco','Suco néctar de frutas',
      'Pudim de leite','Mousse de chocolate','Salada de frutas / fatias','Pastel de Belém','Romeu e Julieta',
      'Brownie com sorvete','Petit gâteau com sorvete','Banana split','Pera com sorvete','Creme de papaya com cassis','Sorvete'
    ]},
    {title:'Cervejas', short:'Cervejas', items:[
      'Original','Heineken','Stella Artois','Amstel','Corona','Budweiser','Spaten','Teresópolis','Malzebier','Eisenbahn','Colorado'
    ]},
    {title:'Drinks', short:'Drinks', items:[
      'Caipirinha de limão','Caipivodka de limão','Caipirinha de abacaxi','Caipivodka de abacaxi',
      'Caipirinha de caju','Caipivodka de caju','Caipirinha de kiwi','Caipivodka de kiwi',
      'Caipirinha de maracujá','Caipivodka de maracujá','Caipirinha de morango','Caipivodka de morango','Batida de limão','Batida de maracujá',
      'Batida de gengibre','Batida de coco','Batida de amendoim','Margarita','Mojito','Piña Colada',
      'Tequila Sunrise','Alexander','Dry Martini','Bacardi Cocktail','Sex on the Beach','Lagoa Azul',
      'Gin tônica','Hi-Fi','Cuba Libre'
    ]},
    {title:'Bebidas destiladas', short:'Destilados', items:[
      'Johnnie Walker Red Label','Johnnie Walker Black Label','Ballantines 12','Old Eight','Teacher',
      'Smirnoff','Absolut','Smirnoff Ice','Macieira','Domecq','Fundador','Campari','Underberg','Cinzano','Martini',
      'Ipioca Palha','Salinas','Seleta','Boazinha','Germana','Leblon','Tiziu','Bagaceira','Tequila José Cuervo',
      'Licor 43','Licor Cointreau','Licor Frangelico','Licor Amarula','Vinho do Porto','Licor Strega','Bacardi',
      'Bacardi Oro','Gin Tanqueray','Gin Gordon’s','Steinhager'
    ]},
    {title:'Sugestões do dia', short:'Sugestões do dia', items:[
      'Segunda · Costela com agrião','Segunda · Viradinho à paulista','Segunda · Carne seca com abóbora',
      'Segunda · Carne assada ao molho madeira','Segunda · Risoto de frango',
      'Terça · Dobradinha','Terça · Picadinho à carioca','Terça · Peito de frango empanado','Terça · Strogonoff de carne',
      'Quarta · Rabada com agrião','Quarta · Bife rolê','Quarta · Frango à jardineira','Quarta · Strogonoff de camarão',
      'Quinta · Cozido português','Quinta · Picadinho à carioca','Quinta · Bacalhau à espanhola',
      'Quinta · Peixe à americana','Quinta · Fígado à lisboeta','Sexta · Feijoada',
      'Sexta · Carne assada ao molho madeira','Sexta · Bife de panela','Sexta · Frango com quiabo'
    ]}
  ];
  window.PDF_MENU_PAGES = pages;
})();
