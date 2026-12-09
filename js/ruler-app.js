const STORAGE_KEY = "ruler_mood_meter_mobile_v1";
const GLOSSARY_STORAGE_KEY = "ruler_book_glossary_v1";
const CUSTOM_CHIPS_KEY = "ruler_custom_chips_v1";
const REG_DESC_STORAGE_KEY = "ruler_reg_strategy_desc_v1";
const CELL_W = 88;
const CELL_H = 72;
const GAP = 6;
const VP_PAD = 8;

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
let selectedUNeeds = [];

let activePickerTargetId = null;
let pickerViewYear = 2026;
let pickerViewMonth = 11;

/* 수동 줄바꿈(\n)을 그대로 유지하며 줄/문구 단위를 추출 */
function splitPreservingLineBreaks(text) {
  return String(text || "")
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map(line => line.trim())
    .filter(Boolean);
}

function getSelectedUNeeds() {
  return Array.from(new Set((selectedUNeeds || []).map(s => String(s || "").trim()).filter(Boolean)));
}

function renderUNeedsBadges() {
  const listEl = document.getElementById("uNeedsBadgeList");
  const placeholderEl = document.getElementById("uNeedsPlaceholder");
  if (!listEl) return;

  const items = getSelectedUNeeds();
  listEl.innerHTML = "";

  if (placeholderEl) {
    placeholderEl.style.display = items.length === 0 ? "inline-flex" : "none";
  }

  items.forEach(needLabel => {
    const catClass = typeof window.getNeedCategoryClassByLabel === "function"
      ? window.getNeedCategoryClassByLabel(needLabel)
      : "need-cat-mint";

    const chip = document.createElement("span");
    chip.className = `u-need-chip ${catClass}`;
    chip.textContent = needLabel;
    chip.title = `'${needLabel}' 삭제하려면 누르세요`;
    chip.onclick = (e) => {
      e.stopPropagation();
      removeNeedBadgeFromUnderstanding(needLabel);
    };

    listEl.appendChild(chip);
  });
}

window.addNeedBadgeToUnderstanding = function (needLabel) {
  const clean = String(needLabel || "").trim();
  if (!clean) return;
  const current = getSelectedUNeeds();
  if (!current.includes(clean)) {
    current.push(clean);
  }
  selectedUNeeds = current;
  renderUNeedsBadges();
};

function removeNeedBadgeFromUnderstanding(needLabel) {
  const clean = String(needLabel || "").trim();
  selectedUNeeds = getSelectedUNeeds().filter(item => item !== clean);
  renderUNeedsBadges();
  showToast(`'${clean}' 욕구를 삭제했습니다.`);
}

function setSelectedUNeeds(list = []) {
  selectedUNeeds = Array.from(new Set((list || []).map(item => String(item || "").trim()).filter(Boolean)));
  renderUNeedsBadges();
}

/* 인식하기 · 조절하기 입력창 아래 뱃지 렌더링 및 상호작용 */
function getBadgeItemsFromNoteField(chipContainerId, inputId) {
  const activeChips = getActiveChips(chipContainerId);
  const inputEl = document.getElementById(inputId);
  const rawLines = splitPreservingLineBreaks(inputEl ? inputEl.value : "");
  const allChipLabels = Array.from(document.querySelectorAll(`#${chipContainerId} .chip`))
    .map(el => getChipLabelText(el));
  const chipLabelSet = new Set(allChipLabels);

  const manualLines = rawLines.filter(line => !chipLabelSet.has(line));
  return Array.from(new Set([...activeChips, ...manualLines]));
}

function removeBadgeFromNoteAndChips(chipContainerId, inputId, badgeText) {
  const target = String(badgeText || "").trim();
  if (!target) return;

  document.querySelectorAll(`#${chipContainerId} .chip.active`).forEach(chipEl => {
    if (getChipLabelText(chipEl) === target) {
      chipEl.classList.remove("active");
    }
  });

  const inputEl = document.getElementById(inputId);
  if (inputEl) {
    const remainingLines = String(inputEl.value || "")
      .replace(/\r\n/g, "\n")
      .split("\n")
      .filter(line => line.trim() !== target);
    inputEl.value = remainingLines.join("\n");
    inputEl.style.height = "";
    autoResizeField(inputEl);
  }

  renderNoteBadges(chipContainerId, inputId);
  showToast(`'${target}' 문구를 제거했습니다.`);
}

