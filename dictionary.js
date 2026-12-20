"use strict";

// CORTEX — словарь. Подключать ПОСЛЕ pages.js.

// Корни: [как пишется, язык (g = греч., l = лат.), English, Русский, Türkmen]
const ROOTS = {
  cyto: ["cyto- (kýtos)", "g", "cell", "клетка", "öýjük"],
  logy: ["-logia (lógos)", "g", "science", "наука, учение", "ylym"],
  bio: ["bio- (bíos)", "g", "life", "жизнь", "ýaşaýyş"],
  cell: ["cellula", "l", "small room", "комнатка", "kiçi otag"],
  nucle: ["nucleus", "l", "kernel", "ядрышко ореха", "maňyz"],
  plasm: ["-plasma (plásma)", "g", "formed substance", "оформленное вещество", "şekillenen madda"],
  membr: ["membrana", "l", "thin skin", "кожица, перепонка", "inçe perde"],
  mito: ["mito- (mítos)", "g", "thread", "нить", "sapak"],
  chondr: ["chondrion", "g", "small grain", "зёрнышко", "däneje"],
  soma: ["-soma (sôma)", "g", "body", "тело", "beden"],
  chloro: ["chloro- (chlōrós)", "g", "green", "зелёный", "ýaşyl"],
  plast: ["-plast (plastós)", "g", "formed", "вылепленный", "şekil berlen"],
  lyso: ["lyso- (lýsis)", "g", "dissolving", "растворение", "eretmek"],
  vacu: ["vacuus", "l", "empty", "пустой", "boş"],
  gen: ["gen- (génos)", "g", "birth, origin", "род, происхождение", "gelip çykyş"],
  chromo: ["chromo- (chrôma)", "g", "colour", "цвет", "reňk"],
  type: ["-type (týpos)", "g", "form, imprint", "отпечаток, образец", "nusga"],
  pheno: ["pheno- (phaínō)", "g", "to show", "являть, показывать", "görkezmek"],
  meio: ["meiosis", "g", "decrease", "уменьшение", "azalma"],
  allel: ["allēlōn", "g", "of each other", "друг друга", "biri-biriniň"],
  muta: ["mutare", "l", "to change", "изменять", "üýtgetmek"],
  micro: ["micro- (mikrós)", "g", "small", "маленький", "kiçi"],
  bacter: ["baktērion", "g", "little rod", "палочка", "taýajyk"],
  virus: ["virus", "l", "poison", "яд", "zäher"],
  phage: ["-phage (phageîn)", "g", "to eat", "пожирать", "iýmek"],
  anti: ["anti-", "g", "against", "против", "garşy"],
  myco: ["myco- (mýkēs)", "g", "fungus", "гриб", "kömelek"],
  histo: ["histo- (histós)", "g", "tissue", "ткань", "dokuma"],
  tomy: ["-tomia (tomḗ)", "g", "cutting", "рассечение", "kesmek"],
  physio: ["physio- (phýsis)", "g", "nature", "природа", "tebigat"],
  en: ["en-", "g", "in", "в, внутри", "içinde"],
  zyme: ["zýmē", "g", "leaven", "закваска", "hamyrmaýa"],
  osmo: ["ōsmós", "g", "push", "толчок", "itergi"]
};

// [раздел, [названия], [определения], "корни"]
const TERMS = [
  ["c", ["Cytology", "Цитология", "Sitologiýa"], ["The branch of biology that studies cells.", "Раздел биологии, изучающий клетку.", "Öýjügi öwrenýän biologiýa bölümi."], "cyto logy"],
  ["c", ["Cell", "Клетка", "Öýjük"], ["The basic unit of life.", "Основная единица жизни.", "Ýaşaýşyň esasy birligi."], "cell"],
  ["c", ["Nucleus", "Ядро", "Ýadro"], ["Stores most of the cell’s DNA.", "Хранит основную часть ДНК клетки.", "Öýjügiň DNK-synyň köpüsini saklaýar."], "nucle"],
  ["c", ["Cytoplasm", "Цитоплазма", "Sitoplazma"], ["The cell contents between membrane and nucleus.", "Содержимое клетки между мембраной и ядром.", "Membrana bilen ýadronyň arasyndaky öýjük düzümi."], "cyto plasm"],
  ["c", ["Membrane", "Мембрана", "Membrana"], ["Controls what enters and leaves the cell.", "Регулирует, что входит в клетку и выходит из неё.", "Öýjüge girýän we çykýan maddalary sazlaýar."], "membr"],
  ["c", ["Mitochondrion", "Митохондрия", "Mitohondriýa"], ["Produces most of the cell’s ATP.", "Производит большую часть АТФ клетки.", "Öýjügiň ATF-niň köpüsini öndürýär."], "mito chondr"],
  ["c", ["Ribosome", "Рибосома", "Ribosoma"], ["Builds proteins.", "Синтезирует белки.", "Belok sintezleýär."], "soma"],
  ["c", ["Chloroplast", "Хлоропласт", "Hloroplast"], ["The site of photosynthesis.", "Место фотосинтеза.", "Fotosinteziň geçýän ýeri."], "chloro plast"],
  ["c", ["Lysosome", "Лизосома", "Lizosoma"], ["Digests unneeded material in the cell.", "Переваривает ненужные вещества в клетке.", "Öýjükdäki gerekmejek maddalary dargadýar."], "lyso soma"],
  ["c", ["Vacuole", "Вакуоль", "Wakuol"], ["A membrane sac for storage.", "Мембранный пузырёк для запасания веществ.", "Maddalary saklaýan membranaly haltajyk."], "vacu"],
  ["g", ["Genetics", "Генетика", "Genetika"], ["The science of heredity and variation.", "Наука о наследственности и изменчивости.", "Nesil yzarlaýjylyk we üýtgeýjilik baradaky ylym."], "gen"],
  ["g", ["Gene", "Ген", "Gen"], ["A unit of heredity.", "Единица наследственности.", "Nesil yzarlaýjylygyň birligi."], "gen"],
  ["g", ["Chromosome", "Хромосома", "Hromosoma"], ["A DNA molecule packed with proteins.", "Молекула ДНК, упакованная с белками.", "Beloklar bilen gaplanan DNK molekulasy."], "chromo soma"],
  ["g", ["Genotype", "Генотип", "Genotip"], ["The genetic makeup of an organism.", "Совокупность генов организма.", "Organizmiň genleriniň toplumy."], "gen type"],
  ["g", ["Phenotype", "Фенотип", "Fenotip"], ["The observable traits of an organism.", "Наблюдаемые признаки организма.", "Organizmiň daşky alamatlary."], "pheno type"],
  ["g", ["Allele", "Аллель", "Allel"], ["One of the variants of a gene.", "Один из вариантов гена.", "Geniň görnüşleriniň biri."], "allel"],
  ["g", ["Mitosis", "Митоз", "Mitoz"], ["Division giving two identical cells.", "Деление на две одинаковые клетки.", "Iki meňzeş öýjük berýän bölünme."], "mito"],
  ["g", ["Meiosis", "Мейоз", "Meýoz"], ["Division that halves the chromosome number.", "Деление, уменьшающее число хромосом вдвое.", "Hromosomalaryň sanyny iki esse azaldýan bölünme."], "meio"],
  ["g", ["Mutation", "Мутация", "Mutasiýa"], ["A change in genetic material.", "Изменение генетического материала.", "Genetik materialyň üýtgemegi."], "muta"],
  ["m", ["Microbiology", "Микробиология", "Mikrobiologiýa"], ["The study of microorganisms.", "Наука о микроорганизмах.", "Mikroorganizmler baradaky ylym."], "micro bio logy"],
  ["m", ["Bacterium", "Бактерия", "Bakteriýa"], ["A single-celled organism without a nucleus.", "Одноклеточный организм без ядра.", "Ýadrosyz bir öýjükli organizm."], "bacter"],
  ["m", ["Virus", "Вирус", "Wirus"], ["Reproduces only inside living cells.", "Размножается только внутри живых клеток.", "Diňe diri öýjükde köpelýär."], "virus"],
  ["m", ["Bacteriophage", "Бактериофаг", "Bakteriofag"], ["A virus that infects bacteria.", "Вирус, заражающий бактерии.", "Bakteriýalary zaýalaýan wirus."], "bacter phage"],
  ["m", ["Antibiotic", "Антибиотик", "Antibiotik"], ["A drug that acts against bacteria.", "Вещество, действующее против бактерий.", "Bakteriýalara garşy täsir edýän madda."], "anti bio"],
  ["m", ["Mycology", "Микология", "Mikologiýa"], ["The study of fungi.", "Наука о грибах.", "Kömelekler baradaky ylym."], "myco logy"],
  ["o", ["Biology", "Биология", "Biologiýa"], ["The science of life.", "Наука о жизни.", "Ýaşaýyş baradaky ylym."], "bio logy"],
  ["o", ["Anatomy", "Анатомия", "Anatomiýa"], ["The study of body structure.", "Наука о строении организма.", "Bedeniň gurluşy baradaky ylym."], "tomy"],
  ["o", ["Physiology", "Физиология", "Fiziologiýa"], ["The study of how organisms function.", "Наука о функциях организма.", "Organizmiň işleýşi baradaky ylym."], "physio logy"],
  ["o", ["Histology", "Гистология", "Gistologiýa"], ["The study of tissues.", "Наука о тканях.", "Dokumalar baradaky ylym."], "histo logy"],
  ["o", ["Enzyme", "Фермент (энзим)", "Ferment"], ["A biological catalyst.", "Биологический катализатор.", "Biologik katalizator."], "en zyme"],
  ["o", ["Osmosis", "Осмос", "Osmos"], ["Movement of water across a semipermeable membrane.", "Движение воды через полупроницаемую мембрану.", "Suwuň ýarym geçiriji membranadan geçmegi."], "osmo"]
];

