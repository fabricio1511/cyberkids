/**
 * CyberKids — Dados estáticos
 * Arquivo: public/js/cyberkids-data.js
 *
 * Contém: traduções (I18N), lista de robôs (ROBOTS),
 * banco de questões (QUESTIONS) e constantes de nível.
 */

/* ── TRADUÇÕES ── */
const I18N = {
    pt: {
        nav_home:'Início',nav_robots:'Robôs',nav_form:'Form',nav_levels:'Mapa',nav_profile:'Perfil',nav_about:'Sobre',
        hero_tag:'olá, criança!',hero_pre:'Aprenda com os',hero_main:'Robôs CyberKids',
        hero_sub:'Robôs que ensinam matérias da escola de um jeito divertido.',
        cta_start:'Começar',cta_meet:'Ver Robôs',how_a:'Como',how_b:'funciona',
        how_sub:'Três passos e você já está aprendendo.',
        step1_t:'Responde o form',step1_d:'Conta qual matéria quer e qual seu nível.',
        step2_t:'Conhece o robô',step2_d:'Um robô vira seu professor e amigo.',
        step3_t:'Sobe de nível',step3_d:'Responde, ganha XP, evolui como num game.',
        robots_a:'Os',robots_b:'robôs',robots_sub:'Cada um especialista em uma matéria.',
        form_h_t:'Conta sobre você',form_h_s:'Algumas perguntas pra achar seu robô.',
        form_name:'Qual é seu nome?',form_age:'Quantos anos você tem?',
        form_diff:'Qual sua dificuldade?',form_subj:'Qual matéria?',
        diff_easy:'Fácil',diff_easy_d:'Começando',diff_med:'Médio',diff_med_d:'Já sei um pouco',
        diff_hard:'Difícil',diff_hard_d:'Quero desafio',form_submit:'Achar Meu Robô',
        subj_math:'Matemática',subj_sci:'Ciências',subj_pt:'Português',
        subj_geo:'Geografia',subj_art:'Artes',subj_hist:'História',
        q_of:'Questão {n} de {t}',q_hear:'Ouvir',q_next:'Próxima',q_continue:'Continuar',q_finish:'Finalizar',
        fb_correct:'Muito bem!',fb_wrong:'Quase!',
        levelup_title:'Subiu de nível!',levelup_msg:'Continua assim, você está indo bem.',levelup_btn:'Continuar',
        stat_xp:'XP Total',stat_correct:'Acertos',stat_level:'Nível',ach_title:'Conquistas',
        levels_t:'Mapa de Níveis',levels_s:'Escolha um robô.',
        about_t:'Sobre o CyberKids',about_s:'Plataforma de ensino feita pra crianças.',
        ab1_t:'Acessibilidade',ab1_d:'Voz e modo "passa o cursor pra ouvir". Tudo audível.',
        ab2_t:'Gamificação',ab2_d:'Aprende como num jogo: XP, níveis, conquistas.',
        ab3_t:'Adaptativo',ab3_d:'As questões mudam conforme seu nível.',
        ab4_t:'6 robôs',ab4_d:'Cada um com personalidade e matéria própria.',
        ab5_t:'4 idiomas',ab5_d:'Português, inglês, espanhol e francês.',
        ab6_t:'Seguro',ab6_d:'Sem propaganda. Foco no aprendizado.',
        name_ph:'seu nome',age_ph:'ex: 8',
        sp_welcome:'Bem-vindo ao CyberKids.',sp_voice_on:'Voz ativada.',
        sp_a11y_on:'Acessibilidade ativada. Passe o cursor pelos elementos.',
        sp_correct:'Parabéns, correto.',sp_wrong:'Quase. A resposta certa é',sp_levelup:'Parabéns, você subiu de nível.',
        locked:'Conclua o nível anterior',avail:'Seu nível atual',done:'Concluído',play:'Jogar',replay:'Rever',
        aventureiro:'Aventureiro',
        lvl1:'Iniciante',lvl2:'Explorador',lvl3:'Aprendiz',lvl4:'Estudante',lvl5:'Pensador',
        lvl6:'Sábio',lvl7:'Especialista',lvl8:'Mestre',lvl9:'Gênio',lvl10:'Lendário'
    },
    en: {
        nav_home:'Home',nav_robots:'Robots',nav_form:'Form',nav_levels:'Map',nav_profile:'Profile',nav_about:'About',
        hero_tag:'hey, kid!',hero_pre:'Learn with the',hero_main:'CyberKids Robots',
        hero_sub:'Robots that teach school subjects in a fun way.',
        cta_start:'Start',cta_meet:'Meet Robots',how_a:'How it',how_b:'works',
        how_sub:'Three steps and you are learning.',
        step1_t:'Fill the form',step1_d:'Tell us the subject and your level.',
        step2_t:'Meet your robot',step2_d:'A robot becomes your teacher and buddy.',
        step3_t:'Level up',step3_d:'Answer, gain XP, evolve like a game.',
        robots_a:'The',robots_b:'robots',robots_sub:'Each expert in one subject.',
        form_h_t:'Tell us about you',form_h_s:'A few questions to find your robot.',
        form_name:'What is your name?',form_age:'How old are you?',
        form_diff:'Difficulty?',form_subj:'Which subject?',
        diff_easy:'Easy',diff_easy_d:'Starting out',diff_med:'Medium',diff_med_d:'I know a bit',
        diff_hard:'Hard',diff_hard_d:'Challenge me',form_submit:'Find My Robot',
        subj_math:'Math',subj_sci:'Science',subj_pt:'Portuguese',
        subj_geo:'Geography',subj_art:'Arts',subj_hist:'History',
        q_of:'Question {n} of {t}',q_hear:'Hear it',q_next:'Next',q_continue:'Continue',q_finish:'Finish',
        fb_correct:'Well done!',fb_wrong:'Close!',
        levelup_title:'Level up!',levelup_msg:'Keep going, you are doing great.',levelup_btn:'Continue',
        stat_xp:'Total XP',stat_correct:'Correct',stat_level:'Level',ach_title:'Achievements',
        levels_t:'Level Map',levels_s:'Pick a robot.',
        about_t:'About CyberKids',about_s:'Learning platform made for kids.',
        ab1_t:'Accessibility',ab1_d:'Voice and hover-to-read mode. Everything audible.',
        ab2_t:'Gamified',ab2_d:'Learn like a game: XP, levels, achievements.',
        ab3_t:'Adaptive',ab3_d:'Questions match your level.',
        ab4_t:'6 robots',ab4_d:'Each with their own personality and subject.',
        ab5_t:'4 languages',ab5_d:'Portuguese, English, Spanish, French.',
        ab6_t:'Safe',ab6_d:'No ads. Just learning.',
        name_ph:'your name',age_ph:'e.g. 8',
        sp_welcome:'Welcome to CyberKids.',sp_voice_on:'Voice on.',
        sp_a11y_on:'Accessibility on. Hover the elements to hear them.',
        sp_correct:'Correct, well done.',sp_wrong:'Almost. The correct answer is',sp_levelup:'Congrats, you leveled up.',
        locked:'Finish the previous level',avail:'Your current level',done:'Completed',play:'Play',replay:'Replay',
        aventureiro:'Adventurer',
        lvl1:'Beginner',lvl2:'Explorer',lvl3:'Apprentice',lvl4:'Student',lvl5:'Thinker',
        lvl6:'Sage',lvl7:'Expert',lvl8:'Master',lvl9:'Genius',lvl10:'Legendary'
    },
    es: {
        nav_home:'Inicio',nav_robots:'Robots',nav_form:'Form',nav_levels:'Mapa',nav_profile:'Perfil',nav_about:'Acerca',
        hero_tag:'¡hola, niño!',hero_pre:'Aprende con los',hero_main:'Robots CyberKids',
        hero_sub:'Robots que enseñan materias escolares de forma divertida.',
        cta_start:'Empezar',cta_meet:'Ver Robots',how_a:'Cómo',how_b:'funciona',
        how_sub:'Tres pasos y ya estás aprendiendo.',
        step1_t:'Llena el form',step1_d:'Dinos qué materia y qué nivel.',
        step2_t:'Conoce tu robot',step2_d:'Un robot será tu profe y amigo.',
        step3_t:'Sube de nivel',step3_d:'Responde, gana XP, evoluciona como un juego.',
        robots_a:'Los',robots_b:'robots',robots_sub:'Cada uno experto en una materia.',
        form_h_t:'Cuéntanos de ti',form_h_s:'Unas preguntas para encontrar tu robot.',
        form_name:'¿Cuál es tu nombre?',form_age:'¿Cuántos años tienes?',
        form_diff:'¿Tu dificultad?',form_subj:'¿Qué materia?',
        diff_easy:'Fácil',diff_easy_d:'Empezando',diff_med:'Medio',diff_med_d:'Ya sé algo',
        diff_hard:'Difícil',diff_hard_d:'Quiero reto',form_submit:'Encontrar Mi Robot',
        subj_math:'Matemáticas',subj_sci:'Ciencias',subj_pt:'Portugués',
        subj_geo:'Geografía',subj_art:'Artes',subj_hist:'Historia',
        q_of:'Pregunta {n} de {t}',q_hear:'Escuchar',q_next:'Siguiente',q_continue:'Continuar',q_finish:'Terminar',
        fb_correct:'¡Muy bien!',fb_wrong:'¡Casi!',
        levelup_title:'¡Subiste de nivel!',levelup_msg:'Sigue así, lo estás haciendo genial.',levelup_btn:'Continuar',
        stat_xp:'XP Total',stat_correct:'Aciertos',stat_level:'Nivel',ach_title:'Logros',
        levels_t:'Mapa de Niveles',levels_s:'Elige un robot.',
        about_t:'Sobre CyberKids',about_s:'Plataforma de aprendizaje para niños.',
        ab1_t:'Accesibilidad',ab1_d:'Voz y modo "pasa el cursor para oír". Todo audible.',
        ab2_t:'Gamificado',ab2_d:'Aprende como un juego: XP, niveles, logros.',
        ab3_t:'Adaptativo',ab3_d:'Las preguntas se ajustan a tu nivel.',
        ab4_t:'6 robots',ab4_d:'Cada uno con su personalidad y materia.',
        ab5_t:'4 idiomas',ab5_d:'Portugués, inglés, español y francés.',
        ab6_t:'Seguro',ab6_d:'Sin publicidad. Solo aprendizaje.',
        name_ph:'tu nombre',age_ph:'ej: 8',
        sp_welcome:'Bienvenido a CyberKids.',sp_voice_on:'Voz activada.',
        sp_a11y_on:'Accesibilidad activada. Pasa el cursor sobre los elementos.',
        sp_correct:'Correcto, muy bien.',sp_wrong:'Casi. La respuesta correcta es',sp_levelup:'Enhorabuena, subiste de nivel.',
        locked:'Termina el nivel anterior',avail:'Tu nivel actual',done:'Completado',play:'Jugar',replay:'Repetir',
        aventureiro:'Aventurero',
        lvl1:'Iniciante',lvl2:'Explorador',lvl3:'Aprendiz',lvl4:'Estudiante',lvl5:'Pensador',
        lvl6:'Sabio',lvl7:'Experto',lvl8:'Maestro',lvl9:'Genio',lvl10:'Legendario'
    },
    fr: {
        nav_home:'Accueil',nav_robots:'Robots',nav_form:'Form',nav_levels:'Carte',nav_profile:'Profil',nav_about:'À propos',
        hero_tag:'salut, enfant !',hero_pre:'Apprends avec les',hero_main:'Robots CyberKids',
        hero_sub:'Des robots qui enseignent les matières scolaires de façon ludique.',
        cta_start:'Commencer',cta_meet:'Voir Robots',how_a:'Comment ça',how_b:'marche',
        how_sub:'Trois étapes et tu apprends.',
        step1_t:'Remplis le form',step1_d:'Dis-nous quelle matière et quel niveau.',
        step2_t:'Rencontre ton robot',step2_d:'Un robot devient ton prof et copain.',
        step3_t:'Monte de niveau',step3_d:"Réponds, gagne de l'XP, évolue comme un jeu.",
        robots_a:'Les',robots_b:'robots',robots_sub:"Chacun expert d'une matière.",
        form_h_t:'Parle-nous de toi',form_h_s:'Quelques questions pour trouver ton robot.',
        form_name:'Ton prénom ?',form_age:'Quel âge as-tu ?',
        form_diff:'Ta difficulté ?',form_subj:'Quelle matière ?',
        diff_easy:'Facile',diff_easy_d:'Je débute',diff_med:'Moyen',diff_med_d:"J'en sais un peu",
        diff_hard:'Dur',diff_hard_d:'Du défi',form_submit:'Trouver Mon Robot',
        subj_math:'Maths',subj_sci:'Sciences',subj_pt:'Portugais',
        subj_geo:'Géographie',subj_art:'Arts',subj_hist:'Histoire',
        q_of:'Question {n} sur {t}',q_hear:'Écouter',q_next:'Suivant',q_continue:'Continuer',q_finish:'Finir',
        fb_correct:'Bravo !',fb_wrong:'Presque !',
        levelup_title:'Niveau supérieur !',levelup_msg:'Continue, tu te débrouilles bien.',levelup_btn:'Continuer',
        stat_xp:'XP Total',stat_correct:'Réussis',stat_level:'Niveau',ach_title:'Succès',
        levels_t:'Carte des Niveaux',levels_s:'Choisis un robot.',
        about_t:'À propos de CyberKids',about_s:"Plateforme d'apprentissage pour enfants.",
        ab1_t:'Accessibilité',ab1_d:'Voix et mode "survol pour entendre". Tout audible.',
        ab2_t:'Ludique',ab2_d:'Apprends comme un jeu : XP, niveaux, succès.',
        ab3_t:'Adaptatif',ab3_d:"Les questions s'adaptent à ton niveau.",
        ab4_t:'6 robots',ab4_d:'Chacun sa personnalité et sa matière.',
        ab5_t:'4 langues',ab5_d:'Portugais, anglais, espagnol, français.',
        ab6_t:'Sûr',ab6_d:'Pas de pub. Juste apprendre.',
        name_ph:'ton prénom',age_ph:'ex : 8',
        sp_welcome:'Bienvenue sur CyberKids.',sp_voice_on:'Voix activée.',
        sp_a11y_on:'Accessibilité activée. Survole les éléments pour les entendre.',
        sp_correct:'Correct, bravo.',sp_wrong:'Presque. La bonne réponse est',sp_levelup:'Bravo, tu montes de niveau.',
        locked:'Termine le niveau précédent',avail:'Ton niveau actuel',done:'Terminé',play:'Jouer',replay:'Rejouer',
        aventureiro:'Aventurier',
        lvl1:'Débutant',lvl2:'Explorateur',lvl3:'Apprenti',lvl4:'Étudiant',lvl5:'Penseur',
        lvl6:'Sage',lvl7:'Expert',lvl8:'Maître',lvl9:'Génie',lvl10:'Légendaire'
    }
};

