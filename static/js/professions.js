
//    id          – unikāls nosaukums
//    category    – kategorija
//    name        – profesijas nosaukums
//    riasec      – 1–3 burti no R I A S E C, svarīgākais pirmais
//    onet        – O*NET-SOC kods
//    salary      – [no, līdz] eiro mēnesī (14.12.2026., avoti failā SALARIES.md)
//    description – īss apraksts
//    simulation  – ir/nav
//
//  RIASEC kodi ņemti no O*NET OnLine ("Interest Code" sarakstā
//  https://www.onetonline.org/explore/interests/ ), kodu pārbaude:
//  atver https://www.onetonline.org/link/summary/<onet kods>
//  O*NET OnLine: U.S. Department of Labor, Employment and Training
//  Administration; licence CC BY 4.0.

const SALARY_NOTE = "bruto mēnesī";

const CAT_MEDICINE = "Medicīna, veselība, sociālā palīdzība un psiholoģija";
const CAT_ARTS = "Māksla, mūzika, dizains un radošā industrija";
const CAT_BEAUTY = "Skaistumkopšana";
const CAT_BUSINESS = "Uzņēmējdarbība, finanses un ekonomika";
const CAT_ICT = "Elektronika, informācijas un komunikācijas tehnoloģijas (IKT)";
const CAT_SPORT = "Sports";

