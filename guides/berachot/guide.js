const before = {
  haetz: ['Ha’ez', 'בּוֹרֵא פְּרִי הָעֵץ', 'Bore Pri Ha’ez'],
  haadama: ['Ha’adama', 'בּוֹרֵא פְּרִי הָאֲדָמָה', 'Bore Pri Ha’adama'],
  shehakol: ['Schehakol', 'שֶׁהַכֹּל נִהְיָה בִּדְבָרוֹ', 'Schehakol Nihja Bidwaro'],
  hamotzi: ['Hamotzi', 'הַמּוֹצִיא לֶחֶם מִן הָאָרֶץ', 'Hamotzi Lechem Min Ha’arez'],
  mezonot: ['Mesonot', 'בּוֹרֵא מִינֵי מְזוֹנוֹת', 'Bore Mine Mesonot'],
  hagefen: ['Hagefen', 'בּוֹרֵא פְּרִי הַגָּפֶן', 'Bore Pri Hagafen'],
};
const after = {
  nefashot: ['Bore Nefaschot', 'בּוֹרֵא נְפָשׁוֹת'],
  hamazon: ['Birkat Hamason', 'בִּרְכַּת הַמָּזוֹן'],
  michya: ['Al Hamichja', 'עַל הַמִּחְיָה'],
  haetz: ['Al Ha’ez', 'עַל הָעֵץ'],
  hagefen: ['Al Hagefen', 'עַל הַגֶּפֶן'],
};
const groups = [
  ['haetz','nefashot','202:1','Wenn du diese Baumfrucht für sich isst, sagst du Ha’ez.', [
    ['Apfel','Äpfel','Aepfel'], ['Birne'], ['Kirschen','Kirsche'], ['Pflaume','Zwetschge'], ['Pfirsich'], ['Mango'], ['Orange','Apfelsine'], ['Mandarine'], ['Aprikose'], ['Avocado'], ['Kiwi'], ['Grapefruit'], ['Zitrone (pur)'], ['Nektarine'], ['Kaki','Persimone'], ['Quitte (gekocht, pur)','Quitte'], ['Walnuss'], ['Haselnuss','Haselnüsse'], ['Mandel','Mandeln'], ['Pistazien','Pistazie'], ['Pekannuss'], ['Cashew','Cashewnuss'],
  ]],
  ['haetz','haetz','202:1 und 208:1','Diese Frucht gehört zu den sieben Arten. Danach kommt bei ausreichender Menge Al Ha’ez.', [
    ['Weintrauben','Trauben','Weintraube'], ['Dattel','Datteln'], ['Feige','Feigen'], ['Granatapfel'], ['Oliven','Olive'],
  ]],
  ['haadama','nefashot','203:1, 203:3 und 205:1','Für diese Frucht oder dieses Gemüse gilt Ha’adama.', [
    ['Banane'], ['Erdbeeren','Erdbeere'], ['Ananas'], ['Melone'], ['Wassermelone'], ['Kartoffel (gekocht)','Kartoffel','Kartoffeln','Salzkartoffeln'], ['Gurke (roh)','Gurke','Salatgurke'], ['Tomate (roh)','Tomate'], ['Karotte (roh)','Karotte','Möhre','Moehre'], ['Brokkoli (gekocht)','Brokkoli'], ['Blumenkohl (gekocht)','Blumenkohl'], ['Paprika (roh)','Paprika'], ['Radieschen'], ['Kohlrabi'], ['Kürbis (gekocht)','Kürbis','Kuerbis'], ['Zucchini (gekocht)','Zucchini'], ['Rote Bete (gekocht)','Rote Bete','Rote Beete'], ['Erbsen (gekocht)','Erbsen'], ['Kichererbsen (gekocht)','Kichererbsen'], ['Linsen (gekocht)','Linsen'], ['Süßkartoffel (gekocht)','Süßkartoffel','Suesskartoffel'], ['Erdnüsse','Erdnuss'], ['Maiskolben (gekocht)','Maiskolben'], ['Blattsalat','Kopfsalat'],
  ]],
  ['shehakol','nefashot','204:1','Für diese Speise gilt Schehakol.', [
    ['Ei (gekocht)','Ei','Eier'], ['Naturjoghurt','Natur-Joghurt'], ['Milch','Kuhmilch'], ['Fisch (pur)','Fisch'], ['Hähnchen (pur)','Hähnchen','Haehnchen'], ['Käse (pur)','Käse','Kaese'],
  ]],
  ['shehakol','nefashot','202:8 und 204:1, 204:7','Für dieses Getränk gilt Schehakol. Bei Kaffee und Tee ist die Beracha danach davon abhängig, ob du die nötige Menge in der maßgeblichen Zeit trinkst.', [
    ['Apfelsaft'], ['Orangensaft'], ['Kaffee (schwarz)','Kaffee','Espresso'], ['Tee (pur)','Tee'],
  ]],
  ['hamotzi','hamazon','167:2 und 184:6','Für gewöhnliches Brot folgt nach der erforderlichen Menge Birkat Hamason.', [
    ['Brot (gewöhnlich)','Brot'], ['Brötchen (gewöhnlich)','Brötchen','Broetchen','Semmel','Schrippe','Weck'],
  ]],
  ['hagefen','hagefen','202:1 und 208:11','Wein und Traubensaft haben eine eigene Beracha. Bei der Beracha danach zählt die erforderliche Trinkmenge.', [
    ['Wein'], ['Traubensaft'],
  ]],
];
function expandGroups(foodGroups, reference) {
  return foodGroups.flatMap(([first, last, source, reason, names]) =>
    names.map(([name, ...aliases]) => ({name, aliases, first, last, source, reason, reference})));
}

