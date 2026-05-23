/**
 * CyberKids — Lógica da aplicação
 * Arquivo: public/js/cyberkids-app.js
 *
 * Depende de: cyberkids-data.js (I18N, ROBOTS, QUESTIONS, etc.)
 */

/* ── ESTADO GLOBAL ── */
const state = {
    lang: 'pt',
    name: '',
    age: 8,
    difficulty: 'facil',
    selectedSubject: 'matematica',
    currentRobot: null,
    currentQuestions: [],
    currentQIndex: 0,
    level: 1,
    xp: 0,
    correctStreak: 0,
    totalCorrect: 0,
    answered: false,
    voiceEnabled: true,
    a11yMode: false,
    achievements: [],
    robotLevels: {}
};

/* ── HELPERS ── */
function t(key, vars) {
    let s = (I18N[state.lang] && I18N[state.lang][key]) || I18N.pt[key] || key;
    if (vars) Object.keys(vars).forEach(k => s = s.replace('{' + k + '}', vars[k]));
    return s;
}

/* ── IDIOMA ── */
function applyLang() {
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    const ni = document.getElementById('studentName'); if (ni) ni.placeholder = t('name_ph');
    const ai = document.getElementById('studentAge');  if (ai) ai.placeholder = t('age_ph');
    document.documentElement.lang = SPEECH_LANG[state.lang] || 'pt-BR';
    renderRobotsGrid();
    renderSubjectChips();
    renderLevelsRobotPicker();
    updateProfile();
    if (state.currentRobot) refreshLessonLabels();
}

function setLang(lang) {
    state.lang = lang;
    document.querySelectorAll('#langPill button').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
    applyLang();
}

/* ── RENDER: GRADE DE ROBÔS ── */
function renderRobotsGrid() {
    const grid = document.getElementById('robotsGrid'); if (!grid) return;
    grid.innerHTML = ROBOTS.map(r => `
        <div class="robot-card" onclick="startRobot('${r.id}')">
            <div class="robot-tag" style="background:${r.color}">${t(r.sk)}</div>
            <span class="robot-emoji">${r.emoji}</span>
            <div class="robot-name">${r.name}</div>
            <p class="robot-desc">${r.desc[state.lang] || r.desc.pt}</p>
            <button class="start-btn">▶ ${t('play')}</button>
        </div>`).join('');
}

/* ── RENDER: CHIPS DE MATÉRIA ── */
function renderSubjectChips() {
    const c = document.getElementById('subjectChips'); if (!c) return;
    c.innerHTML = ROBOTS.map(r => `
        <div class="subject-chip ${state.selectedSubject === r.dk ? 'selected' : ''}"
             onclick="selectSubject('${r.dk}', this)">${t(r.sk)}</div>
    `).join('');
}

/* ── RENDER: SELETOR DE ROBÔ NO MAPA ── */
function renderLevelsRobotPicker() {
    const p = document.getElementById('levelsRobotPicker'); if (!p) return;
    p.innerHTML = ROBOTS.map(r => `
        <div class="robot-card" onclick="showLevelsFor('${r.id}')">
            <div class="robot-tag" style="background:${r.color}">${t(r.sk)}</div>
            <span class="robot-emoji" style="font-size:2.4rem">${r.emoji}</span>
            <div class="robot-name">${r.name}</div>
            <div style="margin-top:4px;color:var(--muted);font-weight:700;font-size:0.78rem">
                ${t('stat_level')} ${state.robotLevels[r.id] || 1}/10
            </div>
        </div>`).join('');
}

/* ── MAPA DE NÍVEIS ── */
function showLevelsFor(id) {
    const r = ROBOTS.find(x => x.id === id);
    const cur = state.robotLevels[id] || 1;
    const p = document.getElementById('levelsPath');
    p.innerHTML = `
        <div style="font-family:'Archivo Black',sans-serif;font-size:1.25rem;margin-bottom:16px;
                    display:flex;align-items:center;gap:10px;text-transform:uppercase">
            ${r.emoji} ${r.name} — ${t(r.sk)}
        </div>
        <div class="levels-path">
            ${LEVEL_KEYS.map((k, i) => {
                const lvl = i + 1;
                const done = lvl < cur, avail = lvl === cur, lock = lvl > cur;
                const status = done ? t('done') : avail ? t('avail') : t('locked');
                return `<div class="level-node">
                    <div class="level-circle ${done ? 'completed' : avail ? 'available' : 'locked'}">
                        <div class="level-num">${done ? '✓' : lvl}</div>
                    </div>
                    <div class="level-info">
                        <h3>${lvl}. ${t(k)}</h3>
                        <p>${status}</p>
                    </div>
                    <button class="level-play-btn" ${lock ? 'disabled' : ''} onclick="startRobot('${id}')">
                        ${done ? t('replay') : avail ? t('play') : '🔒'}
                    </button>
                </div>`;
            }).join('')}
        </div>`;
}