const FILTERS = [
  ["all", ["All", "Все", "Ählisi"]],
  ["fav", ["★ Favorites", "★ Избранное", "★ Saýlananlar"]],
  ["c", ["Cytology", "Цитология", "Sitologiýa"]],
  ["g", ["Genetics", "Генетика", "Genetika"]],
  ["m", ["Microbiology", "Микробиология", "Mikrobiologiýa"]],
  ["o", ["General", "Общие", "Umumy"]]
];

const ORIGIN = { g: ["Greek", "греч.", "grekçe"], l: ["Latin", "лат.", "latynça"] };

let favorites;
try {
  favorites = new Set(JSON.parse(storage.get("cortex-favorites", "[]")));
} catch {
  favorites = new Set();
}
let activeFilter = "all";

document.head.insertAdjacentHTML("beforeend", `<style>
  .chips { display: flex; gap: 8px; overflow-x: auto; padding: 12px 0; }
  .chip { flex: none; min-height: 40px; padding: 0 14px; border: 1px solid var(--border); border-radius: 12px; background: var(--surface); color: var(--muted); }
  .chip.on { background: var(--accent); color: white; }
  .term { position: relative; }
  .term summary { list-style: none; padding-right: 44px; }
  .term summary::-webkit-details-marker { display: none; }
  .term summary span { display: block; margin-top: 6px; font-weight: 400; font-size: 13px; line-height: 1.5; color: var(--muted); }
  .star { position: absolute; top: 6px; right: 6px; width: 44px; height: 44px; border: 0; background: none; color: var(--accent-light); font-size: 24px; }
  .root { margin-top: 10px; padding: 10px 12px; border-radius: 11px; background: var(--surface-2); font-size: 13px; line-height: 1.5; }
</style>`);

function renderDictionary(body) {
  body.innerHTML = `<input class="find" type="search" placeholder="${t(ui.find)}">
    <div class="chips"></div><div class="list"></div>`;

  const find = body.querySelector(".find");
  const chips = body.querySelector(".chips");
  const list = body.querySelector(".list");
  const empty = ["Nothing here yet.", "Здесь пока пусто.", "Bu ýer häzirlikçe boş."];

  function show() {
    const query = find.value.trim().toLowerCase();
    list.innerHTML = "";

    TERMS.forEach(([group, names, texts, roots]) => {
      const id = names[0];
      const inGroup = activeFilter === "all" || activeFilter === group ||
        (activeFilter === "fav" && favorites.has(id));
      if (!inGroup || !names.join(" ").toLowerCase().includes(query)) return;

      const rootLines = roots.split(" ").map(key => {
        const [word, origin, ...meaning] = ROOTS[key];
        return `<div><b>${word}</b>, ${t(ORIGIN[origin])}: ${t(meaning)}</div>`;
      }).join("");

      const card = document.createElement("div");
      card.className = "item term";
      card.innerHTML = `
        <details><summary>${t(names)}<span>${t(texts)}</span></summary>
          <div class="root">${rootLines}</div></details>
        <button class="star" aria-label="Favorite">${favorites.has(id) ? "★" : "☆"}</button>`;

      card.querySelector(".star").onclick = event => {
        if (favorites.has(id)) favorites.delete(id);
        else favorites.add(id);
        storage.set("cortex-favorites", JSON.stringify([...favorites]));
        event.target.textContent = favorites.has(id) ? "★" : "☆";
        if (activeFilter === "fav") show();
      };
      list.append(card);
    });

    if (!list.children.length) list.innerHTML = `<p class="empty-message">${t(empty)}</p>`;
  }

  FILTERS.forEach(([key, label]) => {
    const chip = document.createElement("button");
    chip.className = "chip" + (key === activeFilter ? " on" : "");
    chip.textContent = t(label);
    chip.onclick = () => {
      activeFilter = key;
      chips.querySelectorAll(".chip").forEach(c => c.classList.toggle("on", c === chip));
      show();
    };
    chips.append(chip);
  });

  find.oninput = show;
  show();
}

// Заменяем простой словарь из pages.js на новый
const basicRenderPage = renderPage;
renderPage = name => {
  basicRenderPage(name);
  if (name === "dictionary") renderDictionary(pageView.querySelector(".page-body"));
};

route();
"use strict";

// CORTEX — термины, часть 2. Подключать ПОСЛЕ dictionary.js.

// "ключ|слово|g или l|English|Русский|Türkmen"
`kinesis|kínēsis|g|movement|движение|hereket
karyo|káryon|g|nut, nucleus|орех, ядро|hoz, ýadro
phago|phageîn|g|to eat|пожирать|iýmek
endo|éndon|g|inside|внутри|içinde
exo|éxō|g|outside|снаружи|daşynda
cyte|kýtos|g|cell|клетка|öýjük
centro|kéntron|g|centre|центр|merkez
pro|pró|g|before|до, перед|öň
eu|eû|g|good, true|хороший, настоящий|ýagşy, hakyky
homo|homós|g|same|одинаковый|meňzeş
hetero|héteros|g|different|другой|başga
zygo|zygón|g|yoke, pair|пара, соединение|jübüt
gamet|gamétēs|g|spouse|супруг|är-aýal
haplo|haplóos|g|single|одинарный|ýeke
diplo|diplóos|g|double|двойной|goşa
trans|trans|l|across|через, пере-|üstünden
scrib|scribere|l|to write|писать|ýazmak
lat|latum|l|carried|перенесённый|geçirilen
replic|replicare|l|to repeat|повторять|gaýtalamak
aero|aḗr|g|air|воздух|howa
an|an-|g|without|без|-syz
coccus|kókkos|g|grain, berry|зерно|däne
bacill|bacillum|l|little rod|палочка|taýajyk
strepto|streptós|g|twisted chain|цепочка|zynjyr
staphylo|staphylḗ|g|bunch of grapes|гроздь винограда|üzüm salkymy
patho|páthos|g|disease|болезнь|kesel
syn|sýn|g|together|вместе|bilelikde
auto|autós|g|self|сам|özi
troph|trophḗ|g|food|питание|iýmit
erythro|erythrós|g|red|красный|gyzyl
leuko|leukós|g|white|белый|ak
thrombo|thrómbos|g|clot|сгусток|lagta
hemo|haîma|g|blood|кровь|gan
glob|globus|l|ball|шар|şar
neur|neûron|g|nerve|нерв|nerw
cardio|kardía|g|heart|сердце|ýürek
hepat|hêpar|g|liver|печень|bagyr
nephr|nephrós|g|kidney|почка|böwrek
osteo|ostéon|g|bone|кость|süňk
myo|mŷs|g|muscle|мышца|myşsa
derm|dérma|g|skin|кожа|deri
gastr|gastḗr|g|stomach|желудок|aşgazan
itis|-itis|g|inflammation|воспаление|sowuklama
hyper|hypér|g|above|над, сверх|ýokary
hypo|hypó|g|below|под, ниже|aşak
iso|ísos|g|equal|равный|deň
ton|tónos|g|tension|напряжение|dartgynlylyk
photo|phôs|g|light|свет|ýagtylyk
thesis|sýnthesis|g|putting together|соединение|birleşdirme
glyco|glykýs|g|sweet|сладкий|süýji
poly|polýs|g|many|много|köp
mono|mónos|g|one|один|bir
sacch|sákcharon|g|sugar|сахар|gant
stasis|stásis|g|standing still|постоянство|durnuklylyk`
  .split("\n").forEach(line => {
    const [key, ...data] = line.split("|");
    ROOTS[key] = data;
  });

