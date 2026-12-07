const STORAGE_KEY = "ruler_mood_meter_mobile_v1";
const GLOSSARY_STORAGE_KEY = "ruler_book_glossary_v1";
const CUSTOM_CHIPS_KEY = "ruler_custom_chips_v1";
const REG_DESC_STORAGE_KEY = "ruler_reg_strategy_desc_v1";
const CELL_W = 88;
const CELL_H = 72;
const GAP = 6;
const VP_PAD = 8;

const MONTH_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const CAL_MINI_SVG = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>`;
const BOOK_MINI_SVG = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>`;
const EDIT_ICON_SVG = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>`;
const TRASH_ICON_SVG = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>`;

const DEFAULT_GLOSSARY = typeof DEFAULT_BOOK_GLOSSARY !== "undefined" ? DEFAULT_BOOK_GLOSSARY : [];
const DEFAULT_REG_STRATEGY_DESCRIPTIONS = typeof REG_STRATEGY_DESCRIPTIONS !== "undefined" ? REG_STRATEGY_DESCRIPTIONS : {};
const SPECIFIC_EMOTION_DATA = typeof EMOTION_SPECIFIC_PROFILES !== "undefined" ? EMOTION_SPECIFIC_PROFILES : {};
const SPECIFIC_STEP_EXAMPLES = typeof RULER_STEP_EMOTION_EXAMPLES !== "undefined" ? RULER_STEP_EMOTION_EXAMPLES : {};
const QUADRANT_BASE_TEMPLATES = typeof QUADRANT_TEMPLATES !== "undefined" ? QUADRANT_TEMPLATES : {
  red: { label: "빨강 영역", groupTitle: "높은 활력·낮은 쾌적함", meaningSuffix: "긴장과 각성이 함께 올라온 상태로,", cognitiveBase: "주의가 위협 단서에 쏠리기 쉬우며,", tipBase: "한 호흡 고르고 사실과 해석을 나누어 보세요.", quote: "감정은 행동으로 이끄는 신호입니다.", cite: "《감정의 발견》", bodyDefault: ["심장 박동 빨라짐", "근육 긴장", "얕은 호흡", "미간 찌푸림"], regDefault: ["메타 모멘트 잠깐 멈춤", "길게 내쉬는 호흡", "사실과 추측 분리하기", "안전한 경계 표현"] },
  yellow: { label: "노랑 영역", groupTitle: "높은 활력·높은 쾌적함", meaningSuffix: "활력과 유쾌함이 함께 높아진 상태로,", cognitiveBase: "기대와 추진력이 커지는 대신 과속하기 쉬우며,", tipBase: "좋은 에너지를 음미하면서도 페이스를 살펴보세요.", quote: "긍정적 정서는 시야와 연결을 넓혀 줍니다.", cite: "《감정의 발견》", bodyDefault: ["활력 상승", "가벼운 미소", "빠른 걸음·말투", "개방적 자세"], regDefault: ["핵심 우선순위 정리", "과속·무리 점검", "감사·성취 기록", "긍정적 연결 나누기"] },
  blue: { label: "파랑 영역", groupTitle: "낮은 활력·낮은 쾌적함", meaningSuffix: "에너지와 쾌적함이 함께 가라앉은 상태로,", cognitiveBase: "무기력이나 위축·자기 비판이 올라오기 쉬우며,", tipBase: "스스로를 몰아붙이기보다 회복과 돌봄을 먼저 살펴보세요.", quote: "가라앉은 감정도 소중한 신호와 욕구를 담고 있습니다.", cite: "《감정의 발견》", bodyDefault: ["어깨 처짐", "기운 빠짐", "한숨·무거움", "말수 감소"], regDefault: ["물 마시기·가벼운 호흡", "핵심 정서적 욕구 확인", "작은 1단계 행동", "신뢰하는 사람에게 연결"] },
  green: { label: "초록 영역", groupTitle: "낮은 활력·높은 쾌적함", meaningSuffix: "차분한 활력과 편안함이 균형을 이룬 상태로,", cognitiveBase: "사고가 명료하고 안정적이지만 중요한 과제를 미룰 수도 있으며,", tipBase: "차분한 균형을 바탕으로 의미 있는 연결과 정리를 이어가 보세요.", quote: "평온한 상태는 깊은 이해와 조율의 좋은 토대가 됩니다.", cite: "《감정의 발견》", bodyDefault: ["호흡이 고르고 편안함", "근육 긴장 완만해짐", "마음이 고요하고 안정됨", "표정·태도가 부드러움"], regDefault: ["현재의 차분한 균형 유지", "감사·안정 기준점 1줄 기록", "중요 대화·정리 과제 진행", "과도한 자극 피하기"] }
};
const RULER_STEP_DETAILS = typeof RULER_STEP_GUIDE_DATA !== "undefined" ? RULER_STEP_GUIDE_DATA : {
  R1: { title: "R · 인식하기 (Recognizing)", sub: "몸과 마음의 신호 알아차리기", desc: "감정이 올라올 때 신체 감각, 표정, 에너지 변화, 생각의 결을 먼저 알아차리는 단계입니다.", quote: "“감정을 알아차리는 것이 변화의 출발점입니다.”", points: ["호흡, 근육 긴장, 심장 박동, 피로도 같은 몸의 신호를 살핍니다.", "지금 내 에너지가 높고 낮은지, 쾌적한지 불편한지 구분합니다."] },
  U: { title: "U · 이해하기 (Understanding)", sub: "원인과 맥락, 결과 살펴보기", desc: "감정을 촉발한 상황과 맥락 단서, 그로 인해 떠오르는 생각과 행동 결과를 차분히 이해하는 단계입니다.", quote: "“모든 감정에는 원인과 맥락이 있습니다.”", points: ["확인된 사실과 머릿속 추측·편향을 나누어 적습니다.", "이 생각과 행동이 나나 관계에 어떤 결과를 낳을지 점검합니다."] },
  L: { title: "L · 이름 붙이기 (Labeling)", sub: "정확한 감정 단어로 명명하기", desc: "막연한 기분을 세밀한 감정 단어로 정확히 이름 붙여 감정 입자성을 높이는 단계입니다.", quote: "“감정에 정확한 이름을 붙이면 감정의 파도가 한결 다스려집니다.”", points: ["단순히 '좋다/나쁘다'를 넘어 지금의 결에 맞는 단어를 고릅니다.", "활력과 쾌적함 좌표와 함께 감정의 강도를 확인합니다."] },
  E: { title: "E · 표현하기 (Expressing)", sub: "상황과 관계에 맞게 전달하기", desc: "감정과 욕구를 비난이나 억압 대신 안전하고 명확한 방식으로 표현하는 단계입니다.", quote: "“진정성 있는 표현은 연결과 이해의 다리가 됩니다.”", points: ["'나(I)' 중심 언어로 내 상태와 바람을 전합니다.", "상대와의 관계, 상황, 정서적 욕구(우측 상단 하트 욕구 카드)를 함께 고려합니다."] },
  R2: { title: "R · 조절하기 (Regulating)", sub: "목표에 맞게 정서와 행동 조율하기", desc: "지금 상황에 맞는 전략을 선택해 감정의 강도나 방향을 건강하게 조율하는 단계입니다.", quote: "“감정 조절은 감정을 없애는 것이 아니라 현명하게 다루는 것입니다.”", points: ["호흡·멈춤·관점 전환·도움 요청 등 지금 가능한 조절 행동을 고릅니다.", "억누르기보다 상황에 맞는 적응적 조율을 이어갑니다."] }
};

let currentRow = null;
let currentCol = null;
let selectedCell = null;
let lastModalData = null;
let lastActiveEmotionCoords = { r: 6, c: 5 };
let expandedGlossaryIds = new Set();
let editingRecordId = null;
let activeChipCategory = "body";
let inspectedRegStrategyIndex = -1;
let returnModalIdOnTermClose = null;
let guideRawTemplates = null;
let glossaryExtraFieldsVisible = false;

let activeNeedsCategoryFilter = "all";
let inspectedNeedItem = null;

let activePickerTargetId = null;
let pickerViewYear = 2026;
let pickerViewMonth = 11;

const NEEDS_CATEGORY_LABELS = {
  all: "전체 (75)",
  conn: "연결·관계",
  auto: "자율·주도",
  peace: "평화·안전",
  meaning: "의미·성장",
  well: "신체·활력"
};

function captureGuideTemplatesOnce() {
  if (guideRawTemplates) return;
  const quoteEl = document.getElementById("guideBookQuoteText");
  const bookListEl = document.getElementById("guideBookList");
  const meterListEl = document.getElementById("guideMeterList");
  const rulerListEl = document.getElementById("guideRulerList");

  guideRawTemplates = {
    quoteText: quoteEl ? quoteEl.textContent : "",
    bookItems: bookListEl ? Array.from(bookListEl.children).map(li => li.innerHTML) : [],
    meterItems: meterListEl ? Array.from(meterListEl.children).map(li => li.innerHTML) : [],
    rulerItems: rulerListEl ? Array.from(rulerListEl.children).map(li => li.innerHTML) : []
  };
}

function applyGlossaryBadgesToGuideModal() {
  captureGuideTemplatesOnce();
  if (!guideRawTemplates) return;

  const quoteEl = document.getElementById("guideBookQuoteText");
  if (quoteEl) {
    quoteEl.innerHTML = linkGlossaryTermsInHTML(guideRawTemplates.quoteText, "guideModal");
  }

  const renderList = (listId, rawItems) => {
    const el = document.getElementById(listId);
    if (!el) return;
    el.innerHTML = "";
    rawItems.forEach(rawHtml => {
      const li = document.createElement("li");
      li.innerHTML = linkGlossaryTermsInMarkup(rawHtml, "guideModal");
      el.appendChild(li);
    });
  };

  renderList("guideBookList", guideRawTemplates.bookItems);
  renderList("guideMeterList", guideRawTemplates.meterItems);
  renderList("guideRulerList", guideRawTemplates.rulerItems);
}

function buildEmotionProfile(r, c) {
  const item = MOOD_DATA[r][c];
  const style = getCellStyle(r, c);
  const eTxt = style.energyScore > 0 ? `+${style.energyScore}` : `${style.energyScore}`;
  const pTxt = style.pleasantScore > 0 ? `+${style.pleasantScore}` : `${style.pleasantScore}`;

  const quadKey = (r < 5 && c < 5) ? "red"
    : (r < 5 && c >= 5) ? "yellow"
    : (r >= 5 && c < 5) ? "blue"
    : "green";
  const qBase = QUADRANT_BASE_TEMPLATES[quadKey];

  const specific = SPECIFIC_EMOTION_DATA[item.ko];
  const axisDetail = `좌표 (${eTxt}, ${pTxt}) · ${style.quadShort} · ${style.intensityLevel}`;

  if (specific) {
    return {
      ko: item.ko,
      en: item.en,
      eTxt,
      pTxt,
      bg: style.bg,
      color: style.color,
      quadKey,
      quadShort: style.quadShort,
      intensityLevel: style.intensityLevel,
      categoryType: specific.type,
      categoryDesc: `${axisDetail}\n${qBase.groupTitle}에 속하며, 활력(${style.energyScore})과 쾌적함(${style.pleasantScore})의 조합이 ‘${item.ko}’만의 고유한 정서 결을 만듭니다.`,
      quoteText: specific.quote,
      quoteCite: specific.cite,
      meaning: `‘${item.ko}(${item.en})’은(는) ${specific.meaning}`,
      cognitive: `인지·행동 결과: ${specific.cognitive}`,
      trapAndTip: `유의점 & 팁: ${specific.trapAndTip}`,
      body5: specific.body5,
      reg5: specific.reg5
    };
  }

  const energyWord = style.energyScore >= 3 ? "높은 각성 에너지"
    : style.energyScore >= 1 ? "살아 있는 에너지"
    : style.energyScore <= -3 ? "낮아진 각성 에너지"
    : "차분한 에너지";

  const pleasantWord = style.pleasantScore >= 3 ? "뚜렷한 유쾌함·편안함"
    : style.pleasantScore >= 1 ? "긍정적·안정적 톤"
    : style.pleasantScore <= -3 ? "짙은 불쾌감·무거움"
    : "불편함·긴장 톤";

  const meaning = `‘${item.ko}(${item.en})’은(는) ${energyWord}와 ${pleasantWord}가 맞물린 상태로, ${qBase.meaningSuffix} ‘${item.ko}’ 특유의 맥락과 강도를 지닌 세밀한 정서입니다.`;
  const cognitive = `인지·행동 결과: ${qBase.cognitiveBase} ‘${item.ko}’ 상태에서는 이러한 인지적 기울기가 실제 말투·속도·선택에 반영되기 쉬우므로 한 번 더 점검하는 것이 좋습니다.`;
  const trapAndTip = `유의점 & 팁: ${qBase.tipBase} ‘${item.ko}’라는 이름을 붙인 것만으로도 감정의 윤곽이 또렷해지니, 지금 상황에 맞는 조절 행동을 차분히 이어가 보세요.`;

  const body5 = [
    `${item.ko} 감정에 따른 신체 신호 1`,
    qBase.bodyDefault[0],
    qBase.bodyDefault[1],
    qBase.bodyDefault[2],
    qBase.bodyDefault[3]
  ];

  const reg5 = [
    `${item.ko} 상태 맞춤 조절 1`,
    qBase.regDefault[0],
    qBase.regDefault[1],
    qBase.regDefault[2],
    qBase.regDefault[3]
  ];

  return {
    ko: item.ko,
    en: item.en,
    eTxt,
    pTxt,
    bg: style.bg,
    color: style.color,
    quadKey,
    quadShort: style.quadShort,
    intensityLevel: style.intensityLevel,
    categoryType: `${qBase.groupTitle} · ${style.intensityLevel}`,
    categoryDesc: `${axisDetail}\n${qBase.label} 안에서 ${energyWord}와 ${pleasantWord}가 교차하는 지점입니다.`,
    quoteText: qBase.quote,
    quoteCite: qBase.cite,
    meaning,
    cognitive,
    trapAndTip,
    body5,
    reg5
  };
}