/* ── FORMULÁRIO ── */
function selectDifficulty(v, el) {
    document.querySelectorAll('.diff-card').forEach(d => d.classList.remove('selected'));
    el.classList.add('selected');
    state.difficulty = v;
}

function selectSubject(k, el) {
    document.querySelectorAll('.subject-chip').forEach(c => c.classList.remove('selected'));
    el.classList.add('selected');
    state.selectedSubject = k;
}

function submitForm() {
    const n = document.getElementById('studentName').value.trim();
    if (!n) { alert(t('form_name')); return; }
    state.name = n;
    state.age  = document.getElementById('studentAge').value || 8;
    updateProfile();
    const r = ROBOTS.find(x => x.dk === state.selectedSubject) || ROBOTS[0];
    startRobot(r.id);
}

/* ── LIÇÃO ── */
function startRobot(id) {
    const r = ROBOTS.find(x => x.id === id);
    state.currentRobot = r;
    const qs = QUESTIONS[r.dk] && QUESTIONS[r.dk][state.difficulty]
        ? [...QUESTIONS[r.dk][state.difficulty]]
        : [...QUESTIONS.matematica.facil];

    // Shuffle
    for (let i = qs.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [qs[i], qs[j]] = [qs[j], qs[i]];
    }

    state.currentQuestions = qs;
    state.currentQIndex = 0;
    state.answered = false;
    state.correctStreak = 0;

    refreshLessonLabels();
    document.getElementById('qRobotEmoji').textContent = r.emoji;
    document.getElementById('xpDisplay').textContent = state.xp;
    showPage('lesson');
    loadQuestion();
}

function refreshLessonLabels() {
    if (!state.currentRobot) return;
    const r = state.currentRobot;
    const lvl = state.robotLevels[r.id] || 1;
    document.getElementById('lessonHeader').style.background = r.color;
    document.getElementById('lessonRobotName').innerHTML = `${r.emoji} ${r.name}`;
    document.getElementById('lessonSubjectLabel').textContent = `${t(r.sk)} • ${t('stat_level')} ${lvl}`;
    document.getElementById('lessonLevelBadge').textContent = `${t('stat_level')} ${lvl} — ${t(LEVEL_KEYS[Math.min(lvl - 1, 9)])}`;
}

function loadQuestion() {
    const q = state.currentQuestions[state.currentQIndex];
    if (!q) { endLesson(); return; }

    state.answered = false;
    const total = state.currentQuestions.length, cur = state.currentQIndex + 1;

    document.getElementById('progressBar').style.width = `${(state.currentQIndex / total) * 100}%`;
    document.getElementById('progressText').textContent = t('q_of', { n: cur, t: total });
    document.getElementById('questionText').textContent = q.q;
    document.getElementById('xpDisplay').textContent = state.xp;

    const hints = state.currentRobot.hint[state.lang] || state.currentRobot.hint.pt;
    document.getElementById('robotHint').textContent = hints[state.currentQIndex % hints.length];

    const letters = ['A', 'B', 'C', 'D'];
    document.getElementById('answerOptions').innerHTML = q.opts.map((o, i) =>
        `<button class="answer-btn" onclick="selectAnswer(${i})">
            <span class="answer-letter">${letters[i]}</span>${o}
         </button>`
    ).join('');

    document.getElementById('feedbackBar').classList.remove('show', 'correct', 'wrong');
}

function selectAnswer(idx) {
    if (state.answered) return;
    state.answered = true;

    const q = state.currentQuestions[state.currentQIndex];
    const btns = document.querySelectorAll('.answer-btn');
    btns.forEach(b => b.disabled = true);

    const ok = idx === q.ans;
    btns[idx].classList.add(ok ? 'correct' : 'wrong');
    if (!ok) btns[q.ans].classList.add('correct');

    const fb = document.getElementById('feedbackBar');
    const ft = document.getElementById('feedbackText');
    const fe = document.getElementById('feedbackExplanation');
    const nb = document.getElementById('nextBtn');
    const isLast = state.currentQIndex >= state.currentQuestions.length - 1;

    if (ok) {
        state.correctStreak++;
        state.totalCorrect++;
        const gain = state.difficulty === 'facil' ? 10 : state.difficulty === 'medio' ? 20 : 35;
        state.xp += gain;
        ft.textContent = t('fb_correct');
        fe.textContent = q.exp;
        fb.className = 'feedback-bar show correct';
        nb.textContent = isLast ? t('q_finish') : t('q_next');
        speak(t('sp_correct'));
        checkLevelUp();
    } else {
        state.correctStreak = 0;
        ft.textContent = t('fb_wrong');
        fe.textContent = q.exp;
        fb.className = 'feedback-bar show wrong';
        nb.textContent = isLast ? t('q_finish') : t('q_continue');
        speak(t('sp_wrong') + ' ' + q.opts[q.ans] + '.');
    }

    document.getElementById('xpDisplay').textContent = state.xp;
    updateProfile();
}

