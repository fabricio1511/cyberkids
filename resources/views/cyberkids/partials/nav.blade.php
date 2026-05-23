<nav>
    <div class="nav-logo">
        <div class="nav-mark">🤖</div>CyberKids
    </div>
    <div class="nav-row">
        <div class="nav-pages">
            <button class="active" onclick="showPage('home')" data-i18n="nav_home">Início</button>
            <button onclick="showPage('robots')" data-i18n="nav_robots">Robôs</button>
            <button onclick="showPage('form')" data-i18n="nav_form">Form</button>
            <button onclick="showPage('levels')" data-i18n="nav_levels">Mapa</button>
            <button onclick="showPage('profile')" data-i18n="nav_profile">Perfil</button>
            <button onclick="showPage('about')" data-i18n="nav_about">Sobre</button>
        </div>
        <div class="nav-tools">
            <div class="lang-pill" id="langPill">
                <button class="active" data-lang="pt" onclick="setLang('pt')">PT</button>
                <button data-lang="en" onclick="setLang('en')">EN</button>
                <button data-lang="es" onclick="setLang('es')">ES</button>
                <button data-lang="fr" onclick="setLang('fr')">FR</button>
            </div>
            <button class="tool-btn on" id="voiceToggle" onclick="toggleVoice()" aria-label="Voz" title="Voz">🔊</button>
            <button class="tool-btn" id="a11yToggle" onclick="toggleA11y()" aria-label="Acessibilidade" title="Acessibilidade">✋</button>
        </div>
    </div>
</nav>
