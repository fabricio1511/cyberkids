<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title', 'CyberKids')</title>

    {{-- Google Fonts --}}
    <link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=DM+Sans:wght@400;500;700;800&family=Caveat:wght@600;700&display=swap" rel="stylesheet">

    {{-- CSS principal --}}
    <link rel="stylesheet" href="{{ asset('css/cyberkids.css') }}">

    @stack('styles')
</head>
<body>

    {{-- Confetti container (global) --}}
    <div class="confetti-container" id="confettiContainer"></div>

    {{-- Modal de Level Up (global) --}}
    <div class="levelup-modal" id="levelupModal">
        <div class="levelup-card">
            <span class="levelup-emoji" id="levelupEmoji">🎉</span>
            <div class="levelup-title" id="levelupTitle">Nível Up</div>
            <div class="levelup-subtitle" id="levelupSubtitle"></div>
            <div class="stars" id="levelupStars">⭐⭐⭐</div>
            <div style="margin-bottom:16px;color:var(--muted);font-weight:500;font-size:0.88rem" id="levelupMsg"></div>
            <button class="levelup-btn" onclick="closeLevelUp()" data-i18n="levelup_btn">Continuar</button>
        </div>
    </div>

    {{-- Navegação --}}
    @include('cyberkids.partials.nav')

    {{-- Conteúdo da página --}}
    @yield('content')

    {{-- JS de dados (robôs, questões, i18n) --}}
    <script src="{{ asset('js/cyberkids-data.js') }}"></script>

    {{-- JS principal (state, funções, eventos) --}}
    <script src="{{ asset('js/cyberkids-app.js') }}"></script>

    @stack('scripts')
</body>
</html>