const professions = [

    // ---------- Medicīna, veselība, sociālā palīdzība un psiholoģija ----------
    {
        id: "gimenes-arsts",
        category: CAT_MEDICINE,
        name: "Ģimenes ārsts",
        riasec: "SI",
        onet: "29-1215.00",
        salary: [2785, 2785],
        description: "Nosaka diagnozi un ārstē visa vecuma pacientus, veic slimību profilaksi un, ja vajag, nosūta pie citiem speciālistiem.",
        simulation: ""
    },
    {
        id: "medicinas-masa",
        category: CAT_MEDICINE,
        name: "Medicīnas māsa",
        riasec: "SCI",
        onet: "29-1141.00",
        salary: [1089, 2248],
        description: "Aprūpē pacientus, palīdz īstenot ārsta nozīmēto ārstēšanu, uzrauga pacientu stāvokli un skaidro, kā rūpēties par veselību.",
        simulation: ""
    },
    {
        id: "fizioterapeits",
        category: CAT_MEDICINE,
        name: "Fizioterapeits",
        riasec: "SIR",
        onet: "29-1123.00",
        salary: [1364, 1893],
        description: "Palīdz cilvēkiem atgūt kustību spējas un mazināt sāpes pēc traumām vai slimībām, izmantojot vingrinājumus un citas terapijas metodes.",
        simulation: ""
    },
    {
        id: "psihologs",
        category: CAT_MEDICINE,
        name: "Klīniskais un konsultatīvais psihologs",
        riasec: "SI",
        onet: "19-3033.00",
        salary: [1145, 1797],
        description: "Izvērtē un palīdz risināt garīgās veselības un emocionālas problēmas, vedot sarunas ar klientiem un izmantojot psiholoģiskos testus.",
        simulation: ""
    },
    {
        id: "socialais-darbinieks",
        category: CAT_MEDICINE,
        name: "Sociālais darbinieks (bērnu, ģimeņu un skolu)",
        riasec: "S",
        onet: "21-1021.00",
        salary: [1296, 1581],
        description: "Palīdz bērniem un ģimenēm grūtās dzīves situācijās un sadarbojas ar skolām un iestādēm, lai nodrošinātu atbalstu.",
        simulation: ""
    },
    {
        id: "ergoterapeits",
        category: CAT_MEDICINE,
        name: "Ergoterapeits",
        riasec: "SI",
        onet: "29-1122.00",
        salary: [1200, 2248],
        description: "Palīdz cilvēkiem ar traumām, slimībām vai invaliditāti atgūt spēju paveikt ikdienas darbības un atgriezties darbā.",
        simulation: ""
    },

    // ---------- Māksla, mūzika, dizains un radošā industrija ----------
    {
        id: "grafiskais-dizainers",
        category: CAT_ARTS,
        name: "Grafiskais dizainers",
        riasec: "AC",
        onet: "27-1024.00",
        salary: [2500, 3000],
        description: "Veido vizuālo saturu – logotipus, plakātus, iepakojumus un digitālos materiālus –, lai skaidri un pievilcīgi nodotu ideju.",
        simulation: "yes"
    },
    {
        id: "interjera-dizainers",
        category: CAT_ARTS,
        name: "Interjera dizainers",
        riasec: "AR",
        onet: "27-1025.00",
        salary: [1820, 1900],
        description: "Plāno un noformē telpas, izvēloties krāsas, materiālus un mēbeles, lai tās būtu ērtas, skaistas un praktiskas.",
        simulation: ""
    },
    {
        id: "muzikis",
        category: CAT_ARTS,
        name: "Mūziķis un dziedātājs",
        riasec: "AE",
        onet: "27-2042.00",
        salary: [0, 0],
        description: "Izpilda mūziku uz skatuves vai ierakstu studijā, regulāri trenējas un gatavojas uzstāšanās auditorijas priekšā.",
        simulation: ""
    },
    {
        id: "fotografs",
        category: CAT_ARTS,
        name: "Fotogrāfs",
        riasec: "RA",
        onet: "27-4021.00",
        salary: [0, 0],
        description: "Fotografē cilvēkus, notikumus un priekšmetus, izvēlas kadru un apgaismojumu un apstrādā gatavos attēlus.",
        simulation: ""
    },
    {
        id: "animators",
        category: CAT_ARTS,
        name: "Animators un vizuālo efektu mākslinieks",
        riasec: "AR",
        onet: "27-1014.00",
        salary: [0, 0],
        description: "Veido animāciju un vizuālos efektus filmām, spēlēm un reklāmai, izmantojot datorprogrammas.",
        simulation: ""
    },
    {
        id: "videospelu-dizainers",
        category: CAT_ARTS,
        name: "Videospēļu dizainers",
        riasec: "AI",
        onet: "15-1255.01",
        salary: [1600, 3500],
        description: "Izdomā spēles ideju, noteikumus, pasauli un tēlus un plāno, kā spēle tiks spēlēta un kā tā izskatīsies.",
        simulation: ""
    },

    // ---------- Skaistumkopšana ----------
    {
        id: "frizieris",
        category: CAT_BEAUTY,
        name: "Frizieris",
        riasec: "RCS",
        onet: "39-5012.00",
        salary: [780, 1000],
        description: "Griež, krāso un veido matus, konsultē klientus par frizūrām un matu kopšanu.",
        simulation: ""
    },
    {
        id: "bardzinis",
        category: CAT_BEAUTY,
        name: "Bārddzinis",
        riasec: "RCS",
        onet: "39-5011.00",
        salary: [0, 0],
        description: "Griež vīriešu matus, kopj bārdu un ūsas, strādājot ar šķērēm, mašīnīti un bārdas skuvekli.",
        simulation: ""
    },
    {
        id: "manikira-meistars",
        category: CAT_BEAUTY,
        name: "Manikīra un pedikīra meistars",
        riasec: "RC",
        onet: "39-5092.00",
        salary: [0, 0],
        description: "Kopj nagus – apstrādā, krāso un noformē tos – un rūpējas par roku un kāju ādu.",
        simulation: ""
    },
    {
        id: "adas-kopsanas-specialists",
        category: CAT_BEAUTY,
        name: "Ādas kopšanas speciālists (kosmetologs)",
        riasec: "RS",
        onet: "39-5094.00",
        salary: [0, 0],
        description: "Veic sejas un ķermeņa ādas kopšanas procedūras un konsultē klientus par piemērotākajiem kopšanas līdzekļiem.",
        simulation: ""
    },
    {
        id: "vizazists",
        category: CAT_BEAUTY,
        name: "Vizāžists",
        riasec: "AR",
        onet: "39-5091.00",
        salary: [0, 0],
        description: "Uzklāj grimu skatuvei, kamerai vai pasākumiem, lai radītu noteiktu tēlu vai izceltu cilvēka skaistumu.",
        simulation: ""
    },

    // ---------- Uzņēmējdarbība, finanses un ekonomika ----------
    {
        id: "finansu-analitikis",
        category: CAT_BUSINESS,
        name: "Finanšu analītiķis",
        riasec: "CEI",
        onet: "13-2051.00",
        salary: [2000, 2500],
        description: "Analizē finanšu datus un tirgus, vērtē investīcijas un palīdz uzņēmumiem pieņemt lēmumus par naudas izmantošanu.",
        simulation: ""
    },
    {
        id: "gramatvedis",
        category: CAT_BUSINESS,
        name: "Grāmatvedis un auditors",
        riasec: "CEI",
        onet: "13-2011.00",
        salary: [1430, 3000],
        description: "Uzskaita un pārbauda uzņēmuma finanšu datus, gatavo pārskatus un nodrošina, ka viss atbilst noteikumiem.",
        simulation: ""
    },
    {
        id: "ekonomists",
        category: CAT_BUSINESS,
        name: "Ekonomists",
        riasec: "ICE",
        onet: "19-3011.00",
        salary: [1779, 2218],
        description: "Pēta, kā darbojas ekonomika, analizē datus un tendences un izstrādā prognozes un ieteikumus.",
        simulation: ""
    },
    {
        id: "marketinga-specialists",
        category: CAT_BUSINESS,
        name: "Tirgus pētījumu un mārketinga speciālists",
        riasec: "ECI",
        onet: "13-1161.00",
        salary: [2000, 2200],
        description: "Pēta klientu vēlmes un tirgu, lai palīdzētu uzņēmumam izlemt, ko, kam un kā pārdot.",
        simulation: ""
    },
    {
        id: "vadibas-analitikis",
        category: CAT_BUSINESS,
        name: "Vadības analītiķis (biznesa konsultants)",
        riasec: "CIE",
        onet: "13-1111.00",
        salary: [0, 0],
        description: "Analizē uzņēmuma darbu un iesaka, kā to padarīt efektīvāku, ietaupīt izmaksas vai palielināt peļņu.",
        simulation: ""
    },

    // ---------- Elektronika, informācijas un komunikācijas tehnoloģijas (IKT) ----------
    {
        id: "elektronikas-inzeniers",
        category: CAT_ICT,
        name: "Elektronikas inženieris",
        riasec: "RIC",
        onet: "17-2072.00",
        salary: [3200, 5500],
        description: "Projektē un pārbauda elektroniskas ierīces un sistēmas, piemēram, sakaru un vadības iekārtas.",
        simulation: ""
    },
    {
        id: "datoru-aparaturas-inzeniers",
        category: CAT_ICT,
        name: "Datoru aparatūras inženieris",
        riasec: "RIC",
        onet: "17-2061.00",
        salary: [0, 0],
        description: "Izstrādā un testē datoru sastāvdaļas – procesorus, shēmas plates un citas ierīces.",
        simulation: ""
    },
    {
        id: "digitalo-saskarnu-dizainers",
        category: CAT_ICT,
        name: "Tīmekļa un digitālo saskarņu dizainers",
        riasec: "IAC",
        onet: "15-1255.00",
        salary: [2500, 5000],
        description: "Veido tīmekļa vietņu un lietotņu izskatu un lietojamību, lai tās būtu skaidras un ērtas lietotājam.",
        simulation: ""
    },
    {
        id: "timekla-administrators",
        category: CAT_ICT,
        name: "Tīmekļa administrators",
        riasec: "CIE",
        onet: "15-1299.01",
        salary: [0, 0],
        description: "Uztur vietņu un sistēmu darbību, uzrauga to drošību un ātrdarbību un novērš problēmas.",
        simulation: ""
    },
    {
        id: "bi-analitikis",
        category: CAT_ICT,
        name: "Biznesa inteliģences analītiķis",
        riasec: "CIE",
        onet: "15-2051.01",
        salary: [2500, 3500],
        description: "Vāc un analizē uzņēmuma datus un veido pārskatus un grafikus, lai vadība varētu pieņemt pamatotus lēmumus.",
        simulation: ""
    },

    // ---------- Sports ----------
    {
        id: "fitnesa-instruktors",
        category: CAT_SPORT,
        name: "Fitnesa instruktors",
        riasec: "SR",
        onet: "39-9031.00",
        salary: [0, 0],
        description: "Vada individuālus un grupu treniņus, rāda vingrinājumus un palīdz cilvēkiem sasniegt fiziskās formas mērķus.",
        simulation: ""
    },
    {
        id: "sporta-treneris",
        category: CAT_SPORT,
        name: "Sporta treneris",
        riasec: "SER",
        onet: "27-2022.00",
        salary: [0, 0],
        description: "Māca un trenē sportistus, plāno treniņus un gatavo komandu vai sportistus sacensībām.",
        simulation: ""
    },
    {
        id: "profesionalais-sportists",
        category: CAT_SPORT,
        name: "Profesionāls sportists",
        riasec: "RES",
        onet: "27-2021.00",
        salary: [0, 0],
        description: "Regulāri trenējas un piedalās sacensībās izvēlētajā sporta veidā, uzturot augstu fizisko sagatavotību.",
        simulation: ""
    },
    {
        id: "sporta-traumu-terapeits",
        category: CAT_SPORT,
        name: "Sporta traumu terapeits",
        riasec: "SRI",
        onet: "29-9091.00",
        salary: [0, 0],
        description: "Palīdz novērst un ārstēt sportistu traumas, sniedz pirmo palīdzību un vada atveseļošanos.",
        simulation: ""
    },
    {
        id: "vingrojumu-fiziologs",
        category: CAT_SPORT,
        name: "Vingrojumu fiziologs",
        riasec: "RIS",
        onet: "29-1128.00",
        salary: [0, 0],
        description: "Izvērtē cilvēka fizisko sagatavotību un sastāda vingrojumu programmas veselības uzlabošanai un slimību profilaksei.",
        simulation: ""
    }
];