function buildEmotionStepExample(stepKey, profile) {
  const ko = profile.ko;
  const en = profile.en;

  if (SPECIFIC_STEP_EXAMPLES[ko] && SPECIFIC_STEP_EXAMPLES[ko][stepKey]) {
    return SPECIFIC_STEP_EXAMPLES[ko][stepKey];
  }

  const bodySignal = (profile.body5[1] || profile.body5[0] || "호흡과 근육 긴장 변화").replace(/\.$/, "");
  const regAction = (profile.reg5[1] || profile.reg5[0] || "잠시 호흡을 고르며 한 박자 멈추기").replace(/\.$/, "");

  if (stepKey === "R1") {
    if (profile.quadKey === "red") {
      return {
        example: `“대화 도중 갑자기 ${bodySignal} 느낌이 올라온 걸 알아차렸다. 지금 내 몸이 ‘${ko}(${en})’ 상태의 긴장 경보를 보내고 있구나.”`,
        caution: `‘${ko}’ 감정이 올라올 때 몸의 긴장 신호를 무시한 채 곧바로 말로 맞받아치면 후회할 반응이 나오기 쉬우니 신체 감각부터 먼저 살피세요.`
      };
    }
    if (profile.quadKey === "yellow") {
      return {
        example: `“새로운 제안을 듣는 순간 ${bodySignal} 반응이 나타나며 활력이 확 올라왔다. 지금 내 몸이 ‘${ko}(${en})’ 에너지로 움직이고 있구나.”`,
        caution: `‘${ko}’의 높은 에너지가 들뜸이나 과속으로 번져 호흡이 가빠지거나 무리한 일정을 잡게 되지 않도록 페이스를 함께 살피세요.`
      };
    }
    if (profile.quadKey === "blue") {
      return {
        example: `“메시지를 확인한 뒤 ${bodySignal} 느낌이 들면서 기운이 훅 가라앉았다. 지금 내 몸이 ‘${ko}(${en})’ 신호로 쉼과 돌봄을 요청하고 있구나.”`,
        caution: `‘${ko}’ 상태에서 무거워진 몸의 감각을 ‘내가 의지가 약해서’라고 비난하지 말고, 수면 부족이나 누적 피로가 겹쳤는지 먼저 확인하세요.`
      };
    }
    return {
      example: `“잠시 일손을 멈추고 숨을 내쉬자 ${bodySignal} 느낌이 또렷해졌다. 지금 내 몸과 마음이 ‘${ko}(${en})’ 균형에 머물러 있구나.”`,
      caution: `‘${ko}’의 편안한 상태에 머물 때도 작은 피로나 미뤄 둔 우선순위가 있는지 몸과 마음의 신호를 가볍게 점검해 보세요.`
    };
  }

  if (stepKey === "U") {
    if (profile.quadKey === "red") {
      return {
        example: `“예고 없는 일정 변경 통보에 마음이 급격히 ‘${ko}(${en})’ 상태로 치달았지만, 상대가 나를 배려하지 않으려 했다는 생각은 아직 확인되지 않은 추측일 수 있다.”`,
        caution: `‘${ko}’ 감정이 강할 때는 귀인편향으로 상대의 의도를 적대적으로 단정하기 쉬우니, 내가 본 사실과 머릿속 해석을 반드시 나누어 적으세요.`
      };
    }
    if (profile.quadKey === "yellow") {
      return {
        example: `“준비해 온 기획이 좋은 반응을 얻어 ‘${ko}(${en})’ 감정이 커졌지만, 순조로운 분위기 때문에 일정 리스크나 세부 조건을 놓치고 있지는 않은지 점검해 보자.”`,
        caution: `‘${ko}’ 상태의 낙관과 기대감에 휩쓸려 상대의 부담이나 현실적인 제약을 과소평가하지 않도록 맥락을 한 번 더 확인하세요.`
      };
    }
    if (profile.quadKey === "blue") {
      return {
        example: `“기대했던 결과와 달라 마음이 ‘${ko}(${en})’ 쪽으로 가라앉았지만, 오늘의 피로감이 겹쳐 상황 전체를 실제보다 더 어둡게 해석하고 있는 건 아닌지 돌아보자.”`,
        caution: `‘${ko}’ 상태에서는 부수적 기분이 자기 비난이나 체념으로 번지기 쉬우니, 지금 사건의 사실 범위와 내면의 욕구를 차분히 구분하세요.`
      };
    }
    return {
      example: `“업무 마무리를 제시간에 끝내고 여유를 확보한 덕분에 ‘${ko}(${en})’ 마음이 유지되고 있으며, 이 안정감이 주변 대화를 부드럽게 이끌고 있다.”`,
      caution: `‘${ko}’ 상태일 때도 ‘아무 문제 없다’며 중요한 갈등이나 미해결 과제를 덮어 두기만 하지는 않았는지 균형 있게 살피세요.`
    };
  }

  if (stepKey === "L") {
    return {
      example: `“그냥 ‘기분이 묘하다’고 뭉뚱그리지 않고, 활력 ${profile.eTxt}·쾌적함 ${profile.pTxt} 자리의 ‘${ko}(${en})’라고 정확히 이름 붙여 보니 마음의 윤곽이 선명해졌다.”`,
      caution: `‘${ko}’와 비슷한 인접 감정들과 비교해 보며, 지금 내가 겪는 미묘한 결 차이를 가장 잘 담아내는 단어를 선택하세요.`
    };
  }

  if (stepKey === "E") {
    return {
      example: `“지금 내가 조금 ‘${ko}(${en})’ 상태라 생각을 정리할 시간이 잠깐 필요해. 10분 뒤에 핵심부터 차분히 이야기해 보자.”`,
      caution: `‘${ko}’ 감정을 표현할 때 ‘너 때문이야’라는 비난이나 갑작스러운 침묵으로 흐르지 않도록, 내 상태와 바람을 ‘나(I)’ 중심 언어로 전하세요.`
    };
  }

  return {
    example: `“‘${ko}(${en})’ 상태가 길어지지 않도록 자리에서 잠시 숨을 고르며 ‘${regAction}’을(를) 실행하고, 오늘 내가 선택할 다음 행동 한 가지를 정했다.”`,
    caution: `‘${ko}’ 감정을 억지로 누르거나 외면하기만 하지 말고, 지금의 활력과 쾌적함 수준에 맞는 작고 구체적인 조절 행동 하나를 바로 실천해 보세요.`
  };
}

