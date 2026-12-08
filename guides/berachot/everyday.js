const ouFoodGuide = ['OU Kosher, Guide to Blessings', 'https://oukosher.org/guide-to-blessings/'];
const wheatPasta = {
  first: 'mezonot', last: 'michya', source: '208:2',
  reason: 'Gekochte Nudeln aus Weizen sind ein Getreidegericht. Das gilt auch mit einer üblichen Soße, wenn die Nudeln das Gericht prägen. Für Al Hamichja zählt die erforderliche Menge an Getreide innerhalb der maßgeblichen Essenszeit.',
  reference: ouFoodGuide,
};

const everydayGroups = [
  ['mezonot', 'michya', '208:2', 'Diese gekochte Speise enthält Getreide als wesentlichen Bestandteil.', [
    ['Spaghetti (Weizen)', 'Spaghetti', 'Spagetti', 'Spaghetti Bolognese', 'Spaghetti mit Tomatensoße'],
    ['Makkaroni (Weizen)', 'Makkaroni', 'Macaroni', 'Mac and Cheese', 'Makkaroni mit Käse'],
    ['Lasagne (mit Weizenplatten)', 'Lasagne', 'Lasagna', 'Gemüselasagne'],
    ['Couscous (Hartweizen)', 'Couscous', 'Kuskus'], ['Bulgur (gekocht)', 'Bulgur'],
    ['Haferbrei (gekocht)', 'Porridge', 'Haferbrei', 'Oatmeal', 'gekochte Haferflocken'],
    ['Spätzle (Weizen)', 'Spätzle', 'Spaetzle', 'Käsespätzle', 'Kaesespaetzle', 'Knöpfle'],
    ['Grießbrei (Weizen)', 'Grießbrei', 'Griessbrei'], ['Nudelkugel (Weizennudeln)', 'Nudelkugel'],
  ]],
  ['mezonot', 'michya', '168:6–7', 'Wenn du dieses Getreidegebäck als Snack isst, gilt Mesonot. Wird daraus eine Mahlzeit, kann sich die Beracha ändern.', [
    ['Butterkekse (Weizen)', 'Butterkeks', 'Butterkekse', 'Kekse', 'Keks', 'Cookies', 'Plätzchen', 'Plaetzchen'],
    ['Schokoladenkuchen (Weizen)', 'Schokoladenkuchen', 'Schokokuchen'],
    ['Apfelstrudel (Weizenteig)', 'Apfelstrudel'], ['Lebkuchen (Weizen)', 'Lebkuchen'],
    ['Cracker (Weizen, Snack)', 'Cracker', 'Weizencracker'],
    ['Salzstangen (Weizen)', 'Salzstangen', 'Salzstange', 'Mini-Brezeln', 'Snackbrezeln'],
    ['Waffeln (Weizen, Snack)', 'Waffel', 'Waffeln'],
  ]],
  ['hamotzi', 'hamazon', '167:2 und 184:6', 'Diese Antwort gilt für gewöhnliches Brot aus Getreide. Bei süßen oder glutenfreien Varianten kommt es auf die Zutaten an.', [
    ['Bagel (gewöhnlich)', 'Bagel'], ['Baguette (gewöhnlich)', 'Baguette'],
    ['Pita (gewöhnlich)', 'Pita', 'Pitah', 'Pitabrot'], ['Roggenbrot', 'Roggen-Brot'],
    ['Vollkornbrot (Getreide)', 'Vollkornbrot'], ['Pumpernickel (Roggen)', 'Pumpernickel'],
    ['Toastbrot (gewöhnlich)', 'Toast', 'Toastbrot'], ['Sauerteigbrot (gewöhnlich)', 'Sauerteigbrot'],
    ['Laugenbrezel (weich)', 'Laugenbrezel', 'weiche Brezel'], ['Laugenbrötchen', 'Laugenbroetchen'],
    ['Sandwich (mit gewöhnlichem Brot)', 'Sandwich', 'Butterbrot', 'belegtes Brot', 'belegtes Brötchen'],
  ]],
  ['haadama', 'nefashot', '205:1', 'Das Gemüse, die Hülsenfrucht oder das Korn bestimmt hier die Beracha.', [
    ['Pommes (Kartoffelstücke)', 'Pommes', 'Pommes frites', 'Fritten'],
    ['Kartoffelchips (Kartoffelscheiben)', 'Kartoffelchips', 'Chips aus Kartoffelscheiben'],
    ['Popcorn (Mais)', 'Popcorn'],
    ['Quinoa (gekocht)', 'Quinoa'], ['Edamame (gekocht)', 'Edamame', 'Sojabohnen'],
    ['Grüne Bohnen (gekocht)', 'grüne Bohnen', 'Buschbohnen', 'Brechbohnen'],
    ['Spargel (gekocht)', 'Spargel'], ['Rosenkohl (gekocht)', 'Rosenkohl'],
    ['Spinat (gekocht)', 'Spinat'], ['Aubergine (gegart)', 'Aubergine'],
    ['Erbsensuppe (mit Erbsenstücken)', 'Erbsensuppe mit Stücken'],
    ['Linsensuppe (mit ganzen Linsen)', 'Linsensuppe', 'Linseneintopf mit ganzen Linsen'],
  ]],
  ['shehakol', 'nefashot', '204:1', 'Diese Einordnung gilt für die beschriebene Speise für sich.', [
    ['Schokolade (ohne Gebäck)', 'Schokolade', 'Zartbitterschokolade', 'Milchschokolade'],
    ['Speiseeis (pur)', 'Speiseeis', 'Vanilleeis', 'Schokoeis', 'Eiscreme'],
    ['Honig', 'Bienenhonig'], ['Fruchtgummi', 'Gummibärchen', 'Gummibaerchen'],
    ['Pilze (essbare Speisepilze)', 'Pilze', 'Champignons', 'Champignon', 'Steinpilze'],
    ['Rindfleisch (pur)', 'Rindfleisch', 'Rindersteak'], ['Lammfleisch (pur)', 'Lammfleisch'],
    ['Putenfleisch (pur)', 'Pute', 'Putenfleisch'], ['Lachs (pur)', 'Lachs'],
    ['Thunfisch (pur)', 'Thunfisch'], ['Omelett (pur)', 'Omelett', 'Rührei', 'Ruehrei', 'Spiegelei'],
    ['Hühnerbrühe (pur)', 'Hühnerbrühe', 'Huehnerbruehe', 'klare Hühnersuppe'],
    ['Gefilte Fisch', 'Gefilter Fisch'],
  ]],
  ['shehakol', 'nefashot', '204:1 und 210:1', 'Bei der Beracha danach kommt es auf die getrunkene Menge und die maßgebliche Trinkzeit an.', [
    ['Bier', 'Weizenbier', 'Pils'], ['Limonade', 'Cola', 'Zitronenlimonade', 'Orangenlimonade'],
    ['Kakao (Getränk)', 'Kakao', 'Trinkschokolade', 'heiße Schokolade'],
  ]],
];

