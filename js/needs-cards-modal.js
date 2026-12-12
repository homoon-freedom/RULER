const NEEDS_CARDS_DATA = [
  {
    id: "need_respect",
    title: "존중과 인정",
    category: "존중·자율",
    catClass: "need-cat-pink",
    shortDesc: "나의 노력·의견·존엄이 가치 있게 대우받는 욕구",
    detailDesc: "말과 행동, 선택과 기여가 가볍게 취급되지 않고 한 사람의 주체로서 존중받는다고 느낄 때 마음이 단단해집니다. 반대로 무시당하거나 평가절하되는 신호가 감지되면 방어적이거나 위축되기 쉽습니다.",
    satisfiedEmotions: [
      { ko: "자부심 있는", reason: "나의 노력과 성과가 정당하게 인정받고 가치가 빛난다고 느낄 때 나타납니다." },
      { ko: "당당한", reason: "스스로의 기준과 태도에 떳떳하고 위축되지 않을 때 드러납니다." },
      { ko: "만족스러운", reason: "기대하던 인정과 결과가 알맞게 채워졌을 때 느껴집니다." }
    ],
    unsatisfiedEmotions: [
      { ko: "거슬리는", reason: "말투나 태도에서 존중이 빠졌다는 미묘한 신호가 먼저 걸릴 때 나타납니다." },
      { ko: "무시당한", reason: "나의 의견이나 존재가 가볍게 취급된다고 느낄 때 깊어집니다." },
      { ko: "분노한", reason: "경계나 존엄이 선을 넘게 침해되었다고 판단될 때 강하게 올라옵니다." }
    ]
  },
  {
    id: "need_connection",
    title: "연결과 소속감",
    category: "관계·연결",
    catClass: "need-cat-blue",
    shortDesc: "서로 통하고 이해받으며 함께 속해 있다고 느끼는 욕구",
    detailDesc: "마음을 나눌 수 있는 사람과 정서적으로 이어져 있고, 혼자가 아니라 함께 가는 자리 안에 있다는 감각을 뜻합니다. 단절이나 소외가 느껴지면 외로움이나 허전함으로 이어질 수 있습니다.",
    satisfiedEmotions: [
      { ko: "친근한", reason: "부담 없이 다가가고 마음이 부드럽게 열릴 때 나타납니다." },
      { ko: "따뜻한", reason: "다정한 시선과 온기가 오가며 마음이 포근해질 때 느껴집니다." },
      { ko: "소속감 있는", reason: "함께하는 공동체나 관계 속에서 안전하게 자리 잡았다고 느낄 때 생깁니다." }
    ],
    unsatisfiedEmotions: [
      { ko: "외로운", reason: "함께 있어도 마음의 결이 닿지 않거나 혼자인 것 같을 때 나타납니다." },
      { ko: "소외된", reason: "대화나 흐름에서 한발 물러나 배제된 느낌을 받을 때 생깁니다." },
      { ko: "서운한", reason: "기대했던 관심이나 공감의 온도가 닿지 않아 마음이 시릴 때 느껴집니다." }
    ]
  },
  {
    id: "need_autonomy",
    title: "자율과 경계",
    category: "존중·자율",
    catClass: "need-cat-purple",
    shortDesc: "스스로 선택할 여지와 내 심리적·물리적 경계를 지키는 욕구",
    detailDesc: "외부의 압박이나 과도한 간섭에 휘둘리지 않고, 내가 결정할 수 있는 몫과 지켜야 할 선을 스스로 조율하려는 욕구입니다. 선택권이 줄어들거나 경계가 흐려지면 답답함과 반발심이 커집니다.",
    satisfiedEmotions: [
      { ko: "자유로운", reason: "스스로 결정하고 움직일 여지가 넓게 열려 있을 때 느껴집니다." },
      { ko: "주도적인", reason: "상황을 남에게 떠밀리지 않고 내 뜻대로 이끌어 갈 때 나타납니다." },
      { ko: "활기찬", reason: "자발적인 에너지와 선택의 힘이 살아 움직일 때 드러납니다." }
    ],
    unsatisfiedEmotions: [
      { ko: "답답한", reason: "선택지나 숨 쉴 틈이 좁아지고 숨이 막히는 듯할 때 나타납니다." },
      { ko: "억눌린", reason: "내 생각과 의사를 펴지 못한 채 힘이나 규율에 눌릴 때 생깁니다." },
      { ko: "반항적인", reason: "강요나 통제 앞에서 내 자율성을 지키려고 밀어내려 할 때 올라옵니다." }
    ]
  },
  {
    id: "need_calm",
    title: "안정과 평온",
    category: "안정·회복",
    catClass: "need-cat-mint",
    shortDesc: "과도한 긴장과 불확실성 없이 차분하고 안전하게 머무는 욕구",
    detailDesc: "심신의 과열을 가라앉히고 예측 가능한 흐름 속에서 안심하며 숨을 고르는 욕구입니다. 변수가 겹치거나 긴장이 길어지면 불안이나 피로로 기울기 쉽습니다.",
    satisfiedEmotions: [
      { ko: "평온한", reason: "크게 흔들리지 않고 마음의 파도가 잔잔하게 가라앉았을 때 느껴집니다." },
      { ko: "안심되는", reason: "위협이나 불확실성이 줄어들고 보호받고 있다고 느낄 때 생깁니다." },
      { ko: "여유로운", reason: "시간과 마음의 압박에서 벗어나 숨을 고를 수 있을 때 나타납니다." }
    ],
    unsatisfiedEmotions: [
      { ko: "불안한", reason: "앞일을 가늠하기 어렵거나 긴장 신호가 계속 울릴 때 나타납니다." },
      { ko: "초조한", reason: "기한이나 변수에 쫓기며 마음이 급하고 들뜰 때 생깁니다." },
      { ko: "지친", reason: "긴장과 소모가 누적되어 회복이 절실해졌을 때 느껴집니다." }
    ]
  }
];