function getGlossaryMatchCandidates(excludeItemId = null) {
  const items = loadGlossary();
  const candidates = [];

  items.forEach(item => {
    if (excludeItemId !== null && String(item.id) === String(excludeItemId)) return;

    const rawTerm = String(item.term || "").trim();
    if (!rawTerm) return;

    candidates.push({ item, matchText: rawTerm });

    const parenMatch = rawTerm.match(/^([^(]+)\s*\(/);
    if (parenMatch && parenMatch[1] && parenMatch[1].trim().length >= 2) {
      candidates.push({ item, matchText: parenMatch[1].trim() });
    }
  });

  return candidates.sort((a, b) => b.matchText.length - a.matchText.length);
}

function linkGlossaryTermsInHTML(plainText, returnModalId = "emotionModal", excludeItemId = null) {
  const raw = String(plainText || "");
  if (!raw) return "";

  const candidates = getGlossaryMatchCandidates(excludeItemId);
  if (candidates.length === 0) {
    return escapeHTML(raw).replace(/\n/g, "<br>");
  }

  const tokens = [];
  let cursor = 0;

  while (cursor < raw.length) {
    let matchedCandidate = null;
    for (let i = 0; i < candidates.length; i++) {
      const cand = candidates[i];
      if (raw.startsWith(cand.matchText, cursor)) {
        matchedCandidate = cand;
        break;
      }
    }

    if (matchedCandidate) {
      const tokenId = `@@GLOSSARY_BADGE_${tokens.length}@@`;
      tokens.push({ tokenId, item: matchedCandidate.item, label: matchedCandidate.matchText });
      cursor += matchedCandidate.matchText.length;
    } else {
      tokens.push({ tokenId: null, ch: raw[cursor] });
      cursor += 1;
    }
  }

  let html = "";
  let textBuffer = "";

  const flushBuffer = () => {
    if (textBuffer) {
      html += escapeHTML(textBuffer).replace(/\n/g, "<br>");
      textBuffer = "";
    }
  };

  tokens.forEach(tok => {
    if (!tok.tokenId) {
      textBuffer += tok.ch;
    } else {
      flushBuffer();
      html += `<button type="button" class="glossary-inline-badge" onclick="event.stopPropagation(); openGlossaryTermDetailModal('${tok.item.id}', '${returnModalId}')">${escapeHTML(tok.label)}</button>`;
    }
  });

  flushBuffer();
  return html;
}

function linkGlossaryTermsInMarkup(markupText, returnModalId = "rulerStepModal", excludeItemId = null) {
  const raw = String(markupText || "");
  if (!raw) return "";

  const parts = raw.split(/(<[^>]+>)/g);
  return parts.map(part => {
    if (!part) return "";
    if (part.startsWith("<") && part.endsWith(">")) {
      return part;
    }
    return linkGlossaryTermsInHTML(part, returnModalId, excludeItemId);
  }).join("");
}

function openGlossaryTermDetailModal(termId, returnModalId = null) {
  const items = loadGlossary();
  const item = items.find(x => String(x.id) === String(termId));
  if (!item) {
    showToast("등록된 용어 정보를 찾을 수 없습니다.");
    return;
  }

  returnModalIdOnTermClose = returnModalId || null;

  document.getElementById("glossaryTermModalTitle").textContent = item.term;
  document.getElementById("glossaryTermModalSub").textContent = item.sub || "《감정의 발견》 용어 노트";
  document.getElementById("glossaryTermSummaryText").innerHTML = escapeHTML(item.desc || "").replace(/\n/g, "<br>");

  const detailStr = (item.detail && item.detail.trim())
    ? item.detail.trim()
    : "등록된 상세 설명이 없습니다.";
  document.getElementById("glossaryTermDetailText").innerHTML = escapeHTML(detailStr).replace(/\n/g, "<br>");

  document.getElementById("glossaryTermModal").classList.add("open");
}

function closeGlossaryTermDetailModal() {
  const termModal = document.getElementById("glossaryTermModal");
  if (!termModal) return;
  termModal.classList.remove("open");

  const targetModalId = returnModalIdOnTermClose;
  returnModalIdOnTermClose = null;

  if (targetModalId) {
    const prevModal = document.getElementById(targetModalId);
    if (prevModal && !prevModal.classList.contains("open")) {
      prevModal.classList.add("open");
    }
  }
}

function loadRegStrategyDescMap() {
  try {
    return JSON.parse(localStorage.getItem(REG_DESC_STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function saveRegStrategyDescMap(map) {
  localStorage.setItem(REG_DESC_STORAGE_KEY, JSON.stringify(map));
}

function getRegStrategyDescription(label, emotionKo = "") {
  const map = loadRegStrategyDescMap();
  const scopedKey = `${emotionKo || "기본"}::${label}`;
  if (map[scopedKey] && String(map[scopedKey]).trim()) {
    return String(map[scopedKey]).trim();
  }
  if (map[label] && String(map[label]).trim()) {
    return String(map[label]).trim();
  }
  if (DEFAULT_REG_STRATEGY_DESCRIPTIONS[label]) {
    return DEFAULT_REG_STRATEGY_DESCRIPTIONS[label];
  }
  const emPrefix = emotionKo ? `‘${emotionKo}’ 상태에서 ` : "";
  return `${emPrefix}‘${label}’ 행동을 선택해 지금 내 몸과 마음의 활력·쾌적함 균형을 조율하는 조절 전략입니다.`;
}

function setRegStrategyDescription(label, descText, emotionKo = "") {
  const cleanLabel = String(label || "").trim();
  const cleanDesc = String(descText || "").trim();
  if (!cleanLabel) return;
  const map = loadRegStrategyDescMap();
  if (emotionKo) {
    const scopedKey = `${emotionKo}::${cleanLabel}`;
    if (cleanDesc) map[scopedKey] = cleanDesc;
    else delete map[scopedKey];
  }
  if (cleanDesc) map[cleanLabel] = cleanDesc;
  else delete map[cleanLabel];
  saveRegStrategyDescMap(map);
}

function loadCustomChipsMap() {
  try {
    return JSON.parse(localStorage.getItem(CUSTOM_CHIPS_KEY)) || {};
  } catch {
    return {};
  }
}

function saveCustomChipsMap(map) {
  localStorage.setItem(CUSTOM_CHIPS_KEY, JSON.stringify(map));
}

function getEmotionChips(emotionKo, category, fallbackList = []) {
  const map = loadCustomChipsMap();
  const key = `${emotionKo || "기본"}::${category}`;
  if (Array.isArray(map[key])) {
    return Array.from(new Set(map[key].map(s => String(s).trim()).filter(Boolean)));
  }
  return Array.from(new Set(fallbackList.map(s => String(s).trim()).filter(Boolean)));
}

function setEmotionChips(emotionKo, category, list) {
  const map = loadCustomChipsMap();
  const key = `${emotionKo || "기본"}::${category}`;
  map[key] = Array.from(new Set(list.map(s => String(s).trim()).filter(Boolean)));
  saveCustomChipsMap(map);
}

function clearEmotionChipsOverride(emotionKo, category) {
  const map = loadCustomChipsMap();
  const key = `${emotionKo || "기본"}::${category}`;
  delete map[key];
  saveCustomChipsMap(map);
}

function refreshChipsForProfile(profile) {
  if (!profile) return;
  const prevBody = getActiveChips("bodySignals");
  const prevReg = getActiveChips("regStrategies");
  renderDynamicRulerChips(profile);
  setActiveChips("bodySignals", prevBody);
  setActiveChips("regStrategies", prevReg);
  syncSelectedChipsToNote("bodySignals", "rNote");
  syncSelectedChipsToNote("regStrategies", "regNote");
}

function openChipManagerModal(category) {
  activeChipCategory = category === "reg" ? "reg" : "body";
  const isReg = activeChipCategory === "reg";
  const profile = getActiveEmotionProfile();

  document.getElementById("chipManagerModalTitle").textContent = isReg
    ? "조절하기 버튼 관리"
    : "몸의 상태 버튼 관리";
  document.getElementById("chipManagerModalSub").textContent = isReg
    ? `‘${profile.ko}’ 감정의 조절 버튼과 간략한 설명을 추가 · 수정 · 삭제합니다`
    : `‘${profile.ko}’ 감정의 버튼을 추가 · 수정 · 삭제합니다`;

  document.getElementById("chipImportActions").style.display = isReg ? "flex" : "none";
  const descInput = document.getElementById("chipDescInput");
  descInput.style.display = isReg ? "block" : "none";
  document.getElementById("chipLabelInput").placeholder = isReg
    ? "버튼 문구 또는 JSON 붙여넣기 (예: 호흡을 깊게 쉰다)"
    : "버튼 문구 입력 (예: 호흡을 깊게 쉰다)";

  resetChipForm();
  renderChipManageList();
  document.getElementById("chipManagerModal").classList.add("open");
  requestAnimationFrame(() => {
    autoResizeField(document.getElementById("chipLabelInput"));
    if (isReg) autoResizeField(descInput);
    document.getElementById("chipLabelInput").focus();
  });
}

function closeChipManagerModal() {
  document.getElementById("chipManagerModal").classList.remove("open");
}

function resetChipForm() {
  document.getElementById("chipEditIndex").value = "-1";
  document.getElementById("chipFormHeading").textContent = "새 버튼 추가";
  document.getElementById("chipCancelEditBtn").style.display = "none";
  const inp = document.getElementById("chipLabelInput");
  const descInp = document.getElementById("chipDescInput");
  inp.value = "";
  descInp.value = "";
  autoResizeField(inp);
  autoResizeField(descInp);
}

function getActiveEmotionProfile() {
  if (currentRow !== null && currentCol !== null) {
    return buildEmotionProfile(currentRow, currentCol);
  }
  const fallbackR = lastActiveEmotionCoords ? lastActiveEmotionCoords.r : 6;
  const fallbackC = lastActiveEmotionCoords ? lastActiveEmotionCoords.c : 5;
  return buildEmotionProfile(fallbackR, fallbackC);
}

function getCurrentChipItems() {
  const profile = getActiveEmotionProfile();
  const defaults = activeChipCategory === "reg" ? profile.reg5 : profile.body5;
  return getEmotionChips(profile.ko, activeChipCategory, defaults);
}

function saveChipItem() {
  const inp = document.getElementById("chipLabelInput");
  const descInp = document.getElementById("chipDescInput");
  const rawVal = String(inp.value || "").trim();
  const descVal = String(descInp.value || "").trim();

  if (activeChipCategory === "reg" && (rawVal.startsWith("[") || rawVal.startsWith("{"))) {
    if (fillRegStrategyInputsFromText(rawVal, true)) return;
  }

  if (!rawVal) {
    showToast("버튼 문구를 입력해 주세요.");
    return;
  }

  const profile = getActiveEmotionProfile();
  const items = getCurrentChipItems();
  const editIdx = Number(document.getElementById("chipEditIndex").value);

  if (editIdx >= 0 && editIdx < items.length) {
    const prevLabel = items[editIdx];
    items[editIdx] = rawVal;
    setEmotionChips(profile.ko, activeChipCategory, items);
    if (activeChipCategory === "reg") {
      const finalDesc = descVal || getRegStrategyDescription(prevLabel, profile.ko);
      setRegStrategyDescription(rawVal, finalDesc, profile.ko);
    }
    showToast("버튼 문구와 설명을 수정했습니다.");
  } else {
    if (!items.includes(rawVal)) items.push(rawVal);
    setEmotionChips(profile.ko, activeChipCategory, items);
    if (activeChipCategory === "reg" && descVal) {
      setRegStrategyDescription(rawVal, descVal, profile.ko);
    }
    showToast("새 버튼을 추가했습니다.");
  }

  resetChipForm();
  renderChipManageList();
  refreshChipsForProfile(profile);
}

function editChipItem(idx, e) {
  if (e) e.stopPropagation();
  const items = getCurrentChipItems();
  if (idx < 0 || idx >= items.length) return;
  const profile = getActiveEmotionProfile();

  document.getElementById("chipEditIndex").value = String(idx);
  document.getElementById("chipFormHeading").textContent = "버튼 수정";
  document.getElementById("chipCancelEditBtn").style.display = "inline-block";

  const inp = document.getElementById("chipLabelInput");
  const descInp = document.getElementById("chipDescInput");
  inp.value = items[idx];

  if (activeChipCategory === "reg") {
    descInp.value = getRegStrategyDescription(items[idx], profile.ko);
  } else {
    descInp.value = "";
  }

  autoResizeField(inp);
  autoResizeField(descInp);
  inp.focus();
}

function deleteChipItem(idx, e) {
  if (e) e.stopPropagation();
  const profile = getActiveEmotionProfile();
  const items = getCurrentChipItems();
  if (idx < 0 || idx >= items.length) return;
  items.splice(idx, 1);
  setEmotionChips(profile.ko, activeChipCategory, items);
  if (Number(document.getElementById("chipEditIndex").value) === idx) {
    resetChipForm();
  }
  renderChipManageList();
  refreshChipsForProfile(profile);
  showToast("버튼을 삭제했습니다.");
}

function resetCurrentEmotionChipsToDefault() {
  const profile = getActiveEmotionProfile();
  clearEmotionChipsOverride(profile.ko, activeChipCategory);
  resetChipForm();
  renderChipManageList();
  refreshChipsForProfile(profile);
  showToast("기본 버튼 목록으로 복원했습니다.");
}

function openRegStrategyDescByLabel(label, e) {
  if (e) e.stopPropagation();
  const profile = getActiveEmotionProfile();
  const cleanLabel = String(label || "").trim();
  if (!cleanLabel) return;

  const items = getCurrentChipItems();
  inspectedRegStrategyIndex = items.findIndex(item => item === cleanLabel);

  const desc = getRegStrategyDescription(cleanLabel, profile.ko);
  document.getElementById("regStrategyDescTitle").textContent = "조절하기 전략 설명";
  document.getElementById("regStrategyDescSub").textContent = `‘${profile.ko}’ 감정 · 조절하기`;
  document.getElementById("regStrategyDescLabel").innerHTML = linkGlossaryTermsInHTML(cleanLabel, "regStrategyDescModal");
  document.getElementById("regStrategyDescBody").innerHTML = linkGlossaryTermsInHTML(desc, "regStrategyDescModal");
  document.getElementById("regStrategyEditFromDescBtn").style.display = inspectedRegStrategyIndex >= 0 ? "inline-block" : "none";
  document.getElementById("regStrategyDescModal").classList.add("open");
}

function openRegStrategyDescModal(idx, e) {
  if (e) e.stopPropagation();
  const items = getCurrentChipItems();
  if (idx < 0 || idx >= items.length) return;
  openRegStrategyDescByLabel(items[idx], e);
}

function closeRegStrategyDescModal() {
  if (returnModalIdOnTermClose === "regStrategyDescModal") {
    returnModalIdOnTermClose = null;
  }
  document.getElementById("regStrategyDescModal").classList.remove("open");
  inspectedRegStrategyIndex = -1;
}

function editRegStrategyFromDescModal() {
  const idx = inspectedRegStrategyIndex;
  closeRegStrategyDescModal();
  if (idx >= 0) {
    editChipItem(idx);
  }
}

function renderChipManageList() {
  const listEl = document.getElementById("chipManageList");
  const items = getCurrentChipItems();
  const profile = getActiveEmotionProfile();
  const isReg = activeChipCategory === "reg";
  document.getElementById("chipManageCount").textContent = items.length;

  if (items.length === 0) {
    listEl.innerHTML = `<p style="font-size:0.76rem; color:var(--muted); padding:4px 0;">등록된 버튼이 없습니다. 위 입력창에서 추가해 보세요.</p>`;
    return;
  }

  listEl.innerHTML = "";
  items.forEach((label, idx) => {
    const row = document.createElement("div");
    row.className = "chip-manage-row";

    if (isReg) {
      const shortDesc = getRegStrategyDescription(label, profile.ko);
      row.onclick = () => openRegStrategyDescModal(idx);
      row.innerHTML =
        `<div class="chip-manage-main">` +
          `<span>${escapeHTML(label)}</span>` +
          `<span class="chip-manage-sub">${escapeHTML(shortDesc)}</span>` +
        `</div>` +
        `<div class="chip-manage-actions">` +
          `<button type="button" class="mini-icon-btn" title="간략한 설명 보기" aria-label="간략한 설명 보기" onclick="openRegStrategyDescModal(${idx}, event)">${BOOK_MINI_SVG}</button>` +
          `<button type="button" class="mini-icon-btn" title="수정" aria-label="수정" onclick="editChipItem(${idx}, event)">${EDIT_ICON_SVG}</button>` +
          `<button type="button" class="mini-icon-btn danger" title="삭제" aria-label="삭제" onclick="deleteChipItem(${idx}, event)">${TRASH_ICON_SVG}</button>` +
        `</div>`;
    } else {
      row.innerHTML =
        `<span>${escapeHTML(label)}</span>` +
        `<div class="chip-manage-actions">` +
          `<button type="button" class="mini-icon-btn" title="수정" aria-label="수정" onclick="editChipItem(${idx}, event)">${EDIT_ICON_SVG}</button>` +
          `<button type="button" class="mini-icon-btn danger" title="삭제" aria-label="삭제" onclick="deleteChipItem(${idx}, event)">${TRASH_ICON_SVG}</button>` +
        `</div>`;
    }
    listEl.appendChild(row);
  });
}

function extractRegEntriesFromText(rawText) {
  const cleaned = String(rawText || "")
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  if (!cleaned) return [];

  try {
    const parsed = JSON.parse(cleaned);
    const arr = Array.isArray(parsed)
      ? parsed
      : (parsed && typeof parsed === "object" && (Array.isArray(parsed.strategies) || Array.isArray(parsed.regStrategies))
        ? (parsed.strategies || parsed.regStrategies)
        : (parsed && typeof parsed === "object" ? [parsed] : []));

    const extracted = arr
      .map(entry => {
        if (typeof entry === "string") {
          return { label: entry.trim(), desc: "" };
        }
        if (entry && typeof entry === "object") {
          const label = String(entry.label || entry.title || entry.strategy || entry.text || entry.name || "").trim();
          const desc = String(entry.desc || entry.description || entry.summary || entry.detail || "").trim();
          return { label, desc };
        }
        return null;
      })
      .filter(x => x && x.label);

    if (extracted.length > 0) return extracted;
  } catch {
  }

  const labelMatch = cleaned.match(/"(?:label|title|strategy|text|name)"\s*:\s*"([^"]+)"/i);
  const descMatch = cleaned.match(/"(?:desc|description|summary|detail)"\s*:\s*"([\s\S]*?)"\s*(?:,|})/i);
  if (labelMatch) {
    return [{
      label: labelMatch[1].trim(),
      desc: descMatch ? descMatch[1].trim() : ""
    }];
  }

  return [];
}

function fillRegStrategyInputsFromText(rawText, autoSaveIfSingle = false) {
  const entries = extractRegEntriesFromText(rawText);
  if (entries.length === 0) return false;

  const inp = document.getElementById("chipLabelInput");
  const descInp = document.getElementById("chipDescInput");
  const first = entries[0];

  inp.value = first.label;
  if (first.desc) {
    descInp.value = first.desc;
  }
  autoResizeField(inp);
  autoResizeField(descInp);

  if (entries.length > 1) {
    const profile = getActiveEmotionProfile();
    const currentItems = getCurrentChipItems();
    const nextLabels = [...currentItems];
    entries.forEach(item => {
      if (!nextLabels.includes(item.label)) nextLabels.push(item.label);
      if (item.desc) setRegStrategyDescription(item.label, item.desc, profile.ko);
    });
    setEmotionChips(profile.ko, "reg", nextLabels);
    resetChipForm();
    renderChipManageList();
    refreshChipsForProfile(profile);
    showToast(`조절 버튼 ${entries.length}개를 추가했습니다.`);
    return true;
  }

  if (autoSaveIfSingle) {
    saveChipItem();
    return true;
  }

  showToast("label과 desc를 각각의 입력창에 채웠습니다.");
  return true;
}

function handleRegInputPaste(e) {
  if (activeChipCategory !== "reg") return;
  const clipboardData = e.clipboardData || window.clipboardData;
  const pasted = clipboardData ? clipboardData.getData("text") : "";
  if (!pasted) return;

  const entries = extractRegEntriesFromText(pasted);
  if (entries.length > 0) {
    e.preventDefault();
    fillRegStrategyInputsFromText(pasted, false);
  }
}

function handleRegInputChange() {
  if (activeChipCategory !== "reg") return;
  const inp = document.getElementById("chipLabelInput");
  const descInp = document.getElementById("chipDescInput");
  const candidate = (inp.value || "").trim() || (descInp.value || "").trim();
  if (candidate.startsWith("[") || candidate.startsWith("{") || /"label"\s*:/.test(candidate)) {
    fillRegStrategyInputsFromText(candidate, false);
  }
}

async function pasteRegStrategyFromClipboard() {
  const inp = document.getElementById("chipLabelInput");
  if (navigator.clipboard && navigator.clipboard.readText) {
    try {
      const text = await navigator.clipboard.readText();
      if (text && text.trim()) {
        if (!fillRegStrategyInputsFromText(text, false)) {
          inp.value = text.trim();
          autoResizeField(inp);
          showToast("붙여넣은 내용을 입력창에 채웠습니다.");
        }
        return;
      }
    } catch {
    }
  }
  inp.focus();
  showToast("입력창을 길게 눌러 붙여넣기 하면 label과 desc가 자동으로 나뉩니다.");
}

function importRegStrategyJSON(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const text = String(e.target.result || "");
    if (!fillRegStrategyInputsFromText(text, false)) {
      showToast("올바른 조절하기 JSON 형식이 아닙니다.");
    }
  };
  reader.readAsText(file);
  event.target.value = "";
}

function getTodayString() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().split("T")[0];
}

function shiftDateString(dateStr, deltaDays) {
  const base = dateStr || getTodayString();
  const [y, m, d] = base.split("-").map(Number);
  const dt = new Date(Date.UTC(y, (m || 1) - 1, (d || 1) + deltaDays));
  return dt.toISOString().split("T")[0];
}

function formatShortPickerDate(dateStr) {
  const [y, m, d] = (dateStr || getTodayString()).split("-").map(Number);
  const monName = MONTH_SHORT[(m || 1) - 1] || "Jan";
  return `${monName} ${d || 1}, ${y || 2026}`;
}

function formatFixedTodayBadgeText(dateStr) {
  return formatShortPickerDate(dateStr);
}

function syncFixedTodayBadge() {
  const todayVal = getTodayString();
  const entryInp = document.getElementById("entryDate");
  if (entryInp) entryInp.value = todayVal;
  const badge = document.getElementById("entryDateFixedBadge");
  if (badge) {
    badge.innerHTML = `${CAL_MINI_SVG}<span>${formatFixedTodayBadgeText(todayVal)}</span>`;
  }
}

function syncDateButtonsDisplay() {
  syncFixedTodayBadge();
  const pairs = [
    ["filterDate", "filterDateBtn"],
    ["modalFilterDate", "modalFilterDateBtn"]
  ];
  pairs.forEach(([inputId, btnId]) => {
    const inp = document.getElementById(inputId);
    const btn = document.getElementById(btnId);
    if (inp && btn) {
      const val = inp.value || getTodayString();
      btn.innerHTML = `${CAL_MINI_SVG}<span>${formatShortPickerDate(val)}</span>`;
    }
  });
}

function stepDate(inputId, deltaDays) {
  const el = document.getElementById(inputId);
  if (!el) return;
  el.value = shiftDateString(el.value, deltaDays);
  syncDateButtonsDisplay();
  handleDateInputChanged(inputId);
}

function setTodayDate(inputId) {
  const el = document.getElementById(inputId);
  if (!el) return;
  el.value = getTodayString();
  syncDateButtonsDisplay();
  handleDateInputChanged(inputId);
}

function handleDateInputChanged(inputId) {
  if (inputId === "filterDate") {
    const modalDate = document.getElementById("modalFilterDate");
    if (modalDate) modalDate.value = document.getElementById("filterDate").value;
    syncDateButtonsDisplay();
    renderHistory();
  } else if (inputId === "modalFilterDate") {
    const filterDate = document.getElementById("filterDate");
    if (filterDate) filterDate.value = document.getElementById("modalFilterDate").value;
    syncDateButtonsDisplay();
    renderHistory();
  }
}

function initPickerYearMonthOptions() {
  const yearSel = document.getElementById("pickerYearSelect");
  const monthSel = document.getElementById("pickerMonthSelect");
  if (!yearSel || !monthSel) return;

  yearSel.innerHTML = "";
  for (let y = 2020; y <= 2035; y++) {
    const opt = document.createElement("option");
    opt.value = y;
    opt.textContent = `${y}년`;
    yearSel.appendChild(opt);
  }

  monthSel.innerHTML = "";
  for (let m = 0; m < 12; m++) {
    const opt = document.createElement("option");
    opt.value = m;
    opt.textContent = `${MONTH_SHORT[m]} (${m + 1}월)`;
    monthSel.appendChild(opt);
  }
}

function openCalendarPicker(targetInputId) {
  if (targetInputId === "entryDate") return;
  activePickerTargetId = targetInputId;
  const el = document.getElementById(targetInputId);
  const val = (el && el.value) ? el.value : getTodayString();
  const [y, m] = val.split("-").map(Number);
  pickerViewYear = y || 2026;
  pickerViewMonth = ((m || 1) - 1);
  renderCalendarPicker();
  document.getElementById("calendarPickerModal").classList.add("open");
}

function closeCalendarPicker() {
  document.getElementById("calendarPickerModal").classList.remove("open");
  activePickerTargetId = null;
}

function shiftPickerMonth(deltaMonths) {
  const dt = new Date(Date.UTC(pickerViewYear, pickerViewMonth + deltaMonths, 1));
  pickerViewYear = dt.getUTCFullYear();
  pickerViewMonth = dt.getUTCMonth();
  renderCalendarPicker();
}

function onPickerYearMonthChange() {
  const yearSel = document.getElementById("pickerYearSelect");
  const monthSel = document.getElementById("pickerMonthSelect");
  pickerViewYear = Number(yearSel.value);
  pickerViewMonth = Number(monthSel.value);
  renderCalendarPicker();
}

function jumpPickerToToday() {
  const today = getTodayString();
  const [y, m] = today.split("-").map(Number);
  pickerViewYear = y;
  pickerViewMonth = m - 1;
  selectDateFromPicker(today, false);
}

function resetPickerToToday() {
  jumpPickerToToday();
}

function selectDateFromPicker(dateStr, shouldClose = true) {
  if (activePickerTargetId) {
    const targetEl = document.getElementById(activePickerTargetId);
    if (targetEl) {
      targetEl.value = dateStr;
      syncDateButtonsDisplay();
      handleDateInputChanged(activePickerTargetId);
    }
  }
  renderCalendarPicker();
  if (shouldClose) {
    closeCalendarPicker();
  }
}

function renderCalendarPicker() {
  const targetEl = activePickerTargetId ? document.getElementById(activePickerTargetId) : null;
  const selectedVal = (targetEl && targetEl.value) ? targetEl.value : getTodayString();
  const todayVal = getTodayString();

  const titleEl = document.getElementById("pickerHeaderTitle");
  if (titleEl) {
    titleEl.textContent = formatShortPickerDate(selectedVal);
  }

  const yearSel = document.getElementById("pickerYearSelect");
  const monthSel = document.getElementById("pickerMonthSelect");
  if (yearSel) yearSel.value = String(pickerViewYear);
  if (monthSel) monthSel.value = String(pickerViewMonth);

  const gridEl = document.getElementById("pickerDaysGrid");
  if (!gridEl) return;
  gridEl.innerHTML = "";

  const firstDayOfMonth = new Date(Date.UTC(pickerViewYear, pickerViewMonth, 1));
  const startWeekday = firstDayOfMonth.getUTCDay();
  const daysInMonth = new Date(Date.UTC(pickerViewYear, pickerViewMonth + 1, 0)).getUTCDate();
  const daysInPrevMonth = new Date(Date.UTC(pickerViewYear, pickerViewMonth, 0)).getUTCDate();

  for (let i = startWeekday - 1; i >= 0; i--) {
    const dayNum = daysInPrevMonth - i;
    const prevDate = new Date(Date.UTC(pickerViewYear, pickerViewMonth - 1, dayNum));
    const iso = prevDate.toISOString().split("T")[0];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "picker-day-btn muted";
    btn.textContent = String(dayNum);
    btn.onclick = () => {
      pickerViewYear = prevDate.getUTCFullYear();
      pickerViewMonth = prevDate.getUTCMonth();
      selectDateFromPicker(iso, true);
    };
    gridEl.appendChild(btn);
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const iso = `${pickerViewYear}-${String(pickerViewMonth + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const btn = document.createElement("button");
    btn.type = "button";
    let cls = "picker-day-btn";
    if (iso === todayVal) cls += " today";
    if (iso === selectedVal) cls += " selected";
    btn.className = cls;
    btn.textContent = String(d);
    btn.onclick = () => selectDateFromPicker(iso, true);
    gridEl.appendChild(btn);
  }

  const totalCells = gridEl.children.length;
  const targetCells = totalCells <= 35 ? 35 : 42;
  for (let nextD = 1; gridEl.children.length < targetCells; nextD++) {
    const nextDate = new Date(Date.UTC(pickerViewYear, pickerViewMonth + 1, nextD));
    const iso = nextDate.toISOString().split("T")[0];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "picker-day-btn muted";
    btn.textContent = String(nextD);
    btn.onclick = () => {
      pickerViewYear = nextDate.getUTCFullYear();
      pickerViewMonth = nextDate.getUTCMonth();
      selectDateFromPicker(iso, true);
    };
    gridEl.appendChild(btn);
  }
}

function openRecordListModal() {
  const filterVal = document.getElementById("filterDate").value || getTodayString();
  document.getElementById("modalFilterDate").value = filterVal;
  syncDateButtonsDisplay();
  renderHistory();
  document.getElementById("recordListModal").classList.add("open");
}

function closeRecordListModal() {
  document.getElementById("recordListModal").classList.remove("open");
}

function updateLabelingBadge(text, bg, color) {
  const badge = document.getElementById("lEmotionBadge");
  if (!badge) return;
  badge.textContent = text || "감정을 선택하세요";
  badge.style.backgroundColor = bg || "#e2e8f0";
  badge.style.color = color || "#0f172a";
}

function getCellStyle(r, c) {
  const distR = r < 5 ? (4 - r) : (r - 5);
  const distC = c < 5 ? (4 - c) : (c - 5);
  const intensity = (distR + distC) / 8;

  let bg, color, quadName, quadShort, isDarkBg;
  if (r < 5 && c < 5) {
    quadShort = "빨강 영역 (높은 활력 · 낮은 쾌적함)";
    quadName = "빨강(높은 활력·낮은 쾌적함)";
    const l = Math.round(74 - intensity * 36);
    bg = `hsl(2, 78%, ${l}%)`;
    isDarkBg = l < 56;
    color = isDarkBg ? "#ffffff" : "#450a0a";
  } else if (r < 5 && c >= 5) {
    quadShort = "노랑 영역 (높은 활력 · 높은 쾌적함)";
    quadName = "노랑(높은 활력·높은 쾌적함)";
    const l = Math.round(80 - intensity * 30);
    bg = `hsl(44, 94%, ${l}%)`;
    isDarkBg = false;
    color = "#422006";
  } else if (r >= 5 && c < 5) {
    quadShort = "파랑 영역 (낮은 활력 · 낮은 쾌적함)";
    quadName = "파랑(낮은 활력·낮은 쾌적함)";
    const l = Math.round(74 - intensity * 36);
    bg = `hsl(214, 72%, ${l}%)`;
    isDarkBg = l < 56;
    color = isDarkBg ? "#ffffff" : "#172554";
  } else {
    quadShort = "초록 영역 (낮은 활력 · 높은 쾌적함)";
    quadName = "초록(낮은 활력·높은 쾌적함)";
    const l = Math.round(74 - intensity * 38);
    bg = `hsl(138, 56%, ${l}%)`;
    isDarkBg = l < 54;
    color = isDarkBg ? "#ffffff" : "#052e16";
  }

  const selBorder = isDarkBg ? "#ffffff" : "#0f172a";
  const selRing = isDarkBg ? "rgba(15, 23, 42, 0.75)" : "#ffffff";

  const maxDist = Math.max(distR, distC);
  const intensityLevel = maxDist >= 4 ? "매우 강한 강도 (외곽)"
    : maxDist >= 2 ? "중간 강도"
    : "잔잔한 강도 (중앙 인접)";

  return {
    bg,
    color,
    quadName,
    quadShort,
    intensityLevel,
    selBorder,
    selRing,
    energyScore: Y_SCORES[r],
    pleasantScore: X_SCORES[c]
  };
}

function getChipLabelText(chipEl) {
  const labelSpan = chipEl.querySelector(".chip-label-text");
  if (labelSpan) return labelSpan.textContent.trim();
  return String(chipEl.textContent || "").replace(/\?$/, "").trim();
}

function stripParensLabel(text) {
  return String(text || "").replace(/\s*\([^()]*\)\s*$/, "").trim();
}

function splitNoteEntries(noteText) {
  const raw = String(noteText || "").trim();
  if (!raw) return [];

  const entries = [];
  let current = "";
  let parenDepth = 0;

  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch === "(") {
      parenDepth += 1;
      current += ch;
    } else if (ch === ")") {
      parenDepth = Math.max(0, parenDepth - 1);
      current += ch;
    } else if (ch === "," && parenDepth === 0) {
      const trimmed = current.trim();
      if (trimmed) entries.push(trimmed);
      current = "";
    } else {
      current += ch;
    }
  }

  const tail = current.trim();
  if (tail) entries.push(tail);
  return entries;
}

function renderDynamicRulerChips(profile) {
  const bodyGroup = document.getElementById("bodySignals");
  const regGroup = document.getElementById("regStrategies");
  const rGuide = document.getElementById("rGuideText");
  const regGuide = document.getElementById("regGuideText");

  const bodyList = getEmotionChips(profile.ko, "body", profile.body5);
  const regList = getEmotionChips(profile.ko, "reg", profile.reg5);

  const badgeHtml = `<span class="inline-emotion-badge" style="background:${profile.bg}; color:${profile.color};">${escapeHTML(profile.ko)}</span>`;

  if (rGuide) {
    rGuide.innerHTML = `${badgeHtml}<span>상태에 맞춘 몸·에너지 신호 버튼 ${bodyList.length}개입니다.</span>`;
  }
  if (regGuide) {
    regGuide.innerHTML = `${badgeHtml}<span>상태에 맞춘 조절하기 버튼 ${regList.length}개입니다.</span>`;
  }

  bodyGroup.innerHTML = "";
  bodyList.forEach(label => {
    const span = document.createElement("span");
    span.className = "chip";
    span.textContent = label;
    span.onclick = () => {
      toggleChip(span);
      syncSelectedChipsToNote("bodySignals", "rNote");
    };
    bodyGroup.appendChild(span);
  });

  regGroup.innerHTML = "";
  regList.forEach(label => {
    const span = document.createElement("span");
    span.className = "chip";
    span.title = getRegStrategyDescription(label, profile.ko);

    const textSpan = document.createElement("span");
    textSpan.className = "chip-label-text";
    textSpan.textContent = label;

    const qBtn = document.createElement("button");
    qBtn.type = "button";
    qBtn.className = "chip-q-btn";
    qBtn.textContent = "?";
    qBtn.title = `${label} 설명 보기`;
    qBtn.setAttribute("aria-label", `${label} 설명 보기`);
    qBtn.onclick = (e) => openRegStrategyDescByLabel(label, e);

    span.appendChild(textSpan);
    span.appendChild(qBtn);

    span.onclick = () => {
      toggleChip(span);
      syncSelectedChipsToNote("regStrategies", "regNote");
    };
    regGroup.appendChild(span);
  });
}

function syncSelectedChipsToNote(chipContainerId, inputId) {
  const activeList = getActiveChips(chipContainerId);
  const inputEl = document.getElementById(inputId);
  if (!inputEl) return;

  const allChipTexts = Array.from(document.querySelectorAll(`#${chipContainerId} .chip`)).map(c => getChipLabelText(c));
  const allChipBases = new Set(allChipTexts.map(stripParensLabel));
  const activeSet = new Set(activeList);
  const activeBases = new Set(activeList.map(stripParensLabel));

  const existingParts = splitNoteEntries(inputEl.value);
  const customParts = existingParts.filter(part => {
    const base = stripParensLabel(part);
    if (activeSet.has(part)) return false;
    if (allChipTexts.includes(part)) return false;
    if (activeBases.has(base) && part.includes("(")) return false;
    if (allChipBases.has(base) && !activeBases.has(base)) return false;
    return true;
  });

  const merged = Array.from(new Set([...activeList, ...customParts]));
  inputEl.value = merged.join(", ");
  autoResizeField(inputEl);
}

function autoResizeField(el) {
  if (!el) return;
  if (el.tagName === "TEXTAREA") {
    const minH = el.id === "rNote" ? 40 : 50;
    el.style.height = "auto";
    el.style.height = `${Math.max(minH, el.scrollHeight)}px`;
  } else if (el.tagName === "INPUT" && el.type === "text") {
    const computed = getComputedStyle(el);
    const padX = (parseFloat(computed.paddingLeft) || 0) + (parseFloat(computed.paddingRight) || 0);
    const fontSize = parseFloat(computed.fontSize) || 13;
    const lineHeight = parseFloat(computed.lineHeight) || Math.round(fontSize * 1.45);
    const padY = (parseFloat(computed.paddingTop) || 0) + (parseFloat(computed.paddingBottom) || 0) + 4;
    const usableWidth = Math.max(40, el.clientWidth - padX);
    const avgCharW = fontSize * 0.62;
    const charsPerLine = Math.max(8, Math.floor(usableWidth / avgCharW));

    const rawLines = String(el.value || "").split("\n");
    let totalLines = 0;
    rawLines.forEach(line => {
      totalLines += Math.max(1, Math.ceil(line.length / charsPerLine));
    });

    el.style.height = `${Math.max(36, totalLines * lineHeight + padY)}px`;
  }
}

function initAutoExpandFields() {
  const fields = document.querySelectorAll("textarea.auto-expand, input[type='text'].auto-expand");
  fields.forEach(field => {
    field.addEventListener("paste", (e) => {
      if (field.id === "chipLabelInput" || field.id === "chipDescInput") {
        handleRegInputPaste(e);
      }
      requestAnimationFrame(() => autoResizeField(field));
    });
    field.addEventListener("input", () => {
      autoResizeField(field);
      if (field.id === "chipLabelInput" || field.id === "chipDescInput") {
        handleRegInputChange();
      }
    });
    field.addEventListener("change", () => autoResizeField(field));
    autoResizeField(field);
  });
  window.addEventListener("resize", () => {
    fields.forEach(field => autoResizeField(field));
  });
}

function loadGlossary() {
  try {
    const raw = localStorage.getItem(GLOSSARY_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(GLOSSARY_STORAGE_KEY, JSON.stringify(DEFAULT_GLOSSARY));
      return [...DEFAULT_GLOSSARY];
    }
    const parsed = JSON.parse(raw) || [];
    let updated = false;
    const merged = parsed.map(item => {
      if (!item.detail) {
        const def = DEFAULT_GLOSSARY.find(d => d.term === item.term || String(d.id) === String(item.id));
        if (def && def.detail) {
          updated = true;
          return { ...item, detail: def.detail };
        }
      }
      return item;
    });
    if (updated) {
      localStorage.setItem(GLOSSARY_STORAGE_KEY, JSON.stringify(merged));
    }
    return merged;
  } catch {
    return [...DEFAULT_GLOSSARY];
  }
}

function saveGlossary(items) {
  localStorage.setItem(GLOSSARY_STORAGE_KEY, JSON.stringify(items));
  applyGlossaryBadgesToGuideModal();
}

function syncGlossaryExtraFieldsUI() {
  const extraEl = document.getElementById("glossaryExtraFields");
  const titleBtn = document.getElementById("glossaryFormTitle");
  const cancelBtn = document.getElementById("glossaryCancelEditBtn");
  const footerActions = document.getElementById("glossaryFormFooterActions");

  if (extraEl) {
    extraEl.classList.toggle("open", glossaryExtraFieldsVisible);
  }
  if (titleBtn) {
    titleBtn.classList.toggle("is-expanded", glossaryExtraFieldsVisible);
    titleBtn.classList.toggle("is-collapsed", !glossaryExtraFieldsVisible);
  }
  if (footerActions) {
    const hasCancel = cancelBtn && cancelBtn.style.display !== "none";
    footerActions.style.display = hasCancel ? "flex" : "none";
  }
  if (glossaryExtraFieldsVisible) {
    requestAnimationFrame(() => {
      autoResizeField(document.getElementById("glossaryDescInput"));
      autoResizeField(document.getElementById("glossaryDetailInput"));
    });
  }
}

function setGlossaryExtraFieldsVisible(visible) {
  glossaryExtraFieldsVisible = Boolean(visible);
  syncGlossaryExtraFieldsUI();
}

function toggleGlossaryExtraFields() {
  setGlossaryExtraFieldsVisible(!glossaryExtraFieldsVisible);
}

function fillGlossaryFormFields({ term = "", sub = "", desc = "", detail = "" }) {
  const termEl = document.getElementById("glossaryTermInput");
  const tagEl = document.getElementById("glossaryTagInput");
  const descEl = document.getElementById("glossaryDescInput");
  const detailEl = document.getElementById("glossaryDetailInput");

  termEl.value = term;
  tagEl.value = sub;
  descEl.value = desc;
  detailEl.value = detail;

  [termEl, tagEl, descEl, detailEl].forEach(autoResizeField);
}

function parseAndPopulateGlossaryText(rawText) {
  const cleaned = String(rawText || "")
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  if (!cleaned) {
    showToast("붙여넣을 내용이 비어 있습니다.");
    return false;
  }

  try {
    const parsed = JSON.parse(cleaned);
    const target = Array.isArray(parsed)
      ? parsed[0]
      : (parsed && Array.isArray(parsed.glossary) ? parsed.glossary[0] : parsed);

    if (target && typeof target === "object") {
      fillGlossaryFormFields({
        term: String(target.term || target.word || target.title || "").trim(),
        sub: String(target.sub || target.keyword || target.category || "").trim(),
        desc: String(target.desc || target.summary || "").trim(),
        detail: String(target.detail || target.description || "").trim()
      });
      setGlossaryExtraFieldsVisible(true);
      showToast("용어·키워드·요약·상세설명을 자동으로 채웠습니다.");
      return true;
    }
  } catch {
  }

  const lines = cleaned.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  let term = "";
  let sub = "";
  let desc = "";
  let detailLines = [];

  const labelMap = {
    term: /^(?:용어|단어|term)\s*[:：-]\s*(.+)$/i,
    sub: /^(?:키워드|페이지|분류|keyword|sub)\s*[:：-]\s*(.+)$/i,
    desc: /^(?:핵심\s*요약|요약|간략한\s*설명|desc|summary)\s*[:：-]\s*(.+)$/i,
    detail: /^(?:상세\s*설명|상세한\s*설명|detail|description)\s*[:：-]\s*(.*)$/i
  };

  let hasExplicitLabels = false;
  let currentSection = null;

  lines.forEach(line => {
    let matched = false;
    for (const [key, regex] of Object.entries(labelMap)) {
      const m = line.match(regex);
      if (m) {
        hasExplicitLabels = true;
        currentSection = key;
        const val = (m[1] || "").trim();
        if (key === "term") term = val;
        else if (key === "sub") sub = val;
        else if (key === "desc") desc = val;
        else if (key === "detail" && val) detailLines.push(val);
        matched = true;
        break;
      }
    }
    if (!matched && hasExplicitLabels) {
      if (currentSection === "desc" && !desc) desc = line;
      else detailLines.push(line);
    }
  });

  if (!hasExplicitLabels) {
    if (lines.length === 1) {
      const colonIdx = lines[0].indexOf(":");
      if (colonIdx > 0 && colonIdx < 30) {
        term = lines[0].slice(0, colonIdx).trim();
        desc = lines[0].slice(colonIdx + 1).trim();
      } else {
        term = lines[0];
      }
    } else if (lines.length === 2) {
      term = lines[0];
      desc = lines[1];
    } else if (lines.length === 3) {
      term = lines[0];
      desc = lines[1];
      detailLines = [lines[2]];
    } else {
      term = lines[0];
      sub = lines[1];
      desc = lines[2];
      detailLines = lines.slice(3);
    }
  }

  fillGlossaryFormFields({
    term,
    sub,
    desc,
    detail: detailLines.join("\n")
  });
  setGlossaryExtraFieldsVisible(true);
  showToast("붙여넣은 내용을 입력창에 자동으로 채웠습니다.");
  return true;
}

async function pasteGlossaryFromClipboard() {
  if (navigator.clipboard && navigator.clipboard.readText) {
    try {
      const text = await navigator.clipboard.readText();
      if (text && text.trim()) {
        parseAndPopulateGlossaryText(text);
        return;
      }
    } catch {
    }
  }
  openPasteFallbackModal();
}

function openPasteFallbackModal() {
  document.getElementById("pasteFallbackTitle").textContent = "용어 내용 붙여넣기";
  document.getElementById("pasteFallbackSub").textContent = "복사한 JSON 또는 용어 설명을 아래에 붙여넣으세요";
  const ta = document.getElementById("pasteFallbackTextarea");
  ta.value = "";
  document.getElementById("pasteFallbackModal").classList.add("open");
  requestAnimationFrame(() => {
    autoResizeField(ta);
    ta.focus();
  });
}

function closePasteFallbackModal() {
  document.getElementById("pasteFallbackModal").classList.remove("open");
}

function applyPasteFallbackText() {
  const ta = document.getElementById("pasteFallbackTextarea");
  if (parseAndPopulateGlossaryText(ta.value)) {
    closePasteFallbackModal();
  }
}

function importGlossaryJSON(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const parsed = JSON.parse(e.target.result);
      const incoming = Array.isArray(parsed)
        ? parsed
        : (parsed && Array.isArray(parsed.glossary) ? parsed.glossary : null);

      if (!incoming || incoming.length === 0) {
        throw new Error("empty");
      }

      const current = loadGlossary();
      let addedCount = 0;
      let updatedCount = 0;

      incoming.forEach((rawItem, idx) => {
        if (!rawItem || !rawItem.term) return;
        const term = String(rawItem.term).trim();
        const sub = rawItem.sub ? String(rawItem.sub).trim() : "《감정의 발견》 노트";
        const desc = rawItem.desc ? String(rawItem.desc).trim() : (rawItem.detail ? String(rawItem.detail).trim() : "");
        const detail = rawItem.detail ? String(rawItem.detail).trim() : "";

        if (!term || (!desc && !detail)) return;

        const existIdx = current.findIndex(x => x.term.trim() === term);
        if (existIdx !== -1) {
          current[existIdx] = {
            ...current[existIdx],
            sub: sub || current[existIdx].sub,
            desc: desc || current[existIdx].desc,
            detail: detail || current[existIdx].detail
          };
          updatedCount++;
        } else {
          const newId = Date.now() + idx;
          current.unshift({
            id: newId,
            term,
            sub,
            desc: desc || detail,
            detail
          });
          addedCount++;
        }
      });

      expandedGlossaryIds.clear();
      saveGlossary(current);
      renderGlossaryList();
      showToast(`용어 불러오기 완료 (추가 ${addedCount}개 · 갱신 ${updatedCount}개)`);
    } catch {
      showToast("올바른 용어 JSON 형식이 아닙니다.");
    }
  };
  reader.readAsText(file);
  event.target.value = "";
}

function openGlossaryModal() {
  expandedGlossaryIds.clear();
  resetGlossaryForm();
  renderGlossaryList();
  document.getElementById("glossaryModal").classList.add("open");
  const glossaryBody = document.querySelector("#glossaryModal .modal-body");
  if (glossaryBody) glossaryBody.scrollTop = 0;
  requestAnimationFrame(() => {
    autoResizeField(document.getElementById("glossaryTermInput"));
    autoResizeField(document.getElementById("glossaryTagInput"));
    autoResizeField(document.getElementById("glossaryDescInput"));
    autoResizeField(document.getElementById("glossaryDetailInput"));
  });
}

function closeGlossaryModal() {
  if (returnModalIdOnTermClose === "glossaryModal") {
    returnModalIdOnTermClose = null;
  }
  document.getElementById("glossaryModal").classList.remove("open");
}

function resetGlossaryForm() {
  document.getElementById("glossaryEditId").value = "";
  const titleBtn = document.getElementById("glossaryFormTitle");
  if (titleBtn) titleBtn.textContent = "새 용어 추가";
  const cancelBtn = document.getElementById("glossaryCancelEditBtn");
  if (cancelBtn) cancelBtn.style.display = "none";
  fillGlossaryFormFields({ term: "", sub: "", desc: "", detail: "" });
  setGlossaryExtraFieldsVisible(false);
}

function saveGlossaryItem() {
  const termEl = document.getElementById("glossaryTermInput");
  const tagEl = document.getElementById("glossaryTagInput");
  const descEl = document.getElementById("glossaryDescInput");
  const detailEl = document.getElementById("glossaryDetailInput");
  const editId = document.getElementById("glossaryEditId").value;

  const term = termEl.value.trim();
  const sub = tagEl.value.trim();
  const desc = descEl.value.trim();
  const detail = detailEl.value.trim();

  if (!term) {
    showToast("용어를 입력해 주세요.");
    termEl.focus();
    return;
  }

  if (!desc && !detail) {
    setGlossaryExtraFieldsVisible(true);
    showToast("핵심 요약 또는 상세 설명을 입력해 주세요.");
    descEl.focus();
    return;
  }

  const finalDesc = desc || detail;
  const items = loadGlossary();
  if (editId) {
    const idx = items.findIndex(x => String(x.id) === String(editId));
    if (idx !== -1) {
      items[idx] = { ...items[idx], term, sub, desc: finalDesc, detail };
      expandedGlossaryIds.add(String(items[idx].id));
    }
    showToast("용어 설명을 수정했습니다.");
  } else {
    const newId = Date.now();
    items.unshift({
      id: newId,
      term,
      sub: sub || "《감정의 발견》 노트",
      desc: finalDesc,
      detail
    });
    if (detail) {
      expandedGlossaryIds.add(String(newId));
    }
    showToast("새 용어를 저장했습니다.");
  }

  saveGlossary(items);
  resetGlossaryForm();
  renderGlossaryList();
}

function toggleGlossaryDetail(id) {
  const key = String(id);
  if (expandedGlossaryIds.has(key)) {
    expandedGlossaryIds.delete(key);
  } else {
    expandedGlossaryIds.add(key);
  }
  renderGlossaryList();
}

function editGlossaryItem(id, e) {
  if (e) e.stopPropagation();
  const item = loadGlossary().find(x => String(x.id) === String(id));
  if (!item) return;

  document.getElementById("glossaryEditId").value = item.id;
  const titleBtn = document.getElementById("glossaryFormTitle");
  if (titleBtn) titleBtn.textContent = "용어 수정";
  const cancelBtn = document.getElementById("glossaryCancelEditBtn");
  if (cancelBtn) cancelBtn.style.display = "inline-block";

  fillGlossaryFormFields({
    term: item.term,
    sub: item.sub || "",
    desc: item.desc || "",
    detail: item.detail || ""
  });
  setGlossaryExtraFieldsVisible(true);
  document.getElementById("glossaryTermInput").focus();
}

function deleteGlossaryItem(id, e) {
  if (e) e.stopPropagation();
  if (!confirm("이 용어를 삭제할까요?")) return;
  expandedGlossaryIds.delete(String(id));
  saveGlossary(loadGlossary().filter(x => String(x.id) !== String(id)));
  renderGlossaryList();
  showToast("용어를 삭제했습니다.");
}

function renderGlossaryList() {
  const listEl = document.getElementById("glossaryList");
  const keyword = (document.getElementById("glossarySearchInput").value || "").trim().toLowerCase();
  let items = loadGlossary();

  if (keyword) {
    items = items.filter(it =>
      it.term.toLowerCase().includes(keyword) ||
      (it.sub && it.sub.toLowerCase().includes(keyword)) ||
      (it.desc && it.desc.toLowerCase().includes(keyword)) ||
      (it.detail && it.detail.toLowerCase().includes(keyword))
    );
  }

  document.getElementById("glossaryCount").textContent = items.length;
  if (items.length === 0) {
    listEl.innerHTML = `<p style="font-size:0.76rem; color:var(--muted); padding:4px 0;">등록된 용어가 없습니다.</p>`;
    return;
  }

  listEl.innerHTML = "";
  items.forEach(item => {
    const isExpanded = expandedGlossaryIds.has(String(item.id));
    const detailText = (item.detail && item.detail.trim())
      ? item.detail.trim()
      : "등록된 상세 설명이 없습니다. 우측 수정 아이콘을 눌러 상세 설명을 추가해 보세요.";

    const div = document.createElement("div");
    div.className = `glossary-item${isExpanded ? " expanded" : ""}`;
    div.onclick = () => toggleGlossaryDetail(item.id);

    const detailHtml = isExpanded
      ? `<div class="glossary-detail-box"><span class="glossary-detail-label">상세 설명</span><div class="glossary-detail-text">${linkGlossaryTermsInHTML(detailText, "glossaryModal", item.id)}</div></div>`
      : "";

    div.innerHTML =
      `<div class="glossary-item-top">` +
        `<div>` +
          `<span class="glossary-term">${escapeHTML(item.term)}</span>` +
          `${item.sub ? `<span class="glossary-sub"> · ${escapeHTML(item.sub)}</span>` : ""}` +
        `</div>` +
        `<div class="glossary-actions">` +
          `<button type="button" class="mini-icon-btn" title="수정" aria-label="수정" onclick="editGlossaryItem(${item.id}, event)">${EDIT_ICON_SVG}</button>` +
          `<button type="button" class="mini-icon-btn danger" title="삭제" aria-label="삭제" onclick="deleteGlossaryItem(${item.id}, event)">${TRASH_ICON_SVG}</button>` +
        `</div>` +
      `</div>` +
      `<div class="glossary-desc">${linkGlossaryTermsInHTML(item.desc, "glossaryModal", item.id)}</div>` +
      detailHtml;
    listEl.appendChild(div);
  });
}

/* 욕구 카드 모달 */
function openNeedsCardModal(categoryFilter = "all") {
  activeNeedsCategoryFilter = categoryFilter || "all";
  inspectedNeedItem = null;
  document.getElementById("needsModalTitle").textContent = "욕구 카드";
  document.getElementById("needsModalSub").textContent = "표현하기에 연결할 핵심 욕구를 선택해 보세요";
  renderNeedsCardModalContent();
  document.getElementById("needsCardModal").classList.add("open");
  const bodyEl = document.getElementById("needsModalBody");
  if (bodyEl) bodyEl.scrollTop = 0;
}

function closeNeedsCardModal() {
  inspectedNeedItem = null;
  document.getElementById("needsCardModal").classList.remove("open");
}

function selectNeedsCategoryFilter(catKey) {
  activeNeedsCategoryFilter = catKey || "all";
  inspectedNeedItem = null;
  renderNeedsCardModalContent();
}

function openNeedDetailInModal(needItem) {
  inspectedNeedItem = needItem;
  document.getElementById("needsModalTitle").textContent = `욕구 카드 · ${needItem.name}`;
  document.getElementById("needsModalSub").textContent = "충족·미충족 신호와 실천 팁을 확인하세요";
  renderNeedsCardModalContent();
  const bodyEl = document.getElementById("needsModalBody");
  if (bodyEl) bodyEl.scrollTop = 0;
}

function backToNeedsGridInModal() {
  inspectedNeedItem = null;
  document.getElementById("needsModalTitle").textContent = "욕구 카드";
  document.getElementById("needsModalSub").textContent = "표현하기에 연결할 핵심 욕구를 선택해 보세요";
  renderNeedsCardModalContent();
}

function applyNeedToExpressingNote(needName) {
  const eInput = document.getElementById("eNote");
  if (!eInput) return;
  const cleanName = String(needName || "").trim();
  if (!cleanName) return;

  const currentVal = String(eInput.value || "").trim();
  const needTag = `[욕구: ${cleanName}]`;

  if (!currentVal) {
    eInput.value = needTag;
  } else if (!currentVal.includes(needTag)) {
    eInput.value = `${currentVal} ${needTag}`;
  }

  autoResizeField(eInput);
  closeNeedsCardModal();
  eInput.scrollIntoView({ behavior: "smooth", block: "center" });
  eInput.focus();
  showToast(`'${cleanName}' 욕구를 표현하기에 반영했습니다.`);
}

function renderNeedsCardModalContent() {
  const bodyEl = document.getElementById("needsModalBody");
  if (!bodyEl) return;

  const list = Array.isArray(typeof NEEDS_CARD_DATA !== "undefined" ? NEEDS_CARD_DATA : null)
    ? NEEDS_CARD_DATA
    : [];
  const emojiMap = typeof NEEDS_CATEGORY_EMOJIS !== "undefined" ? NEEDS_CATEGORY_EMOJIS : {};

  if (inspectedNeedItem) {
    const item = inspectedNeedItem;
    const catKey = String(item.cat || "").replace(/^cat-/, "");
    const satHtml = (item.sat || []).map(s => `<span class="need-tag need-tag-sat">${escapeHTML(s)}</span>`).join("");
    const unsatHtml = (item.unsat || []).map(u => `<span class="need-tag need-tag-unsat">${escapeHTML(u)}</span>`).join("");

    bodyEl.innerHTML = `
      <div class="need-detail-card">
        <div class="need-detail-emoji">${emojiMap[catKey] || "💎"}</div>
        <div class="need-detail-title">${escapeHTML(item.name)}</div>
        <div class="need-detail-desc">${escapeHTML(item.desc)}</div>
        <div>
          <span class="need-state-label">충족 시</span>
          <div>${satHtml}</div>
        </div>
        <div>
          <span class="need-state-label">미충족 시</span>
          <div>${unsatHtml}</div>
        </div>
        <div class="need-action-box">${escapeHTML(item.action)}</div>
        <div class="need-detail-actions">
          <button type="button" class="btn-secondary" onclick="backToNeedsGridInModal()">← 목록으로</button>
          <button type="button" class="btn-primary" onclick="applyNeedToExpressingNote('${escapeHTML(item.name).replace(/'/g, "\\'")}')">표현하기에 반영</button>
        </div>
      </div>
    `;
    return;
  }

  const filterButtonsHtml = Object.entries(NEEDS_CATEGORY_LABELS).map(([key, label]) => {
    const activeClass = activeNeedsCategoryFilter === key ? " active" : "";
    return `<button type="button" class="needs-filter-btn${activeClass}" onclick="selectNeedsCategoryFilter('${key}')">${label}</button>`;
  }).join("");

  const filtered = activeNeedsCategoryFilter === "all"
    ? list
    : list.filter(item => String(item.cat || "").replace(/^cat-/, "") === activeNeedsCategoryFilter);

  const cardsHtml = filtered.map((item, idx) => {
    const catKey = String(item.cat || "").replace(/^cat-/, "");
    return `<button type="button" class="need-card-item need-link-${catKey}" data-need-idx="${idx}">${escapeHTML(item.name)}</button>`;
  }).join("");

  bodyEl.innerHTML = `
    <div class="needs-filter-bar">${filterButtonsHtml}</div>
    <div class="needs-grid" id="needsModalGrid">${cardsHtml}</div>
  `;

  const gridEl = document.getElementById("needsModalGrid");
  if (gridEl) {
    gridEl.querySelectorAll(".need-card-item").forEach(btn => {
      const idx = Number(btn.dataset.needIdx);
      const targetItem = filtered[idx];
      if (targetItem) {
        btn.onclick = () => openNeedDetailInModal(targetItem);
      }
    });
  }
}

function openRulerStepModal(stepKey) {
  const detail = RULER_STEP_DETAILS[stepKey];
  if (!detail) return;

  const profile = getActiveEmotionProfile();
  const customPair = buildEmotionStepExample(stepKey, profile);

  document.getElementById("rulerStepModalTitle").textContent = detail.title;
  document.getElementById("rulerStepModalSub").textContent = detail.sub;
  document.getElementById("rulerStepModalDesc").innerHTML = `<p class="modal-paragraph">${linkGlossaryTermsInHTML(detail.desc, "rulerStepModal")}</p>`;
  document.getElementById("rulerStepModalQuote").innerHTML = linkGlossaryTermsInHTML(detail.quote, "rulerStepModal");

  const bannerEl = document.getElementById("rulerStepEmotionBanner");
  if (bannerEl) {
    bannerEl.innerHTML =
      `<span class="inline-emotion-badge" style="background:${profile.bg}; color:${profile.color};">${escapeHTML(profile.ko)} (${escapeHTML(profile.en)})</span>` +
      `<span class="meta-tag">활력 ${profile.eTxt} · 쾌적함 ${profile.pTxt}</span>`;
  }

  document.getElementById("rulerStepModalExample").innerHTML =
    `<p class="modal-paragraph"><strong>적용 예시:</strong> ${linkGlossaryTermsInHTML(customPair.example, "rulerStepModal")}</p>` +
    `<p class="modal-paragraph"><strong>주의할 점:</strong> ${linkGlossaryTermsInHTML(customPair.caution, "rulerStepModal")}</p>`;

  const pointsEl = document.getElementById("rulerStepModalPoints");
  pointsEl.innerHTML = "";
  detail.points.forEach(pt => {
    const li = document.createElement("li");
    li.innerHTML = linkGlossaryTermsInMarkup(pt, "rulerStepModal");
    pointsEl.appendChild(li);
  });

  document.getElementById("rulerStepModal").classList.add("open");
}

function closeRulerStepModal() {
  if (returnModalIdOnTermClose === "rulerStepModal") {
    returnModalIdOnTermClose = null;
  }
  document.getElementById("rulerStepModal").classList.remove("open");
}

function openGuideModal(tab = "book") {
  applyGlossaryBadgesToGuideModal();
  switchGuideTab(tab);
  document.getElementById("guideModal").classList.add("open");
}

function closeGuideModal() {
  if (returnModalIdOnTermClose === "guideModal") {
    returnModalIdOnTermClose = null;
  }
  document.getElementById("guideModal").classList.remove("open");
}

function switchGuideTab(tab) {
  const map = {
    book: { btn: "tabBtnBook", pane: "guidePaneBook" },
    meter: { btn: "tabBtnMeter", pane: "guidePaneMeter" },
    ruler: { btn: "tabBtnRuler", pane: "guidePaneRuler" }
  };
  Object.entries(map).forEach(([key, item]) => {
    document.getElementById(item.btn).classList.toggle("active", key === tab);
    document.getElementById(item.pane).style.display = key === tab ? "block" : "none";
  });
}

function openSettingsModal() {
  document.getElementById("settingsModal").classList.add("open");
}

function closeSettingsModal() {
  document.getElementById("settingsModal").classList.remove("open");
}

function clearAllRecords() {
  if (!confirm("저장된 모든 RULER 기록을 삭제할까요?")) return;
  saveRecords([]);
  editingRecordId = null;
  updateRecordEditUI();
  renderHistory();
  closeSettingsModal();
  showToast("모든 기록을 삭제했습니다.");
}

function findCoordsByEmotionText(text) {
  const cleaned = String(text || "").trim();
  if (!cleaned) return null;
  const koOnly = cleaned.split("(")[0].trim();

  for (let r = 0; r < MOOD_DATA.length; r++) {
    for (let c = 0; c < MOOD_DATA[r].length; c++) {
      const item = MOOD_DATA[r][c];
      if (
        item.ko === cleaned ||
        item.ko === koOnly ||
        item.en.toLowerCase() === cleaned.toLowerCase() ||
        `${item.ko} (${item.en})`.toLowerCase() === cleaned.toLowerCase()
      ) {
        return { r, c };
      }
    }
  }
  return null;
}

function openLabeledEmotionModal() {
  const badgeEl = document.getElementById("lEmotionBadge");
  const matched = findCoordsByEmotionText(badgeEl ? badgeEl.textContent : "");
  if (matched) {
    applyCoordinates(matched.r, matched.c, { alignY: true, alignX: true });
    openEmotionModal(matched.r, matched.c);
    return;
  }
  if (currentRow !== null && currentCol !== null) {
    openEmotionModal(currentRow, currentCol);
    return;
  }
  showToast("이름 붙이기에서 무드 미터 감정을 선택해 주세요.");
}

function selectQuickRegulation(emotionKo, strategyText) {
  const regInput = document.getElementById("regNote");
  regInput.value = strategyText;
  autoResizeField(regInput);
  closeEmotionModal();
  regInput.scrollIntoView({ behavior: "smooth", block: "center" });
  showToast(`'${strategyText}'를 조절하기에 입력했습니다.`);
}

function openEmotionModal(r, c) {
  const info = buildEmotionProfile(r, c);
  lastModalData = info;

  const header = document.getElementById("modalHeader");
  header.style.backgroundColor = info.bg;
  header.style.color = info.color;

  document.getElementById("modalEmotionTitle").textContent = `${info.ko} (${info.en})`;
  document.getElementById("modalEmotionCoord").textContent = `활력 ${info.eTxt} · 쾌적함 ${info.pTxt} · ${info.intensityLevel}`;

  const tagsEl = document.getElementById("modalCategoryTags");
  tagsEl.innerHTML = `
    <span class="meta-tag">${info.quadShort}</span>
    <span class="meta-tag">${info.categoryType}</span>
  `;
  document.getElementById("modalCategoryDesc").innerHTML = `<p class="modal-paragraph">${linkGlossaryTermsInHTML(info.categoryDesc, "emotionModal")}</p>`;

  document.getElementById("modalBookQuoteText").innerHTML = linkGlossaryTermsInHTML(info.quoteText, "emotionModal");
  document.getElementById("modalBookQuoteCite").textContent = info.quoteCite;
  document.getElementById("modalEmotionMeaning").innerHTML = `<p class="modal-paragraph">${linkGlossaryTermsInHTML(info.meaning, "emotionModal")}</p>`;
  document.getElementById("modalCognitiveEffect").innerHTML = `<p class="modal-paragraph">${linkGlossaryTermsInHTML(info.cognitive, "emotionModal")}</p>`;
  document.getElementById("modalTrapAndTip").innerHTML = `<p class="modal-paragraph">${linkGlossaryTermsInHTML(info.trapAndTip, "emotionModal")}</p>`;

  const regList = getEmotionChips(info.ko, "reg", info.reg5);
  const chipsEl = document.getElementById("modalStrategyChips");
  chipsEl.innerHTML = "";
  regList.forEach(st => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quick-reg-btn";
    btn.textContent = `+ ${st}`;
    btn.onclick = () => selectQuickRegulation(info.ko, st);
    chipsEl.appendChild(btn);
  });

  document.getElementById("emotionModal").classList.add("open");
}

