/* js/needs-cards-modal.js
 * 75개 욕구카드 모달 (전체 및 카테고리 필터 + 뱃지 표시 + 이해하기(U) 메모 연동)
 */
(function () {
  const MODAL_ID = "needsCardsModal";

  const NEED_CATEGORIES = [
    { key: "all", label: "전체" },
    { key: "pink", label: "관계·공감·안정" },
    { key: "blue", label: "신체·생존·회복" },
    { key: "purple", label: "신뢰·평화·예측" },
    { key: "peach", label: "성장·가치·충만" },
    { key: "mint", label: "자율·유능·명확" }
  ];

  const NEEDS_75_ITEMS = [
    // 피치 (상단 3개 + 성장/가치/충만 12개 = 15개)
    { label: "축하", category: "peach" },
    { label: "존재감", category: "peach" },
    { label: "평온함", category: "peach" },
    { label: "진실", category: "peach" },
    { label: "솔직함", category: "peach" },
    { label: "도전", category: "peach" },
    { label: "배움", category: "peach" },
    { label: "성취", category: "peach" },
    { label: "보람", category: "peach" },
    { label: "기여", category: "peach" },
    { label: "능력", category: "peach" },
    { label: "꿈", category: "peach" },
    { label: "창조성", category: "peach" },
    { label: "자신감", category: "peach" },
    { label: "자부심", category: "peach" },

    // 하늘색 (신체/생존/회복 10개)
    { label: "공기", category: "blue" },
    { label: "음식·주거", category: "blue" },
    { label: "건강", category: "blue" },
    { label: "휴식", category: "blue" },
    { label: "잠", category: "blue" },
    { label: "재미", category: "blue" },
    { label: "놀이", category: "blue" },
    { label: "운동", category: "blue" },
    { label: "편안함", category: "blue" },
    { label: "회복", category: "blue" },

    // 보라색 (신뢰/평화/예측 13개)
    { label: "예측가능성", category: "purple" },
    { label: "일관성", category: "purple" },
    { label: "믿음", category: "purple" },
    { label: "여유", category: "purple" },
    { label: "조화", category: "purple" },
    { label: "감사", category: "purple" },
    { label: "평등", category: "purple" },
    { label: "평화", category: "purple" },
    { label: "안전", category: "purple" },
    { label: "보호", category: "purple" },
    { label: "희망", category: "purple" },
    { label: "애도", category: "purple" },
    { label: "슬퍼하기", category: "purple" },

    // 민트색 (자율/유능/명확 11개)
    { label: "효율성", category: "mint" },
    { label: "효능감", category: "mint" },
    { label: "유능감", category: "mint" },
    { label: "자유·자율성", category: "mint" },
    { label: "공정함", category: "mint" },
    { label: "명확함", category: "mint" },
    { label: "선택", category: "mint" },
    { label: "혼자만의 시간과 공간", category: "mint" },
    { label: "자기표현", category: "mint" },
    { label: "자기주도", category: "mint" },
    { label: "책임감", category: "mint" },

    // 핑크색 (관계/공감/안정 26개)
    { label: "정서적 안정", category: "pink" },
    { label: "우정", category: "pink" },
    { label: "공동체", category: "pink" },
    { label: "이해", category: "pink" },
    { label: "존중", category: "pink" },
    { label: "상호존중", category: "pink" },
    { label: "관심", category: "pink" },
    { label: "소통", category: "pink" },
    { label: "신뢰", category: "pink" },
    { label: "협력", category: "pink" },
    { label: "연결·친밀함", category: "pink" },
    { label: "어울리기", category: "pink" },
    { label: "인정", category: "pink" },
    { label: "공감", category: "pink" },
    { label: "포용", category: "pink" },
    { label: "수용", category: "pink" },
    { label: "위로", category: "pink" },
    { label: "마음알아주기", category: "pink" },
    { label: "소속감", category: "pink" },
    { label: "도움·지지", category: "pink" },
    { label: "나눔", category: "pink" },
    { label: "배려", category: "pink" },
    { label: "정서적 배려", category: "pink" },
    { label: "보살핌", category: "pink" },
    { label: "사랑", category: "pink" },
    { label: "안정감", category: "pink" }
  ];

  let activeCategory = "all";

  function escapeText(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function syncBodyLock() {
    if (typeof window.syncBodyModalLockState === "function") {
      window.syncBodyModalLockState();
    } else {
      const hasOpen = document.querySelector(".modal-backdrop.open") !== null;
      document.body.classList.toggle("modal-open", hasOpen);
    }
  }

  function getCategoryLabel(key) {
    const found = NEED_CATEGORIES.find((c) => c.key === key);
    return found ? found.label : "전체";
  }

  function selectNeedBadge(needLabel) {
    const uInput = document.getElementById("uNote");
    if (uInput) {
      const currentParts = String(uInput.value || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      if (!currentParts.includes(needLabel)) {
        currentParts.push(needLabel);
      }
      uInput.value = currentParts.join(", ");
      if (typeof window.autoResizeField === "function") {
        window.autoResizeField(uInput);
      }
    }

    window.closeNeedsCardsModal();
    if (typeof window.showToast === "function") {
      window.showToast(`욕구 '${needLabel}'를 이해하기에 추가했습니다.`);
    }
  }

  function renderNeedsModalContent() {
    const tabsEl = document.getElementById("needsFilterTabs");
    const gridEl = document.getElementById("needsBadgeGrid");
    const subEl = document.getElementById("needsCardsSub");
    if (!tabsEl || !gridEl) return;

    tabsEl.innerHTML = "";
    NEED_CATEGORIES.forEach((cat) => {
      const count = cat.key === "all"
        ? NEEDS_75_ITEMS.length
        : NEEDS_75_ITEMS.filter((item) => item.category === cat.key).length;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `needs-filter-tab${activeCategory === cat.key ? " active" : ""}`;
      btn.innerHTML = `<span>${escapeText(cat.label)}</span><span class="needs-filter-count">${count}</span>`;
      btn.onclick = () => {
        activeCategory = cat.key;
        renderNeedsModalContent();
      };
      tabsEl.appendChild(btn);
    });

    const filtered = activeCategory === "all"
      ? NEEDS_75_ITEMS
      : NEEDS_75_ITEMS.filter((item) => item.category === activeCategory);

    if (subEl) {
      subEl.textContent = `${getCategoryLabel(activeCategory)} · ${filtered.length}개 욕구 (누르면 이해하기에 추가)`;
    }

    gridEl.innerHTML = "";
    filtered.forEach((item) => {
      const badge = document.createElement("button");
      badge.type = "button";
      badge.className = `need-card-badge need-cat-${item.category}`;
      badge.textContent = item.label;
      badge.title = `${item.label} (${getCategoryLabel(item.category)})`;
      badge.onclick = () => selectNeedBadge(item.label);
      gridEl.appendChild(badge);
    });
  }

  function buildNeedsModalDOM() {
    if (document.getElementById(MODAL_ID)) return;

    const backdrop = document.createElement("div");
    backdrop.className = "modal-backdrop";
    backdrop.id = MODAL_ID;
    backdrop.addEventListener("click", (e) => {
      if (e.target.id === MODAL_ID) {
        window.closeNeedsCardsModal();
      }
    });

    backdrop.addEventListener("touchmove", (e) => {
      const body = e.target.closest(".modal-body");
      if (!body || body.scrollHeight <= body.clientHeight) {
        e.preventDefault();
      }
    }, { passive: false });

    backdrop.addEventListener("wheel", (e) => {
      if (!e.target.closest(".modal-body")) {
        e.preventDefault();
      }
    }, { passive: false });

    backdrop.innerHTML = `
      <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="needsCardsModalTitle">
        <div class="modal-header">
          <div>
            <div class="modal-emotion-title" id="needsCardsModalTitle">욕구카드 (75개)</div>
            <div class="modal-emotion-sub" id="needsCardsSub">전체 · 75개 욕구</div>
          </div>
          <button type="button" class="modal-close-btn" onclick="closeNeedsCardsModal()" aria-label="닫기">✕</button>
        </div>
        <div class="modal-body">
          <div class="modal-block">
            <div class="modal-block-title">카테고리 필터</div>
            <div class="needs-filter-bar" id="needsFilterTabs"></div>
          </div>
          <div class="modal-block">
            <div class="modal-block-title">욕구 뱃지 목록</div>
            <div class="needs-badge-grid" id="needsBadgeGrid"></div>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="primary" onclick="closeNeedsCardsModal()">닫기</button>
        </div>
      </div>
    `;

    document.body.appendChild(backdrop);

    const headerEl = backdrop.querySelector(".modal-header");
    const bodyEl = backdrop.querySelector(".modal-body");
    if (headerEl && bodyEl) {
      headerEl.addEventListener("click", (e) => {
        if (e.target.closest(".modal-close-btn")) return;
        bodyEl.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  window.openNeedsCardsModal = function () {
    buildNeedsModalDOM();
    renderNeedsModalContent();
    const modal = document.getElementById(MODAL_ID);
    if (modal) {
      modal.classList.add("open");
      const body = modal.querySelector(".modal-body");
      if (body) body.scrollTop = 0;
    }
    syncBodyLock();
  };

  window.closeNeedsCardsModal = function () {
    const modal = document.getElementById(MODAL_ID);
    if (modal) {
      modal.classList.remove("open");
    }
    syncBodyLock();
  };

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const modal = document.getElementById(MODAL_ID);
      if (modal && modal.classList.contains("open")) {
        window.closeNeedsCardsModal();
      }
    }
  });
})();