// "раздел|English|Русский|Türkmen|определение EN|RU|TM|корни"
`c|Cytokinesis|Цитокинез|Sitokinez|Division of the cytoplasm.|Деление цитоплазмы.|Sitoplazmanyň bölünmegi.|cyto kinesis
c|Nucleolus|Ядрышко|Ýadrojyk|Where ribosome parts are made.|Место сборки частей рибосом.|Ribosoma böleklerini ýasaýan ýer.|nucle
c|Karyotype|Кариотип|Kariotip|The full chromosome set.|Набор хромосом клетки.|Öýjügiň hromosoma toplumy.|karyo type
c|Phagocytosis|Фагоцитоз|Fagositoz|Engulfing solid particles.|Захват твёрдых частиц.|Gaty bölejikleri ýuwutmak.|phago cyte
c|Endocytosis|Эндоцитоз|Endositoz|Uptake of material into a cell.|Поглощение веществ клеткой.|Maddalaryň öýjüge alynmagy.|endo cyte
c|Exocytosis|Экзоцитоз|Ekzositoz|Release of material from a cell.|Выведение веществ из клетки.|Maddalaryň öýjükden çykarylmagy.|exo cyte
c|Centrosome|Центросома|Sentrosoma|Organizes microtubules.|Организует микротрубочки.|Mikroturbajyklary guraýar.|centro soma
c|Prokaryote|Прокариот|Prokariot|A cell without a nucleus.|Клетка без ядра.|Ýadrosyz öýjük.|pro karyo
c|Eukaryote|Эукариот|Eukariot|A cell with a nucleus.|Клетка с ядром.|Ýadroly öýjük.|eu karyo
c|Chromatin|Хроматин|Hromatin|DNA with proteins.|ДНК с белками.|Beloklar bilen DNK.|chromo
g|Homozygote|Гомозигота|Gomozigota|Has two identical alleles.|Имеет два одинаковых аллеля.|Iki meňzeş alleli bar.|homo zygo
g|Heterozygote|Гетерозигота|Geterozigota|Has two different alleles.|Имеет два разных аллеля.|Iki dürli alleli bar.|hetero zygo
g|Zygote|Зигота|Zigota|A fertilized egg.|Оплодотворённая яйцеклетка.|Tohumlanan ýumurtga öýjügi.|zygo
g|Gamete|Гамета|Gameta|A sex cell.|Половая клетка.|Jyns öýjügi.|gamet
g|Haploid|Гаплоидный|Gaploid|With one chromosome set.|С одним набором хромосом.|Bir hromosoma toplumly.|haplo
g|Diploid|Диплоидный|Diploid|With two chromosome sets.|С двумя наборами хромосом.|Iki hromosoma toplumly.|diplo
g|Genome|Геном|Genom|All genetic material of an organism.|Весь генетический материал организма.|Organizmiň ähli genetik materialy.|gen
g|Transcription|Транскрипция|Transkripsiýa|Making RNA from DNA.|Синтез РНК по ДНК.|DNK esasynda RNK sintezi.|trans scrib
g|Translation|Трансляция|Translýasiýa|Making protein from mRNA.|Синтез белка по мРНК.|mRNK esasynda belok sintezi.|trans lat
g|Replication|Репликация|Replikasiýa|Copying of DNA.|Удвоение ДНК.|DNK-nyň iki esse köpelmegi.|replic
m|Aerobe|Аэроб|Aerob|Lives using oxygen.|Живёт с использованием кислорода.|Kislorody ulanyp ýaşaýar.|aero bio
m|Anaerobe|Анаэроб|Anaerob|Can live without oxygen.|Может жить без кислорода.|Kislorodsyz ýaşap bilýär.|an aero bio
m|Coccus|Кокк|Kokk|A spherical bacterium.|Шаровидная бактерия.|Şar şekilli bakteriýa.|coccus
m|Bacillus|Бацилла|Basilla|A rod-shaped bacterium.|Палочковидная бактерия.|Taýajyk şekilli bakteriýa.|bacill
m|Streptococcus|Стрептококк|Streptokokk|Cocci in chains.|Кокки в виде цепочек.|Zynjyr görnüşli kokklar.|strepto coccus
m|Staphylococcus|Стафилококк|Stafilokokk|Cocci in clusters.|Кокки в виде гроздей.|Salkym görnüşli kokklar.|staphylo coccus
m|Pathogen|Патоген|Patogen|Causes disease.|Вызывает болезнь.|Kesel döredýär.|patho gen
m|Symbiosis|Симбиоз|Simbioz|Close living together of species.|Тесное сожительство видов.|Görnüşleriň bilelikde ýaşamagy.|syn bio
m|Autotroph|Автотроф|Awtotrof|Makes its own organic food.|Сам создаёт органические вещества.|Organiki maddany özi öndürýär.|auto troph
m|Heterotroph|Гетеротроф|Geterotrof|Uses ready organic food.|Питается готовой органикой.|Taýýar organiki madda bilen iýmitlenýär.|hetero troph
o|Erythrocyte|Эритроцит|Eritrosit|Red blood cell.|Красная клетка крови.|Ganyň gyzyl öýjügi.|erythro cyte
o|Leukocyte|Лейкоцит|Leýkosit|White blood cell.|Белая клетка крови.|Ganyň ak öýjügi.|leuko cyte
o|Thrombocyte|Тромбоцит|Trombosit|Helps blood clot.|Участвует в свёртывании крови.|Ganyň lagtalanmagyna kömek edýär.|thrombo cyte
o|Hemoglobin|Гемоглобин|Gemoglobin|Carries oxygen in blood.|Переносит кислород в крови.|Ganda kislorod daşaýar.|hemo glob
o|Neuron|Нейрон|Neýron|A nerve cell.|Нервная клетка.|Nerw öýjügi.|neur
o|Cardiology|Кардиология|Kardiologiýa|The study of the heart.|Наука о сердце.|Ýürek baradaky ylym.|cardio logy
o|Hepatocyte|Гепатоцит|Gepatosit|A liver cell.|Клетка печени.|Bagyr öýjügi.|hepat cyte
o|Nephron|Нефрон|Nefron|The working unit of the kidney.|Структурная единица почки.|Böwregiň gurluş birligi.|nephr
o|Osteocyte|Остеоцит|Osteosit|A bone cell.|Клетка кости.|Süňk öýjügi.|osteo cyte
o|Myocyte|Миоцит|Miosit|A muscle cell.|Мышечная клетка.|Myşsa öýjügi.|myo cyte
o|Dermis|Дерма|Derma|The layer under the epidermis.|Слой кожи под эпидермисом.|Epidermisiň aşagyndaky deri gatlagy.|derm
o|Gastritis|Гастрит|Gastrit|Inflammation of the stomach lining.|Воспаление слизистой желудка.|Aşgazanyň nemli gatlagynyň sowuklamasy.|gastr itis
o|Hypertonic|Гипертонический|Gipertonik|Higher solute concentration.|С большей концентрацией веществ.|Maddalaryň konsentrasiýasy ýokary.|hyper ton
o|Hypotonic|Гипотонический|Gipotonik|Lower solute concentration.|С меньшей концентрацией веществ.|Maddalaryň konsentrasiýasy pes.|hypo ton
o|Isotonic|Изотонический|Izotonik|Equal solute concentration.|С равной концентрацией веществ.|Maddalaryň konsentrasiýasy deň.|iso ton
o|Photosynthesis|Фотосинтез|Fotosintez|Making sugar using light.|Образование сахара на свету.|Ýagtylykda gant emele gelmegi.|photo thesis
o|Glycolysis|Гликолиз|Glikoliz|Breakdown of glucose.|Расщепление глюкозы.|Glýukozanyň dargamagy.|glyco lyso
o|Polysaccharide|Полисахарид|Polisaharid|A long chain of sugars.|Длинная цепь сахаров.|Gantlaryň uzyn zynjyry.|poly sacch
o|Monosaccharide|Моносахарид|Monosaharid|A simple sugar.|Простой сахар.|Ýönekeý gant.|mono sacch
o|Homeostasis|Гомеостаз|Gomeostaz|Keeping the internal environment stable.|Постоянство внутренней среды.|Içki gurşawyň durnuklylygy.|homo stasis`
  .split("\n").forEach(line => {
    const [group, en, ru, tm, defEn, defRu, defTm, roots] = line.split("|");
    TERMS.push([group, [en, ru, tm], [defEn, defRu, defTm], roots]);
  });

route();
"use strict";

// CORTEX — термины, часть 3. Подключать ПОСЛЕ terms2.js.

`tri|tri-|g|three|три|üç
morph|morphḗ|g|shape|форма|şekil
skelet|skeletós|g|dried frame|остов|süňk karkasy
proto|prôtos|g|first|первый|ilkinji
apo|apó|g|away|от, прочь|daşlaşma
ptosis|ptôsis|g|falling|падение|gaçma
rhiza|rhíza|g|root|корень|kök
sept|sēptikós|g|rotting|гниение|çüýreme
chemo|chēmeía|g|chemistry|химия|himiýa
taxis|táxis|g|arrangement, movement|расположение, движение|tertip, hereket
zoo|zôion|g|animal|животное|haýwan
oiko|oîkos|g|house|дом|öý
ana|aná|g|up|вверх|ýokary
cata|katá|g|down|вниз|aşak
meta|metá|g|change|изменение|üýtgeme
bol|bolḗ|g|throw|бросок|zyňma
blast|blastós|g|bud, sprout|росток|pyntyk
crine|krínō|g|to separate|отделять|bölüp çykarmak
oxy|oxýs|g|sharp (oxygen)|кислый (кислород)|turşy (kislorod)
amyl|ámylon|g|starch|крахмал|krahmal
lipo|lípos|g|fat|жир|ýag`
  .split("\n").forEach(line => {
    const [key, ...data] = line.split("|");
    ROOTS[key] = data;
  });