const everydayCases = [
  {name:'Pasta', aliases:['Nudeln','Teigwaren','gekochte Nudeln'], question:'Woraus sind deine Nudeln gemacht?', options:[
    {label:'Weizen oder Hartweizengrieß', ...wheatPasta},
    {label:'Reis, Mais oder Hülsenfrüchte', note:'Bei glutenfreien Nudeln zählt das konkrete Mehl. Reismehl, Maismehl und Linsenmehl können unterschiedlich eingeordnet werden. Auch Mischungen kommen vor. Schau auf die Zutatenliste. Schulchan Aruch 208:7–9.', reference:ouFoodGuide},
    {label:'Ich bin mir nicht sicher', note:'Schau auf die Zutatenliste. Bei klassischen Nudeln steht dort oft Hartweizengrieß.'},
  ]},
  {name:'Brezel', aliases:['Breze','Pretzel'], question:'Welche Brezel hast du?', options:[
    {label:'Weiche Laugenbrezel', first:'hamotzi', last:'hamazon', source:'168:6–7', reason:'Für eine gewöhnliche weiche Laugenbrezel aus Brotteig gilt Hamotzi.', reference:ouFoodGuide},
    {label:'Kleine knusprige Snackbrezel', first:'mezonot', last:'michya', source:'168:6–7', reason:'Diese Antwort gilt für knusprige Weizenbrezeln, die du als Snack isst.', reference:ouFoodGuide},
  ]},
  {name:'Glutenfreie Nudeln', aliases:['Linsennudeln','Kichererbsennudeln','Reisnudeln','Maisnudeln','glutenfreie Pasta'], note:'Die Beracha hängt von der Mehlsorte und der Rezeptur ab. Schau nach, ob das Produkt aus Reis, Mais, Hülsenfrüchten oder einer Mischung besteht. Schulchan Aruch 208:7–9.', reference:ouFoodGuide},
  {name:'Gnocchi', aliases:['Njoki','Kartoffelgnocchi'], note:'Bei Gnocchi kommt es darauf an, wie viel Weizenmehl im Teig steckt und welche Rolle es hat. Bei Gnocchi aus Kartoffeln mit Mehl zum Binden ist die Einordnung anders als bei einem prägenden Getreideteig. Schulchan Aruch 208:2 und 212:1.'},
  {name:'Schnitzel', aliases:['Wiener Schnitzel','paniertes Schnitzel'], note:'Eine dünne Panade, die das Fleisch begleitet, folgt in der Regel der Beracha des Fleisches. Bei einer dicken, geschmacklich wichtigen Getreidepanade kann es anders sein. Schulchan Aruch 208:2 und 212:1.', reference:ouFoodGuide},
  {name:'Sushi', aliases:['Maki','Nigiri','Sushirolle'], note:'Bei Sushi können Reis, Fisch und Gemüse unterschiedlich wichtig sein. Die Einordnung von pur gekochtem Reis lässt sich deshalb nicht auf jede Sushirolle übertragen. Schulchan Aruch 208:7 und 212:1.'},
  {name:'Gemüsesuppe', aliases:['Suppe','Gemüsebrühe','Gemuese-Bruehe'], question:'Was ist in der Suppe?', options:[
    {label:'Erkennbares Gemüse prägt die Suppe', first:'haadama', last:'nefashot', source:'205:2', reason:'Diese Antwort gilt für eine Gemüsesuppe, deren Gemüse du zusammen mit der Flüssigkeit isst. Bei der Beracha danach gelten für Stücke und Flüssigkeit unterschiedliche Mengenregeln.', reference:ouFoodGuide},
    {label:'Nur klare Brühe oder fein püriert', note:'Hier kommt es darauf an, was mitgekocht wurde, wie die Brühe gemacht wurde und ob noch Gemüse enthalten ist. Schulchan Aruch 202:7 und 205:2.', reference:ouFoodGuide},
    {label:'Mit Nudeln, Reis oder Einlage', note:'Nudeln, Reis oder Knödel können die Beracha ändern. Entscheidend ist auch, ob die Einlage die Suppe prägt oder beide Bestandteile für sich wichtig sind.', reference:ouFoodGuide},
  ]},
  {name:'Latkes (Kartoffelpuffer)', aliases:['Latkes','Latke','Kartoffelpuffer','Reibekuchen','Reiberdatschi'], note:'Bei Puffern aus erkennbar geriebenen Kartoffeln ist Ha’adama die übliche Einordnung. Wenn Getreidemehl Geschmack und Charakter der Speise mitbestimmt, kann die Beracha anders sein. Schulchan Aruch 202:7 und 208:2.', reference:ouFoodGuide},
  {name:'Hummus', aliases:['Humus','Houmous','Kichererbsenpüree'], note:'Bei pürierten Kichererbsen spielt die Verarbeitung eine Rolle. Wenn du Hummus als Aufstrich mit Brot isst, kläre zuerst, ob er zur Brotmahlzeit gehört. Schulchan Aruch und Rema 202:7, 177:1 und 212:1.'},
  {name:'Smoothie', aliases:['Fruchtsmoothie','Obstsmoothie','grüner Smoothie'], note:'Bei einem Smoothie kommt es darauf an, ob er aus Saft, püriertem Obst oder einer Mischung besteht und wie er verzehrt wird. Schulchan Aruch und Rema 202:7–8.'},
  {name:'Falafel', aliases:['Falafeln'], note:'Bei Falafel zählen die Konsistenz der Kichererbsen und die Rolle von zusätzlichem Mehl. Wenn du sie in gewöhnlichem Pitabrot als Sandwich isst, ist das eine eigene Konstellation. Schulchan Aruch 202:7 und 212:1.'},
];
