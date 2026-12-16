(() => {
  "use strict";

  // =========================================================
  // 1. CARD DEFINITIONS (4 Beginner Computer Components)
  // =========================================================
  const CARD_TYPES = [
    {
      id: "cpu",
      name: "CPU",
      fullName: "Processor",
      colorName: "Red",
      textClass: "q-cpu",
      bgGradient: "linear-gradient(135deg, #f45252 0%, #f45252 50%, #df3a3a 50%, #df3a3a 100%)",
      svg: `
        <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" class="card-icon">
          <!-- Pins -->
          <g stroke="#1e1b24" stroke-width="3.6" stroke-linecap="round">
            <line x1="20" y1="7" x2="20" y2="15"/><line x1="32" y1="7" x2="32" y2="15"/><line x1="44" y1="7" x2="44" y2="15"/>
            <line x1="20" y1="49" x2="20" y2="57"/><line x1="32" y1="49" x2="32" y2="57"/><line x1="44" y1="49" x2="44" y2="57"/>
            <line x1="7" y1="20" x2="15" y2="20"/><line x1="7" y1="32" x2="15" y2="32"/><line x1="7" y1="44" x2="15" y2="44"/>
            <line x1="49" y1="20" x2="57" y2="20"/><line x1="49" y1="32" x2="57" y2="32"/><line x1="49" y1="44" x2="57" y2="44"/>
          </g>
          <!-- Outer chip -->
          <rect x="14" y="14" width="36" height="36" rx="6" fill="#1e1b24"/>
          <!-- Inner die -->
          <rect x="22" y="22" width="20" height="20" rx="3" fill="#ffffff"/>
          <rect x="27" y="27" width="10" height="10" rx="1.5" fill="#f45252"/>
        </svg>
      `
    },
    {
      id: "ram",
      name: "RAM",
      fullName: "Memory",
      colorName: "Blue",
      textClass: "q-ram",
      bgGradient: "linear-gradient(135deg, #3b93f3 0%, #3b93f3 50%, #2577d6 50%, #2577d6 100%)",
      svg: `
        <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" class="card-icon">
          <!-- PCB Stick -->
          <rect x="6" y="18" width="52" height="24" rx="4" fill="#1e1b24"/>
          <!-- Memory Chips -->
          <rect x="11" y="23" width="9" height="12" rx="1.5" fill="#ffffff"/>
          <rect x="23" y="23" width="9" height="12" rx="1.5" fill="#ffffff"/>
          <rect x="35" y="23" width="9" height="12" rx="1.5" fill="#ffffff"/>
          <rect x="47" y="23" width="6" height="12" rx="1.5" fill="#93c5fd"/>
          <!-- Bottom Gold Connector Pins -->
          <rect x="10" y="42" width="18" height="5" rx="1" fill="#fde047"/>
          <rect x="34" y="42" width="20" height="5" rx="1" fill="#fde047"/>
          <!-- Notch -->
          <circle cx="31" cy="42" r="2.2" fill="#2577d6"/>
        </svg>
      `
    },
    {
      id: "ssd",
      name: "SSD",
      fullName: "Storage",
      colorName: "Green",
      textClass: "q-ssd",
      bgGradient: "linear-gradient(135deg, #20bf96 0%, #20bf96 50%, #13a37e 50%, #13a37e 100%)",
      svg: `
        <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" class="card-icon">
          <!-- Drive Body -->
          <rect x="13" y="8" width="38" height="48" rx="6" fill="#1e1b24"/>
          <!-- Label Area -->
          <rect x="19" y="14" width="26" height="24" rx="3" fill="#ffffff"/>
          <!-- Speed Bolt / Bars -->
          <rect x="23" y="19" width="18" height="4" rx="2" fill="#13a37e"/>
          <rect x="23" y="26" width="12" height="4" rx="2" fill="#1e1b24"/>
          <!-- Connector Ports -->
          <rect x="20" y="45" width="14" height="5" rx="1.5" fill="#fde047"/>
          <rect x="38" y="45" width="6" height="5" rx="1.5" fill="#94a3b8"/>
        </svg>
      `
    },
    {
      id: "gpu",
      name: "GPU",
      fullName: "Graphics",
      colorName: "Yellow",
      textClass: "q-gpu",
      bgGradient: "linear-gradient(135deg, #f7b731 0%, #f7b731 50%, #e19d17 50%, #e19d17 100%)",
      svg: `
        <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" class="card-icon">
          <!-- Bracket -->
          <rect x="6" y="15" width="5" height="34" rx="2" fill="#1e1b24"/>
          <!-- Main Shroud -->
          <rect x="11" y="17" width="47" height="28" rx="5" fill="#1e1b24"/>
          <!-- Left Fan -->
          <circle cx="24" cy="31" r="9.5" fill="#ffffff"/>
          <circle cx="24" cy="31" r="3.5" fill="#1e1b24"/>
          <path d="M24 22.5V27.5M24 34.5V39.5M15.5 31H20.5M27.5 31H32.5" stroke="#1e1b24" stroke-width="2.2" stroke-linecap="round"/>
          <!-- Right Fan -->
          <circle cx="45" cy="31" r="9.5" fill="#ffffff"/>
          <circle cx="45" cy="31" r="3.5" fill="#1e1b24"/>
          <path d="M45 22.5V27.5M45 34.5V39.5M36.5 31H41.5M48.5 31H53.5" stroke="#1e1b24" stroke-width="2.2" stroke-linecap="round"/>
          <!-- PCIe Connector -->
          <rect x="18" y="45" width="24" height="5" rx="1.5" fill="#ffffff"/>
        </svg>
      `
    }
  ];

  const CARD_BACK_SVG = `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" class="card-back-emblem">
      <rect x="16" y="16" width="32" height="32" rx="7" stroke="#94a3b8" stroke-width="3.5"/>
      <circle cx="32" cy="32" r="7" fill="#94a3b8"/>
      <path d="M32 7V15M32 49V57M7 32H15M49 32H57" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round"/>
    </svg>
  `;

  const GRID_SIZE = 8;
  const PRIMES = new Set([2, 3, 5, 7]);
  const DEFAULT_QR_SRC = "qr-code.png";

  // =========================================================
  // 2. GAME STATE & SETTINGS
  // =========================================================
  const settings = {
    memMinutes: 10,
    readySeconds: 10,
    questionSeconds: 45,
    questionCount: 30,
    customQrDataUrl: null
  };

  const state = {
    phase: "lobby", // lobby | memorize | qr | countdown | quiz | complete
    board: [], // 10x10 array of CARD_TYPES objects
    cardsFaceUp: false,
    soundEnabled: true,

    // Timers
    timerId: null,
    isPaused: false,
    remainingSeconds: 600,
    totalSeconds: 600,

    // Quiz
    questions: [],
    currentQuestionIndex: 0,
    boardRevealedInComplete: false,
    activeReviewIndex: null
  };

  // =========================================================
  // 3. DOM REFERENCES
  // =========================================================
  const el = {
    colHeaders: document.getElementById("colHeaders"),
    rowHeaders: document.getElementById("rowHeaders"),
    cardGrid: document.getElementById("cardGrid"),
    phaseBadge: document.getElementById("phaseBadge"),

    soundToggleBtn: document.getElementById("soundToggleBtn"),
    soundOnIcon: document.getElementById("soundOnIcon"),
    soundOffIcon: document.getElementById("soundOffIcon"),
    settingsBtn: document.getElementById("settingsBtn"),

    // Stages
    stageLobby: document.getElementById("stageLobby"),
    stageMemorize: document.getElementById("stageMemorize"),
    stageQR: document.getElementById("stageQR"),
    stageCountdown: document.getElementById("stageCountdown"),
    stageQuiz: document.getElementById("stageQuiz"),
    stageComplete: document.getElementById("stageComplete"),

    // Lobby
    lobbyLegend: document.getElementById("lobbyLegend"),
    memLegend: document.getElementById("memLegend"),
    lobbyMemTimeText: document.getElementById("lobbyMemTimeText"),
    lobbyQuizTimeText: document.getElementById("lobbyQuizTimeText"),
    startMemBtn: document.getElementById("startMemBtn"),
    startMemBtnTime: document.getElementById("startMemBtnTime"),
    shuffleBoardBtn: document.getElementById("shuffleBoardBtn"),

    // Memorize
    memTimerValue: document.getElementById("memTimerValue"),
    memProgressFill: document.getElementById("memProgressFill"),
    finishMemBtn: document.getElementById("finishMemBtn"),
    pauseMemBtn: document.getElementById("pauseMemBtn"),
    resetFromMemBtn: document.getElementById("resetFromMemBtn"),

    // QR
    qrImage: document.getElementById("qrImage"),
    qrCaption: document.getElementById("qrCaption"),
    teamsReadyBtn: document.getElementById("teamsReadyBtn"),
    backToLobbyBtn: document.getElementById("backToLobbyBtn"),

    // Countdown
    readyCountdownValue: document.getElementById("readyCountdownValue"),
    skipCountdownBtn: document.getElementById("skipCountdownBtn"),

    // Quiz
    quizCounter: document.getElementById("quizCounter"),
    quizCategory: document.getElementById("quizCategory"),
    questionText: document.getElementById("questionText"),
    questionHint: document.getElementById("questionHint"),
    quizTimerValue: document.getElementById("quizTimerValue"),
    quizProgressFill: document.getElementById("quizProgressFill"),
    pauseQuizBtn: document.getElementById("pauseQuizBtn"),
    nextQuestionBtn: document.getElementById("nextQuestionBtn"),

    // Complete
    toggleRevealBtn: document.getElementById("toggleRevealBtn"),
    downloadReportBtn: document.getElementById("downloadReportBtn"),
    completeSubControls: document.getElementById("completeSubControls"),
    copyAnswersBtn: document.getElementById("copyAnswersBtn"),
    answerKeyContainer: document.getElementById("answerKeyContainer"),
    answerKeyList: document.getElementById("answerKeyList"),
    playAgainBtn: document.getElementById("playAgainBtn"),

    // Confirm Modal
    confirmModal: document.getElementById("confirmModal"),
    cancelFinishBtn: document.getElementById("cancelFinishBtn"),
    confirmFinishBtn: document.getElementById("confirmFinishBtn"),

    // Settings Modal
    settingsModal: document.getElementById("settingsModal"),
    closeSettingsBtn: document.getElementById("closeSettingsBtn"),
    cancelSettingsBtn: document.getElementById("cancelSettingsBtn"),
    saveSettingsBtn: document.getElementById("saveSettingsBtn"),
    settingMemMinutes: document.getElementById("settingMemMinutes"),
    settingReadySeconds: document.getElementById("settingReadySeconds"),
    settingQuestionSeconds: document.getElementById("settingQuestionSeconds"),
    settingQuestionCount: document.getElementById("settingQuestionCount"),
    settingQrUpload: document.getElementById("settingQrUpload"),
    resetQrBtn: document.getElementById("resetQrBtn")
  };

  // =========================================================
  // 4. WEB AUDIO SOUND EFFECTS (Offline, Zero Dependencies)
  // =========================================================
  let audioCtx = null;
  function getAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration = 0.12, type = "sine", volume = 0.12, delay = 0) {
    if (!state.soundEnabled) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  const SFX = {
    flip() {
      playTone(340, 0.08, "triangle", 0.08, 0);
      playTone(520, 0.1, "triangle", 0.08, 0.05);
    },
    tick() {
      playTone(760, 0.06, "sine", 0.08, 0);
    },
    urgentTick() {
      playTone(980, 0.08, "square", 0.06, 0);
    },
    nextQuestion() {
      playTone(523.25, 0.12, "sine", 0.11, 0);
      playTone(659.25, 0.16, "sine", 0.11, 0.09);
    },
    phaseEnd() {
      playTone(659.25, 0.15, "triangle", 0.12, 0);
      playTone(523.25, 0.15, "triangle", 0.12, 0.12);
      playTone(392.0, 0.25, "triangle", 0.12, 0.24);
    },
    complete() {
      playTone(523.25, 0.15, "triangle", 0.12, 0);
      playTone(659.25, 0.15, "triangle", 0.12, 0.11);
      playTone(783.99, 0.15, "triangle", 0.12, 0.22);
      playTone(1046.5, 0.35, "triangle", 0.13, 0.33);
    }
  };

  // =========================================================
  // 5. BOARD & LEGEND RENDERING
  // =========================================================
  function buildAxisHeaders() {
    el.colHeaders.innerHTML = "";
    el.rowHeaders.innerHTML = "";
    for (let i = 1; i <= GRID_SIZE; i++) {
      const colEl = document.createElement("div");
      colEl.className = "axis-label";
      colEl.dataset.col = String(i - 1);
      colEl.textContent = String(i);
      el.colHeaders.appendChild(colEl);

      const rowEl = document.createElement("div");
      rowEl.className = "axis-label";
      rowEl.dataset.row = String(i - 1);
      rowEl.textContent = String(i);
      el.rowHeaders.appendChild(rowEl);
    }
  }

  function renderLegends() {
    const html = CARD_TYPES.map(
      (c) => `
      <div class="legend-item">
        <div class="legend-mini-card">
          <div class="legend-mini-inner" style="background: ${c.bgGradient}">
            ${c.svg}
          </div>
        </div>
        <div class="legend-info">
          <strong>${c.name}</strong>
          <span>${c.colorName} • ${c.fullName}</span>
        </div>
      </div>
    `
    ).join("");
    el.lobbyLegend.innerHTML = html;
    el.memLegend.innerHTML = html;
  }

  function generateRandomBoard() {
    state.board = [];
    for (let r = 0; r < GRID_SIZE; r++) {
      const row = [];
      for (let c = 0; c < GRID_SIZE; c++) {
        const randType = CARD_TYPES[Math.floor(Math.random() * CARD_TYPES.length)];
        row.push(randType);
      }
      state.board.push(row);
    }
    renderBoardCards(false);
  }

  function renderBoardCards(faceUp) {
    state.cardsFaceUp = faceUp;
    el.cardGrid.innerHTML = "";
    const frag = document.createDocumentFragment();

    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        const cardData = state.board[r][c];
        const card = document.createElement("div");
        card.className = `memory-card card-type-${cardData.id}${faceUp ? "" : " face-down"}`;
        card.dataset.row = String(r);
        card.dataset.col = String(c);
        card.title = `Row ${r + 1}, Col ${c + 1}`;

        card.innerHTML = `
          <div class="card-inner">
            <div class="card-face card-front">
              <div class="card-face-inner">
                <span class="card-corner-tag">${cardData.name}</span>
                ${cardData.svg}
              </div>
            </div>
            <div class="card-face card-back">
              <div class="card-face-inner">
                ${CARD_BACK_SVG}
              </div>
            </div>
          </div>
        `;
        frag.appendChild(card);
      }
    }
    el.cardGrid.appendChild(frag);
  }

  function flipAllCards(faceUp) {
    state.cardsFaceUp = faceUp;
    SFX.flip();
    const cards = el.cardGrid.querySelectorAll(".memory-card");
    cards.forEach((card) => {
      const r = Number(card.dataset.row);
      const c = Number(card.dataset.col);
      const inner = card.querySelector(".card-inner");
      // Diagonal wave ripple across the 10x10 board
      const delayMs = (r + c) * 24;
      inner.style.transitionDelay = `${delayMs}ms`;
      if (faceUp) {
        card.classList.remove("face-down");
      } else {
        card.classList.add("face-down");
      }
    });
  }

  function clearBoardHighlights() {
    el.cardGrid.querySelectorAll(".memory-card").forEach((card) => {
      card.classList.remove("highlighted", "dimmed");
    });
    el.rowHeaders.querySelectorAll(".axis-label").forEach((a) => a.classList.remove("axis-highlight"));
    el.colHeaders.querySelectorAll(".axis-label").forEach((a) => a.classList.remove("axis-highlight"));
  }

  function highlightBoardForQuestion(q) {
    clearBoardHighlights();
    if (!q || !q.highlight) return;

    const cellSet = new Set();
    if (q.highlight.cells) {
      q.highlight.cells.forEach(({ r, c }) => cellSet.add(`${r},${c}`));
    }
    if (q.highlight.rows) {
      q.highlight.rows.forEach((r) => {
        const hdr = el.rowHeaders.querySelector(`[data-row="${r}"]`);
        if (hdr) hdr.classList.add("axis-highlight");
        for (let c = 0; c < GRID_SIZE; c++) cellSet.add(`${r},${c}`);
      });
    }
    if (q.highlight.cols) {
      q.highlight.cols.forEach((c) => {
        const hdr = el.colHeaders.querySelector(`[data-col="${c}"]`);
        if (hdr) hdr.classList.add("axis-highlight");
        for (let r = 0; r < GRID_SIZE; r++) cellSet.add(`${r},${c}`);
      });
    }

    el.cardGrid.querySelectorAll(".memory-card").forEach((card) => {
      const key = `${card.dataset.row},${card.dataset.col}`;
      if (cellSet.has(key)) {
        card.classList.add("highlighted");
      } else {
        card.classList.add("dimmed");
      }
    });
  }

  // =========================================================
  // 6. DYNAMIC QUIZ GENERATOR (100% Accurate to Current Board)
  // =========================================================
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function countInRow(r, typeId) {
    let count = 0;
    for (let c = 0; c < GRID_SIZE; c++) {
      if (state.board[r][c].id === typeId) count++;
    }
    return count;
  }

  function countInCol(c, typeId) {
    let count = 0;
    for (let r = 0; r < GRID_SIZE; r++) {
      if (state.board[r][c].id === typeId) count++;
    }
    return count;
  }

  function spanComp(comp) {
    return `<span class="${comp.textClass}">${comp.name}</span>`;
  }

  function spanHl(text) {
    return `<span class="q-hl">${text}</span>`;
  }

  function generateQuizQuestions(count) {
    const questions = [];
    const usedCoords = new Set();

    const pickUnusedCoord = () => {
      for (let tries = 0; tries < 50; tries++) {
        const r = randInt(0, GRID_SIZE - 1);
        const c = randInt(0, GRID_SIZE - 1);
        const key = `${r},${c}`;
        if (!usedCoords.has(key)) {
          usedCoords.add(key);
          return { r, c };
        }
      }
      return { r: randInt(0, GRID_SIZE - 1), c: randInt(0, GRID_SIZE - 1) };
    };

    // 1. Row Component Count (e.g., "How many CPU cards are in Row 4?")
    const makeRowCount = () => {
      const r = randInt(0, GRID_SIZE - 1);
      const comp = CARD_TYPES[randInt(0, CARD_TYPES.length - 1)];
      const ans = countInRow(r, comp.id);
      return {
        category: "ROW COUNT",
        html: `How many ${spanComp(comp)} cards are in ${spanHl(`Row ${r + 1}`)}?`,
        plain: `How many ${comp.name} cards are in Row ${r + 1}?`,
        hint: "Write a number (e.g., 3) in the Google Form.",
        answer: String(ans),
        highlight: { rows: [r] }
      };
    };

    // 2. Prime Number Row Question (e.g., "Which row(s) have a prime number of RAM cards?")
    const makePrimeRow = () => {
      // Search for a clean 4-row range + component where 1 to 3 rows have a prime count (2, 3, 5, or 7)
      const ranges = shuffleArray([
        [0, 3],
        [4, 7],
        [2, 5],
        [1, 4],
        [3, 6]
      ]);
      const comps = shuffleArray(CARD_TYPES);

      let best = null;
      for (const comp of comps) {
        for (const [startR, endR] of ranges) {
          const matchingRows = [];
          for (let r = startR; r <= endR; r++) {
            const cnt = countInRow(r, comp.id);
            if (PRIMES.has(cnt)) matchingRows.push(r);
          }
          if (matchingRows.length === 1) {
            best = { comp, startR, endR, matchingRows };
            break;
          }
          if (!best && matchingRows.length >= 1 && matchingRows.length <= 3) {
            best = { comp, startR, endR, matchingRows };
          }
        }
        if (best && best.matchingRows.length === 1) break;
      }

      if (best) {
        const { comp, startR, endR, matchingRows } = best;
        const rowNums = matchingRows.map((r) => r + 1).join(", ");
        const isSingle = matchingRows.length === 1;
        return {
          category: "PRIME NUMBER",
          html: `Between ${spanHl(`Row ${startR + 1}`)} and ${spanHl(`Row ${endR + 1}`)}, which ${isSingle ? "row has" : "row(s) have"} a ${spanHl("prime number")} (2, 3, 5, or 7) of ${spanComp(comp)} cards?`,
          plain: `Between Row ${startR + 1} and Row ${endR + 1}, which ${isSingle ? "row has" : "row(s) have"} a prime number (2, 3, 5, or 7) of ${comp.name} cards?`,
          hint: isSingle
            ? "Write the row number (e.g., 3) in the Google Form."
            : "List the row numbers separated by commas (e.g., 2, 4).",
          answer: matchingRows.map((r) => `Row ${r + 1} (${countInRow(r, comp.id)})`).join(", "),
          highlight: { rows: matchingRows }
        };
      }

      // Fallback: count how many rows total have a prime number of RAM
      const comp = CARD_TYPES[1]; // RAM
      const matchingRows = [];
      for (let r = 0; r < GRID_SIZE; r++) {
        if (PRIMES.has(countInRow(r, comp.id))) matchingRows.push(r);
      }
      return {
        category: "PRIME NUMBER",
        html: `How many rows have a ${spanHl("prime number")} (2, 3, 5, or 7) of ${spanComp(comp)} cards?`,
        plain: `How many rows have a prime number (2, 3, 5, or 7) of ${comp.name} cards?`,
        hint: "Write the total count of matching rows in the Google Form.",
        answer: `${matchingRows.length} rows (${matchingRows.map((r) => `R${r + 1}`).join(", ")})`,
        highlight: { rows: matchingRows }
      };
    };

    // 3. Specific Cell Color (e.g., "What color is the card at Row 6, Column 3?")
    const makeCellColor = () => {
      const { r, c } = pickUnusedCoord();
      const card = state.board[r][c];
      return {
        category: "CARD COLOR",
        html: `What ${spanHl("color")} is the card at ${spanHl(`Row ${r + 1}, Column ${c + 1}`)}?`,
        plain: `What color is the card at Row ${r + 1}, Column ${c + 1}?`,
        hint: "Write Red, Blue, Green, or Yellow in the Google Form.",
        answer: `${card.colorName} (${card.name})`,
        highlight: { cells: [{ r, c }] }
      };
    };

    // 4. Specific Cell Component (e.g., "Which computer component is at Row 2, Column 9?")
    const makeCellComponent = () => {
      const { r, c } = pickUnusedCoord();
      const card = state.board[r][c];
      return {
        category: "COORDINATE",
        html: `Which ${spanHl("computer component")} is at ${spanHl(`Row ${r + 1}, Column ${c + 1}`)}?`,
        plain: `Which computer component is at Row ${r + 1}, Column ${c + 1}?`,
        hint: "Write CPU, RAM, SSD, or GPU in the Google Form.",
        answer: `${card.name} (${card.colorName})`,
        highlight: { cells: [{ r, c }] }
      };
    };

    // 5. Column Component Count
    const makeColCount = () => {
      const c = randInt(0, GRID_SIZE - 1);
      const comp = CARD_TYPES[randInt(0, CARD_TYPES.length - 1)];
      const ans = countInCol(c, comp.id);
      return {
        category: "COLUMN COUNT",
        html: `How many ${spanComp(comp)} cards are in ${spanHl(`Column ${c + 1}`)}?`,
        plain: `How many ${comp.name} cards are in Column ${c + 1}?`,
        hint: "Write a number (e.g., 2) in the Google Form.",
        answer: String(ans),
        highlight: { cols: [c] }
      };
    };

    // 6. Most Frequent Component in a Row (strict unique winner)
    const makeMostInRow = () => {
      const rows = shuffleArray([...Array(GRID_SIZE).keys()]);
      for (const r of rows) {
        const counts = CARD_TYPES.map((comp) => ({ comp, n: countInRow(r, comp.id) }));
        counts.sort((a, b) => b.n - a.n);
        if (counts[0].n > counts[1].n) {
          return {
            category: "MOST FREQUENT",
            html: `Which component appears the ${spanHl("most times")} in ${spanHl(`Row ${r + 1}`)}?`,
            plain: `Which component appears the most times in Row ${r + 1}?`,
            hint: "Write CPU, RAM, SSD, or GPU in the Google Form.",
            answer: `${counts[0].comp.name} (${counts[0].n} cards)`,
            highlight: { rows: [r] }
          };
        }
      }
      return makeRowCount();
    };

    // 7. Corner Card Color
    const makeCornerQuestion = () => {
      const last = GRID_SIZE - 1;
      const corners = [
        { name: "top-left corner", r: 0, c: 0 },
        { name: "top-right corner", r: 0, c: last },
        { name: "bottom-left corner", r: last, c: 0 },
        { name: "bottom-right corner", r: last, c: last }
      ];
      const pick = corners[randInt(0, corners.length - 1)];
      usedCoords.add(`${pick.r},${pick.c}`);
      const card = state.board[pick.r][pick.c];
      return {
        category: "CORNER CARD",
        html: `What ${spanHl("color")} is the card in the ${spanHl(pick.name)} (Row ${pick.r + 1}, Col ${pick.c + 1})?`,
        plain: `What color is the card in the ${pick.name} (Row ${pick.r + 1}, Col ${pick.c + 1})?`,
        hint: "Write Red, Blue, Green, or Yellow in the Google Form.",
        answer: `${card.colorName} (${card.name})`,
        highlight: { cells: [{ r: pick.r, c: pick.c }] }
      };
    };

    // 8. Comparison in a Column (non-tied)
    const makeColComparison = () => {
      const cols = shuffleArray([...Array(GRID_SIZE).keys()]);
      for (const c of cols) {
        const pair = shuffleArray(CARD_TYPES).slice(0, 2);
        const nA = countInCol(c, pair[0].id);
        const nB = countInCol(c, pair[1].id);
        if (nA !== nB) {
          const winner = nA > nB ? pair[0] : pair[1];
          return {
            category: "COMPARISON",
            html: `In ${spanHl(`Column ${c + 1}`)}, are there more ${spanComp(pair[0])} cards or ${spanComp(pair[1])} cards?`,
            plain: `In Column ${c + 1}, are there more ${pair[0].name} cards or ${pair[1].name} cards?`,
            hint: `Write ${pair[0].name} or ${pair[1].name} in the Google Form.`,
            answer: `${winner.name} (${pair[0].name}: ${nA} vs ${pair[1].name}: ${nB})`,
            highlight: { cols: [c] }
          };
        }
      }
      return makeColCount();
    };

    // 9. Main Diagonal Count
    const makeDiagonalCount = () => {
      const comp = CARD_TYPES[randInt(0, CARD_TYPES.length - 1)];
      let n = 0;
      const cells = [];
      for (let i = 0; i < GRID_SIZE; i++) {
        cells.push({ r: i, c: i });
        if (state.board[i][i].id === comp.id) n++;
      }
      return {
        category: "DIAGONAL",
        html: `How many ${spanComp(comp)} cards are on the ${spanHl("main diagonal")} (Row 1, Col 1 to Row ${GRID_SIZE}, Col ${GRID_SIZE})?`,
        plain: `How many ${comp.name} cards are on the main diagonal (Row 1, Col 1 to Row ${GRID_SIZE}, Col ${GRID_SIZE})?`,
        hint: "Write a number in the Google Form.",
        answer: String(n),
        highlight: { cells }
      };
    };

    // 10. Neighbor Card Color
    const makeNeighborQuestion = () => {
      const r = randInt(0, GRID_SIZE - 2);
      const c = randInt(0, GRID_SIZE - 1);
      const target = state.board[r + 1][c];
      return {
        category: "POSITION",
        html: `What ${spanHl("color")} is the card directly ${spanHl("below")} Row ${r + 1}, Column ${c + 1}?`,
        plain: `What color is the card directly below Row ${r + 1}, Column ${c + 1}?`,
        hint: "Write Red, Blue, Green, or Yellow in the Google Form.",
        answer: `${target.colorName} (${target.name} at R${r + 2}, C${c + 1})`,
        highlight: { cells: [{ r: r + 1, c }] }
      };
    };

    // 11. Combined Two-Row Total
    const makeTwoRowTotal = () => {
      const mid = Math.floor(GRID_SIZE / 2);
      const r1 = randInt(0, mid - 1);
      const r2 = randInt(mid, GRID_SIZE - 1);
      const comp = CARD_TYPES[randInt(0, CARD_TYPES.length - 1)];
      const n1 = countInRow(r1, comp.id);
      const n2 = countInRow(r2, comp.id);
      return {
        category: "COMBINED TOTAL",
        html: `What is the total number of ${spanComp(comp)} cards in ${spanHl(`Row ${r1 + 1}`)} and ${spanHl(`Row ${r2 + 1}`)} combined?`,
        plain: `What is the total number of ${comp.name} cards in Row ${r1 + 1} and Row ${r2 + 1} combined?`,
        hint: "Write the combined total in the Google Form.",
        answer: `${n1 + n2} (R${r1 + 1}: ${n1}, R${r2 + 1}: ${n2})`,
        highlight: { rows: [r1, r2] }
      };
    };

    // 12. Missing Component in a Row (only if a row has exactly 1 missing component)
    const makeMissingInRow = () => {
      const rows = shuffleArray([...Array(GRID_SIZE).keys()]);
      for (const r of rows) {
        const missing = CARD_TYPES.filter((comp) => countInRow(r, comp.id) === 0);
        if (missing.length === 1) {
          return {
            category: "MISSING CARD",
            html: `Which component is completely ${spanHl("missing")} (0 cards) in ${spanHl(`Row ${r + 1}`)}?`,
            plain: `Which component is completely missing (0 cards) in Row ${r + 1}?`,
            hint: "Write CPU, RAM, SSD, or GPU in the Google Form.",
            answer: missing[0].name,
            highlight: { rows: [r] }
          };
        }
      }
      return makeCellColor();
    };

    // 13. Anti-Diagonal Count (Row 1, Col 8 to Row 8, Col 1)
    const makeAntiDiagonalCount = () => {
      const comp = CARD_TYPES[randInt(0, CARD_TYPES.length - 1)];
      let n = 0;
      const cells = [];
      for (let i = 0; i < GRID_SIZE; i++) {
        const c = GRID_SIZE - 1 - i;
        cells.push({ r: i, c });
        if (state.board[i][c].id === comp.id) n++;
      }
      return {
        category: "DIAGONAL",
        html: `How many ${spanComp(comp)} cards are on the ${spanHl("anti-diagonal")} (Row 1, Col ${GRID_SIZE} to Row ${GRID_SIZE}, Col 1)?`,
        plain: `How many ${comp.name} cards are on the anti-diagonal (Row 1, Col ${GRID_SIZE} to Row ${GRID_SIZE}, Col 1)?`,
        hint: "Write a number in the Google Form.",
        answer: String(n),
        highlight: { cells }
      };
    };

    // 14. Even or Odd Count in a Row
    const makeEvenOddRow = () => {
      const r = randInt(0, GRID_SIZE - 1);
      const comp = CARD_TYPES[randInt(0, CARD_TYPES.length - 1)];
      const n = countInRow(r, comp.id);
      const parity = n % 2 === 0 ? "Even" : "Odd";
      return {
        category: "EVEN / ODD",
        html: `Does ${spanHl(`Row ${r + 1}`)} have an ${spanHl("even")} or ${spanHl("odd")} number of ${spanComp(comp)} cards?`,
        plain: `Does Row ${r + 1} have an even or odd number of ${comp.name} cards?`,
        hint: "Write Even or Odd in the Google Form.",
        answer: `${parity} (${n} cards)`,
        highlight: { rows: [r] }
      };
    };

    // 15. Combined Two-Column Total
    const makeTwoColTotal = () => {
      const mid = Math.floor(GRID_SIZE / 2);
      const c1 = randInt(0, mid - 1);
      const c2 = randInt(mid, GRID_SIZE - 1);
      const comp = CARD_TYPES[randInt(0, CARD_TYPES.length - 1)];
      const n1 = countInCol(c1, comp.id);
      const n2 = countInCol(c2, comp.id);
      return {
        category: "COMBINED TOTAL",
        html: `What is the total number of ${spanComp(comp)} cards in ${spanHl(`Column ${c1 + 1}`)} and ${spanHl(`Column ${c2 + 1}`)} combined?`,
        plain: `What is the total number of ${comp.name} cards in Column ${c1 + 1} and Column ${c2 + 1} combined?`,
        hint: "Write the combined total in the Google Form.",
        answer: `${n1 + n2} (C${c1 + 1}: ${n1}, C${c2 + 1}: ${n2})`,
        highlight: { cols: [c1, c2] }
      };
    };

    // 16. Neighbor to the Right
    const makeRightNeighbor = () => {
      const r = randInt(0, GRID_SIZE - 1);
      const c = randInt(0, GRID_SIZE - 2);
      const target = state.board[r][c + 1];
      return {
        category: "POSITION",
        html: `Which ${spanHl("component")} is directly to the ${spanHl("right")} of Row ${r + 1}, Column ${c + 1}?`,
        plain: `Which component is directly to the right of Row ${r + 1}, Column ${c + 1}?`,
        hint: "Write CPU, RAM, SSD, or GPU in the Google Form.",
        answer: `${target.name} (${target.colorName} at R${r + 1}, C${c + 2})`,
        highlight: { cells: [{ r, c: c + 1 }] }
      };
    };

    // Diverse generator pool; deduplicate prompts so 30+ questions stay fresh and non-repeating
    const orderedGenerators = [
      makeRowCount,
      makePrimeRow,
      makeCellColor,
      makeColCount,
      makeCellComponent,
      makeMostInRow,
      makeCornerQuestion,
      makeColComparison,
      makeDiagonalCount,
      makeNeighborQuestion,
      makeTwoRowTotal,
      makeMissingInRow,
      makeEvenOddRow,
      makeRightNeighbor,
      makeTwoColTotal,
      makeAntiDiagonalCount
    ];

    const seenPlain = new Set();
    let idx = 0;
    let guard = 0;
    while (questions.length < count && guard < count * 15) {
      guard++;
      const gen = orderedGenerators[idx % orderedGenerators.length];
      idx++;
      const q = gen();
      if (!seenPlain.has(q.plain)) {
        seenPlain.add(q.plain);
        questions.push(q);
      }
    }

    return questions;
  }

  // =========================================================
  // 7. TIMER & STAGE MANAGEMENT
  // =========================================================
  function stopTimer() {
    if (state.timerId !== null) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
    state.isPaused = false;
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.ceil(sec));
    const mins = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
  }

  function setPhaseUI(phase) {
    state.phase = phase;

    const stages = [
      el.stageLobby,
      el.stageMemorize,
      el.stageQR,
      el.stageCountdown,
      el.stageQuiz,
      el.stageComplete
    ];
    stages.forEach((s) => s.classList.add("hidden"));

    el.phaseBadge.className = "phase-pill";

    switch (phase) {
      case "lobby":
        el.stageLobby.classList.remove("hidden");
        el.phaseBadge.textContent = "LOBBY";
        break;
      case "memorize":
        el.stageMemorize.classList.remove("hidden");
        el.phaseBadge.textContent = "MEMORIZE";
        el.phaseBadge.classList.add("phase-memorize");
        break;
      case "qr":
        el.stageQR.classList.remove("hidden");
        el.phaseBadge.textContent = "SCAN QR";
        el.phaseBadge.classList.add("phase-qr");
        break;
      case "countdown":
        el.stageCountdown.classList.remove("hidden");
        el.phaseBadge.textContent = "GET READY";
        el.phaseBadge.classList.add("phase-memorize");
        break;
      case "quiz":
        el.stageQuiz.classList.remove("hidden");
        el.phaseBadge.textContent = "QUIZ";
        el.phaseBadge.classList.add("phase-quiz");
        break;
      case "complete":
        el.stageComplete.classList.remove("hidden");
        el.phaseBadge.textContent = "COMPLETE";
        el.phaseBadge.classList.add("phase-qr");
        break;
    }
  }

  // --- Stage 1: Lobby ---
  function enterLobby(regenerate = false) {
    stopTimer();
    clearBoardHighlights();
    state.boardRevealedInComplete = false;
    state.activeReviewIndex = null;

    if (regenerate || state.board.length === 0) {
      generateRandomBoard();
    } else if (state.cardsFaceUp) {
      flipAllCards(false);
    }

    updateSettingsLabels();
    setPhaseUI("lobby");
  }

  // --- Stage 2: Memorization (Default 10 min) ---
  function startMemorization() {
    stopTimer();
    clearBoardHighlights();
    setPhaseUI("memorize");
    flipAllCards(true);

    state.totalSeconds = settings.memMinutes * 60;
    state.remainingSeconds = state.totalSeconds;
    state.isPaused = false;
    el.pauseMemBtn.textContent = "Pause Timer";

    renderMemTimer();

    state.timerId = setInterval(() => {
      if (state.isPaused) return;
      state.remainingSeconds--;
      renderMemTimer();

      if (state.remainingSeconds <= 5 && state.remainingSeconds > 0) {
        SFX.urgentTick();
      }
      if (state.remainingSeconds <= 0) {
        stopTimer();
        SFX.phaseEnd();
        enterQRPhase();
      }
    }, 1000);
  }

  function renderMemTimer() {
    const pct = state.totalSeconds > 0 ? (state.remainingSeconds / state.totalSeconds) * 100 : 0;
    el.memTimerValue.textContent = formatMMSS(state.remainingSeconds);
    el.memProgressFill.style.width = `${Math.max(0, Math.min(100, pct))}%`;

    el.memTimerValue.classList.remove("warning", "danger");
    el.memProgressFill.classList.remove("warning", "danger");

    if (state.remainingSeconds <= 30) {
      el.memTimerValue.classList.add("danger");
      el.memProgressFill.classList.add("danger");
    } else if (state.remainingSeconds <= 60) {
      el.memTimerValue.classList.add("warning");
      el.memProgressFill.classList.add("warning");
    }
  }

  // --- Stage 3: Flip Cards & Show QR Code ---
  function enterQRPhase() {
    stopTimer();
    hideConfirmModal();
    flipAllCards(false);
    updateQrDisplay();
    el.teamsReadyBtn.textContent = `Ready — Start ${settings.readySeconds}s Countdown`;
    setPhaseUI("qr");
  }

  // --- Stage 4: 10-Second Ready Countdown ---
  function startReadyCountdown() {
    stopTimer();
    state.questions = generateQuizQuestions(settings.questionCount);
    state.currentQuestionIndex = 0;

    setPhaseUI("countdown");
    state.remainingSeconds = settings.readySeconds;
    el.readyCountdownValue.textContent = String(state.remainingSeconds);
    SFX.tick();

    state.timerId = setInterval(() => {
      state.remainingSeconds--;
      if (state.remainingSeconds > 0) {
        el.readyCountdownValue.textContent = String(state.remainingSeconds);
        if (state.remainingSeconds <= 3) {
          SFX.urgentTick();
        } else {
          SFX.tick();
        }
      } else {
        stopTimer();
        startQuizStage();
      }
    }, 1000);
  }

  // --- Stage 5: Quiz Questions (Default 45s each, auto-advance) ---
  function startQuizStage() {
    stopTimer();
    setPhaseUI("quiz");
    showQuestion(0);
  }

  function showQuestion(index) {
    stopTimer();
    if (index >= state.questions.length) {
      enterCompleteStage();
      return;
    }

    state.currentQuestionIndex = index;
    const q = state.questions[index];

    el.quizCounter.textContent = `Question ${index + 1} of ${state.questions.length}`;
    el.quizCategory.textContent = q.category;
    el.questionText.innerHTML = q.html;
    el.questionHint.textContent = q.hint;
    el.nextQuestionBtn.textContent =
      index === state.questions.length - 1 ? "Finish Quiz →" : "Next Question →";

    state.totalSeconds = settings.questionSeconds;
    state.remainingSeconds = settings.questionSeconds;
    state.isPaused = false;
    el.pauseQuizBtn.textContent = "Pause";

    SFX.nextQuestion();
    renderQuizTimer();

    state.timerId = setInterval(() => {
      if (state.isPaused) return;
      state.remainingSeconds--;
      renderQuizTimer();

      if (state.remainingSeconds <= 5 && state.remainingSeconds > 0) {
        SFX.urgentTick();
      }
      if (state.remainingSeconds <= 0) {
        stopTimer();
        showQuestion(state.currentQuestionIndex + 1);
      }
    }, 1000);
  }

  function renderQuizTimer() {
    const pct = state.totalSeconds > 0 ? (state.remainingSeconds / state.totalSeconds) * 100 : 0;
    el.quizTimerValue.textContent = `${Math.max(0, state.remainingSeconds)}s`;
    el.quizProgressFill.style.width = `${Math.max(0, Math.min(100, pct))}%`;

    el.quizTimerValue.classList.remove("warning", "danger");
    el.quizProgressFill.classList.remove("warning", "danger");

    if (state.remainingSeconds <= 5) {
      el.quizTimerValue.classList.add("danger");
      el.quizProgressFill.classList.add("danger");
    } else if (state.remainingSeconds <= 15) {
      el.quizTimerValue.classList.add("warning");
      el.quizProgressFill.classList.add("warning");
    }
  }

  // --- Stage 6: Quiz Complete & Answer Key ---
  function enterCompleteStage() {
    stopTimer();
    SFX.complete();
    setPhaseUI("complete");

    state.boardRevealedInComplete = false;
    state.activeReviewIndex = null;
    el.answerKeyContainer.classList.add("hidden");
    el.completeSubControls.classList.add("hidden");
    el.toggleRevealBtn.textContent = "Reveal Board & Answer Key";
    renderAnswerKeyList();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function downloadGameReport() {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    const stamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}`;
    const readableDate = now.toLocaleString("en-US", {
      dateStyle: "medium",
      timeStyle: "short"
    });

    const cellColors = {
      cpu: { bg: "#ef4444", fg: "#ffffff" },
      ram: { bg: "#2563eb", fg: "#ffffff" },
      ssd: { bg: "#059669", fg: "#ffffff" },
      gpu: { bg: "#f59e0b", fg: "#111827" }
    };

    const colHeaderCells = Array.from({ length: GRID_SIZE }, (_, i) => `<th>Col ${i + 1}</th>`).join("");
    const boardRowsHtml = state.board
      .map((row, rIdx) => {
        const tds = row
          .map((card) => {
            const style = cellColors[card.id] || { bg: "#e2e8f0", fg: "#111827" };
            return `<td style="background:${style.bg};color:${style.fg};"><strong>${card.name}</strong><br/><span>${card.colorName}</span></td>`;
          })
          .join("");
        const counts = CARD_TYPES.map((t) => `${t.name}:${countInRow(rIdx, t.id)}`).join(" | ");
        return `<tr><th>Row ${rIdx + 1}</th>${tds}<td class="row-summary">${counts}</td></tr>`;
      })
      .join("");

    const totalSummary = CARD_TYPES.map((t) => {
      let total = 0;
      for (let r = 0; r < GRID_SIZE; r++) total += countInRow(r, t.id);
      return `<span class="badge badge-${t.id}">${t.name} (${t.colorName}): <strong>${total}</strong></span>`;
    }).join(" ");

    const qaRowsHtml = state.questions
      .map(
        (q, i) => `
        <tr>
          <td class="qa-num">${i + 1}</td>
          <td class="qa-cat">${escapeHtml(q.category)}</td>
          <td class="qa-q">${escapeHtml(q.plain)}</td>
          <td class="qa-a"><strong>${escapeHtml(q.answer)}</strong></td>
        </tr>`
      )
      .join("");

    const htmlDoc = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Hardware Memory 8x8 — Board, Questions &amp; Answer Key</title>
  <style>
    * { box-sizing: border-box; }
    body {
      font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
      color: #0f172a;
      background: #f8fafc;
      margin: 0;
      padding: 28px;
      line-height: 1.45;
    }
    .container { max-width: 1080px; margin: 0 auto; background: #ffffff; padding: 28px 32px; border-radius: 14px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); }
    .header { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; border-bottom: 2px solid #e2e8f0; padding-bottom: 16px; margin-bottom: 22px; }
    h1 { margin: 0 0 4px; font-size: 24px; }
    .meta { color: #64748b; font-size: 13px; }
    .print-btn { background: #2563eb; color: #fff; border: none; border-radius: 8px; padding: 10px 16px; font-size: 14px; font-weight: 700; cursor: pointer; }
    .print-btn:hover { background: #1d4ed8; }
    h2 { margin: 24px 0 12px; font-size: 18px; color: #1e293b; }
    .totals { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; }
    .badge { padding: 5px 11px; border-radius: 999px; font-size: 13px; border: 1px solid #cbd5e1; background: #f1f5f9; }
    .badge-cpu { background: #fee2e2; border-color: #fca5a5; color: #991b1b; }
    .badge-ram { background: #dbeafe; border-color: #93c5fd; color: #1e40af; }
    .badge-ssd { background: #d1fae5; border-color: #6ee7b7; color: #065f46; }
    .badge-gpu { background: #fef3c7; border-color: #fcd34d; color: #92400e; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
    .board-table th, .board-table td { border: 2px solid #ffffff; text-align: center; padding: 7px 4px; font-size: 12px; }
    .board-table th { background: #1e293b; color: #f8fafc; font-weight: 700; }
    .board-table td span { font-size: 10.5px; opacity: 0.9; }
    .board-table td.row-summary { background: #f1f5f9; color: #334155; font-size: 11px; white-space: nowrap; text-align: left; padding: 6px 8px; border-color: #e2e8f0; }
    .qa-table th, .qa-table td { border: 1px solid #cbd5e1; padding: 10px 12px; text-align: left; font-size: 14px; }
    .qa-table th { background: #1e293b; color: #ffffff; }
    .qa-table tr:nth-child(even) td { background: #f8fafc; }
    .qa-num { width: 44px; text-align: center !important; font-weight: 700; }
    .qa-cat { width: 140px; font-size: 11.5px !important; font-weight: 700; color: #475569; }
    .qa-a { width: 220px; color: #047857; }
    @media print {
      body { background: #ffffff; padding: 0; }
      .container { box-shadow: none; padding: 0; }
      .print-btn { display: none; }
      * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div>
        <h1>Hardware Memory Challenge (8×8) — Teacher Report</h1>
        <div class="meta">Generated on ${escapeHtml(readableDate)} • Memorize: ${settings.memMinutes} min • Quiz: ${settings.questionSeconds}s/question • ${state.questions.length} questions</div>
      </div>
      <button class="print-btn" onclick="window.print()">Print / Save PDF</button>
    </div>

    <h2>1. Card Board Table (8×8)</h2>
    <div class="totals">${totalSummary}</div>
    <table class="board-table">
      <thead>
        <tr>
          <th>R \\ C</th>
          ${colHeaderCells}
          <th>Row Counts</th>
        </tr>
      </thead>
      <tbody>
        ${boardRowsHtml}
      </tbody>
    </table>

    <h2>2. Quiz Questions &amp; Answer Key</h2>
    <table class="qa-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Category</th>
          <th>Question</th>
          <th>Correct Answer</th>
        </tr>
      </thead>
      <tbody>
        ${qaRowsHtml}
      </tbody>
    </table>
  </div>
</body>
</html>`;

    const blob = new Blob([htmlDoc], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `hardware-memory-8x8-report-${stamp}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function renderAnswerKeyList() {
    el.answerKeyList.innerHTML = "";
    state.questions.forEach((q, idx) => {
      const row = document.createElement("div");
      row.className = "answer-row";
      row.innerHTML = `
        <div class="answer-row-q"><strong>Q${idx + 1}.</strong> ${q.plain}</div>
        <div class="answer-row-a">Answer: ${q.answer}</div>
      `;
      row.addEventListener("click", () => {
        const rows = el.answerKeyList.querySelectorAll(".answer-row");
        if (state.activeReviewIndex === idx) {
          state.activeReviewIndex = null;
          row.classList.remove("active");
          clearBoardHighlights();
        } else {
          rows.forEach((r) => r.classList.remove("active"));
          state.activeReviewIndex = idx;
          row.classList.add("active");
          highlightBoardForQuestion(q);
        }
      });
      el.answerKeyList.appendChild(row);
    });
  }

  // =========================================================
  // 8. MODALS & SETTINGS
  // =========================================================
  function showConfirmModal() {
    el.confirmModal.classList.remove("hidden");
  }

  function hideConfirmModal() {
    el.confirmModal.classList.add("hidden");
  }

  function openSettingsModal() {
    el.settingMemMinutes.value = String(settings.memMinutes);
    el.settingReadySeconds.value = String(settings.readySeconds);
    el.settingQuestionSeconds.value = String(settings.questionSeconds);
    el.settingQuestionCount.value = String(settings.questionCount);
    el.settingQrUpload.value = "";
    el.settingsModal.classList.remove("hidden");
  }

  function closeSettingsModal() {
    el.settingsModal.classList.add("hidden");
  }

  function updateSettingsLabels() {
    el.lobbyMemTimeText.textContent = `${settings.memMinutes} minute${settings.memMinutes === 1 ? "" : "s"}`;
    el.lobbyQuizTimeText.textContent = `${settings.questionSeconds}s`;
    el.startMemBtnTime.textContent = formatMMSS(settings.memMinutes * 60);
  }

  function updateQrDisplay() {
    if (settings.customQrDataUrl) {
      el.qrImage.src = settings.customQrDataUrl;
      el.qrCaption.textContent = "Custom QR Code loaded";
    } else {
      el.qrImage.src = DEFAULT_QR_SRC;
      el.qrCaption.innerHTML = "Dummy QR — Replace <code>qr-code.png</code> or upload in Settings";
    }
  }

  function loadSavedQr() {
    try {
      const saved = localStorage.getItem("hardwareMemory_customQr");
      if (saved) settings.customQrDataUrl = saved;
    } catch {
      // ignore storage errors
    }
    updateQrDisplay();
  }

  // =========================================================
  // 9. EVENT LISTENERS
  // =========================================================
  function bindEvents() {
    // Sound toggle
    el.soundToggleBtn.addEventListener("click", () => {
      state.soundEnabled = !state.soundEnabled;
      el.soundOnIcon.classList.toggle("hidden", !state.soundEnabled);
      el.soundOffIcon.classList.toggle("hidden", state.soundEnabled);
    });

    // Lobby buttons
    el.startMemBtn.addEventListener("click", startMemorization);
    el.shuffleBoardBtn.addEventListener("click", () => {
      generateRandomBoard();
      SFX.flip();
    });

    // Memorize buttons
    el.finishMemBtn.addEventListener("click", showConfirmModal);
    el.cancelFinishBtn.addEventListener("click", hideConfirmModal);
    el.confirmFinishBtn.addEventListener("click", enterQRPhase);

    el.pauseMemBtn.addEventListener("click", () => {
      state.isPaused = !state.isPaused;
      el.pauseMemBtn.textContent = state.isPaused ? "Resume Timer" : "Pause Timer";
    });

    el.resetFromMemBtn.addEventListener("click", () => enterLobby(false));

    // QR buttons
    el.teamsReadyBtn.addEventListener("click", startReadyCountdown);
    el.backToLobbyBtn.addEventListener("click", () => enterLobby(true));

    // Countdown button
    el.skipCountdownBtn.addEventListener("click", startQuizStage);

    // Quiz buttons
    el.pauseQuizBtn.addEventListener("click", () => {
      state.isPaused = !state.isPaused;
      el.pauseQuizBtn.textContent = state.isPaused ? "Resume" : "Pause";
    });

    el.nextQuestionBtn.addEventListener("click", () => {
      showQuestion(state.currentQuestionIndex + 1);
    });

    // Complete buttons
    el.toggleRevealBtn.addEventListener("click", () => {
      state.boardRevealedInComplete = !state.boardRevealedInComplete;
      if (state.boardRevealedInComplete) {
        flipAllCards(true);
        el.answerKeyContainer.classList.remove("hidden");
        el.completeSubControls.classList.remove("hidden");
        el.toggleRevealBtn.textContent = "Hide Board & Answer Key";
      } else {
        clearBoardHighlights();
        flipAllCards(false);
        el.answerKeyContainer.classList.add("hidden");
        el.completeSubControls.classList.add("hidden");
        el.toggleRevealBtn.textContent = "Reveal Board & Answer Key";
      }
    });

    el.downloadReportBtn.addEventListener("click", downloadGameReport);

    el.copyAnswersBtn.addEventListener("click", async () => {
      const text = state.questions
        .map((q, i) => `Q${i + 1}: ${q.plain}\nAnswer: ${q.answer}`)
        .join("\n\n");
      try {
        await navigator.clipboard.writeText(text);
        el.copyAnswersBtn.textContent = "Copied!";
        setTimeout(() => {
          el.copyAnswersBtn.textContent = "Copy Answer Key Text";
        }, 1600);
      } catch {
        // Fallback if clipboard API blocked on file://
        prompt("Copy the Answer Key below:", text);
      }
    });

    el.playAgainBtn.addEventListener("click", () => enterLobby(true));

    // Settings modal
    el.settingsBtn.addEventListener("click", openSettingsModal);
    el.closeSettingsBtn.addEventListener("click", closeSettingsModal);
    el.cancelSettingsBtn.addEventListener("click", closeSettingsModal);

    el.settingQrUpload.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        settings.customQrDataUrl = String(reader.result);
        try {
          localStorage.setItem("hardwareMemory_customQr", settings.customQrDataUrl);
        } catch {
          // ignore quota errors
        }
        updateQrDisplay();
      };
      reader.readAsDataURL(file);
    });

    el.resetQrBtn.addEventListener("click", () => {
      settings.customQrDataUrl = null;
      el.settingQrUpload.value = "";
      try {
        localStorage.removeItem("hardwareMemory_customQr");
      } catch {
        // ignore
      }
      updateQrDisplay();
    });

    el.saveSettingsBtn.addEventListener("click", () => {
      const m = parseInt(el.settingMemMinutes.value, 10);
      const r = parseInt(el.settingReadySeconds.value, 10);
      const q = parseInt(el.settingQuestionSeconds.value, 10);
      const c = parseInt(el.settingQuestionCount.value, 10);

      if (!isNaN(m) && m >= 1 && m <= 30) settings.memMinutes = m;
      if (!isNaN(r) && r >= 3 && r <= 30) settings.readySeconds = r;
      if (!isNaN(q) && q >= 10 && q <= 180) settings.questionSeconds = q;
      if (!isNaN(c) && c >= 5 && c <= 50) settings.questionCount = c;

      updateSettingsLabels();
      if (state.phase === "qr") {
        el.teamsReadyBtn.textContent = `Ready — Start ${settings.readySeconds}s Countdown`;
      }
      closeSettingsModal();
    });

    // Close modals on Escape key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        hideConfirmModal();
        closeSettingsModal();
      }
    });
  }

  // =========================================================
  // 10. INITIALIZE
  // =========================================================
  function init() {
    buildAxisHeaders();
    renderLegends();
    loadSavedQr();
    bindEvents();
    enterLobby(true);
  }

  init();
})();