/* ── ROBÔS ── */
const ROBOTS = [
    {
        id:'mateus', name:'Mateus', emoji:'🤖', sk:'subj_math', dk:'matematica', color:'#4D96FF',
        desc:{ pt:'Especialista em números, contas e geometria.', en:'Expert in numbers, arithmetic and geometry.', es:'Experto en números, cuentas y geometría.', fr:'Expert en nombres, calculs et géométrie.' },
        hint:{ pt:['Pensa com calma!','Vamos calcular!','Você consegue!'], en:['Think calmly!','Let us compute!','You got this!'], es:['¡Piensa con calma!','¡A calcular!','¡Tú puedes!'], fr:['Réfléchis calmement !','Calculons !','Tu peux le faire !'] }
    },
    {
        id:'luna', name:'Luna', emoji:'🔬', sk:'subj_sci', dk:'ciencias', color:'#6BCB77',
        desc:{ pt:'Adora experimentos e descobertas.', en:'Loves experiments and discoveries.', es:'Le encantan los experimentos.', fr:'Adore les expériences et découvertes.' },
        hint:{ pt:['Observe e descubra!','A ciência é incrível!','Cientista não desiste!'], en:['Observe and discover!','Science rocks!','Scientists never quit!'], es:['¡Observa y descubre!','¡La ciencia mola!','¡Un científico no se rinde!'], fr:['Observe et découvre !','La science est géniale !','Un scientifique abandonne jamais !'] }
    },
    {
        id:'leo', name:'Léo', emoji:'📚', sk:'subj_pt', dk:'portugues', color:'#FF6B9D',
        desc:{ pt:'Campeão das palavras, leitura e gramática.', en:'Word champion: reading and grammar.', es:'Campeón de palabras: lectura y gramática.', fr:'Champion des mots : lecture et grammaire.' },
        hint:{ pt:['Palavras têm poder!','Leia com calma.','Cada palavra conta!'], en:['Words have power!','Read calmly.','Every word counts!'], es:['¡Las palabras tienen poder!','Lee con calma.','¡Cada palabra cuenta!'], fr:['Les mots ont du pouvoir !','Lis calmement.','Chaque mot compte !'] }
    },
    {
        id:'geo', name:'Geo', emoji:'🌎', sk:'subj_geo', dk:'geografia', color:'#FFD23F',
        desc:{ pt:'Viajante do mundo: países, mapas e culturas.', en:'World traveler: countries, maps, cultures.', es:'Viajero del mundo: países, mapas, culturas.', fr:'Voyageur du monde : pays, cartes, cultures.' },
        hint:{ pt:['O mundo é gigante!','Vamos explorar.','Cada lugar tem história!'], en:['The world is huge!','Let us explore.','Every place has a story!'], es:['¡El mundo es enorme!','Vamos a explorar.','¡Cada lugar tiene historia!'], fr:['Le monde est immense !','Explorons.','Chaque lieu a une histoire !'] }
    },
    {
        id:'arty', name:'Arty', emoji:'🎨', sk:'subj_art', dk:'artes', color:'#FF6B35',
        desc:{ pt:'Artista: cores, formas, música e expressão.', en:'Artist: colors, shapes, music, expression.', es:'Artista: colores, formas, música.', fr:'Artiste : couleurs, formes, musique.' },
        hint:{ pt:['Crie com amor!','Toda arte é linda!','Expresse-se!'], en:['Create with love!','All art is beautiful!','Express yourself!'], es:['¡Crea con amor!','¡Todo arte es lindo!','¡Exprésate!'], fr:['Crée avec amour !','Tout art est beau !','Exprime-toi !'] }
    },
    {
        id:'crono', name:'Crono', emoji:'⏳', sk:'subj_hist', dk:'historia', color:'#9B5DE5',
        desc:{ pt:'Viajante do tempo: passado e civilizações.', en:'Time traveler: history and civilizations.', es:'Viajero del tiempo: historia y civilizaciones.', fr:'Voyageur du temps : histoire et civilisations.' },
        hint:{ pt:['O passado ensina!','Aventura no tempo!','Grandes histórias!'], en:['The past teaches!','Time adventure!','Great stories!'], es:['¡El pasado enseña!','¡Aventura en el tiempo!','¡Grandes historias!'], fr:['Le passé enseigne !','Aventure temporelle !','De grandes histoires !'] }
    }
];