`g|Autosome|Аутосома|Autosoma|A non-sex chromosome.|Неполовая хромосома.|Jyns däl hromosoma.|auto soma
g|Trisomy|Трисомия|Trisomiýa|Three copies of a chromosome.|Три копии одной хромосомы.|Bir hromosomanyň üç nusgasy.|tri soma
g|Monosomy|Моносомия|Monosomiýa|One chromosome of a pair is missing.|В паре не хватает одной хромосомы.|Jübütde bir hromosoma ýetmeýär.|mono soma
g|Polymorphism|Полиморфизм|Polimorfizm|Several forms in one species.|Несколько форм внутри вида.|Bir görnüşde birnäçe şekil.|poly morph
c|Chromoplast|Хромопласт|Hromoplast|A plastid with coloured pigments.|Пластида с цветными пигментами.|Reňkli pigmentli plastida.|chromo plast
c|Leucoplast|Лейкопласт|Leýkoplast|A colourless storage plastid.|Бесцветная запасающая пластида.|Reňksiz ätiýaçlyk plastidasy.|leuko plast
c|Cytoskeleton|Цитоскелет|Sitoskelet|The protein framework of a cell.|Белковый каркас клетки.|Öýjügiň belok karkasy.|cyto skelet
c|Protoplast|Протопласт|Protoplast|A cell without its wall.|Клетка без клеточной стенки.|Diwarsyz öýjük.|proto plast
c|Autophagy|Аутофагия|Autofagiýa|A cell digests its own parts.|Клетка переваривает свои части.|Öýjük öz böleklerini siňdirýär.|auto phago
c|Plasmolysis|Плазмолиз|Plazmoliz|Protoplast shrinks from the cell wall.|Отставание протопласта от стенки.|Protoplastyň diwardan aýrylmagy.|plasm lyso
c|Apoptosis|Апоптоз|Apoptoz|Programmed cell death.|Программируемая гибель клетки.|Öýjügiň programmalaşdyrylan ölümi.|apo ptosis
m|Bacteriology|Бактериология|Bakteriologiýa|The study of bacteria.|Наука о бактериях.|Bakteriýalar baradaky ylym.|bacter logy
m|Virology|Вирусология|Wirusologiýa|The study of viruses.|Наука о вирусах.|Wiruslar baradaky ylym.|virus logy
m|Antigen|Антиген|Antigen|A substance that triggers immunity.|Вещество, вызывающее иммунный ответ.|Immun jogap döredýän madda.|anti gen
m|Mycorrhiza|Микориза|Mikoriza|Partnership of fungus and roots.|Союз гриба и корней растения.|Kömelek bilen köküň arkalaşygy.|myco rhiza
m|Antiseptic|Антисептик|Antiseptik|Kills or stops microbes on tissues.|Подавляет микробы на тканях.|Dokumalardaky mikroblary basyp ýatyrýar.|anti sept
m|Chemotaxis|Хемотаксис|Hemotaksis|Movement toward or away from chemicals.|Движение к веществу или от него.|Himiki madda tarap ýa-da ondan hereket.|chemo taxis
o|Zoology|Зоология|Zoologiýa|The study of animals.|Наука о животных.|Haýwanlar baradaky ylym.|zoo logy
o|Ecology|Экология|Ekologiýa|The study of organisms and environment.|Наука об организмах и среде.|Organizmler we gurşaw baradaky ylym.|oiko logy
o|Morphology|Морфология|Morfologiýa|The study of form.|Наука о форме и строении.|Şekil we gurluş baradaky ylym.|morph logy
o|Metabolism|Метаболизм|Metabolizm|All chemical reactions in an organism.|Все химические реакции организма.|Organizmdäki ähli himiki reaksiýalar.|meta bol
o|Anabolism|Анаболизм|Anabolizm|Building complex molecules.|Синтез сложных веществ.|Çylşyrymly maddalaryň sintezi.|ana bol
o|Catabolism|Катаболизм|Katabolizm|Breaking down molecules.|Расщепление веществ.|Maddalaryň dargamagy.|cata bol
o|Hemolysis|Гемолиз|Gemoliz|Destruction of red blood cells.|Разрушение эритроцитов.|Eritrositleriň dargamagy.|hemo lyso
o|Neurology|Неврология|Newrologiýa|The study of the nervous system.|Наука о нервной системе.|Nerw ulgamy baradaky ylym.|neur logy
o|Dermatology|Дерматология|Dermatologiýa|The study of skin.|Наука о коже.|Deri baradaky ylym.|derm logy
o|Nephritis|Нефрит|Nefrit|Inflammation of the kidney.|Воспаление почки.|Böwregiň sowuklamasy.|nephr itis
o|Hepatitis|Гепатит|Gepatit|Inflammation of the liver.|Воспаление печени.|Bagryň sowuklamasy.|hepat itis
o|Myocardium|Миокард|Miokard|Heart muscle.|Сердечная мышца.|Ýürek myşsasy.|myo cardio
o|Osteoblast|Остеобласт|Osteoblast|A bone-building cell.|Клетка, строящая кость.|Süňk emele getirýän öýjük.|osteo blast
o|Endocrine|Эндокринный|Endokrin|Secreting into the blood.|Выделяющий в кровь.|Gana bölüp çykarýan.|endo crine
o|Exocrine|Экзокринный|Ekzokrin|Secreting through ducts.|Выделяющий через протоки.|Akarlar arkaly bölüp çykarýan.|exo crine
o|Hypoxia|Гипоксия|Gipoksiýa|Lack of oxygen in tissues.|Недостаток кислорода в тканях.|Dokumalarda kislorodyň ýetmezligi.|hypo oxy
o|Hyperglycemia|Гипергликемия|Giperglikemiýa|High blood sugar.|Повышенный сахар в крови.|Ganda gandyň köpelmegi.|hyper glyco hemo
o|Amylase|Амилаза|Amilaza|An enzyme that digests starch.|Фермент, расщепляющий крахмал.|Krahmaly dargadýan ferment.|amyl
o|Lipase|Липаза|Lipaza|An enzyme that digests fats.|Фермент, расщепляющий жиры.|Ýaglary dargadýan ferment.|lipo`
  .split("\n").forEach(line => {
    const [group, en, ru, tm, defEn, defRu, defTm, roots] = line.split("|");
    TERMS.push([group, [en, ru, tm], [defEn, defRu, defTm], roots]);
  });

route();
"use strict";

// CORTEX — термины, часть 4. Подключать ПОСЛЕ terms3.js.

`desmo|desmós|g|bond|связь|baglanyşyk
tubul|tubulus|l|small tube|трубочка|turbajyk
organ|órganon|g|instrument|орудие, орган|gural
phosph|phōsphóros|g|phosphorus|фосфор|fosfor
prote|prôtos|g|first, primary|первый, главный|ilkinji
codex|codex|l|code, book|код, книга|kod, kitap
intra|intra|l|within|внутри|içinde
re|re-|l|again|снова|täzeden
combin|combinare|l|to join|соединять|birleşdirmek
epi|epí|g|upon|над, сверх|üstünde
mer|méros|g|part|часть|bölek
lig|ligare|l|to bind|связывать|baglamak
steril|sterilis|l|barren|бесплодный|öndürimsiz
spora|sporá|g|seed|семя|tohum
vacca|vacca|l|cow|корова|sygyr
immun|immunis|l|exempt, free|свободный|azat
phyto|phytón|g|plant|растение|ösümlik
thele|thēlḗ|g|nipple|сосок|emjek
peri|perí|g|around|вокруг|daşynda
cartil|cartilago|l|gristle|хрящ|kekirdek
arthr|árthron|g|joint|сустав|bogun
pneumon|pneúmōn|g|lung|лёгкое|öýken
tachy|tachýs|g|fast|быстрый|çalt
brady|bradýs|g|slow|медленный|haýal
therm|thérmē|g|heat|тепло|ýylylyk
ec|ek-|g|out|из, наружу|daşyna`
  .split("\n").forEach(line => {
    const [key, ...data] = line.split("|");
    ROOTS[key] = data;
  });

`c|Cytochrome|Цитохром|Sitohrom|A coloured electron-carrier protein.|Окрашенный белок-переносчик электронов.|Elektron daşaýan reňkli belok.|cyto chromo
c|Desmosome|Десмосома|Desmosoma|A junction that holds cells together.|Контакт, скрепляющий клетки.|Öýjükleri birikdirýän baglanyşyk.|desmo soma
c|Microtubule|Микротрубочка|Mikroturbajyk|A hollow tube of the cytoskeleton.|Полая трубочка цитоскелета.|Sitoskeletiň içi boş turbajygy.|micro tubul
c|Organelle|Органоид|Organoid|A specialized cell structure.|Специализированная структура клетки.|Öýjügiň ýöriteleşen gurluşy.|organ
c|Phospholipid|Фосфолипид|Fosfolipid|The main lipid of membranes.|Главный липид мембран.|Membranalaryň esasy lipidi.|phosph lipo
c|Glycoprotein|Гликопротеин|Glikoprotein|A protein with sugar chains.|Белок с углеводными цепями.|Uglewod zynjyrly belok.|glyco prote
g|Codon|Кодон|Kodon|Three nucleotides coding one signal.|Тройка нуклеотидов в мРНК.|mRNK-daky üç nukleotid.|codex
g|Anticodon|Антикодон|Antikodon|A tRNA triplet that pairs with a codon.|Триплет тРНК, парный кодону.|Kodona laýyk tRNK tripleti.|anti codex
g|Intron|Интрон|Intron|A segment removed from RNA.|Участок, вырезаемый из РНК.|RNK-dan kesilip aýrylýan bölek.|intra
g|Exon|Экзон|Ekzon|A segment kept in mature RNA.|Участок, остающийся в зрелой РНК.|Ýetişen RNK-da galýan bölek.|exo
g|Recombination|Рекомбинация|Rekombinasiýa|New combinations of genes.|Новые сочетания генов.|Genleriň täze utgaşmalary.|re combin
g|Epigenetics|Эпигенетика|Epigenetika|Gene activity changes without DNA sequence change.|Изменения активности генов без смены ДНК.|DNK yzygiderligi üýtgemän gen işjeňliginiň üýtgemegi.|epi gen
g|Polymerase|Полимераза|Polimeraza|An enzyme that builds DNA or RNA.|Фермент синтеза ДНК или РНК.|DNK ýa-da RNK sintezleýän ferment.|poly mer
g|Ligase|Лигаза|Ligaza|An enzyme that joins DNA fragments.|Фермент, сшивающий фрагменты ДНК.|DNK böleklerini birikdirýän ferment.|lig
g|Plasmid|Плазмида|Plazmida|A small separate DNA molecule.|Малая отдельная молекула ДНК.|Aýratyn kiçi DNK molekulasy.|plasm
m|Aseptic|Асептический|Aseptik|Free from contaminating microbes.|Без посторонних микробов.|Keseki mikroblardan arassa.|an sept
m|Sterilization|Стерилизация|Sterilizasiýa|Destroying all microorganisms.|Уничтожение всех микроорганизмов.|Ähli mikroorganizmleri ýok etmek.|steril
m|Spore|Спора|Spora|A resting or reproductive cell.|Покоящаяся или размножающая клетка.|Dynçlyk ýa-da köpeliş öýjügi.|spora
m|Prion|Прион|Prion|An infectious misfolded protein.|Заразный неправильно свёрнутый белок.|Nädogry eplenen ýokanç belok.|prote
m|Vaccine|Вакцина|Waksina|Prepares immunity against disease.|Готовит иммунитет против болезни.|Kesele garşy immunitet döredýär.|vacca
m|Immunity|Иммунитет|Immunitet|Defence of the body against infection.|Защита организма от инфекций.|Bedeniň ýokançlykdan goranmagy.|immun
m|Probiotic|Пробиотик|Probiotik|Live microbes that benefit health.|Полезные живые микробы.|Peýdaly diri mikroblar.|pro bio
m|Diplococcus|Диплококк|Diplokokk|Cocci arranged in pairs.|Кокки, соединённые парами.|Jübüt ýerleşen kokklar.|diplo coccus
m|Protozoa|Простейшие|Ýönekeýjeler|Single-celled eukaryotes.|Одноклеточные эукариоты.|Bir öýjükli eukariotlar.|proto zoo
o|Epithelium|Эпителий|Epiteliý|Tissue covering surfaces.|Покровная ткань.|Örtük dokumasy.|epi thele
o|Periosteum|Надкостница|Süňk daşy perdesi|The membrane around bone.|Оболочка вокруг кости.|Süňküň daşyndaky perde.|peri osteo
o|Cartilage|Хрящ|Kekirdek|Firm, elastic connective tissue.|Упругая соединительная ткань.|Çeýe birleşdiriji dokuma.|cartil
o|Arthritis|Артрит|Artrit|Inflammation of a joint.|Воспаление сустава.|Bognuň sowuklamasy.|arthr itis
o|Dermatitis|Дерматит|Dermatit|Inflammation of the skin.|Воспаление кожи.|Deriniň sowuklamasy.|derm itis
o|Pneumonia|Пневмония|Pnewmoniýa|Inflammation of the lungs.|Воспаление лёгких.|Öýkeniň sowuklamasy.|pneumon
o|Anemia|Анемия|Anemiýa|Low hemoglobin or red cells.|Мало гемоглобина или эритроцитов.|Gemoglobiniň ýa-da eritrositleriň azlygy.|an hemo
o|Tachycardia|Тахикардия|Tahikardiýa|A fast heart rate.|Учащённое сердцебиение.|Ýürek urşunyň çaltlanmagy.|tachy cardio
o|Bradycardia|Брадикардия|Bradikardiýa|A slow heart rate.|Замедленное сердцебиение.|Ýürek urşunyň haýallamagy.|brady cardio
o|Hypothermia|Гипотермия|Gipotermiýa|Dangerously low body temperature.|Опасно низкая температура тела.|Beden gyzgynlygynyň howply peselmegi.|hypo therm
o|Appendectomy|Аппендэктомия|Appendektomiýa|Surgical removal of the appendix.|Удаление аппендикса.|Appendiksi operasiýa bilen aýyrmak.|ec tomy
o|Gastrectomy|Гастрэктомия|Gastrektomiýa|Surgical removal of the stomach.|Удаление желудка.|Aşgazany operasiýa bilen aýyrmak.|gastr ec tomy
o|Cardiac|Кардиальный|Ýüregiň|Relating to the heart.|Относящийся к сердцу.|Ýüreke degişli.|cardio
o|Intracellular|Внутриклеточный|Öýjük içi|Inside a cell.|Находящийся внутри клетки.|Öýjügiň içindäki.|intra cell`
  .split("\n").forEach(line => {
    const [group, en, ru, tm, defEn, defRu, defTm, roots] = line.split("|");
    TERMS.push([group, [en, ru, tm], [defEn, defRu, defTm], roots]);
  });

