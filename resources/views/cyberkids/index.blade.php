@extends('cyberkids.layouts.app')

@section('title', 'CyberKids — Aprenda com Robôs')

@section('content')

{{-- ===================== PAGE: HOME ===================== --}}
<div class="page active" id="page-home">
    <div class="hero">
        <span class="hero-tag hand" data-i18n="hero_tag">olá, criança!</span>
        <h1>
            <span data-i18n="hero_pre">Aprenda com os</span><br>
            <span class="mark" data-i18n="hero_main">Robôs CyberKids</span>
        </h1>
        <p data-i18n="hero_sub">Robôs que ensinam matérias da escola de um jeito divertido.</p>
        <div class="hero-robots">
            <span class="hero-robot">🤖</span>
            <span class="hero-robot">🦾</span>
            <span class="hero-robot">🧠</span>
            <span class="hero-robot">🔬</span>
            <span class="hero-robot">🎨</span>
            <span class="hero-robot">📚</span>
        </div>
        <div class="hero-cta">
            <button class="btn btn-primary" onclick="showPage('form')" data-i18n="cta_start">Começar</button>
            <button class="btn btn-secondary" onclick="showPage('robots')" data-i18n="cta_meet">Ver Robôs</button>
        </div>
    </div>

    <div class="section">
        <div class="section-title">
            <span data-i18n="how_a">Como</span> <span class="mark" data-i18n="how_b">funciona</span>
        </div>
        <div class="section-sub" data-i18n="how_sub">Três passos e você já está aprendendo.</div>
        <div class="steps-grid">
            <div class="step-card">
                <div class="step-num">1</div>
                <span class="step-emoji">📋</span>
                <h3 data-i18n="step1_t">Responde o form</h3>
                <p data-i18n="step1_d">Conta qual matéria quer e qual seu nível.</p>
            </div>
            <div class="step-card">
                <div class="step-num">2</div>
                <span class="step-emoji">🤖</span>
                <h3 data-i18n="step2_t">Conhece o robô</h3>
                <p data-i18n="step2_d">Um robô vira seu professor e amigo.</p>
            </div>
            <div class="step-card">
                <div class="step-num">3</div>
                <span class="step-emoji">🏆</span>
                <h3 data-i18n="step3_t">Sobe de nível</h3>
                <p data-i18n="step3_d">Responde, ganha XP, evolui como num game.</p>
            </div>
        </div>
    </div>
</div>

{{-- ===================== PAGE: ROBÔS ===================== --}}
<div class="page" id="page-robots">
    <div class="section">
        <div class="section-title">
            <span data-i18n="robots_a">Os</span> <span class="mark" data-i18n="robots_b">robôs</span>
        </div>
        <div class="section-sub" data-i18n="robots_sub">Cada um especialista em uma matéria.</div>
        <div class="robots-grid" id="robotsGrid"></div>
    </div>
</div>

{{-- ===================== PAGE: FORMULÁRIO ===================== --}}
<div class="page" id="page-form">
    <div class="form-hero">
        <h2 data-i18n="form_h_t">Conta sobre você</h2>
        <p data-i18n="form_h_s">Algumas perguntas pra achar seu robô.</p>
    </div>
    <div class="form-container">
        <div class="form-card">
            <div class="form-group">
                <label class="form-label" data-i18n="form_name">Qual é seu nome?</label>
                <input type="text" class="form-input" id="studentName" oninput="updateProfile()">
            </div>
            <div class="form-group">
                <label class="form-label" data-i18n="form_age">Quantos anos você tem?</label>
                <input type="number" class="form-input" id="studentAge" min="4" max="18" oninput="updateProfile()">
            </div>
            <div class="form-group">
                <label class="form-label" data-i18n="form_diff">Qual sua dificuldade?</label>
                <div class="difficulty-grid">
                    <div class="diff-card" onclick="selectDifficulty('facil',this)">
                        <span class="diff-emoji">😊</span>
                        <div class="diff-name" data-i18n="diff_easy">Fácil</div>
                        <div class="diff-desc" data-i18n="diff_easy_d">Começando</div>
                    </div>
                    <div class="diff-card" onclick="selectDifficulty('medio',this)">
                        <span class="diff-emoji">🤔</span>
                        <div class="diff-name" data-i18n="diff_med">Médio</div>
                        <div class="diff-desc" data-i18n="diff_med_d">Já sei um pouco</div>
                    </div>
                    <div class="diff-card" onclick="selectDifficulty('dificil',this)">
                        <span class="diff-emoji">🧠</span>
                        <div class="diff-name" data-i18n="diff_hard">Difícil</div>
                        <div class="diff-desc" data-i18n="diff_hard_d">Quero desafio</div>
                    </div>
                </div>
            </div>
            <div class="form-group">
                <label class="form-label" data-i18n="form_subj">Qual matéria?</label>
                <div class="subject-chips" id="subjectChips"></div>
            </div>
            <button class="form-submit" onclick="submitForm()" data-i18n="form_submit">Achar Meu Robô</button>
        </div>
    </div>
</div>

