/* js/emotion-analytics-modal.js
 * 저장된 RULER 기록 기반 감정 · 요일 · 시간대 · 감정별 신체증상 & 조절 방법 + 욕구 분포 통계 모달
 */
(function () {
  const MODAL_ID = "emotionAnalyticsModal";
  const WEEKDAYS_KO = ["일", "월", "화", "수", "목", "금", "토"];
  const TIME_SLOTS = ["아침 체크인", "오후 체크인", "저녁 돌아보기", "감정 흔들릴 때"];

  const NEED_CATEGORY_META = {
    pink: { label: "관계·공감·안정", color: "#ec4899", badgeClass: "need-cat-pink" },
    blue: { label: "신체·생존·회복", color: "#0284c7", badgeClass: "need-cat-blue" },
    purple: { label: "신뢰·평화·예측", color: "#8b5cf6", badgeClass: "need-cat-purple" },
    peach: { label: "성장·가치·충만", color: "#f97316", badgeClass: "need-cat-peach" },
    mint: { label: "자율·유능·명확", color: "#16a34a", badgeClass: "need-cat-mint" }
  };

  let activeAnalyticsTab = "ruler";
  let selectedEmotionForDetail = null;
  let selectedNeedEmotionFilter = null;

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

  function getSavedRecords() {
    if (typeof window.loadRecords === "function") {
      return window.loadRecords() || [];
    }
    try {
      return JSON.parse(localStorage.getItem("ruler_mood_meter_mobile_v1")) || [];
    } catch {
      return [];
    }
  }

  function getWeekdayLabel(dateStr) {
    if (!dateStr) return "기타";
    const parts = String(dateStr).split("-").map(Number);
    if (parts.length !== 3) return "기타";
    const dt = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
    return WEEKDAYS_KO[dt.getUTCDay()] || "기타";
  }

  function countEmotions(records) {
    const map = new Map();
    records.forEach((rec) => {
      if (!rec || !rec.emotion || !rec.emotion.ko) return;
      const ko = rec.emotion.ko;
      if (!map.has(ko)) {
        map.set(ko, {
          ko,
          en: rec.emotion.en || "",
          bg: rec.emotion.bg || "#e2e8f0",
          color: rec.emotion.color || "#0f172a",
          count: 0
        });
      }
      map.get(ko).count += 1;
    });
    return Array.from(map.values()).sort((a, b) => b.count - a.count);
  }

  function collectItemsFromField(records, chipsKey, noteKey) {
    const freq = new Map();
    records.forEach((rec) => {
      const items = new Set();
      if (Array.isArray(rec[chipsKey])) {
        rec[chipsKey].forEach((s) => {
          const clean = String(s || "").trim();
          if (clean) items.add(clean);
        });
      }
      if (rec[noteKey]) {
        String(rec[noteKey])
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
          .forEach((s) => items.add(s));
      }
      items.forEach((label) => {
        freq.set(label, (freq.get(label) || 0) + 1);
      });
    });
    return Array.from(freq.entries())
      .map(([label, count]) => ({ label, count }))
      .sort((a, b) => b.count - a.count);
  }

  function getNeedBadgeClass(needLabel) {
    if (typeof window.getNeedCategoryClassByLabel === "function") {
      return window.getNeedCategoryClassByLabel(needLabel);
    }
    return "need-cat-mint";
  }

  function getNeedCategoryKeyFromLabel(needLabel) {
    const cls = getNeedBadgeClass(needLabel);
    const key = cls.replace(/^need-cat-/, "");
    return NEED_CATEGORY_META[key] ? key : "mint";
  }

  function collectNeedsStats(records) {
    const freq = new Map();
    const catFreq = new Map();
    Object.keys(NEED_CATEGORY_META).forEach((k) => catFreq.set(k, 0));

    let totalNeedSelections = 0;
    let recordsWithNeeds = 0;

    records.forEach((rec) => {
      if (!rec || !Array.isArray(rec.uNeeds)) return;
      const uniqueNeeds = Array.from(
        new Set(rec.uNeeds.map((n) => String(n || "").trim()).filter(Boolean))
      );
      if (uniqueNeeds.length > 0) {
        recordsWithNeeds += 1;
      }
      uniqueNeeds.forEach((label) => {
        totalNeedSelections += 1;
        const catKey = getNeedCategoryKeyFromLabel(label);
        catFreq.set(catKey, (catFreq.get(catKey) || 0) + 1);

        if (!freq.has(label)) {
          freq.set(label, {
            label,
            catKey,
            badgeClass: NEED_CATEGORY_META[catKey].badgeClass,
            color: NEED_CATEGORY_META[catKey].color,
            count: 0
          });
        }
        freq.get(label).count += 1;
      });
    });

    const needList = Array.from(freq.values()).sort((a, b) => b.count - a.count);
    const categoryList = Object.entries(NEED_CATEGORY_META)
      .map(([key, meta]) => ({
        key,
        label: meta.label,
        color: meta.color,
        count: catFreq.get(key) || 0
      }))
      .sort((a, b) => b.count - a.count);

    return {
      needList,
      categoryList,
      totalNeedSelections,
      recordsWithNeeds
    };
  }

  function buildPieGradientFromSegments(segments, totalCount) {
    if (!segments.length || totalCount <= 0) {
      return "conic-gradient(#e2e8f0 0% 100%)";
    }
    const topSlice = segments.slice(0, 6);
    const otherCount = segments.slice(6).reduce((acc, item) => acc + item.count, 0);
    const merged = [...topSlice];
    if (otherCount > 0) {
      merged.push({ label: "기타", color: "#cbd5e1", count: otherCount });
    }

    let accPct = 0;
    const stops = merged.map((seg) => {
      const start = accPct;
      const pct = (seg.count / totalCount) * 100;
      accPct += pct;
      const fillColor = seg.bg || seg.color || "#94a3b8";
      return `${fillColor} ${start.toFixed(2)}% ${accPct.toFixed(2)}%`;
    });
    return `conic-gradient(${stops.join(", ")})`;
  }

  function renderDistributionBars(items, totalBase, barColor, emptyMsg) {
    if (!items.length) {
      return `<p style="font-size:0.75rem; color:var(--muted); padding:4px 0;">${escapeText(emptyMsg)}</p>`;
    }
    const maxCount = Math.max(...items.map((i) => i.count), 1);
    return items
      .slice(0, 6)
      .map((item) => {
        const widthPct = Math.round((item.count / maxCount) * 100);
        const sharePct = totalBase > 0 ? Math.round((item.count / totalBase) * 100) : 0;
        const fill = item.color || barColor;
        return `
          <div class="stat-bar-row">
            <div class="stat-bar-top">
              <span class="stat-bar-label">${escapeText(item.label)}</span>
              <span class="stat-bar-val">${item.count}회 (${sharePct}%)</span>
            </div>
            <div class="stat-bar-track">
              <div class="stat-bar-fill" style="width:${widthPct}%; background:${fill};"></div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderRulerTabHtml(records, total) {
    const overallStats = countEmotions(records);
    if (!selectedEmotionForDetail || !overallStats.some((e) => e.ko === selectedEmotionForDetail)) {
      selectedEmotionForDetail = overallStats[0].ko;
    }

    const pieBg = buildPieGradientFromSegments(overallStats, total);
    const overallLegendHtml = overallStats
      .slice(0, 8)
      .map((item) => {
        const pct = Math.round((item.count / total) * 100);
        return `
          <div class="analytics-legend-item">
            <span class="need-mood-chip" style="background:${escapeText(item.bg)}; color:${escapeText(item.color)};">${escapeText(item.ko)}</span>
            <span class="analytics-legend-count">${item.count}건 (${pct}%)</span>
          </div>
        `;
      })
      .join("");

    const orderedWeekdays = ["월", "화", "수", "목", "금", "토", "일"];
    const weekdayCardsHtml = orderedWeekdays
      .map((day) => {
        const dayRecords = records.filter((r) => getWeekdayLabel(r.date) === day);
        const topEmotions = countEmotions(dayRecords).slice(0, 2);
        const badgesHtml = topEmotions.length
          ? topEmotions
              .map(
                (em) =>
                  `<span class="need-mood-chip" style="background:${escapeText(em.bg)}; color:${escapeText(em.color)};">${escapeText(em.ko)} <b>${em.count}</b></span>`
              )
              .join("")
          : `<span style="font-size:0.71rem; color:var(--muted);">기록 없음</span>`;
        return `
          <div class="analytics-mini-row">
            <div class="analytics-mini-key">${day}요일 <span class="analytics-sub-cnt">(${dayRecords.length})</span></div>
            <div class="analytics-mini-badges">${badgesHtml}</div>
          </div>
        `;
      })
      .join("");

    const timeSlotDisplayNames = {
      "아침 체크인": "아침",
      "오후 체크인": "오후",
      "저녁 돌아보기": "저녁",
      "감정 흔들릴 때": "흔들릴 때"
    };

    const timeSlotHtml = TIME_SLOTS.map((slot) => {
      const slotRecords = records.filter((r) => r.timeSlot === slot);
      const topEmotions = countEmotions(slotRecords).slice(0, 3);
      const badgesHtml = topEmotions.length
        ? topEmotions
            .map((em) => {
              const pct = slotRecords.length > 0 ? Math.round((em.count / slotRecords.length) * 100) : 0;
              return `<span class="need-mood-chip" style="background:${escapeText(em.bg)}; color:${escapeText(em.color)};">${escapeText(em.ko)} ${pct}%</span>`;
            })
            .join("")
        : `<span style="font-size:0.71rem; color:var(--muted);">기록 없음</span>`;

      return `
        <div class="analytics-mini-row">
          <div class="analytics-mini-key">${escapeText(timeSlotDisplayNames[slot] || slot)} <span class="analytics-sub-cnt">(${slotRecords.length})</span></div>
          <div class="analytics-mini-badges">${badgesHtml}</div>
        </div>
      `;
    }).join("");

    const emotionTabsHtml = overallStats
      .map((em) => {
        const isActive = em.ko === selectedEmotionForDetail;
        return `
          <button type="button"
            class="analytics-emotion-tab${isActive ? " active" : ""}"
            style="${isActive ? `background:${escapeText(em.bg)}; color:${escapeText(em.color)}; border-color:#0f172a;` : ""}"
            onclick="selectAnalyticsEmotion('${escapeText(em.ko)}')">
            ${escapeText(em.ko)} (${em.count})
          </button>
        `;
      })
      .join("");

    const filteredByEmotion = records.filter((r) => r.emotion && r.emotion.ko === selectedEmotionForDetail);
    const bodyStats = collectItemsFromField(filteredByEmotion, "bodySignals", "rNote");
    const regStats = collectItemsFromField(filteredByEmotion, "regStrategies", "regNote");

    return `
      <div class="modal-block">
        <div class="modal-block-title">1. 전체 자주 느끼는 감정 분포 (파이 차트)</div>
        <div class="analytics-pie-wrap">
          <div class="analytics-pie-chart" style="background:${pieBg};">
            <div class="analytics-pie-hole">
              <span class="analytics-pie-total">${total}건</span>
              <span class="analytics-pie-sub">전체 기록</span>
            </div>
          </div>
          <div class="analytics-legend-list">
            ${overallLegendHtml}
          </div>
        </div>
      </div>

      <div class="modal-block">
        <div class="modal-block-title">2. 시간대별 자주 느끼는 감정 (아침 · 오후 · 저녁)</div>
        <div class="analytics-stack-list">
          ${timeSlotHtml}
        </div>
      </div>

      <div class="modal-block">
        <div class="modal-block-title">3. 요일별 자주 느끼는 감정 분포</div>
        <div class="analytics-stack-list">
          ${weekdayCardsHtml}
        </div>
      </div>

      <div class="modal-block">
        <div class="modal-block-title">4. 감정별 자주 느끼는 신체증상 & 조절 방법 분포</div>
        <div class="analytics-emotion-tabs">
          ${emotionTabsHtml}
        </div>
        <div class="analytics-detail-split">
          <div class="analytics-detail-box">
            <div class="analytics-detail-heading">신체증상 분포 (R · 인식하기)</div>
            ${renderDistributionBars(bodyStats, filteredByEmotion.length, "#2563eb", "기록된 신체증상이 없습니다.")}
          </div>
          <div class="analytics-detail-box">
            <div class="analytics-detail-heading">조절 방법 분포 (R · 조절하기)</div>
            ${renderDistributionBars(regStats, filteredByEmotion.length, "#16a34a", "기록된 조절 방법이 없습니다.")}
          </div>
        </div>
      </div>
    `;
  }

  function renderNeedsTabHtml(records) {
    const { needList, categoryList, totalNeedSelections, recordsWithNeeds } = collectNeedsStats(records);

    if (totalNeedSelections === 0) {
      return `
        <div class="modal-block" style="text-align:center; padding:22px 14px;">
          <div style="font-size:0.88rem; font-weight:800; color:#0f172a; margin-bottom:6px;">아직 선택된 욕구 기록이 없습니다</div>
          <p class="modal-paragraph" style="color:var(--muted);">이해하기(U) 단계에서 욕구카드를 선택해 뱃지를 추가하고 기록을 저장하면 욕구 통계가 표시됩니다.</p>
        </div>
      `;
    }

    const needPieBg = buildPieGradientFromSegments(needList, totalNeedSelections);
    const needLegendHtml = needList
      .slice(0, 8)
      .map((item) => {
        const pct = Math.round((item.count / totalNeedSelections) * 100);
        return `
          <div class="analytics-legend-item">
            <span class="need-card-badge ${escapeText(item.badgeClass)}" style="min-height:26px; padding:3px 10px; font-size:0.74rem;">${escapeText(item.label)}</span>
            <span class="analytics-legend-count">${item.count}회 (${pct}%)</span>
          </div>
        `;
      })
      .join("");

    const allNeedsBadgesHtml = needList
      .map((item) => {
        const pct = Math.round((item.count / totalNeedSelections) * 100);
        return `
          <span class="need-card-badge ${escapeText(item.badgeClass)}" style="min-height:30px; padding:4px 10px; font-size:0.75rem; cursor:default;">
            ${escapeText(item.label)} · ${item.count}회 (${pct}%)
          </span>
        `;
      })
      .join("");

    const emotionsWithNeeds = countEmotions(
      records.filter((r) => Array.isArray(r.uNeeds) && r.uNeeds.length > 0)
    );

    if (
      emotionsWithNeeds.length > 0 &&
      (!selectedNeedEmotionFilter || !emotionsWithNeeds.some((e) => e.ko === selectedNeedEmotionFilter))
    ) {
      selectedNeedEmotionFilter = emotionsWithNeeds[0].ko;
    }

    const emotionFilterTabsHtml = emotionsWithNeeds
      .map((em) => {
        const isActive = em.ko === selectedNeedEmotionFilter;
        return `
          <button type="button"
            class="analytics-emotion-tab${isActive ? " active" : ""}"
            style="${isActive ? `background:${escapeText(em.bg)}; color:${escapeText(em.color)}; border-color:#0f172a;` : ""}"
            onclick="selectAnalyticsNeedEmotion('${escapeText(em.ko)}')">
            ${escapeText(em.ko)} (${em.count})
          </button>
        `;
      })
      .join("");

    const emotionFilteredRecords = records.filter(
      (r) => r.emotion && r.emotion.ko === selectedNeedEmotionFilter
    );
    const emotionNeedsMap = new Map();
    emotionFilteredRecords.forEach((r) => {
      if (!Array.isArray(r.uNeeds)) return;
      Array.from(new Set(r.uNeeds.map((n) => String(n || "").trim()).filter(Boolean))).forEach((n) => {
        emotionNeedsMap.set(n, (emotionNeedsMap.get(n) || 0) + 1);
      });
    });

    const emotionNeedsList = Array.from(emotionNeedsMap.entries())
      .map(([label, count]) => ({
        label,
        count,
        badgeClass: getNeedBadgeClass(label)
      }))
      .sort((a, b) => b.count - a.count);

    const emotionNeedsHtml = emotionNeedsList.length
      ? `<div class="needs-badge-grid">` +
          emotionNeedsList
            .map(
              (n) =>
                `<span class="need-card-badge ${escapeText(n.badgeClass)}" style="min-height:30px; padding:4px 10px; font-size:0.75rem; cursor:default;">${escapeText(n.label)} · ${n.count}회</span>`
            )
            .join("") +
        `</div>`
      : `<p style="font-size:0.75rem; color:var(--muted);">이 감정에 연결된 욕구 기록이 없습니다.</p>`;

    return `
      <div class="modal-block">
        <div class="modal-block-title">1. 자주 선택된 욕구 분포 (총 ${totalNeedSelections}회 · ${recordsWithNeeds}건 기록)</div>
        <div class="analytics-pie-wrap">
          <div class="analytics-pie-chart" style="background:${needPieBg};">
            <div class="analytics-pie-hole">
              <span class="analytics-pie-total">${needList.length}종</span>
              <span class="analytics-pie-sub">${totalNeedSelections}회 선택</span>
            </div>
          </div>
          <div class="analytics-legend-list">
            ${needLegendHtml}
          </div>
        </div>
      </div>

      <div class="modal-block">
        <div class="modal-block-title">2. 욕구 카테고리별 분포</div>
        <div class="analytics-detail-box">
          ${renderDistributionBars(categoryList, totalNeedSelections, "#16a34a", "카테고리 통계가 없습니다.")}
        </div>
      </div>

      <div class="modal-block">
        <div class="modal-block-title">3. 전체 욕구 뱃지 빈도</div>
        <div class="needs-badge-grid">
          ${allNeedsBadgesHtml}
        </div>
      </div>

      <div class="modal-block">
        <div class="modal-block-title">4. 감정별 연결된 욕구 분포</div>
        <div class="analytics-emotion-tabs">
          ${emotionFilterTabsHtml}
        </div>
        <div class="analytics-detail-box">
          ${emotionNeedsHtml}
        </div>
      </div>
    `;
  }

  function renderAnalyticsModalBody() {
    const bodyEl = document.getElementById("analyticsModalBody");
    const subEl = document.getElementById("analyticsModalSub");
    if (!bodyEl) return;

    const records = getSavedRecords();
    const total = records.length;
    if (subEl) {
      subEl.textContent =
        activeAnalyticsTab === "needs"
          ? `누적 기록 ${total}건 기반 욕구 빈도 · 카테고리 · 감정별 욕구 분포`
          : `누적 기록 ${total}건 분석 · 감정 · 요일 · 시간대 · 신체증상 · 조절 분석`;
    }

    const tabsHtml = `
      <div class="guide-tabs" style="margin-bottom:2px;">
        <button type="button" class="guide-tab-btn${activeAnalyticsTab === "ruler" ? " active" : ""}" onclick="switchAnalyticsTab('ruler')">감정·RULER 통계</button>
        <button type="button" class="guide-tab-btn${activeAnalyticsTab === "needs" ? " active" : ""}" onclick="switchAnalyticsTab('needs')">욕구 통계</button>
      </div>
    `;

    if (total === 0) {
      bodyEl.innerHTML = `
        ${tabsHtml}
        <div class="modal-block" style="text-align:center; padding:24px 14px;">
          <div style="font-size:0.9rem; font-weight:800; color:#0f172a; margin-bottom:6px;">아직 저장된 RULER 기록이 없습니다</div>
          <p class="modal-paragraph" style="color:var(--muted);">무드 미터에서 감정을 선택하고 RULER 기록을 저장하면 감정 및 욕구 통계가 자동으로 시각화됩니다.</p>
        </div>
      `;
      return;
    }

    const contentHtml =
      activeAnalyticsTab === "needs"
        ? renderNeedsTabHtml(records)
        : renderRulerTabHtml(records, total);

    bodyEl.innerHTML = `${tabsHtml}${contentHtml}`;
  }

  function buildAnalyticsModalDOM() {
    if (document.getElementById(MODAL_ID)) return;

    const backdrop = document.createElement("div");
    backdrop.className = "modal-backdrop";
    backdrop.id = MODAL_ID;
    backdrop.addEventListener("click", (e) => {
      if (e.target.id === MODAL_ID) {
        window.closeAnalyticsModal();
      }
    });

    backdrop.innerHTML = `
      <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="analyticsModalTitle">
        <div class="modal-header">
          <div>
            <div class="modal-emotion-title" id="analyticsModalTitle">감정 & RULER 분포 통계</div>
            <div class="modal-emotion-sub" id="analyticsModalSub">저장된 기록 기반 감정 · 요일 · 시간대 · 신체증상 · 조절 · 욕구 분석</div>
          </div>
          <button type="button" class="modal-close-btn" onclick="closeAnalyticsModal()" aria-label="닫기">✕</button>
        </div>
        <div class="modal-body" id="analyticsModalBody"></div>
        <div class="modal-footer">
          <button type="button" class="primary" onclick="closeAnalyticsModal()">닫기</button>
        </div>
      </div>
    `;

    document.body.appendChild(backdrop);
  }

  window.switchAnalyticsTab = function (tabKey) {
    activeAnalyticsTab = tabKey === "needs" ? "needs" : "ruler";
    renderAnalyticsModalBody();
  };

  window.selectAnalyticsEmotion = function (emotionKo) {
    selectedEmotionForDetail = emotionKo;
    renderAnalyticsModalBody();
  };

  window.selectAnalyticsNeedEmotion = function (emotionKo) {
    selectedNeedEmotionFilter = emotionKo;
    renderAnalyticsModalBody();
  };

  window.openAnalyticsModal = function () {
    buildAnalyticsModalDOM();
    renderAnalyticsModalBody();
    const modal = document.getElementById(MODAL_ID);
    if (modal) {
      modal.classList.add("open");
      const body = modal.querySelector(".modal-body");
      if (body) body.scrollTop = 0;
    }
    syncBodyLock();
  };

  window.closeAnalyticsModal = function () {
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
        window.closeAnalyticsModal();
      }
    }
  });
})();