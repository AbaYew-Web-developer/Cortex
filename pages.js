"use strict";

// CORTEX — внутренние страницы. Подключать ПОСЛЕ app.js.
// Каждый текст: [English, Русский, Türkmen]

const pageContent = {
  dictionary: [
    [["Cell", "Клетка", "Öýjük"], ["The basic unit of life.", "Основная единица жизни.", "Ýaşaýşyň esasy birligi."]],
    [["Gene", "Ген", "Gen"], ["A unit of heredity, usually a segment of DNA.", "Единица наследственности, обычно участок ДНК.", "Nesil yzarlaýjylygyň birligi, adatça DNK-nyň bölegi."]],
    [["Enzyme", "Фермент", "Ferment"], ["A biological catalyst.", "Биологический катализатор.", "Biologik katalizator."]],
    [["Mitosis", "Митоз", "Mitoz"], ["Division that gives two genetically identical cells.", "Деление, дающее две генетически одинаковые клетки.", "Genetik taýdan meňzeş iki öýjük emele getirýän bölünme."]],
    [["Osmosis", "Осмос", "Osmos"], ["Movement of water across a semipermeable membrane.", "Движение воды через полупроницаемую мембрану.", "Suwuň ýarym geçiriji membranadan geçmegi."]]
  ],
  genetics: [
    [["DNA", "ДНК", "DNK"], ["A double helix that stores genetic information.", "Двойная спираль, хранящая генетическую информацию.", "Genetik maglumaty saklaýan goşa spiral."]],
    [["From gene to protein", "От гена к белку", "Genden beloga"], ["DNA → RNA (transcription) → protein (translation).", "ДНК → РНК (транскрипция) → белок (трансляция).", "DNK → RNK (transkripsiýa) → belok (translýasiýa)."]],
    [["Mendel", "Мендель", "Mendel"], ["He discovered the basic laws of inheritance using peas.", "Открыл основные законы наследования на горохе.", "Nohutda nesil yzarlaýjylygyň esasy kanunlaryny açdy."]]
  ],
  human: [
    [["Heart", "Сердце", "Ýürek"], ["It has four chambers and pumps blood.", "Имеет четыре камеры и перекачивает кровь.", "Dört kameraly, gany aýlaýar."]],
    [["Neuron", "Нейрон", "Neýron"], ["A cell that transmits nerve signals.", "Клетка, передающая нервные сигналы.", "Nerw signallaryny geçirýän öýjük."]],
    [["Lungs", "Лёгкие", "Öýkenler"], ["Gas exchange happens in the alveoli.", "Газообмен происходит в альвеолах.", "Gaz çalşygy alweolalarda bolýar."]]
  ],
  botany: [
    [["Photosynthesis", "Фотосинтез", "Fotosintez"], ["Plants use light, CO₂ and water to make sugar and oxygen.", "Растения из CO₂ и воды на свету создают сахар и кислород.", "Ösümlikler ýagtylykda CO₂ we suwdan gant we kislorod emele getirýär."]],
    [["Xylem and phloem", "Ксилема и флоэма", "Ksilema we floema"], ["Xylem carries water, phloem carries sugars.", "Ксилема проводит воду, флоэма — сахара.", "Ksilema suwy, floema gantlary geçirýär."]],
    [["Stomata", "Устьица", "Ustisalar"], ["Pores for gas exchange and transpiration.", "Поры для газообмена и транспирации.", "Gaz çalşygy we transpirasiýa üçin deşijekler."]]
  ],
  zoology: [
    [["Vertebrates", "Позвоночные", "Oňurgalylar"], ["Fish, amphibians, reptiles, birds, mammals.", "Рыбы, земноводные, пресмыкающиеся, птицы, млекопитающие.", "Balyklar, amfibiýalar, süýrenijiler, guşlar, süýdemdirijiler."]],
    [["Invertebrates", "Беспозвоночные", "Oňurgasyzlar"], ["Animals without a backbone, most animal species.", "Животные без позвоночника — большинство видов.", "Oňurgasy ýok haýwanlar, görnüşleriň köpüsi."]],
    [["Arthropods", "Членистоногие", "Bogunaýaklylar"], ["Insects, spiders, crustaceans and others.", "Насекомые, пауки, ракообразные и другие.", "Mör-möjekler, möýler, leňňeçler we beýlekiler."]]
  ],
  micro: [
    [["Bacteria", "Бактерии", "Bakteriýalar"], ["Single cells without a nucleus.", "Одноклеточные без ядра.", "Ýadrosyz bir öýjükli organizmler."]],
    [["Viruses", "Вирусы", "Wiruslar"], ["They reproduce only inside host cells.", "Размножаются только внутри клеток хозяина.", "Diňe eýesiniň öýjüginde köpelýär."]],
    [["Fungi", "Грибы", "Kömelekler"], ["Organisms with nuclei, for example yeast.", "Организмы с ядром, например дрожжи.", "Ýadroly organizmler, mysal üçin hamyrmaýa."]]
  ],
  biochemistry: [
    [["Proteins", "Белки", "Beloklar"], ["Chains of amino acids.", "Цепи аминокислот.", "Aminokislotalaryň zynjyry."]],
    [["Carbohydrates", "Углеводы", "Uglewodlar"], ["A main source of energy.", "Один из главных источников энергии.", "Energiýanyň esasy çeşmeleriniň biri."]],
    [["ATP", "АТФ", "ATF"], ["The energy currency of the cell.", "Энергетическая «валюта» клетки.", "Öýjügiň energiýa «puly»."]]
  ]
};

