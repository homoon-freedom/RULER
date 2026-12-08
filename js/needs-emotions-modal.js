/* js/needs-emotions-modal.js
 * 이해하기(U) 단계에서 75가지 감정의 뿌리(핵심 욕구·가치)를
 * 카테고리별 사각 라운드 뱃지 카드로 조회·검색·적용하는 모달
 */
(function () {
  const MODAL_ID = "needs75Modal";
  const STYLE_ID = "needs75ModalStyles";

  // 첨부 이미지 3장의 75개 항목 및 카테고리별 색상 정의
  const CATEGORIES = [
    {
      id: "autonomy",
      name: "자율 · 유능감",
      badgeBg: "#b5e0c7",
      badgeBorder: "#8ecaa7",
      badgeText: "#143d26",
      chipBg: "#ecfdf5",
      chipBorder: "#a7f3d0",
      chipText: "#065f46",
      desc: "스스로 선택하고 책임을 다하며 역량을 발휘하고자 하는 내면의 욕구 영역입니다.",
      items: [
        "효율성", "효능감", "유능감",
        "자유·자율성", "공정함", "명확함",
        "선택", "혼자만의 시간과 공간", "자기표현",
        "자기주도", "책임감"
      ]
    },
    {
      id: "connection",
      name: "연결 · 공감 · 돌봄",
      badgeBg: "#f5a5be",
      badgeBorder: "#e485a3",
      badgeText: "#ffffff",
      chipBg: "#fdf2f8",
      chipBorder: "#fbcfe8",
      chipText: "#9d174d",
      desc: "타인과 따뜻하게 이어지고 존중·이해·지지받고자 하는 관계적 욕구 영역입니다.",
      items: [
        "우정", "공동체", "이해",
        "존중", "상호존중", "관심",
        "소통", "신뢰", "협력",
        "연결·친밀함", "어울리기", "인정",
        "공감", "포용", "수용",
        "위로", "마음알아주기", "소속감",
        "도움·지지", "나눔", "배려",
        "정서적 배려", "보살핌", "사랑",
        "안정감", "정서적 안정"
      ]
    },
    {
      id: "physical",
      name: "신체 · 활력 · 쉼",
      badgeBg: "#aedef4",
      badgeBorder: "#82c7e8",
      badgeText: "#0f354a",
      chipBg: "#f0f9ff",
      chipBorder: "#bae6fd",
      chipText: "#075985",
      desc: "몸의 에너지를 회복하고 건강한 생동감을 유지하고자 하는 기본 욕구 영역입니다.",
      items: [
        "공기", "음식·주거", "건강",
        "휴식", "잠", "재미",
        "놀이", "운동", "편안함",
        "회복"
      ]
    },
    {
      id: "peace",
      name: "안전 · 질서 · 평화",
      badgeBg: "#c3b2e3",
      badgeBorder: "#a68fd3",
      badgeText: "#ffffff",
      chipBg: "#f5f3ff",
      chipBorder: "#ddd6fe",
      chipText: "#5b21b6",
      desc: "예측 가능하고 신뢰할 수 있는 환경 속에서 마음의 평화를 지키려는 욕구 영역입니다.",
      items: [
        "예측가능성", "일관성", "믿음",
        "여유", "조화", "감사",
        "평등", "평화", "안전",
        "보호", "희망", "애도",
        "슬퍼하기"
      ]
    },
    {
      id: "growth",
      name: "성장 · 성취 · 의미",
      badgeBg: "#fcd8a6",
      badgeBorder: "#ebb975",
      badgeText: "#4d2f08",
      chipBg: "#fffbeb",
      chipBorder: "#fde68a",
      chipText: "#92400e",
      desc: "진실하게 배우고 도전하며 삶의 의미와 자부심을 실현하려는 욕구 영역입니다.",
      items: [
        "진실", "솔직함", "도전",
        "배움", "성취", "보람",
        "기여", "능력", "꿈",
        "창조성", "자신감", "자부심",
        "축하", "존재감", "평온함"
      ]
    }
  ];

  let activeCategory = "all";
  let searchKeyword = "";

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      #${MODAL_ID} .needs75-dialog {
        max-width: 560px;
      }
      .needs75-search-row {
        display: flex;
        gap: 6px;
        align-items: center;
      }
      .needs75-search-input {
        flex: 1;
        height: 36px;
        padding: 0 11px;
        border-radius: 9px;
        border: 1px solid var(--border);
        font-size: 0.8rem;
        background: #ffffff;
        color: var(--text);
      }
      .needs75-search-input:focus {
        outline: none;
        border-color: var(--primary);
        box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.12);
      }
      .needs75-filter-tabs {
        display: flex;
        flex-wrap: wrap;
        gap: 5px;
      }
      .needs75-tab-btn {
        padding: 5px 10px;
        border-radius: 999px;
        font-size: 0.72rem;
        font-weight: 800;
        border: 1px solid var(--border);
        background: #ffffff;
        color: #334155;
        display: inline-flex;
        align-items: center;
        gap: 5px;
      }
      .needs75-tab-btn.active {
        box-shadow: 0 2px 6px rgba(15, 23, 42, 0.14);
        transform: translateY(-1px);
      }
      .needs75-dot {
        width: 9px;
        height: 9px;
        border-radius: 3px;
        display: inline-block;
        flex-shrink: 0;
      }
      .needs75-cat-section {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .needs75-cat-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .needs75-cat-title {
        font-size: 0.8rem;
        font-weight: 800;
        color: #0f172a;
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .needs75-cat-count {
        font-size: 0.7rem;
        font-weight: 700;
        color: var(--muted);
      }
      .needs75-cat-desc {
        font-size: 0.73rem;
        color: var(--muted);
        line-height: 1.4;
      }
      .needs75-card-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 8px;
      }
      @media (max-width: 400px) {
        .needs75-card-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
      .needs75-card {
        background: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 12px;
        padding: 7px;
        display: flex;
        flex-direction: column;
        align-items: stretch;
        justify-content: center;
        cursor: pointer;
        transition: transform 0.12s ease, box-shadow 0.12s ease, border-color 0.12s ease;
        user-select: none;
      }
      .needs75-card:hover {
        transform: translateY(-2px);
        border-color: #94a3b8;
        box-shadow: 0 4px 10px rgba(15, 23, 42, 0.08);
      }
      .needs75-card:active {
        transform: scale(0.97);
      }
      /* 감정 카드 내부 사각 라운드 뱃지 */
      .needs75-square-badge {
        display: flex;
        align-items: center;
        justify-content: center;
        text-align: center;
        min-height: 44px;
        padding: 7px 6px;
        border-radius: 10px;
        font-size: 0.84rem;
        font-weight: 800;
        line-height: 1.25;
        letter-spacing: -0.02em;
        word-break: keep-all;
        border: 1px solid transparent;
        box-shadow: inset 0 -1px 0 rgba(15, 23, 42, 0.06);
      }
    `;
    document.head.appendChild(style);
  }

  function escapeHTML(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getTotalCount() {
    return CATEGORIES.reduce((acc, cat) => acc + cat.items.length, 0);
  }

  function buildModalDOM() {
    if (document.getElementById(MODAL_ID)) return;
    injectStyles();

    const backdrop = document.createElement("div");
    backdrop.className = "modal-backdrop";
    backdrop.id = MODAL_ID;
    backdrop.addEventListener("click", (e) => {
      if (e.target.id === MODAL_ID) {
        closeNeeds75Modal();
      }
    });

    backdrop.innerHTML = `
      <div class="modal-dialog needs75-dialog" role="dialog" aria-modal="true" aria-labelledby="needs75ModalTitle">
        <div class="modal-header">
          <div>
            <div class="modal-emotion-title" id="needs75ModalTitle">감정의 뿌리 · 75가지 마음의 욕구</div>
            <div class="modal-emotion-sub">카드를 누르면 ‘U · 이해하기’ 메모에 감정의 원인으로 자동 추가됩니다</div>
          </div>
          <button type="button" class="modal-close-btn" onclick="closeNeeds75Modal()" aria-label="닫기">✕</button>
        </div>

        <div class="modal-body">
          <div class="modal-block" style="display:flex; flex-direction:column; gap:8px;">
            <div class="needs75-search-row">
              <input type="text" id="needs75SearchInput" class="needs75-search-input" placeholder="75가지 감정·욕구 검색 (예: 존중, 휴식, 성취, 평온함)" />
              <button type="button" id="needs75ClearSearchBtn" style="height:36px; display:none;">초기화</button>
            </div>
            <div class="needs75-filter-tabs" id="needs75FilterTabs"></div>
          </div>

          <div id="needs75ContentArea" style="display:flex; flex-direction:column; gap:10px;"></div>
        </div>

        <div class="modal-footer" style="justify-content:space-between; align-items:center;">
          <span id="needs75VisibleCount" style="font-size:0.74rem; font-weight:700; color:var(--muted);">총 75개 항목</span>
          <button type="button" class="primary" onclick="closeNeeds75Modal()">닫기</button>
        </div>
      </div>
    `;

    document.body.appendChild(backdrop);

    const searchInput = document.getElementById("needs75SearchInput");
    const clearBtn = document.getElementById("needs75ClearSearchBtn");

    searchInput.addEventListener("input", () => {
      searchKeyword = searchInput.value.trim();
      clearBtn.style.display = searchKeyword ? "inline-flex" : "none";
      renderModalContent();
    });

    clearBtn.addEventListener("click", () => {
      searchKeyword = "";
      searchInput.value = "";
      clearBtn.style.display = "none";
      renderModalContent();
      searchInput.focus();
    });
  }

  function renderFilterTabs() {
    const tabsEl = document.getElementById("needs75FilterTabs");
    if (!tabsEl) return;

    const total = getTotalCount();
    let html = `
      <button type="button"
        class="needs75-tab-btn ${activeCategory === "all" ? "active" : ""}"
        style="${activeCategory === "all" ? "background:#0f172a; color:#ffffff; border-color:#0f172a;" : ""}"
        data-cat="all">
        전체 (${total})
      </button>
    `;

    CATEGORIES.forEach((cat) => {
      const isActive = activeCategory === cat.id;
      const activeStyle = isActive
        ? `background:${cat.badgeBg}; color:${cat.badgeText}; border-color:${cat.badgeBorder};`
        : "";
      html += `
        <button type="button"
          class="needs75-tab-btn ${isActive ? "active" : ""}"
          style="${activeStyle}"
          data-cat="${cat.id}">
          <span class="needs75-dot" style="background:${cat.badgeBg}; border:1px solid ${cat.badgeBorder};"></span>
          ${escapeHTML(cat.name)} (${cat.items.length})
        </button>
      `;
    });

    tabsEl.innerHTML = html;
    tabsEl.querySelectorAll(".needs75-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-cat") || "all";
        renderFilterTabs();
        renderModalContent();
      });
    });
  }

  function applyNeedToUnderstandingNote(label, categoryName) {
    const uNoteEl = document.getElementById("uNote");
    if (uNoteEl) {
      const token = `[핵심 욕구·가치: ${label}]`;
      const prev = String(uNoteEl.value || "").trim();
      if (!prev) {
        uNoteEl.value = `${token} `;
      } else if (!prev.includes(token)) {
        uNoteEl.value = `${prev}\n${token} `;
      }
      if (typeof window.autoResizeField === "function") {
        window.autoResizeField(uNoteEl);
      }
    }

    closeNeeds75Modal();

    if (uNoteEl) {
      uNoteEl.scrollIntoView({ behavior: "smooth", block: "center" });
      uNoteEl.focus();
    }
    if (typeof window.showToast === "function") {
      window.showToast(`‘${label}’ (${categoryName})을(를) 이해하기 메모에 추가했습니다.`);
    }
  }

  function renderModalContent() {
    const container = document.getElementById("needs75ContentArea");
    const countEl = document.getElementById("needs75VisibleCount");
    if (!container) return;

    const kw = searchKeyword.toLowerCase();
    const targetCategories = activeCategory === "all"
      ? CATEGORIES
      : CATEGORIES.filter((c) => c.id === activeCategory);

    let visibleTotal = 0;
    let html = "";

    targetCategories.forEach((cat) => {
      const matchedItems = kw
        ? cat.items.filter((item) => item.toLowerCase().includes(kw) || cat.name.toLowerCase().includes(kw))
        : cat.items;

      if (matchedItems.length === 0) return;
      visibleTotal += matchedItems.length;

      const cardsHtml = matchedItems.map((item) => `
        <div class="needs75-card"
             role="button"
             tabindex="0"
             data-label="${escapeHTML(item)}"
             data-cat-name="${escapeHTML(cat.name)}"
             title="클릭하여 '${escapeHTML(item)}'을(를) 이해하기 메모에 입력">
          <div class="needs75-square-badge"
               style="background:${cat.badgeBg}; color:${cat.badgeText}; border-color:${cat.badgeBorder};">
            ${escapeHTML(item)}
          </div>
        </div>
      `).join("");

      html += `
        <div class="modal-block needs75-cat-section">
          <div class="needs75-cat-header">
            <div class="needs75-cat-title">
              <span class="needs75-dot" style="background:${cat.badgeBg}; border:1px solid ${cat.badgeBorder}; width:11px; height:11px;"></span>
              <span>${escapeHTML(cat.name)}</span>
            </div>
            <span class="needs75-cat-count">${matchedItems.length}개</span>
          </div>
          <p class="needs75-cat-desc">${escapeHTML(cat.desc)}</p>
          <div class="needs75-card-grid">
            ${cardsHtml}
          </div>
        </div>
      `;
    });

    if (visibleTotal === 0) {
      html = `
        <div class="modal-block" style="text-align:center; padding:22px 12px; color:var(--muted);">
          ‘<strong>${escapeHTML(searchKeyword)}</strong>’와 일치하는 항목이 없습니다.
        </div>
      `;
    }

    container.innerHTML = html;
    if (countEl) {
      countEl.textContent = `표시된 항목 ${visibleTotal}개 / 전체 ${getTotalCount()}개`;
    }

    container.querySelectorAll(".needs75-card").forEach((card) => {
      const handleSelect = () => {
        const label = card.getAttribute("data-label");
        const catName = card.getAttribute("data-cat-name");
        if (label) applyNeedToUnderstandingNote(label, catName);
      };
      card.addEventListener("click", handleSelect);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleSelect();
        }
      });
    });
  }

  window.openNeeds75Modal = function () {
    buildModalDOM();
    activeCategory = "all";
    searchKeyword = "";
    const searchInput = document.getElementById("needs75SearchInput");
    const clearBtn = document.getElementById("needs75ClearSearchBtn");
    if (searchInput) searchInput.value = "";
    if (clearBtn) clearBtn.style.display = "none";

    renderFilterTabs();
    renderModalContent();

    const modal = document.getElementById(MODAL_ID);
    if (modal) {
      modal.classList.add("open");
      const bodyEl = modal.querySelector(".modal-body");
      if (bodyEl) bodyEl.scrollTop = 0;
    }
  };

  window.closeNeeds75Modal = function () {
    const modal = document.getElementById(MODAL_ID);
    if (modal) modal.classList.remove("open");
  };

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const modal = document.getElementById(MODAL_ID);
      if (modal && modal.classList.contains("open")) {
        window.closeNeeds75Modal();
      }
    }
  });
})();