const foods = [...expandGroups(groups), ...expandGroups(everydayGroups, ouFoodGuide)];
foods.push(
  {name:'Sufganija (frittiert)', aliases:['Sufganiyah','Sufgania','Sufganija','Sufganijot','Sufganiyot','Berliner','Krapfen','Berliner Pfannkuchen','Chanukka Krapfen'], question:'Wie wurde der Krapfen zubereitet?', options:[
    {label:'Klassisch in Öl frittiert', first:'mezonot', last:'michya', source:'168:13', reason:'Beim klassischen süßen Chanukka-Krapfen wird der Teig in Öl frittiert. Das gezeigte Ergebnis gilt für den üblichen Krapfen aus Getreideteig.', reference:['Meshiv, Sufganija','https://meshiv.co.il/en/shelot_vetshuvot/what-blessing-is-recited-on-a-sufganiyah/']},
    {label:'Im Ofen gebacken', note:'Bei einem Krapfen aus dem Ofen kommt es auf den Teig und darauf an, ob das Gebäck eine Mahlzeit bildet. Prüfe, wie deutlich süß der Teig schmeckt. Schulchan Aruch und Rema 168:6–7.'},
  ]},
  {name:'Hamantaschen', aliases:['Hamentaschen','Hamantashen','Haman Taschen','Oznei Haman','Ozne Haman','Osne Haman','Purim Gebäck'], first:'mezonot', last:'michya', source:'168:7 und 212:1', reason:'Für klassische gefüllte Purim-Kekse aus Getreideteig, als Gebäck gegessen, gilt Mesonot. Für Al Hamichja gelten die Mengenregeln für das Getreide im Gebäck.', reference:['OU, Guide to Blessings','https://oukosher.org/guide-to-blessings/']},
  {name:'Reis', aliases:['Reiskörner','Reiskoerner'], question:'Wie ist der Reis zubereitet?', options:[
    {label:'Pur gekocht', first:'mezonot', last:'nefashot', source:'208:7', reason:'Für gewöhnlichen pur gekochten Reis gilt nach der verbreiteten Auffassung Mesonot. Danach folgt bei ausreichender Menge Bore Nefaschot. Bei ganz gebliebenen Körnern gibt es abweichende Auffassungen.', reference:['Torat Har Etzion, The Blessing of Mezonot','https://etzion.org.il/en/halakha/orach-chaim/prayer-and-blessings/blessing-mezonot']},
    {label:'Als Reiswaffel', note:'Dazu gibt es unterschiedliche Auffassungen. Die Antwort hängt auch davon ab, ob die Waffel aus gepufften Körnern oder aus Reismehl gemacht wurde. Suche nach Reiswaffel.'},
    {label:'In einem gemischten Gericht', note:'Prüfe, welche Zutaten die Speise ausmachen und welche nur als Beilage dienen. Für gekochten Reis in einer Mischung siehe Schulchan Aruch 208:7 und 212:1.'},
  ]},
  {name:'Gekochter Reis', aliases:['Reis gekocht','Salzreis'], first:'mezonot', last:'nefashot', source:'208:7', reason:'Für gewöhnlichen pur gekochten Reis gilt nach der verbreiteten Auffassung Mesonot. Bei ganz gebliebenen Körnern gibt es abweichende Auffassungen.', reference:['Torat Har Etzion, The Blessing of Mezonot','https://etzion.org.il/en/halakha/orach-chaim/prayer-and-blessings/blessing-mezonot']},
  {name:'Reiswaffel', aliases:['Reiswaffeln','Puffreis'], note:'Bei Waffeln aus gepufften Reiskörnern gibt es mehrere halachische Auffassungen. Bei Produkten aus Reismehl gelten andere Erwägungen. Die Produktart und der eigene Minhag sind entscheidend. Schulchan Aruch 208:7–8.', reference:['OU, Beracha für Reiswaffeln','https://outorah.org/p/45623/']},
  {name:'Heidelbeeren',aliases:['Heidelbeere','Blaubeeren','Blaubeere'],first:'haetz',last:'nefashot',source:'203:2',reason:'Bei gewöhnlichen Heidelbeeren bleibt der verholzte Strauch über mehrere Jahre erhalten. Bei anderen Beeren kann die Beracha anders sein.',reference:['Peninei Halacha, Berachot 8','https://www.sefaria.org/Peninei_Halakhah%2C_Berakhot.8']},
  {name:'Himbeeren und Brombeeren',aliases:['Himbeeren','Himbeere','Brombeeren','Brombeere'],note:'Die Einordnung dieser Sträucher ist umstritten. Peninei Halacha nennt Ha’adama, weil die einzelnen Ruten nach dem Fruchttragen absterben. Andere Einordnungen kommen vor. Folge hier deinem Minhag.', reference:['Peninei Halacha, Berachot 8','https://www.sefaria.org/Peninei_Halakhah%2C_Berakhot.8']},
  {name:'Wasser', aliases:['Mineralwasser','Leitungswasser'], question:'Warum trinkst du das Wasser?', options:[
    {label:'Weil ich Durst habe', first:'shehakol', last:'nefashot', source:'204:7 und 210:1', reason:'Beim Trinken aus Durst gilt Schehakol.'},
    {label:'Nur um eine Tablette zu schlucken', note:'Trinkst du das Wasser ausschließlich zum Schlucken und hast dabei keinen Durst, entfällt die Beracha auf das Wasser. Schulchan Aruch 204:7.'},
  ]},
  {name:'Pizza', aliases:[], question:'Was weißt du über den Teig?', options:[
    {label:'Gewöhnlicher Brotteig', note:'Bei gewöhnlichem Brotteig sprechen viele Autoritäten Hamotzi. In einzelnen aschkenasischen Auffassungen spielt auch eine Rolle, ob du die Pizza als Mahlzeit isst. Dieser Fall bleibt zur redaktionellen Prüfung offen. Schulchan Aruch und Rema 168:7, 168:17.'},
    {label:'Mit Milch, Saft oder Zucker', note:'Hier kommt es darauf an, ob der Unterschied im Teig schmeckbar ist, wie stark er schmeckt und ob du die Pizza als Mahlzeit isst. Schulchan Aruch und Rema 168:6–7.'},
    {label:'Ich weiß es nicht', note:'Klär zuerst, wie der Teig gemacht wurde und ob du die Pizza als Mahlzeit isst.'},
  ]},
  {name:'Müsli', aliases:['Musli','Muesli'], note:'Müsli kann aus rohen oder gegarten Haferflocken, Getreidecrunch und Früchten bestehen. Zubereitung und die Rolle der Zutaten können die Beracha ändern. Die Varianten sind noch in Prüfung. Schulchan Aruch 208 und 212.'},
  {name:'Apfelmus', aliases:['Apfelmark'], note:'Entscheidend ist unter anderem, wie fein das Apfelmus püriert wurde. Die Varianten sind noch in Prüfung. Schulchan Aruch und Rema 202:7.'},
  {name:'Matza', aliases:['Matze','Mazze','Mazza','Matzah'], question:'Wann und wie isst du die gewöhnliche knusprige Matza?', options:[
    {label:'Außerhalb von Pessach als Kleinigkeit', source:'168:6–7', reason:'Die Antwort gilt für gewöhnliche, knusprige Matza. Weitere sefardische Bräuche kommen vor. Unmittelbar nach Pessach gibt es zusätzliche Einzelheiten.', reference:['Halacha Yomit, The Blessing on Matzah','https://halachayomit.co.il/en/default.aspx?HalachaID=1811&PageIndex=15'], variants:[
      {label:'Sefardisch • ein verbreiteter Minhag für einen Snack', minhag:'sephardi', first:'mezonot', last:'michya'},
      {label:'Aschkenasisch • gewöhnliche Matza', minhag:'ashkenazi', first:'hamotzi', last:'hamazon'},
    ]},
    {label:'Außerhalb von Pessach als Grundlage einer Mahlzeit', first:'hamotzi', last:'hamazon', source:'168:6', reason:'Wenn die Matza nach den halachischen Maßstäben die Grundlage einer ganzen Mahlzeit bildet, gelten Hamotzi und Birkat Hamason.'},
    {label:'An Pessach', first:'hamotzi', last:'hamazon', source:'168 und 475:1', reason:'Für gewöhnliche Matza an Pessach. Am Seder gibt es zusätzlich die Beracha für die Mizwa des Matzaessens.', reference:['Halacha Yomit, The Blessing on Matzah','https://halachayomit.co.il/en/default.aspx?HalachaID=1811&PageIndex=15']},
  ]},
  {name:'Süße Challa', aliases:['suesse challah','süßer Hefezopf','Hefezopf'], note:'Wie stark schmeckt die Süße im Teig, und isst du die Challa als Mahlzeit? Schulchan Aruch und Rema 168:6–7 setzen bei süßem Teig unterschiedliche Maßstäbe. Die konkreten Fälle sind noch in Prüfung.'},
);