// Вопрос, варианты, номер правильного ответа (с нуля)
const quiz = [
  [["Which organelle makes most of the ATP?", "Какой органоид производит большую часть АТФ?", "Haýsy organoid ATF-iň köpüsini öndürýär?"],
    [["Ribosome", "Рибосома", "Ribosoma"], ["Mitochondrion", "Митохондрия", "Mitohondriýa"], ["Nucleus", "Ядро", "Ýadro"]], 1],
  [["Which base is found in RNA but not in DNA?", "Какое основание есть в РНК, но не в ДНК?", "Haýsy esas RNK-da bar, DNK-da ýok?"],
    [["Uracil", "Урацил", "Urasil"], ["Thymine", "Тимин", "Timin"], ["Adenine", "Аденин", "Adenin"]], 0],
  [["Which tissue carries water in plants?", "Какая ткань проводит воду у растений?", "Ösümliklerde suwy haýsy dokuma geçirýär?"],
    [["Phloem", "Флоэма", "Floema"], ["Epidermis", "Эпидерма", "Epiderma"], ["Xylem", "Ксилема", "Ksilema"]], 2]
];

const ui = {
  back: ["← Back", "← Назад", "← Yza"],
  find: ["Find a term...", "Найти термин...", "Adalga gözle..."],
  score: ["Score", "Счёт", "Netije"]
};

const t = texts => texts[["en", "ru", "tm"].indexOf(currentLanguage)];

document.head.insertAdjacentHTML("beforeend", `<style>
  .module-card { cursor: pointer; }
  .module-card:focus-visible { outline: 2px solid var(--accent-light); }
  .back-btn { min-height: 44px; border: 0; background: none; color: var(--accent-light); padding: 0; }
  .item { margin: 10px 0; padding: 15px; border: 1px solid var(--border); border-radius: 14px; background: var(--surface); }
  .item summary { font-weight: 700; cursor: pointer; }
  .item p { color: var(--muted); line-height: 1.5; margin-bottom: 0; }
  .answer, .find { display: block; width: 100%; min-height: 46px; margin-top: 8px; padding: 0 14px; text-align: left; border: 1px solid var(--border); border-radius: 12px; background: var(--surface-2); color: var(--text); }
  .answer.right { border: 2px solid #3fae6a; }
  .answer.wrong { border: 2px solid #d9605a; }
</style>`);

const main = document.getElementById("home");
const homeParts = [...main.children];
const pageView = document.createElement("section");
pageView.hidden = true;
main.append(pageView);

let openedFromHome = false;

moduleCards.forEach(card => {
  const name = card.querySelector("h3").dataset.i18n;
  card.tabIndex = 0;
  card.setAttribute("role", "button");

  const open = () => {
    openedFromHome = true;
    location.hash = "page/" + name;
  };

  card.addEventListener("click", open);
  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      open();
    }
  });
});

function renderPage(name) {
  const icon = document.querySelector(`[data-i18n="${name}"]`)
    .parentElement.querySelector(".module-icon").outerHTML;

  pageView.innerHTML = `
    <button class="back-btn">${t(ui.back)}</button>
    ${icon}
    <h1>${translations[currentLanguage][name]}</h1>
    <div class="page-body"></div>`;

  pageView.querySelector(".back-btn").onclick = () => {
    if (openedFromHome) history.back();
    else location.hash = "modules";
  };

  const body = pageView.querySelector(".page-body");

  if (name === "quiz") {
    renderQuiz(body);
    return;
  }

  body.innerHTML = pageContent[name].map(([title, text]) =>
    `<details class="item"><summary>${t(title)}</summary><p>${t(text)}</p></details>`
  ).join("");

  if (name === "dictionary") {
    const find = document.createElement("input");
    find.className = "find";
    find.type = "search";
    find.placeholder = t(ui.find);
    find.oninput = () => {
      const query = find.value.trim().toLocaleLowerCase();
      body.querySelectorAll(".item").forEach(item => {
        item.hidden = !item.textContent.toLocaleLowerCase().includes(query);
      });
    };
    body.prepend(find);
  }
}

function renderQuiz(body) {
  let score = 0;
  const result = document.createElement("h2");
  const showScore = () => result.textContent = `${t(ui.score)}: ${score} / ${quiz.length}`;

  quiz.forEach(([question, answers, correct]) => {
    const box = document.createElement("div");
    box.className = "item";
    box.innerHTML = `<strong>${t(question)}</strong>`;

    const buttons = answers.map((answer, index) => {
      const button = document.createElement("button");
      button.className = "answer";
      button.textContent = t(answer);
      button.onclick = () => {
        buttons.forEach(b => b.disabled = true);
        buttons[correct].classList.add("right");
        if (index === correct) score++;
        else button.classList.add("wrong");
        showScore();
      };
      return button;
    });

    box.append(...buttons);
    body.append(box);
  });

  showScore();
  body.append(result);
}

function route() {
  const name = location.hash.startsWith("#page/") ? location.hash.slice(6) : "";
  const isPage = name === "quiz" || Object.hasOwn(pageContent, name);
  const wasPage = !pageView.hidden;

  homeParts.forEach(part => {
    if (part !== emptyMessage) part.style.display = isPage ? "none" : "";
  });
  pageView.hidden = !isPage;

  if (isPage) {
    renderPage(name);
    window.scrollTo(0, 0);
  } else if (wasPage) {
    openedFromHome = false;
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  }
}

window.addEventListener("hashchange", route);

// Обновить открытую страницу при смене языка
languageButton.addEventListener("click", () => {
  if (pageView.hidden) return;
  const y = window.scrollY;
  renderPage(location.hash.slice(6));
  window.scrollTo({ top: y, behavior: "instant" });
});

route();