function nextQuestion() {
    state.currentQIndex++;
    if (state.currentQIndex >= state.currentQuestions.length) endLesson();
    else loadQuestion();
}

function endLesson() {
    const lvl = state.robotLevels[state.currentRobot.id] || 1;
    checkAchievements();
    showLevelUp(lvl);
}

/* ── LEVEL UP ── */
function checkLevelUp() {
    const id = state.currentRobot.id;
    const lvl = state.robotLevels[id] || 1;

    if (state.correctStreak >= 3 && lvl < 10) {
        state.robotLevels[id] = lvl + 1;
        state.correctStreak = 0;
        setTimeout(() => showLevelUp(lvl + 1), 500);
    }

    // XP → nível global
    let g = 1;
    for (let i = LEVEL_XP.length - 1; i >= 0; i--) {
        if (state.xp >= LEVEL_XP[i]) { g = i + 1; break; }
    }
    if (g > state.level) state.level = g;
    checkAchievements();
}

function showLevelUp(lvl) {
    const em = ['🥉','🥈','🥇','🏅','🎖️','🏆','👑','💎','🌟','⚡'];
    document.getElementById('levelupEmoji').textContent = em[Math.min(lvl - 1, 9)];
    document.getElementById('levelupTitle').textContent = t('levelup_title');
    document.getElementById('levelupSubtitle').textContent = `${t('stat_level')} ${lvl} — ${t(LEVEL_KEYS[Math.min(lvl - 1, 9)])}`;
    document.getElementById('levelupStars').textContent = '⭐'.repeat(Math.min(lvl, 5));
    document.getElementById('levelupMsg').textContent = t('levelup_msg');
    document.getElementById('levelupModal').classList.add('show');
    launchConfetti();
    speak(`${t('sp_levelup')} ${lvl}.`);
}

function closeLevelUp() {
    document.getElementById('levelupModal').classList.remove('show');
    document.getElementById('confettiContainer').innerHTML = '';
}

/* ── CONQUISTAS ── */
function checkAchievements() {
    const all = [
        { id: 'first',     c: () => state.totalCorrect >= 1 },
        { id: 'streak3',   c: () => state.correctStreak >= 3 },
        { id: 'xp100',     c: () => state.xp >= 100 },
        { id: 'xp500',     c: () => state.xp >= 500 },
        { id: 'correct10', c: () => state.totalCorrect >= 10 },
        { id: 'level5',    c: () => state.level >= 5 }
    ];
    all.forEach(a => {
        if (a.c() && !state.achievements.includes(a.id)) state.achievements.push(a.id);
    });
    renderAchievements();
}

function renderAchievements() {
    const list = document.getElementById('achievementList'); if (!list) return;
    const labels = ACH_LABELS[state.lang] || ACH_LABELS.pt;
    list.innerHTML = Object.keys(labels).map(id =>
        `<div class="achievement ${state.achievements.includes(id) ? 'earned' : ''}">${labels[id]}</div>`
    ).join('');
}

/* ── PERFIL ── */
function updateProfile() {
    const nf = document.getElementById('studentName')?.value;
    if (nf) state.name = nf;

    const emojis = ['🧒','👦','👧','🧑','👨','👩'];
    const age = parseInt(document.getElementById('studentAge')?.value || 8);
    const av = document.getElementById('profileAvatar');
    if (av) av.textContent = emojis[Math.min(Math.floor(age / 3), emojis.length - 1)];

    const pn = document.getElementById('profileNameDisplay');
    if (pn) pn.textContent = state.name || t('aventureiro');

    let g = 1;
    for (let i = LEVEL_XP.length - 1; i >= 0; i--) {
        if (state.xp >= LEVEL_XP[i]) { g = i + 1; break; }
    }
    state.level = g;

    const pl = document.getElementById('profileLevelDisplay');
    if (pl) pl.textContent = `${t('stat_level')} ${state.level} — ${t(LEVEL_KEYS[Math.min(state.level - 1, 9)])} • ${state.xp} XP`;

    const sx = document.getElementById('statXP');      if (sx) sx.textContent = state.xp;
    const sc = document.getElementById('statCorrect'); if (sc) sc.textContent = state.totalCorrect;
    const sl = document.getElementById('statLevel');   if (sl) sl.textContent = state.level;

    renderAchievements();
}