{{-- ===================== PAGE: LIÇÃO ===================== --}}
<div class="page" id="page-lesson">
    <div class="lesson-header" id="lessonHeader">
        <div class="lesson-info">
            <div class="lesson-robot-name" id="lessonRobotName">🤖 Robô</div>
            <div class="lesson-subject" id="lessonSubjectLabel"></div>
        </div>
        <div class="lesson-level-badge" id="lessonLevelBadge"></div>
    </div>
    <div class="progress-area">
        <div class="progress-bar-bg">
            <div class="progress-bar-fill" id="progressBar" style="width:0%"></div>
        </div>
        <div class="progress-info">
            <span id="progressText"></span>
            <span class="xp-badge">⚡ <span id="xpDisplay">0</span> XP</span>
        </div>
    </div>
    <div class="question-area">
        <div class="question-card">
            <div class="question-robot">
                <div class="q-robot-emoji" id="qRobotEmoji">🤖</div>
                <div class="q-robot-bubble" id="robotHint"></div>
            </div>
            <button class="speak-btn" id="speakQuestionBtn" onclick="speakQuestion()">
                🔊 <span data-i18n="q_hear">Ouvir</span>
            </button>
            <div class="question-text" id="questionText"></div>
            <div class="answer-options" id="answerOptions"></div>
            <div class="feedback-bar" id="feedbackBar">
                <div>
                    <div class="feedback-text" id="feedbackText"></div>
                    <div class="feedback-explanation" id="feedbackExplanation"></div>
                </div>
                <button class="next-btn" id="nextBtn" onclick="nextQuestion()" data-i18n="q_next">Próxima</button>
            </div>
        </div>
    </div>
</div>

{{-- ===================== PAGE: MAPA DE NÍVEIS ===================== --}}
<div class="page" id="page-levels">
    <div class="levels-page">
        <div class="levels-title" data-i18n="levels_t">Mapa de Níveis</div>
        <div class="section-sub" data-i18n="levels_s">Escolha um robô.</div>
        <div class="robots-grid" id="levelsRobotPicker" style="margin-bottom:24px"></div>
        <div id="levelsPath"></div>
    </div>
</div>

{{-- ===================== PAGE: PERFIL ===================== --}}
<div class="page" id="page-profile">
    <div class="profile-section">
        <div class="profile-header">
            <div class="profile-avatar" id="profileAvatar">🧒</div>
            <div class="profile-name" id="profileNameDisplay">Aventureiro</div>
            <div class="profile-level" id="profileLevelDisplay"></div>
        </div>
        <div class="stats-grid">
            <div class="stat-card">
                <span class="stat-emoji">⚡</span>
                <div class="stat-num" id="statXP">0</div>
                <div class="stat-label" data-i18n="stat_xp">XP Total</div>
            </div>
            <div class="stat-card">
                <span class="stat-emoji">✅</span>
                <div class="stat-num" id="statCorrect">0</div>
                <div class="stat-label" data-i18n="stat_correct">Acertos</div>
            </div>
            <div class="stat-card">
                <span class="stat-emoji">🏆</span>
                <div class="stat-num" id="statLevel">1</div>
                <div class="stat-label" data-i18n="stat_level">Nível</div>
            </div>
        </div>
        <div class="achievements">
            <h3 data-i18n="ach_title">Conquistas</h3>
            <div class="achievement-list" id="achievementList"></div>
        </div>
    </div>
</div>

{{-- ===================== PAGE: SOBRE ===================== --}}
<div class="page" id="page-about">
    <div class="about-hero">
        <h2 data-i18n="about_t">Sobre o CyberKids</h2>
        <p data-i18n="about_s">Plataforma de ensino feita pra crianças.</p>
    </div>
    <div class="section">
        <div class="about-grid">
            <div class="about-card">
                <span class="about-emoji">♿</span>
                <h3 data-i18n="ab1_t">Acessibilidade</h3>
                <p data-i18n="ab1_d">Voz e modo "passa o cursor pra ouvir". Tudo audível.</p>
            </div>
            <div class="about-card">
                <span class="about-emoji">🎮</span>
                <h3 data-i18n="ab2_t">Gamificação</h3>
                <p data-i18n="ab2_d">Aprende como num jogo: XP, níveis, conquistas.</p>
            </div>
            <div class="about-card">
                <span class="about-emoji">🧠</span>
                <h3 data-i18n="ab3_t">Adaptativo</h3>
                <p data-i18n="ab3_d">As questões mudam conforme seu nível.</p>
            </div>
            <div class="about-card">
                <span class="about-emoji">🤖</span>
                <h3 data-i18n="ab4_t">6 robôs</h3>
                <p data-i18n="ab4_d">Cada um com personalidade e matéria própria.</p>
            </div>
            <div class="about-card">
                <span class="about-emoji">🌍</span>
                <h3 data-i18n="ab5_t">4 idiomas</h3>
                <p data-i18n="ab5_d">Português, inglês, espanhol e francês.</p>
            </div>
            <div class="about-card">
                <span class="about-emoji">🔒</span>
                <h3 data-i18n="ab6_t">Seguro</h3>
                <p data-i18n="ab6_d">Sem propaganda. Foco no aprendizado.</p>
            </div>
        </div>
    </div>
</div>

@endsection