function openCurrentEmotionModal() {
  if (currentRow === null || currentCol === null) {
    showToast("먼저 감정을 선택해 주세요.");
    return;
  }
  openEmotionModal(currentRow, currentCol);
}

function closeEmotionModal() {
  if (returnModalIdOnTermClose === "emotionModal") {
    returnModalIdOnTermClose = null;
  }
  document.getElementById("emotionModal").classList.remove("open");
}

function handleModalBackdropClick(e) {
  if (e.target.id === "glossaryTermModal") {
    closeGlossaryTermDetailModal();
    return;
  }
  if (e.target.id === "regStrategyDescModal") {
    closeRegStrategyDescModal();
    return;
  }
  if (e.target.id === "chipManagerModal") {
    closeChipManagerModal();
    return;
  }
  if (e.target.id === "needsCardModal") {
    closeNeedsCardModal();
    return;
  }
  if (e.target.id === "calendarPickerModal") {
    closeCalendarPicker();
    return;
  }
  if (e.target.id === "emotionModal") closeEmotionModal();
  if (e.target.id === "guideModal") closeGuideModal();
  if (e.target.id === "settingsModal") closeSettingsModal();
  if (e.target.id === "rulerStepModal") closeRulerStepModal();
  if (e.target.id === "glossaryModal") closeGlossaryModal();
  if (e.target.id === "pasteFallbackModal") closePasteFallbackModal();
  if (e.target.id === "recordListModal") closeRecordListModal();
}