route();
"use strict";

// CORTEX — термины, часть 5. Подключать ПОСЛЕ terms4.js.

`turg|turgere|l|to swell|набухать|çişmek
ose|-ose|l|sugar suffix|суффикс сахаров|gant goşulmasy
crista|crista|l|crest|гребень|kekeç
stroma|strôma|g|bed, covering|подстилка|düşek
thylak|thýlakos|g|sac|мешочек|haltajyk
reticul|reticulum|l|small net|сеточка|torjagaz
botan|botánē|g|herb, plant|трава, растение|ot, ösümlik
xyl|xýlon|g|wood|древесина|agaç
phloe|phloiós|g|bark|кора|gabyk
stom|stóma|g|mouth|рот|agyz
phyll|phýllon|g|leaf|лист|ýaprak
kotyl|kotýlē|g|cup|чаша|käse
merist|meristós|g|divisible|делимый|bölünýän
spir|spirare|l|to breathe|дышать|dem almak
angio|angeîon|g|vessel|сосуд|gap
sperm|spérma|g|seed|семя|tohum
gymno|gymnós|g|naked|голый|ýalaňaç
pod|poús, podós|g|foot|нога|aýak
moll|mollis|l|soft|мягкий|ýumşak
chord|chordḗ|g|string|струна|tar
vertebr|vertebra|l|joint of spine|позвонок|oňurga
amphi|amphí|g|both|оба, двоякий|iki taraply
rept|reptare|l|to creep|ползать|süýrenmek
mamm|mamma|l|breast|грудь|emjek
sect|sectum|l|cut|разрезанный|kesilen
herm|Hermēs + Aphrodítē|g|names of two gods|имена двух богов|iki hudaýyň ady
arter|artēría|g|artery|артерия|arteriýa
vena|vena|l|vein|жила|damar
capill|capillus|l|hair|волос|saç
alve|alveus|l|hollow|углубление|çukurjyk
axon|áxōn|g|axis|ось|ok
dendr|déndron|g|tree|дерево|agaç
hapt|háptein|g|to fasten|соединять|birikdirmek
horm|hormáō|g|to set in motion|приводить в движение|herekete getirmek
insul|insula|l|island|остров|ada
dia|diá|g|across|через, между|arasy bilen
phragm|phrágma|g|partition|перегородка|germew
de|de-|l|removal|удаление|aýyrmak
hydro|hýdōr|g|water|вода|suw`
  .split("\n").forEach(line => {
    const [key, ...data] = line.split("|");
    ROOTS[key] = data;
  });

`c|Turgor|Тургор|Turgor|Water pressure inside a plant cell.|Внутреннее давление воды в клетке.|Öýjükdäki suwuň basyşy.|turg
c|Cellulose|Целлюлоза|Sellýuloza|The main material of plant cell walls.|Главное вещество клеточной стенки растений.|Ösümlik öýjüginiň diwarynyň esasy maddasy.|cell ose
c|Crista|Криста|Krista|A fold of the inner mitochondrial membrane.|Складка внутренней мембраны митохондрии.|Mitohondriýanyň içki membranasynyň epini.|crista
c|Stroma|Строма|Stroma|The fluid inside a chloroplast.|Внутренняя среда хлоропласта.|Hloroplastyň içki gurşawy.|stroma
c|Thylakoid|Тилакоид|Tilakoid|A membrane sac in the chloroplast.|Мембранный мешочек хлоропласта.|Hloroplastdaky membranaly haltajyk.|thylak
c|Amyloplast|Амилопласт|Amiloplast|A plastid that stores starch.|Пластида, запасающая крахмал.|Krahmal toplaýan plastida.|amyl plast
c|Endoplasmic reticulum|Эндоплазматическая сеть|Endoplazmatik tor|A membrane network in the cell.|Сеть мембран внутри клетки.|Öýjügiň içindäki membrana tory.|endo plasm reticul
o|Botany|Ботаника|Botanika|The study of plants.|Наука о растениях.|Ösümlikler baradaky ylym.|botan
o|Xylem|Ксилема|Ksilema|Tissue that carries water.|Ткань, проводящая воду.|Suw geçirýän dokuma.|xyl
o|Phloem|Флоэма|Floema|Tissue that carries sugars.|Ткань, проводящая сахара.|Gant geçirýän dokuma.|phloe
o|Stoma|Устьице|Ustisa|A pore in the leaf surface.|Пора на поверхности листа.|Ýapragyň üstündäki deşijek.|stom
o|Chlorophyll|Хлорофилл|Hlorofill|The green pigment of photosynthesis.|Зелёный пигмент фотосинтеза.|Fotosinteziň ýaşyl pigmenti.|chloro phyll
o|Cotyledon|Семядоля|Tohum ülüşi|The first leaf of a seed embryo.|Первый лист зародыша семени.|Tohum düwünçeginiň ilkinji ýapragy.|kotyl
o|Meristem|Меристема|Meristema|Plant tissue that keeps dividing.|Образовательная ткань растений.|Bölünýän ösümlik dokumasy.|merist
o|Transpiration|Транспирация|Transpirasiýa|Water loss from leaves.|Испарение воды листьями.|Ýapraklardan suwuň bugarmagy.|trans spir
o|Angiosperm|Покрытосеменное|Ýapyk tohumly|A flowering plant.|Цветковое растение.|Gülli ösümlik.|angio sperm
o|Gymnosperm|Голосеменное|Açyk tohumly|A plant with naked seeds.|Растение с открытыми семенами.|Tohumy açyk ösümlik.|gymno sperm
o|Arthropod|Членистоногое|Bogunaýakly|An animal with jointed legs.|Животное с суставчатыми ногами.|Bogun-bogun aýakly haýwan.|arthr pod
o|Mollusc|Моллюск|Mollýusk|A soft-bodied invertebrate.|Беспозвоночное с мягким телом.|Ýumşak bedenli oňurgasyz.|moll
o|Chordate|Хордовое|Hordaly|An animal with a notochord.|Животное, имеющее хорду.|Hordasy bolan haýwan.|chord
o|Vertebrate|Позвоночное|Oňurgaly|An animal with a backbone.|Животное с позвоночником.|Oňurgasy bolan haýwan.|vertebr
o|Amphibian|Земноводное|Suwda-gury ýerde ýaşaýan|Lives in water and on land.|Живёт в воде и на суше.|Suwda we gury ýerde ýaşaýar.|amphi bio
o|Reptile|Пресмыкающееся|Süýreniji|A scaly, air-breathing vertebrate.|Чешуйчатое позвоночное с лёгкими.|Teňňeli, öýken bilen dem alýan oňurgaly.|rept
o|Mammal|Млекопитающее|Süýdemdiriji|Feeds its young with milk.|Вскармливает детёнышей молоком.|Çagasyny süýt bilen iýmitlendirýär.|mamm
o|Insect|Насекомое|Mör-möjek|An arthropod with six legs.|Членистоногое с шестью ногами.|Alty aýakly bogunaýakly.|sect
o|Metamorphosis|Метаморфоз|Metamorfoz|Change of body form during development.|Превращение в ходе развития.|Ösüş döwründe beden şekiliniň üýtgemegi.|meta morph
o|Hermaphrodite|Гермафродит|Germafrodit|Has both male and female organs.|Имеет мужские и женские органы.|Erkeklik we urkaçylyk organlary bar.|herm
o|Artery|Артерия|Arteriýa|Carries blood away from the heart.|Несёт кровь от сердца.|Gany ýürekden alyp gidýär.|arter
o|Vein|Вена|Wena|Carries blood to the heart.|Несёт кровь к сердцу.|Gany ýürege getirýär.|vena
o|Capillary|Капилляр|Kapillýar|The smallest blood vessel.|Самый тонкий кровеносный сосуд.|Iň inçe gan damary.|capill
o|Alveolus|Альвеола|Alweola|A tiny air sac in the lung.|Лёгочный пузырёк.|Öýkendäki howa haltajygy.|alve
o|Axon|Аксон|Akson|Carries signals away from a neuron body.|Проводит сигнал от тела нейрона.|Signaly neýronyň bedeninden alyp gidýär.|axon
o|Dendrite|Дендрит|Dendrit|A branch that receives signals.|Отросток, принимающий сигналы.|Signal kabul edýän şaha.|dendr
o|Synapse|Синапс|Sinaps|A junction between nerve cells.|Контакт между нервными клетками.|Nerw öýjükleriniň arasyndaky baglanyşyk.|syn hapt
o|Hormone|Гормон|Gormon|A chemical messenger in the body.|Химический посредник в организме.|Bedendäki himiki habarçy.|horm
o|Insulin|Инсулин|Insulin|A hormone that lowers blood sugar.|Гормон, снижающий сахар крови.|Ganda gandy peseldýän gormon.|insul
o|Diaphragm|Диафрагма|Diafragma|The main breathing muscle.|Главная дыхательная мышца.|Dem alşyň esasy myşsasy.|dia phragm
o|Glucose|Глюкоза|Glýukoza|A simple sugar used for energy.|Простой сахар, источник энергии.|Energiýa berýän ýönekeý şeker.|glyco ose
o|Dehydrogenase|Дегидрогеназа|Degidrogenaza|An enzyme that removes hydrogen.|Фермент, отщепляющий водород.|Wodorody aýyrýan ferment.|de hydro gen
o|Hydrolysis|Гидролиз|Gidroliz|Breaking a bond using water.|Расщепление с участием воды.|Suwuň gatnaşmagynda dargama.|hydro lyso
o|Catalyst|Катализатор|Katalizator|Speeds up a reaction.|Ускоряет реакцию.|Reaksiýany çaltlandyrýar.|cata lyso`
  .split("\n").forEach(line => {
    const [group, en, ru, tm, defEn, defRu, defTm, roots] = line.split("|");
    TERMS.push([group, [en, ru, tm], [defEn, defRu, defTm], roots]);
  });

