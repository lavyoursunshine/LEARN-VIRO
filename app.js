(function () {
  const STORAGE_KEY = 'detektif_veteriner_progress_v1';

  const DEFAULT_STATE = {
    score: 0,
    streak: 0,
    maxStreak: 0,
    unlockAll: false,
    // stageResults[stageId] = { answers: [true/false/null x4], bestScore: number }
    stageResults: {}
  };

  let state = loadState();
  let activeStageId = 1;
  let activeQIndex = 0;
  let currentStageAnswers = [null, null, null, null];
  let currentStagePoints = 0;
  let currentShuffledOptions = [];
  let activePocketTab = 'overview';

  // DOM helpers
  const $ = (id) => document.getElementById(id);

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        stageResults: parsed.stageResults || {}
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }

  // Cute Chibi Pink Veterinary Detective SVG
  function renderDetectiveSVG(mood = 'neutral') {
    const isHappy = mood === 'happy' || mood === 'proud';
    const isOops = mood === 'oops';

    const eyesMarkup = isHappy
      ? `
        <path d="M77 95 Q84 87 91 95" fill="none" stroke="#2d1f35" stroke-width="3.6" stroke-linecap="round"/>
        <path d="M109 95 Q116 87 123 95" fill="none" stroke="#2d1f35" stroke-width="3.6" stroke-linecap="round"/>
      `
      : isOops
      ? `
        <path d="M78 90 L89 97 M89 90 L78 97" stroke="#2d1f35" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M111 90 L122 97 M122 90 L111 97" stroke="#2d1f35" stroke-width="3.2" stroke-linecap="round"/>
      `
      : `
        <ellipse cx="84" cy="94" rx="6.2" ry="7.4" fill="#2d1f35"/>
        <ellipse cx="116" cy="94" rx="6.2" ry="7.4" fill="#2d1f35"/>
        <circle cx="86.2" cy="91.4" r="2.2" fill="#ffffff"/>
        <circle cx="118.2" cy="91.4" r="2.2" fill="#ffffff"/>
        <circle cx="82.5" cy="96.5" r="1.1" fill="#ffffff"/>
        <circle cx="114.5" cy="96.5" r="1.1" fill="#ffffff"/>
      `;

    const mouthMarkup = isHappy
      ? `<path d="M92 106 Q100 115 108 106" fill="#f0719b" stroke="#2d1f35" stroke-width="2.4" stroke-linecap="round"/>`
      : isOops
      ? `<ellipse cx="100" cy="109" rx="4.2" ry="4.8" fill="#f0719b" stroke="#2d1f35" stroke-width="2.3"/>`
      : `<path d="M94 107 Q100 112 106 107" fill="none" stroke="#2d1f35" stroke-width="2.5" stroke-linecap="round"/>`;

    const badgeStar = mood === 'proud'
      ? `<g transform="translate(148,30)">
           <circle cx="0" cy="0" r="14" fill="#fff3b0" stroke="#e2b43b" stroke-width="2"/>
           <text x="0" y="5" text-anchor="middle" font-size="15">⭐</text>
         </g>`
      : '';

    return `
      <svg viewBox="0 0 200 200" width="100%" height="100%" role="img" aria-label="Dr. Pipi Detektif Veteriner Chibi">
        <!-- Back Hair -->
        <path d="M52 84 C46 116, 56 138, 72 140 L128 140 C144 138, 154 116, 148 84 Z" fill="#5b3b52"/>
        <!-- Body / Pink Detective Coat -->
        <path d="M62 135 C62 124, 138 124, 138 135 L148 188 L52 188 Z" fill="#f59ab9" stroke="#b93d6d" stroke-width="2.5"/>
        <!-- Cream Inner Shirt & Collar -->
        <path d="M84 128 L100 162 L116 128 Z" fill="#fffdf7" stroke="#b93d6d" stroke-width="2"/>
        <path d="M74 129 L88 148 L96 131 Z" fill="#fde2ec" stroke="#b93d6d" stroke-width="2"/>
        <path d="M126 129 L112 148 L104 131 Z" fill="#fde2ec" stroke="#b93d6d" stroke-width="2"/>
        <!-- Coat Buttons -->
        <circle cx="91" cy="164" r="3" fill="#fff6cf" stroke="#b93d6d" stroke-width="1.5"/>
        <circle cx="109" cy="164" r="3" fill="#fff6cf" stroke="#b93d6d" stroke-width="1.5"/>
        <circle cx="91" cy="177" r="3" fill="#fff6cf" stroke="#b93d6d" stroke-width="1.5"/>
        <circle cx="109" cy="177" r="3" fill="#fff6cf" stroke="#b93d6d" stroke-width="1.5"/>

        <!-- Stethoscope around neck -->
        <path d="M78 129 C74 156, 86 168, 100 168 C114 168, 126 156, 122 129" fill="none" stroke="#4f6d8a" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M100 168 L100 177" fill="none" stroke="#4f6d8a" stroke-width="4" stroke-linecap="round"/>
        <circle cx="100" cy="179" r="7.5" fill="#d9ecfb" stroke="#4f6d8a" stroke-width="2.5"/>
        <circle cx="100" cy="179" r="3.2" fill="#9bc7ef"/>

        <!-- Chibi Head -->
        <ellipse cx="100" cy="92" rx="40" ry="36" fill="#ffe7da" stroke="#5b3b52" stroke-width="2.5"/>
        <!-- Hair Bangs -->
        <path d="M60 85 C62 58, 138 58, 140 85 C132 72, 118 68, 108 77 C102 68, 92 68, 84 77 C74 69, 66 74, 60 85 Z" fill="#5b3b52"/>
        <!-- Blush -->
        <ellipse cx="73" cy="102" rx="7" ry="4" fill="#f79dbb" opacity="0.72"/>
        <ellipse cx="127" cy="102" rx="7" ry="4" fill="#f79dbb" opacity="0.72"/>
        <!-- Eyes & Mouth -->
        ${eyesMarkup}
        ${mouthMarkup}

        <!-- Pink Detective Hat (Deerstalker/Beret) -->
        <ellipse cx="100" cy="61" rx="46" ry="11" fill="#df5b8c" stroke="#9e2f5b" stroke-width="2.4"/>
        <path d="M64 60 C66 30, 134 30, 136 60 Z" fill="#f8a7c4" stroke="#9e2f5b" stroke-width="2.4"/>
        <path d="M66 56 Q100 62 134 56" fill="none" stroke="#fff6cf" stroke-width="5"/>
        <!-- Cute Paw Emblem on Hat -->
        <circle cx="100" cy="43" r="9.5" fill="#fffdf7" stroke="#9e2f5b" stroke-width="1.8"/>
        <circle cx="100" cy="45" r="3.2" fill="#df5b8c"/>
        <circle cx="95.5" cy="40.5" r="1.5" fill="#df5b8c"/>
        <circle cx="100" cy="39" r="1.5" fill="#df5b8c"/>
        <circle cx="104.5" cy="40.5" r="1.5" fill="#df5b8c"/>

        <!-- Hand & Magnifying Glass -->
        <circle cx="144" cy="152" r="9" fill="#ffe7da" stroke="#5b3b52" stroke-width="2.2"/>
        <line x1="145" y1="145" x2="156" y2="128" stroke="#9e2f5b" stroke-width="5.5" stroke-linecap="round"/>
        <circle cx="163" cy="116" r="17" fill="#e2f1fd" fill-opacity="0.82" stroke="#df5b8c" stroke-width="4.2"/>
        <path d="M155 110 Q161 104 169 108" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/>

        <!-- Left Hand waving/clipboard -->
        <circle cx="56" cy="152" r="9" fill="#ffe7da" stroke="#5b3b52" stroke-width="2.2"/>
        ${badgeStar}
      </svg>
    `;
  }

  // Utilities
  function shuffleWithIndex(options, correctIdx) {
    const items = options.map((text, idx) => ({ text, isCorrect: idx === correctIdx }));
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  }

  function countCompletedStages() {
    return window.STAGES.filter((st) => {
      const res = state.stageResults[st.id];
      return res && Array.isArray(res.answers) && res.answers.every((x) => x !== null);
    }).length;
  }

  function isStageUnlocked(stageId) {
    if (state.unlockAll || stageId === 1) return true;
    const prev = state.stageResults[stageId - 1];
    return Boolean(prev && Array.isArray(prev.answers) && prev.answers.every((x) => x !== null));
  }

  function getNextPlayableStageId() {
    for (const st of window.STAGES) {
      const res = state.stageResults[st.id];
      if (!res || !res.answers || res.answers.some((x) => x === null)) {
        return st.id;
      }
    }
    return 1;
  }

  function updateHUD() {
    $('hud-score').textContent = state.score.toLocaleString('id-ID');
    $('hud-stages').textContent = `${countCompletedStages()}/8`;
    $('hud-streak').textContent = state.streak;
    $('toggle-unlock-all').checked = Boolean(state.unlockAll);
  }

  function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach((el) => el.classList.remove('active'));
    $(screenId).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // HOME SCREEN
  function renderHome() {
    updateHUD();
    $('hero-svg-slot').innerHTML = renderDetectiveSVG('happy');

    const grid = $('stage-grid');
    grid.innerHTML = '';

    window.STAGES.forEach((stage) => {
      const unlocked = isStageUnlocked(stage.id);
      const saved = state.stageResults[stage.id];
      const isDone = Boolean(saved && saved.answers && saved.answers.every((x) => x !== null));

      const card = document.createElement('article');
      card.className = `stage-card ${!unlocked ? 'locked' : ''} ${isDone ? 'completed' : ''}`;

      const statusBadge = isDone
        ? `<span class="stage-status-pill status-done">✓ Selesai</span>`
        : unlocked
        ? `<span class="stage-status-pill status-open">Siap Diselidiki</span>`
        : `<span class="stage-status-pill status-lock">🔒 Terkunci</span>`;

      const dotsHtml = window.TIERS.map((t, i) => {
        const val = saved && saved.answers ? saved.answers[i] : null;
        const cls = val === true ? 'ok' : val === false ? 'miss' : '';
        const icon = val === true ? '✓' : val === false ? '✕' : '•';
        return `<div class="mini-tier-dot ${cls}" title="${t.label}">${t.label.slice(0, 3)} ${icon}</div>`;
      }).join('');

      card.innerHTML = `
        <div>
          <div class="stage-card-top">
            <span class="stage-chip">Stage ${stage.id}</span>
            ${statusBadge}
          </div>
          <h3>${stage.shortTitle}</h3>
          <p class="stage-card-desc">${stage.summaryDesc}</p>
        </div>
        <div>
          <div class="stage-tier-dots">${dotsHtml}</div>
          <button class="stage-card-btn" type="button" ${!unlocked ? 'disabled' : ''}>
            ${!unlocked ? 'Selesaikan Stage Sebelumnya' : isDone ? 'Investigasi Ulang' : 'Buka Berkas Kasus →'}
          </button>
        </div>
      `;

      const btn = card.querySelector('.stage-card-btn');
      if (unlocked) {
        btn.addEventListener('click', () => startStage(stage.id));
      }
      grid.appendChild(card);
    });
  }

  // PLAY SCREEN
  function startStage(stageId) {
    activeStageId = stageId;
    activeQIndex = 0;
    currentStageAnswers = [null, null, null, null];
    currentStagePoints = 0;

    const stage = window.STAGES.find((s) => s.id === stageId);
    if (!stage) return;

    $('play-stage-num').textContent = `Stage ${stage.id}`;
    $('play-stage-title').textContent = stage.shortTitle;
    $('dossier-species').textContent = stage.species;
    $('dossier-case-name').textContent = stage.dossier.caseName;
    $('clue-field').textContent = stage.dossier.field;
    $('clue-clinical').textContent = stage.dossier.clinical;
    $('clue-lab').textContent = stage.dossier.lab;

    showScreen('screen-play');
    renderQuestion();
  }

  function renderStepper() {
    const stepper = $('tier-stepper');
    stepper.innerHTML = '';
    window.TIERS.forEach((tier, idx) => {
      const span = document.createElement('span');
      const ans = currentStageAnswers[idx];
      let cls = 'step-pill';
      if (idx === activeQIndex) cls += ' active';
      if (ans === true) cls += ' done-ok';
      if (ans === false) cls += ' done-miss';
      span.className = cls;
      span.textContent = `${idx + 1}. ${tier.label}`;
      stepper.appendChild(span);
    });
  }

  function setCompanion(mood, moodLabel, text) {
    $('play-svg-slot').innerHTML = renderDetectiveSVG(mood);
    $('companion-mood-tag').textContent = moodLabel;
    $('companion-text').textContent = text;
  }

  function renderQuestion() {
    const stage = window.STAGES.find((s) => s.id === activeStageId);
    const q = stage.questions[activeQIndex];
    const tierInfo = window.TIERS[activeQIndex];

    renderStepper();

    const badge = $('q-tier-badge');
    badge.className = `tier-badge ${tierInfo.badgeClass}`;
    badge.textContent = `Tingkat ${tierInfo.label}`;

    $('q-step-focus').textContent = q.stepFocus;
    $('q-points-tag').textContent = `+${tierInfo.points} pts`;
    $('q-prompt').textContent = q.prompt;

    $('feedback-panel').classList.add('hidden');
    setCompanion(
      'neutral',
      `Analisis ${tierInfo.label}`,
      `Kita di tahap ${tierInfo.label} (${tierInfo.focus}). Baca petunjuk di berkas kasus sebelah kiri atau intip Buku Saku jika butuh tabel pembanding!`
    );

    currentShuffledOptions = shuffleWithIndex(q.options, q.correct);
    const list = $('options-list');
    list.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];

    currentShuffledOptions.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.innerHTML = `
        <span class="option-letter">${letters[idx]}</span>
        <span>${opt.text}</span>
      `;
      btn.addEventListener('click', () => handleSelectOption(idx));
      list.appendChild(btn);
    });
  }

  function handleSelectOption(selectedIdx) {
    const stage = window.STAGES.find((s) => s.id === activeStageId);
    const q = stage.questions[activeQIndex];
    const tierInfo = window.TIERS[activeQIndex];
    const chosen = currentShuffledOptions[selectedIdx];
    const isCorrect = chosen.isCorrect;

    currentStageAnswers[activeQIndex] = isCorrect;

    const buttons = Array.from($('options-list').querySelectorAll('.option-btn'));
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (currentShuffledOptions[idx].isCorrect) {
        btn.classList.add('correct');
      } else if (idx === selectedIdx && !isCorrect) {
        btn.classList.add('wrong');
      }
    });

    if (isCorrect) {
      state.streak += 1;
      if (state.streak > state.maxStreak) state.maxStreak = state.streak;
      const bonus = state.streak > 1 ? Math.min((state.streak - 1) * 15, 60) : 0;
      const earned = tierInfo.points + bonus;
      currentStagePoints += earned;
      state.score += earned;
      setCompanion(
        'happy',
        'Brilian! ✓',
        bonus > 0
          ? `Tepat sekali! Kamu mendapat +${tierInfo.points} poin (+${bonus} bonus streak)! Simak pembahasan lengkapnya ya.`
          : `Analisis yang tajam! Kamu mendapat +${tierInfo.points} poin. Mari kita catat bukti ilmiahnya.`
      );
    } else {
      state.streak = 0;
      setCompanion(
        'oops',
        'Kurang Tepat',
        'Tidak apa-apa, detektif hebat belajar dari setiap petunjuk! Perhatikan poin penting pada pembahasan agar kasus berikutnya akurat.'
      );
    }

    updateHUD();
    renderStepper();

    const fbBadge = $('feedback-badge');
    fbBadge.className = `feedback-badge ${isCorrect ? 'ok' : 'err'}`;
    fbBadge.textContent = isCorrect ? '✓ Keputusan Tepat!' : '✕ Perlu Koreksi';
    $('feedback-title').textContent = isCorrect ? 'Bukti Terkonfirmasi Lab' : 'Koreksi Investigasi';
    $('feedback-explanation').textContent = q.explanation;
    $('feedback-keyfact').innerHTML = `<strong>📌 Catatan Penting Detektif:</strong> ${q.keyFact}`;

    const nextBtn = $('btn-next-step');
    nextBtn.textContent = activeQIndex < 3 ? 'Lanjut ke Tingkat Berikutnya →' : 'Selesaikan Kasus Ini ✓';

    $('feedback-panel').classList.remove('hidden');
  }

  function advanceStep() {
    if (activeQIndex < 3) {
      activeQIndex += 1;
      renderQuestion();
      return;
    }

    // Save stage results (keep best per-tier correctness & best score if replaying)
    const prev = state.stageResults[activeStageId];
    if (!prev) {
      state.stageResults[activeStageId] = {
        answers: [...currentStageAnswers],
        bestScore: currentStagePoints
      };
    } else {
      state.stageResults[activeStageId] = {
        answers: currentStageAnswers.map((ans, i) => Boolean(ans || (prev.answers && prev.answers[i]))),
        bestScore: Math.max(prev.bestScore || 0, currentStagePoints)
      };
    }
    saveState();
    renderStageSummary();
  }

  // STAGE SUMMARY SCREEN
  function renderStageSummary() {
    updateHUD();
    const stage = window.STAGES.find((s) => s.id === activeStageId);
    const correctCount = currentStageAnswers.filter(Boolean).length;

    $('summary-svg-slot').innerHTML = renderDetectiveSVG(correctCount >= 3 ? 'proud' : 'happy');
    $('summary-stage-pill').textContent = `Stage ${stage.id} • ${stage.shortTitle}`;
    $('summary-title').textContent = stage.title;
    $('summary-subtitle').textContent = `Skor sesi: +${currentStagePoints} poin • ${correctCount} dari 4 tingkat kesulitan terjawab benar.`;
    $('summary-stamp').textContent = correctCount === 4 ? 'SEMPURNA 4/4!' : correctCount >= 2 ? 'KASUS TERPECAHKAN' : 'PERLU REVIEW LAB';

    const grid = $('summary-tier-grid');
    grid.innerHTML = '';
    window.TIERS.forEach((t, idx) => {
      const ok = currentStageAnswers[idx];
      const box = document.createElement('div');
      box.className = `summary-tier-box ${ok ? 'ok' : 'miss'}`;
      box.innerHTML = `
        <span class="tier-badge ${t.badgeClass}">${t.label}</span>
        <strong>${ok ? '✓ Terpecahkan' : '✕ Meleset'}</strong>
      `;
      grid.appendChild(box);
    });

    const ul = $('summary-takeaways');
    ul.innerHTML = stage.takeaways.map((item) => `<li>${item}</li>`).join('');

    const nextBtn = $('btn-summary-next');
    if (activeStageId < window.STAGES.length) {
      nextBtn.textContent = `Lanjut ke Stage ${activeStageId + 1} →`;
    } else {
      nextBtn.textContent = 'Lihat Rapor & Gelar Kelulusan 🎓';
    }

    showScreen('screen-stage-summary');
  }

  // GRADUATION / CERTIFICATE SCREEN
  function renderGraduation() {
    updateHUD();
    const completed = countCompletedStages();
    let totalCorrect = 0;
    const tierCorrect = [0, 0, 0, 0];

    window.STAGES.forEach((st) => {
      const res = state.stageResults[st.id];
      if (res && Array.isArray(res.answers)) {
        res.answers.forEach((ans, idx) => {
          if (ans === true) {
            totalCorrect += 1;
            tierCorrect[idx] += 1;
          }
        });
      }
    });

    const totalQuestions = window.STAGES.length * 4;
    const accuracy = Math.round((totalCorrect / totalQuestions) * 100);

    let rankTitle = 'Asisten Peneliti Mini-Lab';
    let rankDesc = 'Terus kumpulkan bukti kasus! Buka Buku Saku Detektif untuk mengulang materi di 4 tingkat kesulitan.';

    if (completed === 8 && accuracy >= 90) {
      rankTitle = 'Grand Master Detektif Veteriner (Profesor One Health)';
      rankDesc = 'Luar biasa! Kamu menguasai seluruh 8 penyakit dari tingkat Pemula hingga Master dengan presisi tinggi.';
    } else if (accuracy >= 75) {
      rankTitle = 'Inspektur Kepala Virologi & Prion';
      rankDesc = 'Hebat! Analisis diagnostik, uji laboratorium, dan protokol biosafety-mu sudah sangat matang.';
    } else if (accuracy >= 50) {
      rankTitle = 'Detektif Madya Lapangan Veteriner';
      rankDesc = 'Bagus! Sebagian besar wabah sudah kamu petakan—tingkatkan akurasi di tahap Mahir dan Master.';
    }

    $('cert-svg-slot').innerHTML = renderDetectiveSVG(accuracy >= 75 ? 'proud' : 'happy');
    $('cert-rank-title').textContent = rankTitle;
    $('cert-rank-desc').textContent = rankDesc;
    $('cert-score').textContent = state.score.toLocaleString('id-ID');
    $('cert-accuracy').textContent = `${accuracy}% (${totalCorrect}/32)`;
    $('cert-stages-done').textContent = `${completed} / 8`;

    const tierBars = $('cert-tier-bars');
    tierBars.innerHTML = '';
    window.TIERS.forEach((t, idx) => {
      const pct = Math.round((tierCorrect[idx] / 8) * 100);
      const card = document.createElement('div');
      card.className = 'tier-bar-card';
      card.innerHTML = `
        <span class="tier-badge ${t.badgeClass}">${t.label}</span>
        <div class="tier-bar-track"><div class="tier-bar-fill" style="width:${pct}%"></div></div>
        <small><strong>${tierCorrect[idx]}/8</strong> materi dikuasai (${pct}%)</small>
      `;
      tierBars.appendChild(card);
    });

    const stageList = $('cert-stage-list');
    stageList.innerHTML = '';
    window.STAGES.forEach((st) => {
      const res = state.stageResults[st.id];
      const ok = res && res.answers ? res.answers.filter(Boolean).length : 0;
      const row = document.createElement('div');
      row.className = 'cert-stage-row';
      row.innerHTML = `
        <span>${st.id}. ${st.shortTitle}</span>
        <span>${ok}/4 ✓</span>
      `;
      stageList.appendChild(row);
    });

    showScreen('screen-graduation');
  }

  // BUKU SAKU DETEKTIF MODAL
  function openPocketbook(tabName = activePocketTab) {
    activePocketTab = tabName;
    document.querySelectorAll('.pocket-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === activePocketTab);
    });
    renderPocketbookContent();
    $('pocketbook-modal').classList.remove('hidden');
  }

  function closePocketbook() {
    $('pocketbook-modal').classList.add('hidden');
  }

  function renderPocketbookContent() {
    const query = ($('pocket-search').value || '').trim().toLowerCase();
    const container = $('pocketbook-content');
    const data = window.POCKETBOOK_DATA;

    if (activePocketTab === 'overview') {
      const rows = data.overview.filter((r) =>
        Object.values(r).some((v) => v.toLowerCase().includes(query))
      );
      container.innerHTML = `
        <div class="pocket-note">
          <strong>Ringkasan Perbandingan 8 Topik Utama:</strong> Bandingkan famili, genom/lokasi replikasi, status zoonosis, vektor/rute, gejala kunci, hingga uji konfirmasi lab.
        </div>
        <div class="table-scroll">
          <table class="pocket-table">
            <thead>
              <tr>
                <th>Penyakit</th>
                <th>Famili / Genus</th>
                <th>Genom &amp; Replikasi</th>
                <th>Inang &amp; Zoonosis</th>
                <th>Rute / Vektor / Patogenesis</th>
                <th>Gejala / Lesi Khas</th>
                <th>Uji Konfirmasi Utama</th>
              </tr>
            </thead>
            <tbody>
              ${rows.length
                ? rows
                    .map(
                      (r) => `
                <tr>
                  <td><strong>${r.penyakit}</strong></td>
                  <td>${r.famili}</td>
                  <td>${r.genom}</td>
                  <td>${r.inang}</td>
                  <td>${r.ruteVektor}</td>
                  <td>${r.gejalaKhas}</td>
                  <td>${r.ujiUtama}</td>
                </tr>`
                    )
                    .join('')
                : `<tr><td colspan="7">Tidak ada data yang cocok dengan pencarian "${query}".</td></tr>`}
            </tbody>
          </table>
        </div>
      `;
    } else if (activePocketTab === 'diagnostics') {
      const cards = data.diagnostics.filter(
        (c) =>
          c.title.toLowerCase().includes(query) ||
          c.items.some((it) => it.toLowerCase().includes(query))
      );
      container.innerHTML = `
        <div class="pocket-note">
          <strong>Panduan Mini-Lab:</strong> Perhatikan aturan preparasi sampel (4°C vs formalin terpisah, pengenceran semen 10x FBS, ice pack ≤48 jam vs dry ice), interpretasi 4 kuadran ELISA BVDV, serta keterbatasan tes!
        </div>
        <div class="pocket-grid-cards">
          ${cards
            .map(
              (c) => `
            <div class="pocket-mini-card">
              <h4>${c.title}</h4>
              <ul>${c.items.map((it) => `<li>${it}</li>`).join('')}</ul>
            </div>`
            )
            .join('')}
        </div>
      `;
    } else if (activePocketTab === 'ddx') {
      const sections = data.ddx.filter(
        (sec) =>
          sec.title.toLowerCase().includes(query) ||
          sec.rows.some((row) => row.some((cell) => cell.toLowerCase().includes(query)))
      );
      container.innerHTML = sections
        .map(
          (sec) => `
        <h4 style="margin: 0.5rem 0;">${sec.title}</h4>
        <div class="table-scroll">
          <table class="pocket-table">
            <thead>
              <tr>
                <th>Penyakit</th>
                <th>Inang / Agen / Usia</th>
                <th>Ciri Kultur / Klinis</th>
                <th>Pembeda Kunci (DDx)</th>
              </tr>
            </thead>
            <tbody>
              ${sec.rows
                .map(
                  (row) => `
                <tr>
                  <td><strong>${row[0]}</strong></td>
                  <td>${row[1]}</td>
                  <td>${row[2]}</td>
                  <td>${row[3]}</td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>`
        )
        .join('');
    } else if (activePocketTab === 'situasi') {
      const outbreaks = data.situasi.outbreaks.filter((o) =>
        Object.values(o).some((v) => v.toLowerCase().includes(query))
      );
      const prions = data.situasi.prionInactivation.filter((p) =>
        Object.values(p).some((v) => v.toLowerCase().includes(query))
      );
      container.innerHTML = `
        <h4 style="margin-bottom:0.5rem;">🌏 Kejadian Emerging &amp; Re-Emerging (2025–2026)</h4>
        <div class="table-scroll">
          <table class="pocket-table">
            <thead>
              <tr>
                <th>Tanggal</th>
                <th>Wilayah</th>
                <th>Penyakit</th>
                <th>Keterangan Epidemiologis</th>
              </tr>
            </thead>
            <tbody>
              ${outbreaks
                .map(
                  (o) => `
                <tr>
                  <td><strong>${o.tanggal}</strong></td>
                  <td>${o.wilayah}</td>
                  <td><span class="stage-chip">${o.penyakit}</span></td>
                  <td>${o.info}</td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
        <h4 style="margin: 0.75rem 0 0.5rem;">☣️ Tabel 32.2: Efek Perlakuan Fisik &amp; Kimia terhadap Infektivitas Prion</h4>
        <div class="table-scroll">
          <table class="pocket-table">
            <thead>
              <tr>
                <th>Perlakuan</th>
                <th>Pengurangan Infektivitas</th>
              </tr>
            </thead>
            <tbody>
              ${prions
                .map(
                  (p) => `
                <tr>
                  <td><strong>${p.perlakuan}</strong></td>
                  <td>${p.reduksi}</td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      `;
    }
  }

  // EVENT BINDINGS
  function bindEvents() {
    $('btn-home').addEventListener('click', () => {
      renderHome();
      showScreen('screen-home');
    });

    $('btn-back-map').addEventListener('click', () => {
      renderHome();
      showScreen('screen-home');
    });

    $('btn-start-next').addEventListener('click', () => {
      startStage(getNextPlayableStageId());
    });

    $('btn-next-step').addEventListener('click', advanceStep);

    $('btn-summary-home').addEventListener('click', () => {
      renderHome();
      showScreen('screen-home');
    });

    $('btn-summary-retry').addEventListener('click', () => startStage(activeStageId));

    $('btn-summary-next').addEventListener('click', () => {
      if (activeStageId < window.STAGES.length) {
        startStage(activeStageId + 1);
      } else {
        renderGraduation();
      }
    });

    $('btn-view-cert').addEventListener('click', renderGraduation);
    $('btn-cert-home').addEventListener('click', () => {
      renderHome();
      showScreen('screen-home');
    });
    $('btn-cert-book').addEventListener('click', () => openPocketbook('overview'));

    $('toggle-unlock-all').addEventListener('change', (e) => {
      state.unlockAll = e.target.checked;
      saveState();
      renderHome();
    });

    $('btn-reset-progress').addEventListener('click', () => {
      if (confirm('Reset seluruh skor, streak, dan progres 8 stage?')) {
        state = structuredClone(DEFAULT_STATE);
        saveState();
        renderHome();
      }
    });

    // Pocketbook Modal
    $('btn-pocketbook').addEventListener('click', () => openPocketbook(activePocketTab));
    $('btn-open-book-hero').addEventListener('click', () => openPocketbook('overview'));
    $('btn-close-pocketbook').addEventListener('click', closePocketbook);
    $('pocketbook-modal').addEventListener('click', (e) => {
      if (e.target === $('pocketbook-modal')) closePocketbook();
    });

    document.querySelectorAll('.pocket-tab').forEach((tab) => {
      tab.addEventListener('click', () => openPocketbook(tab.dataset.tab));
    });
    $('pocket-search').addEventListener('input', renderPocketbookContent);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !$('pocketbook-modal').classList.contains('hidden')) {
        closePocketbook();
      }
    });
  }

  // INIT
  bindEvents();
  renderHome();
})();