function applyModalStrategyToWorkbook() {
  if (!lastModalData) return;
  const regList = getEmotionChips(lastModalData.ko, "reg", lastModalData.reg5);
  const firstStrategy = regList[0] || "";
  selectQuickRegulation(lastModalData.ko, firstStrategy);
}

function renderAxisSelectors() {
  const xBar = document.getElementById("xScoreBar");
  const yCol = document.getElementById("yScoreCol");
  xBar.innerHTML = "";
  yCol.innerHTML = "";

  X_SCORES.forEach((score, c) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "score-btn";
    btn.dataset.col = c;
    btn.textContent = score > 0 ? `+${score}` : `${score}`;
    btn.onclick = () => onSelectX(c);
    xBar.appendChild(btn);
  });

  Y_SCORES.forEach((score, r) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "score-btn";
    btn.dataset.row = r;
    btn.textContent = score > 0 ? `+${score}` : `${score}`;
    btn.onclick = () => onSelectY(r);
    yCol.appendChild(btn);
  });
}

function renderGrid() {
  const grid = document.getElementById("moodGrid");
  grid.innerHTML = "";

  let lastTapKey = "";
  let lastTapTime = 0;

  MOOD_DATA.forEach((row, r) => {
    row.forEach((item, c) => {
      const style = getCellStyle(r, c);
      const div = document.createElement("div");
      div.className = "cell";
      div.dataset.row = r;
      div.dataset.col = c;
      div.style.backgroundColor = style.bg;
      div.style.color = style.color;
      div.style.setProperty("--sel-border", style.selBorder);
      div.style.setProperty("--sel-ring", style.selRing);
      div.innerHTML = `<span class="ko">${item.ko}</span><span class="en">${item.en}</span>`;

      div.addEventListener("click", () => {
        const now = Date.now();
        const key = `${r}-${c}`;
        applyCoordinates(r, c, { alignY: true, alignX: true });

        if (lastTapKey === key && (now - lastTapTime) < 360) {
          lastTapKey = "";
          lastTapTime = 0;
          openEmotionModal(r, c);
        } else {
          lastTapKey = key;
          lastTapTime = now;
        }
      });

      div.addEventListener("dblclick", (e) => {
        e.preventDefault();
        openEmotionModal(r, c);
      });

      grid.appendChild(div);
    });
  });
}