route();
"use strict";

// CORTEX — термины, часть 6. Подключать ПОСЛЕ terms5.js.

`pino|pínō|g|to drink|пить|içmek
fil|filum|l|thread|нить|sapak
telo|télos|g|end|конец|ahyr
inter|inter|l|between|между|arasynda
phase|phásis|g|appearance, stage|появление, стадия|döwür
domin|dominari|l|to rule|господствовать|agalyk etmek
recess|recessus|l|retreat|отступление|yza çekilmek
locus|locus|l|place|место|ýer
pleio|pleíōn|g|more|больше|köp
trop|trópos|g|turn, direction|поворот|öwrüm
hybr|hybrida|l|mixed offspring|помесь|garyşyk nesil
delet|deletio|l|destruction|уничтожение|ýok etmek
dupl|duplex|l|double|двойной|goşa
vers|versio|l|turning|поворот|öwürmek
loc|locare|l|to place|помещать|ýerleşdirmek
flagell|flagellum|l|whip|бич, плеть|gamçy
pilus|pilus|l|hair|волосок|tüý
caps|capsa|l|box|ящик|guty
spira|speîra|g|coil|виток|towlam
vibr|vibrare|l|to vibrate|колебаться|yrgyldamak
sapro|saprós|g|rotten|гнилой|çüýrük
dis|dis-|l|removal|удаление|aýyrmak
infect|inficere|l|to taint|заражать|ýokuşdyrmak
poro|póros|g|pore, passage|пора, проход|deşik
tens|tensio|l|tension|напряжение|dartgynlylyk
osis|-ōsis|g|condition, process|состояние, процесс|ýagdaý
electro|ḗlektron|g|amber, electricity|янтарь, электричество|elektrik
gram|grámma|g|record|запись|ýazgy
opsy|ópsis|g|view|осмотр|gözden geçirmek
laparo|lapára|g|flank, abdomen|живот, пах|garyn
scop|skopéō|g|to look|смотреть|seretmek
trache|trachêia|g|rough (windpipe)|шероховатая (трахея)|büdür-südür (traheýa)
esthes|aísthēsis|g|sensation|чувство|duýgy`
  .split("\n").forEach(line => {
    const [key, ...data] = line.split("|");
    ROOTS[key] = data;
  });

`c|Pinocytosis|Пиноцитоз|Pinositoz|Uptake of liquid droplets.|Захват капель жидкости.|Suwuk damjalaryny ýuwutmak.|pino cyte
c|Microfilament|Микрофиламент|Mikrofilament|A thin protein thread in the cell.|Тонкая белковая нить клетки.|Öýjügiň inçe belok sapagy.|micro fil
c|Centromere|Центромера|Sentromera|Where sister chromatids are joined.|Место соединения сестринских хроматид.|Hromatidalaryň birigýän ýeri.|centro mer
c|Telomere|Теломера|Telomera|The protective end of a chromosome.|Защитный конец хромосомы.|Hromosomanyň gorag ujy.|telo mer
c|Chromatid|Хроматида|Hromatida|One copy of a duplicated chromosome.|Одна из копий удвоенной хромосомы.|Iki esse bolan hromosomanyň bir nusgasy.|chromo
c|Interphase|Интерфаза|Interfaza|The period between cell divisions.|Период между делениями клетки.|Öýjük bölünmeleriniň aralygy.|inter phase
c|Prophase|Профаза|Profaza|Chromosomes condense.|Хромосомы уплотняются.|Hromosomalar dykyzlanýar.|pro phase
c|Metaphase|Метафаза|Metafaza|Chromosomes line up at the centre.|Хромосомы выстраиваются по экватору.|Hromosomalar ekwatorda düzülýär.|meta phase
c|Anaphase|Анафаза|Anafaza|Chromatids move to opposite poles.|Хроматиды расходятся к полюсам.|Hromatidalar polýuslara çekilýär.|ana phase
c|Telophase|Телофаза|Telofaza|New nuclei form.|Формируются новые ядра.|Täze ýadrolar emele gelýär.|telo phase
g|Dominant|Доминантный|Dominant|Shows even with one copy.|Проявляется даже при одной копии.|Bir nusgada-da ýüze çykýar.|domin
g|Recessive|Рецессивный|Resessiw|Hidden by a dominant allele.|Подавляется доминантным аллелем.|Dominant allel tarapyndan basylýar.|recess
g|Locus|Локус|Lokus|A gene’s position on a chromosome.|Место гена в хромосоме.|Geniň hromosomadaky orny.|locus
g|Pleiotropy|Плейотропия|Pleýotropiýa|One gene affects several traits.|Один ген влияет на несколько признаков.|Bir gen birnäçe alamata täsir edýär.|pleio trop
g|Epistasis|Эпистаз|Epistaz|One gene masks another gene.|Один ген подавляет другой.|Bir gen beýlekisini basýar.|epi stasis
g|Hybrid|Гибрид|Gibrid|Offspring of genetically different parents.|Потомок различающихся родителей.|Dürli ata-enäniň nesli.|hybr
g|Monohybrid|Моногибридный|Monogibrid|A cross studying one trait.|Скрещивание по одному признаку.|Bir alamat boýunça çaknyşdyrma.|mono hybr
g|Deletion|Делеция|Delesiýa|Loss of a DNA segment.|Потеря участка ДНК.|DNK böleginiň ýitmegi.|delet
g|Duplication|Дупликация|Duplikasiýa|Doubling of a DNA segment.|Удвоение участка ДНК.|DNK böleginiň gaýtalanmagy.|dupl
g|Inversion|Инверсия|Inwersiýa|A segment turned around.|Поворот участка на 180°.|Bölegiň 180° öwrülmegi.|vers
g|Translocation|Транслокация|Translokasiýa|A segment moves to another place.|Перенос участка в другое место.|Bölegiň başga ýere geçmegi.|trans loc
m|Flagellum|Жгутик|Gamçyjyk|A whip-like structure for movement.|Вырост для движения.|Hereket üçin ösüntgi.|flagell
m|Pilus|Пиль|Pili|A short hair-like bacterial structure.|Короткий вырост бактерии.|Bakteriýanyň gysga tüýjagazy.|pilus
m|Capsid|Капсид|Kapsid|The protein coat of a virus.|Белковая оболочка вируса.|Wirusyň belok gabygy.|caps
m|Spirillum|Спирилла|Spirilla|A spiral bacterium.|Спиралевидная бактерия.|Spiral şekilli bakteriýa.|spira
m|Vibrio|Вибрион|Wibrion|A comma-shaped bacterium.|Бактерия в форме запятой.|Otur şekilli bakteriýa.|vibr
m|Chemosynthesis|Хемосинтез|Hemosintez|Making food using chemical energy.|Синтез за счёт химической энергии.|Himiki energiýa arkaly sintez.|chemo thesis
m|Saprotroph|Сапротроф|Saprotrof|Feeds on dead organic matter.|Питается мёртвой органикой.|Öli organiki madda bilen iýmitlenýär.|sapro troph
m|Disinfection|Дезинфекция|Dezinfeksiýa|Destroying most harmful microbes.|Уничтожение большинства вредных микробов.|Zyýanly mikroblaryň köpüsini ýok etmek.|dis infect
o|Osteoporosis|Остеопороз|Osteoporoz|Loss of bone density.|Снижение плотности костей.|Süňk dykyzlygynyň azalmagy.|osteo poro osis
o|Hypertension|Гипертензия|Gipertenziýa|High blood pressure.|Повышенное артериальное давление.|Gan basyşynyň ýokarlanmagy.|hyper tens
o|Hypotension|Гипотензия|Gipotenziýa|Low blood pressure.|Пониженное артериальное давление.|Gan basyşynyň peselmegi.|hypo tens
o|Leukemia|Лейкоз|Leýkoz|Cancer of blood-forming cells.|Опухоль кроветворных клеток.|Gan emele getirýän öýjükleriň çiş keseli.|leuko hemo
o|Thrombosis|Тромбоз|Tromboz|A clot forms inside a vessel.|Образование сгустка в сосуде.|Damarda lagta emele gelmegi.|thrombo osis
o|Electrocardiogram|Электрокардиограмма|Elektrokardiogramma|A record of heart electrical activity.|Запись электрической активности сердца.|Ýüregiň elektrik işjeňliginiň ýazgysy.|electro cardio gram
o|Biopsy|Биопсия|Biopsiýa|Taking tissue for examination.|Взятие ткани на исследование.|Barlag üçin dokuma almak.|bio opsy
o|Laparoscopy|Лапароскопия|Laparoskopiýa|Looking into the abdomen with a camera.|Осмотр брюшной полости камерой.|Garyn boşlugyny kamera bilen barlamak.|laparo scop
o|Tracheotomy|Трахеотомия|Traheotomiýa|A surgical cut into the windpipe.|Хирургическое вскрытие трахеи.|Traheýany operasiýa bilen kesmek.|trache tomy
o|Anesthesia|Анестезия|Anesteziýa|Loss of sensation for treatment.|Обезболивание при лечении.|Bejergide duýgyny ýitirtmek.|an esthes`
  .split("\n").forEach(line => {
    const [group, en, ru, tm, defEn, defRu, defTm, roots] = line.split("|");
    TERMS.push([group, [en, ru, tm], [defEn, defRu, defTm], roots]);
  });