let activeNeedsCategoryFilter = "전체";
let currentInspectedNeedId = null;

window.getNeedCategoryClassByLabel = function (needLabel) {
  const clean = String(needLabel || "").trim();
  const found = NEEDS_CARDS_DATA.find(item => item.title === clean);
  return found ? found.catClass : "need-cat-mint";
};

function findMoodCellByKo(koLabel) {
  if (typeof MOOD_DATA === "undefined" || !Array.isArray(MOOD_DATA)) return null;
  for (let r = 0; r < MOOD_DATA.length; r++) {
    for (let c = 0; c < MOOD_DATA[r].length; c++) {
      if (MOOD_DATA[r][c] && MOOD_DATA[r][c].ko === koLabel) {
        return { r, c, item: MOOD_DATA[r][c] };
      }
    }
  }
  return null;
}

function renderNeedEmotionChips(list = []) {
  return (list || []).map(entry => {
    const match = findMoodCellByKo(entry.ko);
    const style = (match && typeof getCellStyle === "function")
      ? getCellStyle(match.r, match.c)
      : { bg: "#e2e8f0", color: "#0f172a" };

    const clickAttr = match
      ? `onclick="event.stopPropagation(); closeNeedsCardsModal(); closeNeedDetailModal(); applyCoordinates(${match.r}, ${match.c}, { alignY: true, alignX: true }); openEmotionModal(${match.r}, ${match.c});"`
      : "";

    return `
      <div class="need-mood-state-group">
        <div class="need-mood-state-header">
          <span class="need-mood-chip" style="background:${style.bg}; color:${style.color}; cursor:${match ? "pointer" : "default"};" ${clickAttr}>
            ${entry.ko}
          </span>
        </div>
        <div class="need-mood-state-desc">${entry.reason}</div>
      </div>
    `;
  }).join("");
}

function renderNeedsFilterBar() {
  const barEl = document.getElementById("needsFilterBar");
  if (!barEl) return;

  const categories = ["전체", ...Array.from(new Set(NEEDS_CARDS_DATA.map(n => n.category)))];
  barEl.innerHTML = "";

  categories.forEach(cat => {
    const count = cat === "전체"
      ? NEEDS_CARDS_DATA.length
      : NEEDS_CARDS_DATA.filter(n => n.category === cat).length;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `needs-filter-tab${activeNeedsCategoryFilter === cat ? " active" : ""}`;
    btn.innerHTML = `<span>${cat}</span><span class="needs-filter-count">${count}</span>`;
    btn.onclick = () => {
      activeNeedsCategoryFilter = cat;
      renderNeedsFilterBar();
      renderNeedsBadgeGrid();
    };
    barEl.appendChild(btn);
  });
}

function renderNeedsBadgeGrid() {
  const gridEl = document.getElementById("needsBadgeGrid");
  if (!gridEl) return;

  const filtered = activeNeedsCategoryFilter === "전체"
    ? NEEDS_CARDS_DATA
    : NEEDS_CARDS_DATA.filter(n => n.category === activeNeedsCategoryFilter);

  gridEl.innerHTML = "";
  filtered.forEach(need => {
    const badge = document.createElement("button");
    badge.type = "button";
    badge.className = `need-card-badge ${need.catClass}`;
    badge.textContent = need.title;
    badge.onclick = () => openNeedDetailModal(need.id);
    gridEl.appendChild(badge);
  });
}

window.openNeedsCardsModal = function () {
  activeNeedsCategoryFilter = "전체";
  renderNeedsFilterBar();
  renderNeedsBadgeGrid();
  const modal = document.getElementById("needsCardsModal");
  if (modal) modal.classList.add("open");
};

window.closeNeedsCardsModal = function () {
  const modal = document.getElementById("needsCardsModal");
  if (modal) modal.classList.remove("open");
};

window.openNeedDetailModal = function (needId) {
  const need = NEEDS_CARDS_DATA.find(item => item.id === needId);
  if (!need) return;

  currentInspectedNeedId = need.id;
  document.getElementById("needDetailTitle").textContent = need.title;
  document.getElementById("needDetailCategory").textContent = `${need.category} · ${need.shortDesc}`;
  document.getElementById("needDetailDesc").innerHTML = `<p class="modal-paragraph">${need.detailDesc}</p>`;

  const satEl = document.getElementById("needSatisfiedEmotions");
  if (satEl) {
    satEl.innerHTML = `<div class="need-mood-links-stack">${renderNeedEmotionChips(need.satisfiedEmotions)}</div>`;
  }

  const unsatEl = document.getElementById("needUnsatisfiedEmotions");
  if (unsatEl) {
    unsatEl.innerHTML = `<div class="need-mood-links-stack">${renderNeedEmotionChips(need.unsatisfiedEmotions)}</div>`;
  }

  const modal = document.getElementById("needDetailModal");
  if (modal) modal.classList.add("open");
};

window.closeNeedDetailModal = function () {
  const modal = document.getElementById("needDetailModal");
  if (modal) modal.classList.remove("open");
  currentInspectedNeedId = null;
};

window.selectCurrentNeedToUnderstanding = function () {
  if (!currentInspectedNeedId) return;
  const need = NEEDS_CARDS_DATA.find(item => item.id === currentInspectedNeedId);
  if (!need) return;

  if (typeof window.addNeedBadgeToUnderstanding === "function") {
    window.addNeedBadgeToUnderstanding(need.title);
  }
  closeNeedDetailModal();
  if (typeof showToast === "function") {
    showToast(`'${need.title}' 욕구를 이해하기에 추가했습니다.`);
  }
};