foods.push(...everydayCases);

const field = document.querySelector('#food');
const tradition = document.querySelector('#tradition');
const suggestions = document.querySelector('#suggestions');
const answer = document.querySelector('#answer');
let currentFood;
let currentCase;

function normalize(value) {
  return value.toLowerCase().replaceAll('ß','ss').replace(/ae/g,'ä').replace(/oe/g,'ö').replace(/ue/g,'ü')
    .normalize('NFD').replace(/\p{M}/gu,'').replace(/[^a-z0-9]+/g,' ').trim();
}

function distance(a, b) {
  let previous = Array.from({length:b.length+1}, (_,i) => i);
  for (let i=1; i<=a.length; i++) {
    const row = [i];
    for (let j=1; j<=b.length; j++) {
      row[j] = Math.min(row[j-1]+1, previous[j]+1, previous[j-1]+Number(a[i-1]!==b[j-1]));
    }
    previous = row;
  }
  return previous[b.length];
}

function find(query) {
  const matches = [];
  for (const food of foods) {
    const names = [food.name, ...food.aliases].map(normalize);
    if (names.includes(query)) return {exact:food, matches:[]};
    const edits = Math.min(...names.map(name => distance(name, query)));
    if (names.some(name => name.startsWith(query))) matches.push({food, score:0});
    else if (query.length >= 4 && edits <= (query.length >= 8 ? 2 : 1)) matches.push({food, score:edits});
  }
  return {matches:matches.sort((a,b) => a.score-b.score).slice(0,3)};
}