function renderNoteBadges(chipContainerId, inputId) {
  const isBody = chipContainerId === "bodySignals";
  const boxEl = document.getElementById(isBody ? "rSelectedBadgeBox" : "regSelectedBadgeBox");
  const listEl = document.getElementById(isBody ? "rSelectedBadgeList" : "regSelectedBadgeList");
  if (!boxEl || !listEl) return;

  const items = getBadgeItemsFromNoteField(chipContainerId, inputId);
  listEl.innerHTML = "";
  boxEl.classList.toggle("has-badges", items.length > 0);

  items.forEach(label => {
    const badge = document.createElement("span");
    badge.className = "r-note-badge";
    badge.textContent = label;
    badge.title = `'${label}' 뱃지를 지우려면 누르세요`;
    badge.onclick = (e) => {
      e.stopPropagation();
      removeBadgeFromNoteAndChips(chipContainerId, inputId, label);
    };
    listEl.appendChild(badge);
  });
}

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
      categoryDesc: `${axisDetail}\n${qBase.groupTitle}에 속하며, 활력 ${eTxt}과 쾌적함 ${pTxt}의 균형이 ‘${item.ko}’의 결을 만듭니다.`,
      meaning: specific.meaning,
      cognitive: `특징: ${specific.cognitive}`,
      trapAndTip: `유의점 & 팁: ${specific.trapAndTip}`,
      positiveMsg: specific.positiveMsg || qBase.positiveBase,
      body5: specific.body5,
      reg5: specific.reg5
    };
  }

  const energyWord = style.energyScore >= 3 ? "높은 활력"
    : style.energyScore >= 1 ? "살아 있는 활력"
    : style.energyScore <= -3 ? "낮아진 활력"
    : "차분한 활력";

  const pleasantWord = style.pleasantScore >= 3 ? "뚜렷한 쾌적함"
    : style.pleasantScore >= 1 ? "긍정적인 쾌적함"
    : style.pleasantScore <= -3 ? "짙은 불쾌감"
    : "불편한 기분";

  const meaning = `‘${item.ko}(${item.en})’은(는) ${energyWord}과 ${pleasantWord}이 함께 나타나는 상태로, ${qBase.meaningSuffix}`;
  const cognitive = `특징: ${qBase.cognitiveBase}`;
  const trapAndTip = `유의점 & 팁: ${qBase.tipBase}`;
  const positiveMsg = qBase.positiveBase;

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
    categoryDesc: `${axisDetail}\n${qBase.label} 안에서 ${energyWord}과 ${pleasantWord}이 만나는 자리입니다.`,
    meaning,
    cognitive,
    trapAndTip,
    positiveMsg,
    body5: qBase.bodyDefault,
    reg5: qBase.regDefault
  };
}