/* ── BANCO DE QUESTÕES ── */
const QUESTIONS = {
    matematica: {
        facil: [
            {q:'Quanto é 3 + 4?',opts:['6','7','8','5'],ans:1,exp:'3 + 4 = 7.'},
            {q:'Quantas patas tem um cachorro?',opts:['2','6','4','8'],ans:2,exp:'Cachorro tem 4 patas.'},
            {q:'Quanto é 10 - 3?',opts:['8','6','7','5'],ans:2,exp:'10 menos 3 é 7.'},
            {q:'Qual número vem depois do 9?',opts:['8','11','10','12'],ans:2,exp:'Depois do 9 vem o 10.'},
            {q:'Quanto é 2 × 3?',opts:['5','7','4','6'],ans:3,exp:'2 vezes 3 é 6.'}
        ],
        medio: [
            {q:'Quanto é 25 + 37?',opts:['52','62','61','63'],ans:1,exp:'25 + 37 = 62.'},
            {q:'Quanto é 8 × 7?',opts:['54','56','48','63'],ans:1,exp:'8 × 7 = 56.'},
            {q:'Qual é a metade de 48?',opts:['22','26','24','20'],ans:2,exp:'48 ÷ 2 = 24.'},
            {q:'Quanto é 100 - 37?',opts:['73','63','53','83'],ans:1,exp:'100 - 37 = 63.'},
            {q:'Quantos lados tem um hexágono?',opts:['5','7','8','6'],ans:3,exp:'Hexágono tem 6 lados.'}
        ],
        dificil: [
            {q:'Quanto é 153 + 289?',opts:['442','441','432','452'],ans:0,exp:'153 + 289 = 442.'},
            {q:'MMC de 4 e 6?',opts:['24','8','12','6'],ans:2,exp:'MMC(4,6) = 12.'},
            {q:'15% de 200?',opts:['25','35','20','30'],ans:3,exp:'15% de 200 = 30.'},
            {q:'Área de um quadrado lado 9cm?',opts:['36cm²','81cm²','72cm²','45cm²'],ans:1,exp:'9 × 9 = 81cm².'},
            {q:'Quanto é √144?',opts:['11','13','14','12'],ans:3,exp:'12 × 12 = 144.'}
        ]
    },
    ciencias: {
        facil: [
            {q:'O que as plantas precisam para crescer?',opts:['Só água','Sol, água e terra','Só sol','Só terra'],ans:1,exp:'Sol, água e terra.'},
            {q:'Como os peixes respiram?',opts:['Pelo nariz','Pela boca','Pelas brânquias','Pela pele'],ans:2,exp:'Pelas brânquias.'},
            {q:'O que é um herbívoro?',opts:['Come carne','Come plantas','Come tudo','Come insetos'],ans:1,exp:'Come plantas.'},
            {q:'Qual planeta fica mais perto do Sol?',opts:['Terra','Vênus','Mercúrio','Marte'],ans:2,exp:'Mercúrio.'},
            {q:'Água gelada vira o quê?',opts:['Vapor','Gás','Líquida','Gelo'],ans:3,exp:'Vira gelo.'}
        ],
        medio: [
            {q:'Qual gás as plantas produzem?',opts:['Nitrogênio','CO₂','Oxigênio','Hidrogênio'],ans:2,exp:'Oxigênio.'},
            {q:'Quantos ossos no corpo adulto?',opts:['106','206','306','406'],ans:1,exp:'206 ossos.'},
            {q:'O que é estratosfera?',opts:['Oceano','Solo','Atmosfera','Manto'],ans:2,exp:'Camada da atmosfera.'},
            {q:'Lagarta vira borboleta:',opts:['Metamorfose','Evolução','Mutação','Hibernação'],ans:0,exp:'Metamorfose.'},
            {q:'Maior órgão do corpo?',opts:['Coração','Fígado','Cérebro','Pele'],ans:3,exp:'A pele.'}
        ],
        dificil: [
            {q:'Fórmula da água?',opts:['CO₂','H₂O','O₂','NaCl'],ans:1,exp:'H₂O.'},
            {q:'O que é mitose?',opts:['Digestão','Divisão celular','Respiração','Morte'],ans:1,exp:'Divisão celular.'},
            {q:'Camada líquida da Terra?',opts:['Crosta','Manto','Núcleo externo','Núcleo interno'],ans:2,exp:'Núcleo externo.'},
            {q:'O que é DNA?',opts:['Proteína','Ácido nucléico','Lipídio','Carboidrato'],ans:1,exp:'Ácido nucléico.'},
            {q:'Velocidade da luz?',opts:['300 km/s','300.000 km/s','3.000 km/s','30.000 km/s'],ans:1,exp:'300.000 km/s.'}
        ]
    },
    portugues: {
        facil: [
            {q:'Quantas vogais o alfabeto tem?',opts:['4','6','5','7'],ans:2,exp:'A, E, I, O, U — 5 vogais.'},
            {q:'O que é substantivo?',opts:['Ação','Nome','Qualidade','Modo'],ans:1,exp:'Nome de seres e coisas.'},
            {q:'Plural de "flor"?',opts:['flores','flors','floras','flore'],ans:0,exp:'Flores.'},
            {q:'O que é sílaba?',opts:['Frase','Letra','Grupo de sons','Parágrafo'],ans:2,exp:'Grupo de sons.'},
            {q:'Sinônimo de "bonito"?',opts:['Feio','Lindo','Triste','Grande'],ans:1,exp:'Lindo.'}
        ],
        medio: [
            {q:'O que é adjetivo?',opts:['Nome','Ação','Qualifica','Conectivo'],ans:2,exp:'Qualifica o substantivo.'},
            {q:'"olhos são estrelas" é:',opts:['Metonímia','Hipérbole','Metáfora','Ironia'],ans:2,exp:'Metáfora.'},
            {q:'Sílabas de "borboleta":',opts:['bor-bo-le-ta','bo-rbo-le-ta','borbo-le-ta','borb-ole-ta'],ans:0,exp:'bor-bo-le-ta.'},
            {q:'Verbo no infinitivo é:',opts:['Passado','Forma básica','Futuro','Substantivo'],ans:1,exp:'Forma básica do verbo.'},
            {q:'Plural de "cidadão"?',opts:['cidadões','cidadão','cidadãos','cidadons'],ans:2,exp:'Cidadãos.'}
        ],
        dificil: [
            {q:'O que é pleonasmo?',opts:['Contradição','Repetição','Exagero','Ironia'],ans:1,exp:'Repetição desnecessária.'},
            {q:'Função do travessão?',opts:['Listar','Fala','Explicar','Vírgula'],ans:1,exp:'Indica fala.'},
            {q:'O que é catacrese?',opts:['Metáfora gasta','Hipérbole','Comparação','Ironia'],ans:0,exp:'Metáfora desgastada.'},
            {q:'"Meu caro amigo" é:',opts:['Antítese','Ironia','Eufemismo','Pleonasmo'],ans:3,exp:'Pleonasmo.'},
            {q:'Período coordenado:',opts:['Sem relação','Encaixada','Independentes','Uma só'],ans:2,exp:'Orações independentes.'}
        ]
    },
    geografia: {
        facil: [
            {q:'Capital do Brasil?',opts:['São Paulo','Rio','Brasília','Salvador'],ans:2,exp:'Brasília.'},
            {q:'Quantos continentes existem?',opts:['5','6','7','4'],ans:2,exp:'7 continentes.'},
            {q:'Maior oceano?',opts:['Atlântico','Índico','Ártico','Pacífico'],ans:3,exp:'Pacífico.'},
            {q:'Brasil está em qual hemisfério?',opts:['Norte','Sul e Oeste','Norte e Leste','Só Sul'],ans:1,exp:'Sul e Oeste.'},
            {q:'Maior país em área?',opts:['China','EUA','Brasil','Rússia'],ans:3,exp:'Rússia.'}
        ],
        medio: [
            {q:'Maior rio da América do Sul?',opts:['São Francisco','Paraná','Amazonas','Orinoco'],ans:2,exp:'Amazonas.'},
            {q:'Trópico de Capricórnio?',opts:['Equador','23,5°S','Meridiano 0','Círculo polar'],ans:1,exp:'Paralelo 23,5°S.'},
            {q:'Quantos estados o Brasil tem?',opts:['24','26','27','25'],ans:1,exp:'26 + DF.'},
            {q:'País mais populoso?',opts:['Índia','China','EUA','Indonésia'],ans:0,exp:'Índia.'},
            {q:'Amazônia é o quê?',opts:['Deserto','Floresta','Savana','Tundra'],ans:1,exp:'Floresta tropical.'}
        ],
        dificil: [
            {q:'O que é PIB?',opts:['Produto Interno Bruto','Plano Básico','Indústria','Plano Interno'],ans:0,exp:'Produto Interno Bruto.'},
            {q:'O que forma montanhas?',opts:['Vulcanismo','Tectonismo','Intemperismo','Erosão'],ans:1,exp:'Tectonismo.'},
            {q:'Bioma Caatinga é:',opts:['Floresta','Savana','Semi-árido BR','Pampa'],ans:2,exp:'Semi-árido único do Brasil.'},
            {q:'Clima do Sul do Brasil?',opts:['Equatorial','Tropical','Subtropical','Semi-árido'],ans:2,exp:'Subtropical.'},
            {q:'Longitude se mede a partir de:',opts:['Equador','Capricórnio','Greenwich','Polo Norte'],ans:2,exp:'Meridiano de Greenwich.'}
        ]
    },
    artes: {
        facil: [
            {q:'Cores primárias?',opts:['Verde, laranja, roxo','Vermelho, azul, amarelo','Rosa, verde, azul','Preto, branco, cinza'],ans:1,exp:'Vermelho, azul, amarelo.'},
            {q:'O que é escultura?',opts:['Pintura','Obra 3D','Foto','Desenho'],ans:1,exp:'Obra tridimensional.'},
            {q:'Tem teclas preto e branco?',opts:['Violão','Flauta','Piano','Bateria'],ans:2,exp:'Piano.'},
            {q:'O que é aquarela?',opts:['Tinta grossa','Tinta com água','Escultura','Foto'],ans:1,exp:'Tinta com água.'},
            {q:'Quem pintou a Monalisa?',opts:['Michelangelo','Picasso','Da Vinci','Rembrandt'],ans:2,exp:'Leonardo da Vinci.'}
        ],
        medio: [
            {q:'O que é impressionismo?',opts:['Abstrato','Captura luz','Medieval','Digital'],ans:1,exp:'Captura impressões de luz.'},
            {q:'Notas musicais?',opts:['A-G','Dó a Si','1-7','Acordes'],ans:1,exp:'Dó, Ré, Mi, Fá, Sol, Lá, Si.'},
            {q:'O que é perspectiva?',opts:['Cor','Profundidade','Pincel','Música'],ans:1,exp:'Sensação de profundidade.'},
            {q:'Tarsila do Amaral foi:',opts:['Escritora','Escultora','Pintora modernista','Fotógrafa'],ans:2,exp:'Pintora modernista BR.'},
            {q:'O que é fresco?',opts:['Escultura','Pintura em parede úmida','Foto','Gravura'],ans:1,exp:'Pintura em reboco úmido.'}
        ],
        dificil: [
            {q:'Arte Barroca é:',opts:['Simples','Rica em detalhes','Abstrata','Digital'],ans:1,exp:'Detalhes e dramaticidade.'},
            {q:'Estilo do Picasso?',opts:['Impressionismo','Surrealismo','Cubismo','Romantismo'],ans:2,exp:'Cubismo.'},
            {q:'Contraponto é:',opts:['Ritmo','Melodias sobrepostas','Sopro','Dissonância'],ans:1,exp:'Melodias simultâneas.'},
            {q:'Escola Bauhaus?',opts:['Clássica','Arte e design','Música','Escultura'],ans:1,exp:'Uniu arte e design.'},
            {q:'Pátina é:',opts:['Tinta','Alteração pelo tempo','Moldagem','Base'],ans:1,exp:'Camada formada pelo tempo.'}
        ]
    },
    historia: {
        facil: [
            {q:'Quem descobriu o Brasil?',opts:['D. Pedro I','Cabral','Colombo','Vasco da Gama'],ans:1,exp:'Pedro Álvares Cabral.'},
            {q:'Independência do Brasil?',opts:['1800','1822','1889','1500'],ans:1,exp:'1822.'},
            {q:'D. Pedro I foi:',opts:['Presidente','1º Imperador','Descobridor','Rei PT'],ans:1,exp:'Primeiro Imperador.'},
            {q:'Escravidão no Brasil foi:',opts:['Trabalho livre','Trabalho forçado','Comércio','Educação'],ans:1,exp:'Trabalho forçado até 1888.'},
            {q:'República proclamada em:',opts:['1822','1889','1900','1808'],ans:1,exp:'1889.'}
        ],
        medio: [
            {q:'Revolução Industrial foi:',opts:['Agrícola','Máquinas','Política','Cultural'],ans:1,exp:'Máquinas e fábricas.'},
            {q:'Zumbi dos Palmares foi:',opts:['Rei PT','Líder quilombola','Descobridor','Imperador'],ans:1,exp:'Líder dos Palmares.'},
            {q:'2ª Guerra Mundial:',opts:['Cidades','1939-1945','Fria','Civil'],ans:1,exp:'1939-1945.'},
            {q:'Feudalismo é:',opts:['Capitalismo','Moderno','Medieval','Romano'],ans:2,exp:'Sistema medieval.'},
            {q:'Império Romano ficava em:',opts:['América','Europa','Ásia','África'],ans:1,exp:'Europa e adjacências.'}
        ],
        dificil: [
            {q:'Tratado de Tordesilhas (1494):',opts:['Paz BR-PT','Divisão PT-ES','Independência','Comércio'],ans:1,exp:'Divisão de terras PT/ES.'},
            {q:'Simón Bolívar libertou:',opts:['América do Norte','América do Sul','França','Espanha'],ans:1,exp:'Países sul-americanos.'},
            {q:'Revolução Francesa (1789):',opts:['Operária','Queda monarquia','Pacífica','Industrial'],ans:1,exp:'Derrubou a monarquia.'},
            {q:'Holocausto foi:',opts:['Medieval','Genocídio nazista','Russa','Colonial'],ans:1,exp:'Extermínio de judeus.'},
            {q:'Guerra Fria foi:',opts:['EUA-URSS armada','Disputa EUA-URSS','Civil EUA','Europeia'],ans:1,exp:'Tensão EUA-URSS 1947-1991.'}
        ]
    }
};