function addButton(container, text, action) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = text;
  button.addEventListener('click', action);
  container.append(button);
}

function nefashotText() {
  const ashkenazi = tradition.value === 'ashkenazi';
  const ending = ashkenazi ? 'חֵי' : 'חַי';
  return `<details><summary>Wortlaut von Bore Nefaschot</summary>
    <p>Lesefassung: ${ashkenazi ? 'aschkenasisches Beispiel' : 'sefardisches Beispiel'}. Je nach Siddur kommen Varianten vor.</p>
    <p class="hebrew" lang="he" dir="rtl">בָּרוּךְ אַתָּה אֲדֹנָי אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, בּוֹרֵא נְפָשׁוֹת רַבּוֹת וְחֶסְרוֹנָן, עַל כָּל מַה שֶּׁבָּרָאתָ לְהַחֲיוֹת בָּהֶם נֶפֶשׁ כָּל חָי. בָּרוּךְ ${ending} הָעוֹלָמִים.</p>
    <p>Baruch Ata Adonaj, Elohenu Melech Ha’olam, Bore Nefaschot Rabot Wechesronan, Al Kol Ma Schebarata Lehachajot Bahem Nefesch Kol Chaj. Baruch ${ashkenazi ? 'Chej' : 'Chaj'} Ha’olamim.</p></details>`;
}

