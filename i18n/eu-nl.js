I18N.register('nl', {
  meta: { title: 'EU-beleidsreis: Van Idee tot Wet' },
  welcome: {
    stars: '★ ★ ★ ★ ★',
    heading: 'De EU-beleidsreis',
    subheading: 'Van Idee tot Europese Wet',
    body: 'Hoe wordt een beleidsidee bindende wetgeving in 27 landen voor 450 miljoen mensen? Deze interactieve reis neemt je mee door het EU-wetgevingsproces — van de ontwerptafels van de Commissie tot de triloogtafel waar Parlement, Raad en Commissie een compromis smeden.',
    button: 'Begin de reis'
  },
  story: {
    introPhase: 'Introductie',
    introTitle: 'De EU-wetgevingsreis'
  },
  nav: {
    back: '← Terug',
    next: 'Volgende →',
    finish: 'Voltooien ✓',
    stepCounter: 'Stap {{current}} van {{total}}'
  },
  controls: {
    hint: '🖱 Slepen om te draaien  ·  Scrollen om te zoomen',
    click: 'Klik op gebouw voor details'
  },
  tooltip: {
    institutionDetail: '<strong>{{name}}</strong><br>{{role}}'
  },
  institutions: {
    commission: {
      name: 'Europese Commissie', short: 'Commissie',
      role: 'Stelt wetgeving voor · Hoedster van de Verdragen',
      desc: 'De Europese Commissie is de politiek onafhankelijke uitvoerende macht van de EU. Alleen zij heeft het recht om nieuwe EU-wetgeving voor te stellen. Ze voert ook EU-besluiten uit, handhaaft EU-verdragen en beheert de dagelijkse EU-zaken. De 27 Commissarissen — één per lidstaat — vormen het College van Commissarissen en vergaderen wekelijks.',
      trilogue: 'In de triloog treedt de Commissie op als eerlijke makelaar en technisch expert. Ze kan compromisteksten voorstellen en — cruciaal — kan haar voorstel volledig intrekken als de onderhandelingen te ver afwijken van de oorspronkelijke bedoeling.',
      facts: [
        '27 Commissarissen, één per lidstaat, politiek onafhankelijk',
        'Ongeveer 32.000 medewerkers verdeeld over Directoraten-Generaal (DG\'s)',
        'Hoofdkwartier in het Berlaymont-gebouw, Brussel',
        'Exclusief "initiatiefrecht": alleen zij kan formeel EU-wetgeving voorstellen',
        'Voorzitter gekozen door het Parlement na voordracht door de Europese Raad'
      ]
    },
    parliament: {
      name: 'Europees Parlement', short: 'Parlement',
      role: 'Direct gekozen wetgever · Stem van de EU-burgers',
      desc: 'Het Europees Parlement is de enige direct gekozen EU-instelling — 720 Europarlementsleden gekozen door burgers om de vijf jaar. Het Parlement debatteert en stemt over EU-wetgeving samen met de Raad, controleert de Commissie, keurt de EU-begroting goed en kan de Commissie met een tweederdemeerderheid afkeuren.',
      trilogue: 'Het triloogteam van het Parlement wordt geleid door de Rapporteur — het leidende Europarlementslid dat aan het dossier is toegewezen — ondersteund door schaduwrapporteurs van alle politieke fracties en commissiecoördinatoren. Zij dragen een mandaat dat door de commissie is goedgekeurd.',
      facts: [
        '720 leden van het Europees Parlement (MEP\'s), elke 5 jaar gekozen',
        'Georganiseerd in ~7 politieke fracties, niet nationale delegaties',
        'Plenaire vergaderingen in Straatsburg; commissies vergaderen in Brussel',
        'Kan de EU-begroting goedkeuren, wijzigen of verwerpen',
        'Commissies zijn de motor: 20+ gespecialiseerde commissies'
      ]
    },
    council: {
      name: 'Raad van de EU', short: 'Raad',
      role: 'Vertegenwoordigt lidstaatsregeringen · Medewetgever',
      desc: 'De Raad van de EU (ook wel de Raad van Ministers genoemd) brengt ministers van alle 27 lidstaten samen. De samenstelling wisselt per onderwerp — ECOFIN voor financiën, Landbouwraad voor landbouw, enz. De Raad deelt de wetgevende macht gelijkelijk met het Parlement en coördineert het beleid van de lidstaten.',
      trilogue: 'Het triloogteam van de Raad wordt geleid door het roulerende voorzitterschapsland (elke 6 maanden wisselend) en ondersteund door het COREPER — het Comité van Permanente Vertegenwoordigers (ambassadeurs). COREPER bereikt vooraf overeenstemming over de meeste standpunten voordat ministers bijeenkomen.',
      facts: [
        'Eén minister per lidstaat (samenstelling verschilt per onderwerp)',
        'Halfjaarlijks roulerend voorzitterschap: elk semester een ander land',
        'COREPER I & II: ambassadeurs die de meeste besluiten vooronderhandelen',
        'Gekwalificeerde meerderheid (QMV): 55% lidstaten + 65% EU-bevolking',
        'Sommige gebieden (belasting, buitenlands beleid) vereisen nog unanimiteit'
      ]
    }
  },
  journey: [
    {
      phase: 'Introductie', title: 'De EU-wetgevingsreis',
      desc: 'Hoe wordt een beleidsidee bindende wetgeving in 27 landen? De reis omvat drie instellingen — de Europese Commissie, het Europees Parlement en de Raad van de EU — die samenwerken via een gestructureerd proces. De kern is de "triloog": informele driepartijen-onderhandelingen die het merendeel van Europa\'s wetten opleveren.',
      callout: '<strong>De Gewone Wetgevingsprocedure (OLP)</strong> wordt gebruikt voor de meeste EU-wetgeving. Zowel het Parlement als de Raad moeten instemmen met een identieke tekst. Geen van beide kan alleen wetgeving aannemen.'
    },
    {
      phase: 'Commissie-initiatief', title: 'De Commissie stelt voor',
      desc: 'Alleen de Europese Commissie kan formeel EU-wetgeving voorstellen — dit is haar "initiatiefrecht". Commissiemedewerkers in gespecialiseerde Directoraten-Generaal (DG\'s) besteden maanden of jaren aan het opstellen van voorstellen: met openbare raadplegingen, hoorzittingen met belanghebbenden en gedetailleerde effectbeoordelingen voordat een tekst klaar is.',
      callout: '<strong>Waarom alleen de Commissie?</strong> Eén politiek onafhankelijk orgaan dat wetgeving voorstelt, zorgt ervoor dat voorstellen technisch solide en EU-breed zijn — niet gedreven door de nationale belangen van één enkele regering.'
    },
    {
      phase: 'Voorstel gelanceerd', title: 'Verzonden naar Parlement & Raad',
      desc: 'Het College van 27 Commissarissen neemt het voorstel formeel aan. Het wordt gelijktijdig doorgestuurd naar het Europees Parlement en de Raad van de EU, waarmee de officiële wetgevingsprocedure wordt gestart. Beide instellingen kunnen er nu parallel aan werken.',
      callout: '<strong>Nationale parlementen</strong> ontvangen het voorstel ook. Ze hebben 8 weken om een "gele kaart" te trekken als ze vinden dat de EU haar boekje te buiten gaat — handelt waar lidstaten zelf zouden moeten handelen (het subsidiariteitsbeginsel).'
    },
    {
      phase: 'Parlement — Eerste lezing', title: 'Parlementaire commissies aan het werk',
      desc: 'In het Parlement gaat het voorstel naar de relevante commissie (bijv. ECON voor financieel recht, ENVI voor milieu). Een Rapporteur — het leidende Europarlementslid — stelt een verslag op met voorgestelde amendementen. Alle politieke fracties dienen tegenamendementen in. Na de commissiestemming gaat de tekst naar de voltallige plenaire vergadering van 720 MEP\'s.',
      callout: '<strong>De Rapporteur</strong>-rol is zeer gewild: het geeft één MEP enorme invloed op de uiteindelijke wet. Rapporteurschappen worden toegewezen op basis van fractiegrootte en ideologische affiniteit met het onderwerp.'
    },
    {
      phase: 'Raad — Eerste lezing', title: 'Raadswerkgroepen overleggen',
      desc: 'Parallel daaraan werkt de Raad via zijn hiërarchie: Werkgroepen (technische experts van ministeries van lidstaten) → COREPER (ambassadeurs van alle 27 staten) → Ministers. Het roulerende voorzitterschapsland coördineert en zoekt bruggen tussen de 27 nationale standpunten.',
      callout: '<strong>COREPER</strong> (het Comité van Permanente Vertegenwoordigers) is de machinekamer. Deze ambassadeurs onderhandelen de meeste besluiten voor voordat ministers bijeenkomen. Overeengekomen punten worden "A-punten" — afgehamerd zonder debat op ministerieel niveau.'
    },
    {
      phase: 'Eerste lezingen', title: 'Standpunten aangenomen',
      desc: 'Het Parlement neemt zijn Eerste Lezingstandpunt aan in plenaire vergadering. De Raad neemt zijn eigen standpunt in. Als beide teksten identiek zijn, wordt de wet onmiddellijk aangenomen. Dit gebeurt in de praktijk bijna nooit — de teksten verschillen te veel, en de echte onderhandelingen vinden elders plaats.',
      callout: '<strong>Sinds de jaren \'90</strong> wordt ongeveer 90% van de EU-wetten afgehandeld via informele triloogonderhandelingen voordat de formele lezingen zijn afgerond. De formele stemmingen bekrachtigen dan wat al achter gesloten deuren is overeengekomen.'
    },
    {
      phase: 'Triloog', title: 'Triloogonderhandelingen beginnen',
      desc: 'Vertegenwoordigers van het Parlement en de Raad — plus de Commissie als bemiddelaar — ontmoeten elkaar informeel aan één tafel. Deze "trilogen" zijn waar de echte onderhandeling plaatsvindt. De Rapporteur van het Parlement staat tegenover het Raadsvoorzitterschap, met Commissiemedewerkers die technische ondersteuning en compromistaal bieden.',
      callout: '<strong>Trilogen zijn technisch gezien onofficieel</strong> — ze produceren zelf geen bindende rechtshandelingen. Toch bepalen ze de inhoud van de meeste EU-wetten. Critici noemen ze ondoorzichtig; voorstanders zeggen dat ze het EU-wetgevingsproces sneller en pragmatischer maken.'
    },
    {
      phase: 'Triloog', title: 'Aan de onderhandelingstafel',
      desc: 'Drie teams zitten tegenover elkaar aan tafel. Het Parlement duwt voor strengere regels; de Raad probeert de impact op nationaal recht te beperken; de Commissie verdedigt haar oorspronkelijke voorstel. Pakketdeals zijn gebruikelijk — toegeven op het ene artikel om te winnen op het andere. Rondes kunnen maanden of jaren duren.',
      callout: '<strong>Het veto van de Commissie:</strong> de Commissie kan op elk moment haar voorstel intrekken als de onderhandelingen een richting opgaan die ze fundamenteel afwijst. Deze zelden gebruikte bevoegdheid is een krachtig vangnet dat voorkomt dat de gesprekken te ver afdwalen.'
    },
    {
      phase: 'Politiek akkoord', title: 'Een deal is gesloten',
      desc: 'De drie delegaties bereiken een "politiek akkoord" — een informele deal over de compromistekst. Dit wordt aangekondigd met een persbericht van het Voorzitterschap en de Rapporteur. Maar het is nog geen wet: de tekst moet nog formeel worden bekrachtigd door beide instellingen via hun normale procedures.',
      callout: '<strong>Een akkoord is niet altijd het einde:</strong> het compromis moet worden bevestigd door de commissie en plenaire vergadering van het Parlement, en door het COREPER en de Raad. In zeldzame gevallen mislukken deze bevestigingen en worden de onderhandelingen heropend — wat politieke schade veroorzaakt.'
    },
    {
      phase: 'Formele aanname', title: 'Parlement en Raad stemmen',
      desc: 'Het Parlement stemt in plenaire vergadering (gewone meerderheid voor de meeste wetten). De Raad stemt — meestal met gekwalificeerde meerderheid: 55% van de lidstaten die 65% van de EU-bevolking vertegenwoordigen moet instemmen. Met de triloogdeal gedaan zijn deze stemmingen meestal formaliteiten, hoewel controversiële wetten soms op verzet stuiten.',
      callout: '<strong>QMV (Gekwalificeerde Meerderheid)</strong> was een baanbrekende hervorming: het voorkwam dat afzonderlijke staten alle wetgeving konden blokkeren. Maar gevoelige gebieden — belastingen, buitenlands beleid, EU-begrotingsregels, verdragswijzigingen — vereisen nog steeds unanimiteit van alle 27 lidstaten.'
    },
    {
      phase: 'In werking', title: 'Gepubliceerd in het Publicatieblad',
      desc: 'De wet wordt ondertekend door de voorzitters van het Parlement en de Raad en vervolgens gepubliceerd in het Publicatieblad van de Europese Unie. Verordeningen zijn vanaf dag één rechtstreeks van toepassing in alle 27 lidstaten. Richtlijnen geven lidstaten een termijn — doorgaans 2 jaar — om de regels in nationaal recht om te zetten.',
      callout: '<strong>De reis kost tijd:</strong> van Commissievoorstel tot definitieve wet duurt doorgaans 1–3 jaar; complexe wetgeving kan een decennium duren. De EU heeft sinds 1958 meer dan 100.000 rechtshandelingen aangenomen. Elke stap die je zojuist hebt gezien is ontworpen om democratische legitimiteit te waarborgen voor 450 miljoen mensen.'
    }
  ],
  explore: {
    teaser: '🌐 De EU is groter dan drie gebouwen. Klik op <strong>Verkennen</strong> om het volledige ecosysteem van agentschappen, rechtbanken en organen te ontdekken die de Europese wetgeving laten werken.',
    finishBtn: 'EU-ecosysteem verkennen →',
    title: 'Verken het EU-ecosysteem',
    subtitle: 'Beweeg over instellingen voor meer informatie',
    back: '← Terug naar de reis',
    bodies: {
      eeas: { name: 'Europese Dienst voor Extern Optreden', desc: 'De diplomatieke dienst van de EU, die buitenlandse zaken en veiligheidsbeleid beheert onder de Hoge Vertegenwoordiger.' },
      dg_comp: { name: 'DG Mededinging', desc: 'Het Commissie-directoraat dat EU-mededingingsrecht handhaaft, fusies beoordeelt en kartels bestrijdt.' },
      dg_trade: { name: 'DG Handel', desc: 'Onderhandelt handelsovereenkomsten namens alle 27 lidstaten met landen wereldwijd.' },
      eurostat: { name: 'Eurostat', desc: 'Het statistisch bureau van de EU, dat vergelijkbare gegevens levert voor alle lidstaten.' },
      jrc: { name: 'Gemeenschappelijk Centrum voor Onderzoek', desc: 'De eigen wetenschapsdienst van de Commissie, die onafhankelijk bewijs levert voor EU-beleidsvorming.' },
      olaf: { name: 'OLAF', desc: 'Het Europees Bureau voor Fraudebestrijding, dat fraude met de EU-begroting en corruptie in EU-instellingen onderzoekt.' },
      ombudsman: { name: 'Europese Ombudsman', desc: 'Onderzoekt klachten over wanbeheer door EU-instellingen en -organen.' },
      eprs: { name: 'Onderzoeksdienst EP', desc: 'Biedt onafhankelijk onderzoek en analyse aan leden van het Europees Parlement.' },
      court_auditors: { name: 'Europese Rekenkamer', desc: 'Controleert de EU-financiën om te waarborgen dat het budget correct wordt besteed en belastingbetalers waar voor hun geld krijgen.' },
      european_council: { name: 'Europese Raad', desc: 'Staatshoofden en regeringsleiders van alle 27 leden, die de politieke koers en prioriteiten van de EU bepalen.' },
      coreper: { name: 'COREPER', desc: 'Comité van Permanente Vertegenwoordigers — ambassadeurs die de meeste Raadsbesluiten vooronderhandelen.' },
      presidency: { name: 'Raadsvoorzitterschap', desc: 'Een lidstaat die 6 maanden lang de Raadsvergaderingen voorzit en de wetgevingsagenda bepaalt.' },
      ecb: { name: 'Europese Centrale Bank', desc: 'Beheert de euro en bepaalt het monetair beleid voor de 20 lidstaten van de eurozone.' },
      cjeu: { name: 'Hof van Justitie van de EU', desc: 'Het hoogste gerechtshof van de EU, dat ervoor zorgt dat EU-recht uniform wordt geïnterpreteerd en toegepast in alle lidstaten.' },
      eesc: { name: 'Europees Economisch en Sociaal Comité', desc: 'Adviesorgaan dat werkgevers, werknemers en het maatschappelijk middenveld vertegenwoordigt in de EU-wetgeving.' },
      cor: { name: 'Comité van de Regio\'s', desc: 'Adviesorgaan dat regionale en lokale overheden een stem geeft in EU-wetgeving.' },
      eib: { name: 'Europese Investeringsbank', desc: 'De leeninstelling van de EU, die projecten financiert ter ondersteuning van EU-beleidsdoelstellingen in Europa en daarbuiten.' },
      frontex: { name: 'Frontex', desc: 'Europees Grens- en Kustwachtagentschap, dat lidstaten ondersteunt bij het beheer van de buitengrenzen.' }
    }
  }
});