route();
"use strict";

// CORTEX — термины, часть 7. Подключать ПОСЛЕ terms6.js.

`sphaira|sphaîra|g|ball, sphere|шар, сфера|şar
koinos|koinós|g|common|общий|umumy
system|sýstēma|g|whole made of parts|целое из частей|bitewi ulgam
popul|populus|l|people|народ|halk
produc|producere|l|to produce|производить|öndürmek
consum|consumere|l|to consume|потреблять|sarp etmek
compos|componere|l|to put together|складывать|jemlemek
mutu|mutuus|l|mutual|взаимный|özara
parasit|parásitos|g|one who eats at another’s table|нахлебник|taýýarhor
mensa|mensa|l|table|стол|stol
lymph|lympha|l|clear water|чистая вода|dury suw
macro|makrós|g|large|большой|uly
allos|állos|g|other|другой|başga
sepsis|sêpsis|g|rotting|гниение|çüýreme
oiso|oísō|g|to carry|нести|daşamak
duoden|duodeni|l|twelve each|по двенадцать|on iki
pan|pân|g|all|весь|ähli
kreas|kréas|g|flesh|мясо|et
bronch|brónchos|g|windpipe|дыхательное горло|dem alyş ýoly
cerebr|cerebrum|l|brain|мозг|beýni
tend|tendere|l|to stretch|натягивать|dartmak
amino|ammonia|l|ammonia|аммиак|ammiak
pept|peptós|g|digested|переваренный|siňdirilen
di|di-|g|two|два|iki
natur|natura|l|nature|природа|tebigat
co|co-|l|together|вместе|bilelikde
malt|maltum|l|malt|солод|solod
onco|ónkos|g|mass, swelling|масса, опухоль|çiş
gnos|gnôsis|g|knowledge|познание|bilim`
  .split("\n").forEach(line => {
    const [key, ...data] = line.split("|");
    ROOTS[key] = data;
  });

`o|Biosphere|Биосфера|Biosfera|The part of Earth with life.|Оболочка Земли, где есть жизнь.|Ýeriň ýaşaýyşly gabygy.|bio sphaira
o|Biocenosis|Биоценоз|Biosenoz|All organisms living together in one place.|Сообщество организмов одной территории.|Bir ýerde ýaşaýan organizmleriň toplumy.|bio koinos
o|Ecosystem|Экосистема|Ekoulgam|Organisms together with their environment.|Организмы вместе со средой.|Organizmler we olaryň gurşawy.|oiko system
o|Population|Популяция|Populýasiýa|Individuals of one species in an area.|Особи одного вида на территории.|Bir ýerdäki bir görnüşiň wekilleri.|popul
o|Producer|Продуцент|Produsent|Makes organic matter.|Создаёт органические вещества.|Organiki madda öndürýär.|produc
o|Consumer|Консумент|Konsument|Eats ready organic matter.|Потребляет готовую органику.|Taýýar organiki maddany sarp edýär.|consum
o|Decomposer|Редуцент|Redusent|Breaks down dead matter.|Разлагает мёртвую органику.|Öli organiki maddany dargadýar.|de compos
o|Mutualism|Мутуализм|Mutualizm|Both species benefit.|Оба вида получают пользу.|Iki görnüşe-de peýdaly.|mutu
o|Parasitism|Паразитизм|Parazitizm|One benefits and harms the host.|Один живёт за счёт хозяина во вред ему.|Biri eýesine zyýan berip peýdalanýar.|parasit
o|Commensalism|Комменсализм|Kommensalizm|One benefits, the other is unaffected.|Одному польза, другому безразлично.|Birine peýda, beýlekisine täsiri ýok.|co mensa
o|Antibody|Антитело|Antitelo|A protein that binds an antigen.|Белок, связывающий антиген.|Antigeni birikdirýän belok.|anti
o|Lymphocyte|Лимфоцит|Limfosit|A white cell of specific immunity.|Клетка специфического иммунитета.|Ýörite immunitetiň öýjügi.|lymph cyte
o|Macrophage|Макрофаг|Makrofag|A large cell that engulfs microbes.|Крупная клетка, поглощающая микробов.|Mikroblary ýuwudýan uly öýjük.|macro phago
o|Allergy|Аллергия|Allergiýa|An excessive immune reaction.|Чрезмерная реакция иммунитета.|Immunitetiň aşa güýçli jogaby.|allos
o|Sepsis|Сепсис|Sepsis|A life-threatening response to infection.|Опасная для жизни реакция на инфекцию.|Ýokançlyga ýaşaýşa howply jogap.|sepsis
o|Esophagus|Пищевод|Gyzylödek|The tube from throat to stomach.|Трубка от глотки к желудку.|Bokurdakdan aşgazana barýan turba.|oiso phago
o|Duodenum|Двенадцатиперстная кишка|On iki barmak içege|The first part of the small intestine.|Начальный отдел тонкой кишки.|Inçe içegäniň başlangyç bölegi.|duoden
o|Pancreas|Поджелудочная железа|Aşgazanasty mäz|Makes digestive enzymes and insulin.|Выделяет ферменты и инсулин.|Fermentleri we insulini bölüp çykarýar.|pan kreas
o|Bronchus|Бронх|Bronh|An airway branch in the lungs.|Ветвь дыхательных путей.|Dem alyş ýolunyň şahasy.|bronch
o|Cerebrum|Большой мозг|Uly beýni|The largest part of the brain.|Самая крупная часть мозга.|Beýniniň iň uly bölegi.|cerebr
o|Cerebellum|Мозжечок|Kiçi beýni|Coordinates movement and balance.|Отвечает за координацию и равновесие.|Hereket sazlaşygyna we deňagramlylyga jogap berýär.|cerebr
o|Ligament|Связка|Bogun baglaýjy|Connects bone to bone.|Соединяет кость с костью.|Süňki süňke birikdirýär.|lig
o|Tendon|Сухожилие|Siňir|Connects muscle to bone.|Соединяет мышцу с костью.|Myşsany süňke birikdirýär.|tend
o|Amino acid|Аминокислота|Aminokislota|The building unit of proteins.|Мономер белков.|Belogyň gurluş birligi.|amino
o|Peptide|Пептид|Peptid|A short chain of amino acids.|Короткая цепь аминокислот.|Aminokislotalaryň gysga zynjyry.|pept
o|Lipid|Липид|Lipid|A fat or fat-like substance.|Жир или жироподобное вещество.|Ýag ýa-da ýaga meňzeş madda.|lipo
o|Disaccharide|Дисахарид|Disaharid|A sugar of two simple units.|Сахар из двух моносахаридов.|Iki monosaharidden duran gant.|di sacch
o|Denaturation|Денатурация|Denaturasiýa|A protein loses its natural shape.|Белок теряет природную структуру.|Belogyň tebigy gurluşy bozulýar.|de natur
o|Coenzyme|Кофермент|Koferment|A non-protein helper of an enzyme.|Небелковый помощник фермента.|Fermentiň belok däl kömekçisi.|co en zyme
o|Glycogen|Гликоген|Glikogen|Stored glucose in animals.|Запас глюкозы у животных.|Haýwanlarda glýukozanyň ätiýajy.|glyco gen
o|Maltose|Мальтоза|Maltoza|A sugar made of two glucose units.|Дисахарид из двух молекул глюкозы.|Iki glýukozadan duran gant.|malt ose
o|Hematology|Гематология|Gematologiýa|The study of blood.|Наука о крови.|Gan baradaky ylym.|hemo logy
o|Oncology|Онкология|Onkologiýa|The study of tumours.|Наука об опухолях.|Çiş keselleri baradaky ylym.|onco logy
o|Pathology|Патология|Patologiýa|The study of disease.|Наука о болезнях.|Keseller baradaky ylym.|patho logy
o|Endoscopy|Эндоскопия|Endoskopiýa|Looking inside the body with a camera.|Осмотр органов изнутри камерой.|Bedeniň içini kamera bilen barlamak.|endo scop
o|Nephrectomy|Нефрэктомия|Nefrektomiýa|Surgical removal of a kidney.|Удаление почки.|Böwregi operasiýa bilen aýyrmak.|nephr ec tomy
o|Bronchitis|Бронхит|Bronhit|Inflammation of the bronchi.|Воспаление бронхов.|Bronhlaryň sowuklamasy.|bronch itis
o|Diagnosis|Диагноз|Diagnoz|Identifying a disease.|Определение болезни.|Keseli kesgitlemek.|dia gnos`
  .split("\n").forEach(line => {
    const [group, en, ru, tm, defEn, defRu, defTm, roots] = line.split("|");
    TERMS.push([group, [en, ru, tm], [defEn, defRu, defTm], roots]);
  });