function centerRowLine(r) {
  const vp = document.getElementById("moodViewport");
  if (!vp || r === null || r === undefined) return;

  const rowStep = CELL_H + GAP;
  const rowCenterInContent = VP_PAD + r * rowStep + CELL_H / 2;
  const targetTop = Math.round(rowCenterInContent - vp.clientHeight / 2);
  const maxTop = Math.max(0, vp.scrollHeight - vp.clientHeight);

  vp.scrollTo({
    top: Math.max(0, Math.min(maxTop, targetTop)),
    left: vp.scrollLeft,
    behavior: "smooth"
  });
}

function centerColLine(c) {
  const vp = document.getElementById("moodViewport");
  if (!vp || c === null || c === undefined) return;

  const colStep = CELL_W + GAP;
  const colCenterInContent = VP_PAD + c * colStep + CELL_W / 2;
  const targetLeft = Math.round(colCenterInContent - vp.clientWidth / 2);
  const maxLeft = Math.max(0, vp.scrollWidth - vp.clientWidth);

  vp.scrollTo({
    top: vp.scrollTop,
    left: Math.max(0, Math.min(maxLeft, targetLeft)),
    behavior: "smooth"
  });
}

function onSelectY(r) {
  const nextCol = currentCol !== null ? currentCol : 5;
  applyCoordinates(r, nextCol, { alignY: true, alignX: false });
}