function blessing(result) {
  const [title, hebrew, reading] = before[result.first];
  const [end, endHebrew] = after[result.last];
  return `<h4>Vorher · ${title}</h4>
    <p class="hebrew" lang="he" dir="rtl">בָּרוּךְ אַתָּה אֲדֹנָי אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, ${hebrew}.</p>
    <p>Baruch Ata Adonaj, Elohenu Melech Ha’olam, ${reading}.</p>
    <h4>Danach · ${end}</h4><p lang="he" dir="rtl">${endHebrew}</p>
    <p>Bei der erforderlichen Menge innerhalb der maßgeblichen Essens- oder Trinkzeit.</p>
    ${result.last === 'nefashot' ? nefashotText() : '<p>Den vollständigen Wortlaut findest du in deinem Siddur.</p>'}`;
}

function sourceLink(result) {
  if (!result.reference) return '';
  const [name, url] = result.reference;
  return `<p><a href="${url}">${name}</a></p>`;
}

function render() {
  const food = currentFood;
  const result = currentCase || food;
  answer.innerHTML = `<div class="result"><h3>${food.name}</h3></div>`;
  const card = answer.firstElementChild;
  if (food.options) {
    const prompt = document.createElement('p');
    prompt.textContent = food.question;
    card.append(prompt);
    for (const option of food.options) {
      addButton(card, option.label, () => { currentCase=option; render(); answer.focus(); });
      card.lastElementChild.setAttribute('aria-pressed', String(option === currentCase));
    }
    if (!currentCase) return;
  }
  if (result.note) {
    const note = document.createElement('p');
    note.textContent = result.note;
    card.append(note);
    card.insertAdjacentHTML('beforeend', sourceLink(result));
    return;
  }
  if (result.variants) {
    for (const variant of result.variants.filter(v => tradition.value === 'compare' || v.minhag === tradition.value)) {
      card.insertAdjacentHTML('beforeend', `<p><strong>${variant.label}</strong></p>${blessing(variant)}`);
    }
  } else {
    card.insertAdjacentHTML('beforeend', blessing(result));
  }
  card.insertAdjacentHTML('beforeend', `<details><summary>Warum diese Beracha?</summary>
    <p>${result.reason}</p><p>Orach Chajim ${result.source}.</p>${sourceLink(result)}
    <p>Diese Einordnung gilt für die beschriebene Speise für sich. In einer Brotmahlzeit oder als Teil eines gemischten Gerichts kann die Beracha anders sein.</p></details>`);
}

function choose(food, fromSuggestion=false) {
  currentFood=food;
  currentCase=undefined;
  suggestions.replaceChildren();
  if (fromSuggestion) field.value=food.name;
  render();
  if (fromSuggestion) answer.focus();
}

answer.tabIndex=-1;
field.addEventListener('input', () => {
  currentFood=undefined;
  currentCase=undefined;
  suggestions.replaceChildren();
  answer.replaceChildren();
  const query=normalize(field.value);
  if (!query) return;
  const {exact, matches}=find(query);
  if (exact) { choose(exact); return; }
  if (!matches.length) {
    answer.textContent='Dieses Lebensmittel haben wir noch nicht gefunden. Versuch einen anderen Namen oder suche nach der Hauptzutat.';
    return;
  }
  for (const {food, score} of matches) {
    addButton(suggestions, score ? `Meintest du ${food.name}?` : food.name, () => choose(food,true));
  }
});
tradition.addEventListener('change', () => { if (currentFood) render(); });

for (const shortcut of document.querySelectorAll('[data-food]')) {
  shortcut.addEventListener('click', () => {
    const {exact} = find(normalize(shortcut.dataset.food));
    if (exact) choose(exact, true);
  });
}