route();

"use strict";

// CORTEX — термины, часть 8. Подключать ПОСЛЕ terms7.js.

`evol|evolvere|l|to unroll|развёртывать|açmak
select|selectio|l|choice|выбор|saýlama
adapt|adaptare|l|to fit|приспосабливать|uýgunlaşdyrmak
speci|species|l|kind, appearance|вид, облик|görnüş
fossil|fossilis|l|dug up|ископаемый|gazylyp alnan
mimos|mîmos|g|imitator|подражатель|öýkünji
stinct|exstinguere|l|to put out|гасить|öçürmek
demos|dêmos|g|people|народ|halk
bryo|brýein|g|to swell|набухать|çişmek
ecto|ektós|g|outside|снаружи|daşky
meso|mésos|g|middle|средний|orta
placenta|plakoûs|g|flat cake|плоская лепёшка|ýalpak çörek
fertil|fertilis|l|fruitful|плодородный|önümli
klon|klṓn|g|twig|веточка|şahajyk
phor|phorḗ|g|carrying|несение|daşamak
techne|téchnē|g|craft, art|ремесло, искусство|hünär
vect|vehere|l|to carry|везти|daşamak
pollen|pollen|l|fine flour|мелкая мука|ownuk un
germin|germinare|l|to sprout|прорастать|gögermek
auxe|aúxein|g|to increase|увеличивать|ulaltmak
thalam|thálamos|g|chamber|покой, камера|otag
medulla|medulla|l|marrow|мозг, сердцевина|ýilik
cortex|cortex|l|bark|кора|gabyk
hippo|híppos|g|horse|лошадь|at
kampos|kámpos|g|sea monster|морское чудище|deňiz haýwany
cornea|cornu|l|horn|рог|şah
retina|rete|l|net|сеть|tor
cochlea|kochlías|g|snail|улитка|kepjebaş`
  .split("\n").forEach(line => {
    const [key, ...data] = line.split("|");
    ROOTS[key] = data;
  });

`o|Evolution|Эволюция|Ewolýusiýa|Gradual change of species over generations.|Постепенное изменение видов в поколениях.|Görnüşleriň nesiller boýy kem-kemden üýtgemegi.|evol
o|Natural selection|Естественный отбор|Tebigy saýlanma|Better-adapted individuals leave more offspring.|Лучше приспособленные оставляют больше потомства.|Has gowy uýgunlaşanlar köp nesil galdyrýar.|select natur
o|Adaptation|Адаптация|Adaptasiýa|A trait that helps survival.|Признак, помогающий выжить.|Ýaşamaga kömek edýän alamat.|adapt
o|Speciation|Видообразование|Görnüş emele gelmesi|Formation of new species.|Образование новых видов.|Täze görnüşleriň emele gelmegi.|speci gen
o|Homology|Гомология|Gomologiýa|Similarity due to common ancestry.|Сходство из-за общего предка.|Umumy ata-baba sebäpli meňzeşlik.|homo logy
o|Analogy|Аналогия|Analogiýa|Similar function, different origin.|Сходная функция, разное происхождение.|Meňzeş wezipe, dürli gelip çykyş.|ana logy
o|Fossil|Окаменелость|Gazylyp alnan galyndy|Preserved remains of ancient life.|Сохранившиеся остатки древней жизни.|Gadymy ýaşaýşyň saklanyp galan galyndylary.|fossil
o|Mimicry|Мимикрия|Mimikriýa|Imitating another species for protection.|Подражание другому виду для защиты.|Gorag üçin başga görnüşe öýkünmek.|mimos
o|Extinction|Вымирание|Ýok bolmak|Complete disappearance of a species.|Полное исчезновение вида.|Görnüşiň doly ýok bolmagy.|stinct
o|Endemic|Эндемик|Endemik|Found only in one region.|Встречается только в одном регионе.|Diňe bir sebitde duş gelýär.|en demos
o|Embryo|Зародыш|Düwünçek|An early stage of development.|Ранняя стадия развития организма.|Organizmiň irki ösüş basgançagy.|en bryo
o|Gastrula|Гаструла|Gastrula|An embryo with germ layers.|Зародыш со слоями клеток.|Gatlakly düwünçek.|gastr
o|Blastula|Бластула|Blastula|A hollow ball of cells.|Полый шар из клеток.|Öýjüklerden ybarat boş şar.|blast
o|Ectoderm|Эктодерма|Ektoderma|The outer germ layer.|Наружный зародышевый листок.|Daşky düwünçek gatlagy.|ecto derm
o|Mesoderm|Мезодерма|Mezoderma|The middle germ layer.|Средний зародышевый листок.|Orta düwünçek gatlagy.|meso derm
o|Endoderm|Энтодерма|Endoderma|The inner germ layer.|Внутренний зародышевый листок.|Içki düwünçek gatlagy.|endo derm
o|Placenta|Плацента|Placenta|Links mother and embryo.|Связывает мать и зародыш.|Ene bilen düwünçegi baglaýar.|placenta
o|Fertilization|Оплодотворение|Tohumlanma|Fusion of egg and sperm.|Слияние яйцеклетки и сперматозоида.|Ýumurtga öýjügi bilen spermiýanyň birleşmegi.|fertil
o|Organogenesis|Органогенез|Organogenez|Formation of organs.|Образование органов.|Organlaryň emele gelmegi.|organ gen
o|Clone|Клон|Klon|A genetically identical copy.|Генетически идентичная копия.|Genetik taýdan meňzeş nusga.|klon
o|Transgenic|Трансгенный|Transgen|Carries a gene from another species.|Несёт ген другого вида.|Başga görnüşiň genini daşaýar.|trans gen
o|Electrophoresis|Электрофорез|Elektroforez|Separating molecules in an electric field.|Разделение молекул в электрическом поле.|Molekulalary elektrik meýdanynda aýyrmak.|electro phor
o|Biotechnology|Биотехнология|Biotehnologiýa|Using organisms in technology.|Использование организмов в технологиях.|Organizmleri tehnologiýada ulanmak.|bio techne logy
o|Vector|Вектор|Wektor|A carrier of DNA or a pathogen.|Переносчик ДНК или патогена.|DNK ýa-da patogen daşaýjy.|vect
o|Pollination|Опыление|Tozaňlanma|Transfer of pollen to a flower.|Перенос пыльцы на цветок.|Tozgunyň gülüň üstüne geçmegi.|pollen
o|Germination|Прорастание|Gögermek|A seed begins to grow.|Начало роста семени.|Tohumyň ösüşiniň başlanmagy.|germin
o|Phototropism|Фототропизм|Fototropizm|Growth toward light.|Рост по направлению к свету.|Ýagtylyga tarap ösmek.|photo trop
o|Auxin|Ауксин|Auksin|A plant growth hormone.|Гормон роста растений.|Ösümlikleriň ösüş gormony.|auxe
o|Rhizome|Корневище|Kökbaş|An underground stem.|Подземный побег.|Ýerasty baldak.|rhiza
o|Chlorosis|Хлороз|Hloroz|Leaves turn pale from lack of chlorophyll.|Бледнение листьев из-за нехватки хлорофилла.|Hlorofiliň ýetmezliginden ýapraklaryň agarmagy.|chloro osis
o|Thalamus|Таламус|Talamus|Relays sensory signals in the brain.|Передаёт чувствительные сигналы в мозге.|Beýnide duýgy signallaryny geçirýär.|thalam
o|Hypothalamus|Гипоталамус|Gipotalamus|Controls hormones and body balance.|Управляет гормонами и гомеостазом.|Gormonlary we deňagramlylygy dolandyrýar.|hypo thalam
o|Medulla|Продолговатый мозг|Uzynsow beýni|Controls breathing and heartbeat.|Управляет дыханием и сердцебиением.|Dem almagy we ýürek urşuny dolandyrýar.|medulla
o|Cortex|Кора|Gabyk|The outer layer of an organ.|Наружный слой органа.|Organyň daşky gatlagy.|cortex
o|Hippocampus|Гиппокамп|Gippokamp|A brain region for memory.|Область мозга, связанная с памятью.|Ýada baglanyşykly beýni bölegi.|hippo kampos
o|Cornea|Роговица|Şahlaýyn|The clear front layer of the eye.|Прозрачная передняя оболочка глаза.|Gözüň ýalpak öň gatlagy.|cornea
o|Retina|Сетчатка|Torjagaz perde|The light-sensing layer of the eye.|Светочувствительный слой глаза.|Gözüň ýagtylygy duýýan gatlagy.|retina
o|Cochlea|Улитка (ухо)|Kepjebaş|The spiral hearing organ.|Спиральный орган слуха.|Eşidişiň spiral organy.|cochlea`
  .split("\n").forEach(line => {
    const [group, en, ru, tm, defEn, defRu, defTm, roots] = line.split("|");
    TERMS.push([group, [en, ru, tm], [defEn, defRu, defTm], roots]);
  });

route();