/* ── CONSTANTES DE NÍVEL ── */
const LEVEL_KEYS = ['lvl1','lvl2','lvl3','lvl4','lvl5','lvl6','lvl7','lvl8','lvl9','lvl10'];
const LEVEL_XP   = [0, 100, 250, 450, 700, 1000, 1400, 1900, 2500, 3200];

const SPEECH_LANG = { pt:'pt-BR', en:'en-US', es:'es-ES', fr:'fr-FR' };

const ACH_LABELS = {
    pt:{ first:'🌟 Primeira', streak3:'🔥 3 em sequência', xp100:'⚡ 100 XP', xp500:'💎 500 XP', correct10:'✅ 10 acertos', level5:'👑 Nível 5' },
    en:{ first:'🌟 First', streak3:'🔥 3 in a row', xp100:'⚡ 100 XP', xp500:'💎 500 XP', correct10:'✅ 10 correct', level5:'👑 Level 5' },
    es:{ first:'🌟 Primera', streak3:'🔥 3 seguidas', xp100:'⚡ 100 XP', xp500:'💎 500 XP', correct10:'✅ 10 aciertos', level5:'👑 Nivel 5' },
    fr:{ first:'🌟 Première', streak3:"🔥 3 d'affilée", xp100:'⚡ 100 XP', xp500:'💎 500 XP', correct10:'✅ 10 réussis', level5:'👑 Niveau 5' }
};