/* ── VOZ ── */
function speak(text, forceLang) {
    if (!state.voiceEnabled || !window.speechSynthesis || !text) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang  = forceLang || SPEECH_LANG[state.lang] || 'pt-BR';
    u.rate  = 0.95;
    u.pitch = 1.1;
    const voices = window.speechSynthesis.getVoices();
    const code   = u.lang.slice(0, 2);
    const v = voices.find(x => x.lang.startsWith(code));
    if (v) u.voice = v;
    window.speechSynthesis.speak(u);
}

function speakQuestion() {
    const q = state.currentQuestions[state.currentQIndex]; if (!q) return;
    const btn = document.getElementById('speakQuestionBtn');
    btn.classList.add('speaking');
    speak(q.q, 'pt-BR');
    setTimeout(() => btn.classList.remove('speaking'), 3000);
}

function toggleVoice() {
    state.voiceEnabled = !state.voiceEnabled;
    const btn = document.getElementById('voiceToggle');
    btn.textContent = state.voiceEnabled ? '🔊' : '🔇';
    btn.classList.toggle('on', state.voiceEnabled);
    if (state.voiceEnabled) speak(t('sp_voice_on'));
    else window.speechSynthesis?.cancel();
}

/* ── ACESSIBILIDADE (hover-to-read) ── */
function toggleA11y() {
    state.a11yMode = !state.a11yMode;
    document.body.classList.toggle('a11y-mode', state.a11yMode);
    document.getElementById('a11yToggle').classList.toggle('on-a11y', state.a11yMode);
    if (state.a11yMode) speak(t('sp_a11y_on'));
    else window.speechSynthesis?.cancel();
}

const READABLE = 'button,a,h1,h2,h3,h4,p,label,.robot-name,.robot-desc,.robot-tag,.stat-num,.stat-label,' +
    '.achievement,.form-label,.diff-name,.diff-desc,.subject-chip,.question-text,.answer-btn,' +
    '.feedback-text,.feedback-explanation,.level-info,.level-circle,.nav-logo,.lesson-robot-name,' +
    '.lesson-subject,.lesson-level-badge,.profile-name,.profile-level,.levelup-title,' +
    '.levelup-subtitle,.xp-badge,.hero-tag,[aria-label]';

let lastReadEl = null, readTimer = null;

document.addEventListener('mouseover', e => {
    if (!state.a11yMode) return;
    const target = e.target.closest(READABLE);
    if (!target || target === lastReadEl) return;
    lastReadEl = target;
    clearTimeout(readTimer);
    readTimer = setTimeout(() => {
        const txt = target.getAttribute('aria-label') || target.innerText?.trim().replace(/\s+/g, ' ');
        if (txt && txt.length > 0 && txt.length < 260) speak(txt);
    }, 350);
});

/* ── CONFETTI ── */
function launchConfetti() {
    const c    = document.getElementById('confettiContainer');
    const cols = ['#FFD23F','#4D96FF','#FF6B9D','#6BCB77','#FF6B35','#9B5DE5'];
    for (let i = 0; i < 60; i++) {
        const el = document.createElement('div');
        el.className = 'confetti';
        el.style.cssText = `left:${Math.random() * 100}%;top:-20px;` +
            `background:${cols[Math.floor(Math.random() * cols.length)]};` +
            `width:${8 + Math.random() * 10}px;height:${8 + Math.random() * 10}px;` +
            `animation:fall ${1.5 + Math.random() * 2}s ${Math.random() * 0.4}s ease forwards;` +
            `transform:rotate(${Math.random() * 360}deg)`;
        c.appendChild(el);
    }
    setTimeout(() => c.innerHTML = '', 4000);
}

/* ── NAVEGAÇÃO ── */
function showPage(p) {
    document.querySelectorAll('.page').forEach(x => x.classList.remove('active'));
    document.querySelectorAll('.nav-pages button').forEach(b => b.classList.remove('active'));
    document.getElementById('page-' + p).classList.add('active');
    const map = { home: 0, robots: 1, form: 2, levels: 3, profile: 4, about: 5 };
    const btns = document.querySelectorAll('.nav-pages button');
    if (btns[map[p]]) btns[map[p]].classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (p === 'profile') updateProfile();
    if (p === 'levels')  renderLevelsRobotPicker();
}

/* ── INIT ── */
window.onload = () => {
    applyLang();
    window.speechSynthesis?.getVoices();
    setTimeout(() => window.speechSynthesis?.getVoices(), 500);
};