function buildEmotionStepExample(stepKey, profile) {
  const ko = profile.ko;
  const en = profile.en;

  if (SPECIFIC_STEP_EXAMPLES[ko] && SPECIFIC_STEP_EXAMPLES[ko][stepKey]) {
    return SPECIFIC_STEP_EXAMPLES[ko][stepKey];
  }

  const bodySignal = (profile.body5[0] || "호흡과 근육 긴장 변화").replace(/\.$/, "");
  const regAction = (profile.reg5[0] || "잠시 호흡을 고르며 한 박자 멈추기").replace(/\.$/, "");

  if (stepKey === "R1") {
    return {
      example: `“지금 ‘${bodySignal}’ 반응이 느껴진다. 내 몸과 마음에 ‘${ko}(${en})’ 감정이 올라오고 있음을 알아차렸다.”`,
      caution: `‘${ko}’ 감정이 나타날 때 몸의 신호를 지나치지 말고 지금의 긴장이나 에너지 상태를 차분히 짚어 보세요.`
    };
  }

  if (stepKey === "U") {
    return {
      example: `“최근 겪은 일과 내 컨디션이 맞물려 ‘${ko}(${en})’ 감정이 생겼지만, 단정적인 생각으로 번지지 않도록 실제 사실과 내 해석을 나누어 보자.”`,
      caution: `‘${ko}’ 감정이 있을 때는 상황의 한쪽 면만 크게 보이기 쉬우니 원인과 배경을 차분히 살펴보세요.`
    };
  }

  if (stepKey === "L") {
    return {
      example: `“지금의 느낌을 막연하게 넘기지 않고 활력 ${profile.eTxt}·쾌적함 ${profile.pTxt} 자리의 ‘${ko}(${en})’라고 정확히 이름 붙였다.”`,
      caution: `‘${ko}’와 비슷한 주변 감정들과 비교해 보며 지금의 결에 가장 알맞은 단어를 선택해 보세요.`
    };
  }

  if (stepKey === "E") {
    return {
      example: `“지금 내가 ‘${ko}(${en})’ 상태라 잠시 숨을 고른 뒤, 내 마음과 바라는 점을 차분한 말로 전하고 싶다.”`,
      caution: `‘${ko}’ 감정을 전할 때 상대에게 상처나 방어를 부르기보다, 내 상태와 원하는 바를 분명히 표현해 보세요.`
    };
  }

  return {
    example: `“‘${ko}(${en})’ 상태에서 균형을 잡기 위해 ‘${regAction}’을(를) 해 보며 지금 할 수 있는 작은 행동을 선택했다.”`,
    caution: `‘${ko}’ 감정을 억지로 누르거나 외면하기보다, 지금의 상태에 맞는 현실적인 조절 행동을 하나씩 해 보세요.`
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
  document.getElementById("glossaryTermModalSub").textContent = item.sub || "용어 노트";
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
  return `${emPrefix}‘${label}’ 행동을 선택해 지금의 활력과 기분의 균형을 조율하는 조절 방법입니다.`;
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

  renderNoteBadges("bodySignals", "rNote");
  renderNoteBadges("regStrategies", "regNote");
}

/* 수동 줄바꿈(\n)을 유지하면서 선택된 칩과 직접 입력 문구를 동기화 */
function syncSelectedChipsToNote(chipContainerId, inputId) {
  const activeList = getActiveChips(chipContainerId);
  const inputEl = document.getElementById(inputId);
  if (!inputEl) return;

  const allChipTexts = Array.from(document.querySelectorAll(`#${chipContainerId} .chip`)).map(c => getChipLabelText(c));
  const chipSet = new Set(allChipTexts);
  const activeSet = new Set(activeList);

  const rawLines = String(inputEl.value || "")
    .replace(/\r\n/g, "\n")
    .split("\n");

  const keptLines = rawLines.filter(line => {
    const trimmed = line.trim();
    if (!trimmed) return true;
    if (chipSet.has(trimmed)) return activeSet.has(trimmed);
    return true;
  });

  const existingTrimmed = new Set(keptLines.map(l => l.trim()).filter(Boolean));
  const newChipsToAppend = activeList.filter(label => !existingTrimmed.has(label));

  const mergedLines = [...keptLines, ...newChipsToAppend];
  inputEl.value = mergedLines.join("\n");
  inputEl.style.height = "";
  autoResizeField(inputEl);
  renderNoteBadges(chipContainerId, inputId);
}

function autoResizeField(el) {
  if (!el) return;
  if (el.tagName === "TEXTAREA") {
    const minH = el.id === "rNote" ? 40 : 50;
    const prevH = parseFloat(el.style.height) || 0;
    const neededH = Math.max(minH, el.scrollHeight);
    if (neededH > prevH || prevH === 0) {
      el.style.height = `${neededH}px`;
    }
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
      requestAnimationFrame(() => {
        autoResizeField(field);
        if (field.id === "rNote") renderNoteBadges("bodySignals", "rNote");
        if (field.id === "regNote") renderNoteBadges("regStrategies", "regNote");
      });
    });
    field.addEventListener("input", () => {
      autoResizeField(field);
      if (field.id === "rNote") renderNoteBadges("bodySignals", "rNote");
      if (field.id === "regNote") renderNoteBadges("regStrategies", "regNote");
      if (field.id === "chipLabelInput" || field.id === "chipDescInput") {
        handleRegInputChange();
      }
    });
    field.addEventListener("change", () => {
      autoResizeField(field);
      if (field.id === "rNote") renderNoteBadges("bodySignals", "rNote");
      if (field.id === "regNote") renderNoteBadges("regStrategies", "regNote");
    });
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
        const sub = rawItem.sub ? String(rawItem.sub).trim() : "용어 노트";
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
      sub: sub || "용어 노트",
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
  const prevLines = splitPreservingLineBreaks(regInput.value);
  if (!prevLines.includes(strategyText)) {
    regInput.value = [...prevLines, strategyText].join("\n");
  }
  regInput.style.height = "";
  autoResizeField(regInput);
  renderNoteBadges("regStrategies", "regNote");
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

  const quoteBlock = document.querySelector("#emotionModal .book-quote");
  if (quoteBlock) {
    quoteBlock.style.display = "none";
  }

  document.getElementById("modalEmotionMeaning").innerHTML = `<p class="modal-paragraph">${linkGlossaryTermsInHTML(info.meaning, "emotionModal")}</p>`;
  document.getElementById("modalCognitiveEffect").innerHTML = `<p class="modal-paragraph">${linkGlossaryTermsInHTML(info.cognitive, "emotionModal")}</p>`;
  document.getElementById("modalTrapAndTip").innerHTML = `<p class="modal-paragraph">${linkGlossaryTermsInHTML(info.trapAndTip, "emotionModal")}</p>`;

  const posEl = document.getElementById("modalPositiveMessage");
  if (posEl) {
    posEl.innerHTML = `<p class="modal-paragraph">${linkGlossaryTermsInHTML(info.positiveMsg, "emotionModal")}</p>`;
  }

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

function getMeterMetrics() {
  if (window.innerWidth >= 768 && window.innerWidth > window.innerHeight) {
    return { cellW: 28, cellH: 58, gap: 2, vpPad: 4 };
  }
  if (window.innerWidth >= 768) {
    return { cellW: 65, cellH: 54, gap: 4, vpPad: 6 };
  }
  return { cellW: CELL_W, cellH: CELL_H, gap: GAP, vpPad: VP_PAD };
}

function centerRowLine(r) {
  const vp = document.getElementById("moodViewport");
  if (!vp || r === null || r === undefined) return;

  const { cellH, gap, vpPad } = getMeterMetrics();
  const rowStep = cellH + gap;
  const rowCenterInContent = vpPad + r * rowStep + cellH / 2;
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

  const { cellW, gap, vpPad } = getMeterMetrics();
  const colStep = cellW + gap;
  const colCenterInContent = vpPad + c * colStep + cellW / 2;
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

  setSelectedUNeeds([]);

  const rEl = document.getElementById("rNote");
  const uEl = document.getElementById("uNote");
  const eEl = document.getElementById("eNote");
  const regEl = document.getElementById("regNote");

  [rEl, uEl, eEl, regEl].forEach(el => {
    if (el) {
      el.value = "";
      el.style.height = "";
      autoResizeField(el);
    }
  });

  renderNoteBadges("bodySignals", "rNote");
  renderNoteBadges("regStrategies", "regNote");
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

function resolveChipsAndNoteForEdit(chipContainerId, savedChips = [], savedNote = "") {
  const availableChipLabels = Array.from(document.querySelectorAll(`#${chipContainerId} .chip`))
    .map(el => getChipLabelText(el));
  const availableSet = new Set(availableChipLabels);

  const chipList = Array.isArray(savedChips)
    ? savedChips.map(s => String(s).trim()).filter(Boolean)
    : [];

  const rawNote = String(savedNote || "").replace(/\r\n/g, "\n");
  const noteLines = splitPreservingLineBreaks(rawNote);

  const combinedCandidates = Array.from(new Set([...chipList, ...noteLines]));
  const matchedChips = combinedCandidates.filter(item => availableSet.has(item));
  const matchedSet = new Set(matchedChips);

  const preservedLines = rawNote
    .split("\n")
    .filter(line => !matchedSet.has(line.trim()));

  while (preservedLines.length > 0 && !preservedLines[0].trim()) {
    preservedLines.shift();
  }
  while (preservedLines.length > 0 && !preservedLines[preservedLines.length - 1].trim()) {
    preservedLines.pop();
  }

  return {
    activeChips: matchedChips,
    cleanNote: preservedLines.join("\n")
  };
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
  resetFormAfterSave();
  showToast("기록 수정을 취소했습니다.");
}

/* 수동 줄바꿈을 유지하면서 중복 칩 문구만 메모 줄에서 정리 */
function normalizeUniqueParts(chips = [], noteText = "") {
  const chipSet = new Set((chips || []).map(s => String(s).trim()).filter(Boolean));
  const rawLines = String(noteText || "").replace(/\r\n/g, "\n").split("\n");
  const seenManualLines = new Set();

  const filteredLines = rawLines.filter(line => {
    const trimmed = line.trim();
    if (!trimmed) return true;
    if (chipSet.has(trimmed)) return false;
    if (seenManualLines.has(trimmed)) return false;
    seenManualLines.add(trimmed);
    return true;
  });

  while (filteredLines.length > 0 && !filteredLines[0].trim()) {
    filteredLines.shift();
  }
  while (filteredLines.length > 0 && !filteredLines[filteredLines.length - 1].trim()) {
    filteredLines.pop();
  }

  return {
    uniqueChips: Array.from(chipSet),
    cleanNote: filteredLines.join("\n")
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
  const uNoteVal = String(document.getElementById("uNote").value || "").replace(/\r\n/g, "\n").trim();
  const eNoteVal = String(document.getElementById("eNote").value || "").replace(/\r\n/g, "\n").trim();
  const uNeedsList = getSelectedUNeeds();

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
        uNote: uNoteVal,
        uNeeds: uNeedsList,
        lNote: lVal,
        eNote: eNoteVal,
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
    uNote: uNoteVal,
    uNeeds: uNeedsList,
    lNote: lVal,
    eNote: eNoteVal,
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

function scrollToRulerCardStart() {
  const rulerCard = document.querySelector(".ruler-card");
  const rightPane = document.getElementById("rightScrollPane");
  const isLandscapeSplit = window.innerWidth >= 768 && window.innerWidth > window.innerHeight;

  if (rightPane && isLandscapeSplit) {
    if (rulerCard) {
      const targetTop = Math.max(0, rulerCard.offsetTop - rightPane.offsetTop - 4);
      rightPane.scrollTo({ top: targetTop, behavior: "smooth" });
    } else {
      rightPane.scrollTo({ top: 0, behavior: "smooth" });
    }
    return;
  }

  if (rulerCard) {
    const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 54;
    const y = rulerCard.getBoundingClientRect().top + window.scrollY - headerH - 8;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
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
  applyCoordinates(rec.emotion.r, rec.emotion.c, { alignY: false, alignX: false });

  const resolvedBody = resolveChipsAndNoteForEdit("bodySignals", rec.bodySignals || [], rec.rNote || "");
  const resolvedReg = resolveChipsAndNoteForEdit("regStrategies", rec.regStrategies || [], rec.regNote || "");

  setActiveChips("bodySignals", resolvedBody.activeChips);
  setActiveChips("regStrategies", resolvedReg.activeChips);
  setSelectedUNeeds(rec.uNeeds || []);

  const rEl = document.getElementById("rNote");
  const uEl = document.getElementById("uNote");
  const eEl = document.getElementById("eNote");
  const regEl = document.getElementById("regNote");

  const finalLabel = rec.lNote || `${rec.emotion.ko} (${rec.emotion.en})`;
  rEl.value = resolvedBody.cleanNote;
  uEl.value = rec.uNote || "";
  eEl.value = rec.eNote || "";
  regEl.value = resolvedReg.cleanNote;

  syncSelectedChipsToNote("bodySignals", "rNote");
  syncSelectedChipsToNote("regStrategies", "regNote");

  updateLabelingBadge(finalLabel, rec.emotion.bg, rec.emotion.color);
  [rEl, uEl, eEl, regEl].forEach(el => {
    if (el) {
      el.style.height = "";
      autoResizeField(el);
    }
  });

  requestAnimationFrame(() => {
    scrollToRulerCardStart();
  });
  showToast("수정할 기록을 불러왔습니다.");
}

/* 수동 줄바꿈(\n)을 유지하며 저장된 문구 조합 */
function formatDedupedLine(chips = [], noteText = "") {
  const chipList = (chips || []).map(s => String(s).trim()).filter(Boolean);
  const chipSet = new Set(chipList);
  const rawLines = String(noteText || "").replace(/\r\n/g, "\n").split("\n");
  const seenLines = new Set();

  const cleanedLines = rawLines
    .map(line => line.trim())
    .filter(trimmed => {
      if (!trimmed) return false;
      if (chipSet.has(trimmed)) return false;
      if (seenLines.has(trimmed)) return false;
      seenLines.add(trimmed);
      return true;
    });

  const combined = [...chipList, ...cleanedLines];
  return combined.length > 0 ? combined.join("\n") : "-";
}

function formatUnderstandingLine(uNote = "", uNeeds = []) {
  const parts = [];
  const cleanNote = String(uNote || "").replace(/\r\n/g, "\n").trim();
  if (cleanNote) parts.push(cleanNote);
  const cleanNeeds = Array.isArray(uNeeds) ? uNeeds.map(s => String(s || "").trim()).filter(Boolean) : [];
  if (cleanNeeds.length > 0) parts.push(`욕구: ${cleanNeeds.join(", ")}`);
  return parts.length > 0 ? parts.join("\n") : "-";
}

function buildRecordItemElement(rec) {
  const div = document.createElement("div");
  div.className = "history-item";
  div.onclick = (e) => editEntry(rec.id, e);

  const bodyTxt = formatDedupedLine(rec.bodySignals || [], rec.rNote || "");
  const uTxt = formatUnderstandingLine(rec.uNote || "", rec.uNeeds || []);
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
      <div class="history-line"><strong>[R]</strong> ${escapeHTML(bodyTxt)}</div>
      <div class="history-line"><strong>[U]</strong> ${escapeHTML(uTxt)}</div>
      <div class="history-line"><strong>[L]</strong> ${escapeHTML(labelTxt)}</div>
      <div class="history-line"><strong>[E]</strong> ${escapeHTML(rec.eNote || "-")}</div>
      <div class="history-line"><strong>[R]</strong> ${escapeHTML(regTxt)}</div>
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

function mergeRecordsKeepExisting(existingRecords = [], incomingRecords = []) {
  const base = Array.isArray(existingRecords) ? existingRecords : [];
  const incoming = Array.isArray(incomingRecords) ? incomingRecords : [];

  const seenIds = new Set(base.map(r => String(r && r.id)));
  const seenSignatures = new Set(
    base.map(r => [
      r && r.date ? r.date : "",
      r && r.timeSlot ? r.timeSlot : "",
      r && r.emotion ? r.emotion.ko : "",
      r && r.rNote ? r.rNote : "",
      r && r.uNote ? r.uNote : "",
      r && r.eNote ? r.eNote : "",
      r && r.regNote ? r.regNote : ""
    ].join("||"))
  );

  const merged = [...base];

  incoming.forEach((rec, idx) => {
    if (!rec || typeof rec !== "object") return;

    const sig = [
      rec.date || "",
      rec.timeSlot || "",
      rec.emotion ? rec.emotion.ko : "",
      rec.rNote || "",
      rec.uNote || "",
      rec.eNote || "",
      rec.regNote || ""
    ].join("||");

    if (seenSignatures.has(sig)) return;

    let nextId = rec.id ?? (Date.now() + idx);
    while (seenIds.has(String(nextId))) {
      nextId = Number(nextId) + 1;
    }

    seenIds.add(String(nextId));
    seenSignatures.add(sig);
    merged.push({ ...rec, id: nextId });
  });

  return merged.sort((a, b) => Number(b.id || 0) - Number(a.id || 0));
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
        const beforeCount = loadRecords().length;
        const merged = mergeRecordsKeepExisting(loadRecords(), data);
        const addedCount = merged.length - beforeCount;
        saveRecords(merged);
        renderHistory();
        closeSettingsModal();
        showToast(`기존 기록 유지 · 새 기록 ${addedCount}건 추가 완료`);
      } else if (data && typeof data === "object") {
        const hasRecordsArray = Array.isArray(data.records);
        let addedCount = 0;

        if (hasRecordsArray) {
          const beforeCount = loadRecords().length;
          const merged = mergeRecordsKeepExisting(loadRecords(), data.records);
          addedCount = merged.length - beforeCount;
          saveRecords(merged);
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
        showToast(
          hasRecordsArray
            ? `기존 기록 유지 · 새 기록 ${addedCount}건 추가 완료`
            : "기존 기록을 유지하며 설정·용어 복원 완료"
        );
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
renderUNeedsBadges();
renderNoteBadges("bodySignals", "rNote");
renderNoteBadges("regStrategies", "regNote");

requestAnimationFrame(() => applyCoordinates(6, 5, { alignY: true, alignX: true }));