function onSelectX(c) {
  const nextRow = currentRow !== null ? currentRow : 6;
  applyCoordinates(nextRow, c, { alignY: false, alignX: true });
}

function applyCoordinates(r, c, alignOpts = { alignY: false, alignX: false }) {
  currentRow = r;
  currentCol = c;
  lastActiveEmotionCoords = { r, c };

  document.querySelectorAll("#yScoreCol .score-btn").forEach(btn => {
    btn.classList.toggle("active", Number(btn.dataset.row) === r);
  });
  document.querySelectorAll("#xScoreBar .score-btn").forEach(btn => {
    btn.classList.toggle("active", Number(btn.dataset.col) === c);
  });

  document.querySelectorAll(".cell").forEach(el => {
    const er = Number(el.dataset.row);
    const ec = Number(el.dataset.col);
    el.classList.toggle("selected", er === r && ec === c);
  });

  if (alignOpts.alignY) {
    centerRowLine(r);
  }
  if (alignOpts.alignX) {
    centerColLine(c);
  }

  const profile = buildEmotionProfile(r, c);

  selectedCell = {
    r, c,
    ko: profile.ko,
    en: profile.en,
    bg: profile.bg,
    color: profile.color,
    quadName: profile.quadShort,
    energy: Y_SCORES[r],
    pleasant: X_SCORES[c]
  };

  const badge = document.getElementById("selectedBadge");
  badge.textContent = `${profile.ko} (${profile.eTxt}, ${profile.pTxt})`;
  badge.style.backgroundColor = profile.bg;
  badge.style.color = profile.color;

  const labelStr = `${profile.ko} (${profile.en})`;
  updateLabelingBadge(labelStr, profile.bg, profile.color);

  renderDynamicRulerChips(profile);
}

function resetFormAfterSave() {
  const prevCoords = (currentRow !== null && currentCol !== null)
    ? { r: currentRow, c: currentCol }
    : (lastActiveEmotionCoords || { r: 6, c: 5 });

  currentRow = null;
  currentCol = null;
  selectedCell = null;
  lastModalData = null;
  lastActiveEmotionCoords = prevCoords;

  document.querySelectorAll("#yScoreCol .score-btn").forEach(btn => btn.classList.remove("active"));
  document.querySelectorAll("#xScoreBar .score-btn").forEach(btn => btn.classList.remove("active"));
  document.querySelectorAll(".cell").forEach(el => el.classList.remove("selected"));

  const selBadge = document.getElementById("selectedBadge");
  if (selBadge) {
    selBadge.textContent = "점수 또는 칸을 선택하세요";
    selBadge.style.backgroundColor = "#e2e8f0";
    selBadge.style.color = "#0f172a";
  }

  updateLabelingBadge("감정을 선택하세요", "#e2e8f0", "#0f172a");

  const targetProfile = buildEmotionProfile(prevCoords.r, prevCoords.c);
  renderDynamicRulerChips(targetProfile);

  document.querySelectorAll("#bodySignals .chip").forEach(c => c.classList.remove("active"));
  document.querySelectorAll("#regStrategies .chip").forEach(c => c.classList.remove("active"));

  const rEl = document.getElementById("rNote");
  const uEl = document.getElementById("uNote");
  const eEl = document.getElementById("eNote");
  const regEl = document.getElementById("regNote");

  [rEl, uEl, eEl, regEl].forEach(el => {
    if (el) {
      el.value = "";
      autoResizeField(el);
    }
  });
}

function toggleChip(chip) {
  chip.classList.toggle("active");
}

function getActiveChips(id) {
  return Array.from(new Set(
    Array.from(document.querySelectorAll(`#${id} .chip.active`)).map(el => getChipLabelText(el)).filter(Boolean)
  ));
}

function setActiveChips(id, vals = []) {
  const cleanVals = new Set((vals || []).map(v => String(v).trim()));
  document.querySelectorAll(`#${id} .chip`).forEach(el => {
    el.classList.toggle("active", cleanVals.has(getChipLabelText(el)));
  });
}

function loadRecords() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveRecords(records) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

function updateRecordEditUI() {
  const isEditing = editingRecordId !== null;
  document.getElementById("cancelEditRecordBtn").style.display = isEditing ? "inline-flex" : "none";
  document.getElementById("recordEditNotice").style.display = isEditing ? "inline-flex" : "none";
}

function cancelEditRecord() {
  editingRecordId = null;
  updateRecordEditUI();
  showToast("기록 수정을 취소했습니다.");
}

function normalizeUniqueParts(chips = [], noteText = "") {
  const chipList = Array.from(new Set((chips || []).map(s => String(s).trim()).filter(Boolean)));
  const chipSet = new Set(chipList);
  const chipBases = new Set(chipList.map(stripParensLabel));

  const noteParts = splitNoteEntries(noteText);
  const extraNoteParts = noteParts.filter(part => {
    if (chipSet.has(part)) return false;
    const base = stripParensLabel(part);
    if (chipBases.has(base) && !part.includes("(")) return false;
    return true;
  });

  const extraBases = new Set(extraNoteParts.map(stripParensLabel));
  const filteredChips = chipList.filter(chip => {
    const base = stripParensLabel(chip);
    const hasAnnotatedNote = extraNoteParts.some(p => stripParensLabel(p) === base && p.includes("("));
    return (!hasAnnotatedNote && !extraBases.has(base)) || (chipSet.has(chip) && !hasAnnotatedNote);
  });

  return {
    uniqueChips: filteredChips,
    cleanNote: Array.from(new Set(extraNoteParts)).join(", ")
  };
}

function saveEntry() {
  if (!selectedCell) {
    showToast("활력·쾌적함 점수 또는 감정 칸을 먼저 선택하세요.");
    return;
  }

  const fixedToday = getTodayString();
  document.getElementById("entryDate").value = fixedToday;
  syncFixedTodayBadge();

  const lVal = `${selectedCell.ko} (${selectedCell.en})`;
  const records = loadRecords();

  const bodyNorm = normalizeUniqueParts(getActiveChips("bodySignals"), document.getElementById("rNote").value);
  const regNorm = normalizeUniqueParts(getActiveChips("regStrategies"), document.getElementById("regNote").value);

  if (editingRecordId !== null) {
    const idx = records.findIndex(item => item.id === editingRecordId);
    if (idx !== -1) {
      records[idx] = {
        ...records[idx],
        date: fixedToday,
        timeSlot: document.getElementById("entryTimeSlot").value,
        emotion: selectedCell,
        bodySignals: bodyNorm.uniqueChips,
        rNote: bodyNorm.cleanNote,
        uNote: document.getElementById("uNote").value.trim(),
        lNote: lVal,
        eNote: document.getElementById("eNote").value.trim(),
        regStrategies: regNorm.uniqueChips,
        regNote: regNorm.cleanNote
      };
      saveRecords(records);
      editingRecordId = null;
      updateRecordEditUI();
      renderHistory();
      resetFormAfterSave();
      showToast("RULER 기록을 수정하고 입력창을 초기화했습니다.");
      return;
    }
    editingRecordId = null;
    updateRecordEditUI();
  }

  const record = {
    id: Date.now(),
    date: fixedToday,
    timeSlot: document.getElementById("entryTimeSlot").value,
    emotion: selectedCell,
    bodySignals: bodyNorm.uniqueChips,
    rNote: bodyNorm.cleanNote,
    uNote: document.getElementById("uNote").value.trim(),
    lNote: lVal,
    eNote: document.getElementById("eNote").value.trim(),
    regStrategies: regNorm.uniqueChips,
    regNote: regNorm.cleanNote
  };

  records.unshift(record);
  saveRecords(records);
  renderHistory();
  resetFormAfterSave();
  showToast("RULER 기록이 저장되고 초기화되었습니다.");
}

function deleteEntry(id, e) {
  if (e) e.stopPropagation();
  if (!confirm("이 기록을 삭제할까요?")) return;
  if (editingRecordId === id) {
    editingRecordId = null;
    updateRecordEditUI();
  }
  saveRecords(loadRecords().filter(item => item.id !== id));
  renderHistory();
  showToast("기록을 삭제했습니다.");
}

function editEntry(id, e) {
  if (e) e.stopPropagation();
  const rec = loadRecords().find(item => item.id === id);
  if (!rec) return;

  closeRecordListModal();
  editingRecordId = rec.id;
  updateRecordEditUI();

  syncFixedTodayBadge();
  document.getElementById("entryTimeSlot").value = rec.timeSlot;
  applyCoordinates(rec.emotion.r, rec.emotion.c, { alignY: true, alignX: true });
  setActiveChips("bodySignals", rec.bodySignals || []);

  const rEl = document.getElementById("rNote");
  const uEl = document.getElementById("uNote");
  const eEl = document.getElementById("eNote");
  const regEl = document.getElementById("regNote");

  const bodyNorm = normalizeUniqueParts(rec.bodySignals || [], rec.rNote || "");
  const regNorm = normalizeUniqueParts(rec.regStrategies || [], rec.regNote || "");

  const finalLabel = rec.lNote || `${rec.emotion.ko} (${rec.emotion.en})`;
  rEl.value = bodyNorm.cleanNote;
  uEl.value = rec.uNote || "";
  eEl.value = rec.eNote || "";
  setActiveChips("regStrategies", rec.regStrategies || []);
  regEl.value = regNorm.cleanNote;

  updateLabelingBadge(finalLabel, rec.emotion.bg, rec.emotion.color);
  [rEl, uEl, eEl, regEl].forEach(autoResizeField);

  const rightPane = document.getElementById("rightScrollPane");
  if (rightPane && window.innerWidth >= 768) {
    rightPane.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  showToast("수정할 기록을 불러왔습니다.");
}

function formatDedupedLine(chips = [], noteText = "") {
  const chipList = (chips || []).map(s => String(s).trim()).filter(Boolean);
  const noteList = splitNoteEntries(noteText);
  const annotatedBases = new Set(
    noteList.filter(p => p.includes("(")).map(stripParensLabel)
  );

  const merged = [...noteList];
  chipList.forEach(chip => {
    const base = stripParensLabel(chip);
    if (!annotatedBases.has(base) && !merged.includes(chip)) {
      merged.push(chip);
    }
  });

  const unique = Array.from(new Set(merged));
  return unique.length > 0 ? unique.join(", ") : "-";
}

function buildRecordItemElement(rec) {
  const div = document.createElement("div");
  div.className = "history-item";
  div.onclick = (e) => editEntry(rec.id, e);

  const bodyTxt = formatDedupedLine(rec.bodySignals || [], rec.rNote || "");
  const labelTxt = rec.lNote || `${rec.emotion.ko} (${rec.emotion.en})`;
  const regTxt = formatDedupedLine(rec.regStrategies || [], rec.regNote || "");
  const eTxt = rec.emotion.energy > 0 ? `+${rec.emotion.energy}` : `${rec.emotion.energy}`;
  const pTxt = rec.emotion.pleasant > 0 ? `+${rec.emotion.pleasant}` : `${rec.emotion.pleasant}`;

  div.innerHTML = `
    <div class="history-top">
      <div class="history-date-row">
        <span class="history-meta">${rec.date} · ${rec.timeSlot}</span>
        <div class="history-actions-row">
          <button type="button" class="history-icon-btn" title="수정" aria-label="수정" onclick="editEntry(${rec.id}, event)">${EDIT_ICON_SVG}</button>
          <button type="button" class="history-icon-btn danger" title="삭제" aria-label="삭제" onclick="deleteEntry(${rec.id}, event)">${TRASH_ICON_SVG}</button>
        </div>
      </div>
      <span class="history-emotion-badge" style="background:${rec.emotion.bg}; color:${rec.emotion.color};">
        ${rec.emotion.ko} (${eTxt}, ${pTxt})
      </span>
    </div>
    <div class="history-body">
      <div><strong>[R]</strong> ${escapeHTML(bodyTxt)}</div>
      <div><strong>[U]</strong> ${escapeHTML(rec.uNote || "-")}</div>
      <div><strong>[L]</strong> ${escapeHTML(labelTxt)}</div>
      <div><strong>[E]</strong> ${escapeHTML(rec.eNote || "-")}</div>
      <div><strong>[R]</strong> ${escapeHTML(regTxt)}</div>
    </div>
  `;
  return div;
}

function renderHistory() {
  const list = document.getElementById("historyList");
  const modalList = document.getElementById("modalHistoryList");
  const filterDate = document.getElementById("filterDate").value;
  let records = loadRecords();
  if (filterDate) records = records.filter(r => r.date === filterDate);

  document.getElementById("recordCount").textContent = records.length;
  const modalCountEl = document.getElementById("modalRecordCount");
  if (modalCountEl) modalCountEl.textContent = records.length;

  if (records.length === 0) {
    const emptyHtml = `<p style="font-size:0.78rem; color:var(--muted); padding:6px 0;">해당 날짜에 저장된 기록이 없습니다.</p>`;
    list.innerHTML = emptyHtml;
    if (modalList) modalList.innerHTML = emptyHtml;
    return;
  }

  list.innerHTML = "";
  if (modalList) modalList.innerHTML = "";

  records.forEach(rec => {
    list.appendChild(buildRecordItemElement(rec));
    if (modalList) modalList.appendChild(buildRecordItemElement(rec));
  });
}

function exportJSON(mode = "full") {
  const excludeRecords = mode === "withoutRecords";
  const payload = excludeRecords
    ? {
        backupType: "without-records",
        glossary: loadGlossary(),
        customChips: loadCustomChipsMap(),
        regStrategyDescriptions: loadRegStrategyDescMap()
      }
    : {
        backupType: "full",
        records: loadRecords(),
        glossary: loadGlossary(),
        customChips: loadCustomChipsMap(),
        regStrategyDescriptions: loadRegStrategyDescMap()
      };

  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = excludeRecords
    ? `ruler-config-glossary-backup-${getTodayString()}.json`
    : `ruler-full-backup-${getTodayString()}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast(excludeRecords ? "감정 기록을 제외한 JSON 백업을 다운로드했습니다." : "전체 JSON 백업을 다운로드했습니다.");
}

function importJSON(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      if (Array.isArray(data)) {
        saveRecords(data);
        renderHistory();
        closeSettingsModal();
        showToast(`${data.length}건 기록 복원 완료`);
      } else if (data && typeof data === "object") {
        const hasRecordsArray = Array.isArray(data.records);
        if (hasRecordsArray) {
          saveRecords(data.records);
        }
        if (Array.isArray(data.glossary)) {
          expandedGlossaryIds.clear();
          saveGlossary(data.glossary);
        }
        if (data.customChips && typeof data.customChips === "object") saveCustomChipsMap(data.customChips);
        if (data.regStrategyDescriptions && typeof data.regStrategyDescriptions === "object") {
          saveRegStrategyDescMap(data.regStrategyDescriptions);
        }
        renderHistory();
        renderGlossaryList();
        applyGlossaryBadgesToGuideModal();
        if (currentRow !== null && currentCol !== null) {
          refreshChipsForProfile(buildEmotionProfile(currentRow, currentCol));
        }
        closeSettingsModal();
        showToast(hasRecordsArray ? "전체 데이터 복원 완료" : "기존 기록을 유지하며 설정·용어 복원 완료");
      } else {
        throw new Error();
      }
    } catch {
      showToast("올바른 JSON 파일이 아닙니다.");
    }
  };
  reader.readAsText(file);
  event.target.value = "";
}

function escapeHTML(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2200);
}

function initModalHeaderScrollToTop() {
  document.querySelectorAll(".modal-dialog .modal-header").forEach(headerEl => {
    if (headerEl.dataset.scrollTopBound === "true") return;
    headerEl.dataset.scrollTopBound = "true";

    headerEl.addEventListener("click", (e) => {
      if (e.target.closest("button, .modal-close-btn")) return;
      const dialogEl = headerEl.closest(".modal-dialog");
      const bodyEl = dialogEl ? dialogEl.querySelector(".modal-body") : null;
      if (bodyEl) {
        bodyEl.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  });
}

function syncBodyModalLockState() {
  const hasOpenModal = document.querySelector(".modal-backdrop.open") !== null;
  document.body.classList.toggle("modal-open", hasOpenModal);
}

function initModalScrollLock() {
  const observer = new MutationObserver(() => {
    syncBodyModalLockState();
  });

  document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
    observer.observe(backdrop, { attributes: true, attributeFilter: ["class"] });

    backdrop.addEventListener("touchmove", (e) => {
      const scrollableBody = e.target.closest(".modal-body");
      if (!scrollableBody) {
        e.preventDefault();
        return;
      }

      if (scrollableBody.scrollHeight <= scrollableBody.clientHeight) {
        e.preventDefault();
      }
    }, { passive: false });

    backdrop.addEventListener("wheel", (e) => {
      const scrollableBody = e.target.closest(".modal-body");
      if (!scrollableBody) {
        e.preventDefault();
      }
    }, { passive: false });
  });

  syncBodyModalLockState();
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (document.getElementById("glossaryTermModal").classList.contains("open")) {
      closeGlossaryTermDetailModal();
      return;
    }
    if (document.getElementById("regStrategyDescModal").classList.contains("open")) {
      closeRegStrategyDescModal();
      return;
    }
    if (document.getElementById("chipManagerModal").classList.contains("open")) {
      closeChipManagerModal();
      return;
    }
    if (document.getElementById("needsCardModal").classList.contains("open")) {
      closeNeedsCardModal();
      return;
    }
    if (document.getElementById("calendarPickerModal").classList.contains("open")) {
      closeCalendarPicker();
      return;
    }
    closeEmotionModal();
    closeGuideModal();
    closeSettingsModal();
    closeRulerStepModal();
    closeGlossaryModal();
    closePasteFallbackModal();
    closeRecordListModal();
  }
});

const todayStr = getTodayString();
document.getElementById("entryDate").value = todayStr;
document.getElementById("filterDate").value = todayStr;
document.getElementById("modalFilterDate").value = todayStr;
initPickerYearMonthOptions();
syncDateButtonsDisplay();
renderAxisSelectors();
renderGrid();
renderHistory();
renderGlossaryList();
applyGlossaryBadgesToGuideModal();
initAutoExpandFields();
initModalHeaderScrollToTop();
initModalScrollLock();

requestAnimationFrame(() => applyCoordinates(6, 5, { alignY: true, alignX: true }));