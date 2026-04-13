I18N.register('fr', {
  meta: { title: 'Le parcours politique de l\'UE : De l\'idée à la loi' },
  welcome: {
    stars: '★ ★ ★ ★ ★',
    heading: 'Le Parcours Politique de l\'UE',
    subheading: 'De l\'Idée à la Loi Européenne',
    body: 'Comment une idée politique devient-elle une loi contraignante dans 27 pays pour 450 millions de personnes ? Ce parcours interactif vous guide à travers le processus législatif de l\'UE — des bureaux de rédaction de la Commission à la table du trilogue où Parlement, Conseil et Commission forgent un compromis.',
    button: 'Commencer le parcours'
  },
  story: {
    introPhase: 'Introduction',
    introTitle: 'Le parcours législatif de l\'UE'
  },
  nav: {
    back: '← Retour',
    next: 'Suivant →',
    finish: 'Terminer ✓',
    stepCounter: 'Étape {{current}} sur {{total}}'
  },
  controls: {
    hint: '🖱 Glisser pour tourner  ·  Défiler pour zoomer',
    click: 'Cliquer sur un bâtiment pour les détails'
  },
  tooltip: {
    institutionDetail: '<strong>{{name}}</strong><br>{{role}}'
  },
  institutions: {
    commission: {
      name: 'Commission européenne', short: 'Commission',
      role: 'Propose la législation · Gardienne des traités',
      desc: 'La Commission européenne est le bras exécutif politiquement indépendant de l\'UE. Elle seule a le droit de proposer de nouvelles lois européennes. Elle met également en œuvre les décisions de l\'UE, fait respecter les traités et gère les affaires courantes. Ses 27 Commissaires — un par État membre — forment le Collège des Commissaires et se réunissent chaque semaine.',
      trilogue: 'En trilogue, la Commission joue le rôle de médiateur honnête et d\'expert technique. Elle peut proposer des textes de compromis et — point crucial — peut retirer entièrement sa proposition si les négociations s\'écartent trop de l\'intention initiale.',
      facts: [
        '27 Commissaires, un par État membre, politiquement indépendants',
        'Environ 32 000 agents répartis dans les Directions générales (DG)',
        'Siège dans le bâtiment Berlaymont à Bruxelles',
        'Droit d\'initiative exclusif : elle seule peut proposer formellement une loi européenne',
        'Président élu par le Parlement après nomination par le Conseil européen'
      ]
    },
    parliament: {
      name: 'Parlement européen', short: 'Parlement',
      role: 'Législature directement élue · Voix des citoyens de l\'UE',
      desc: 'Le Parlement européen est la seule institution de l\'UE directement élue — 720 députés européens choisis par les citoyens tous les cinq ans. Le Parlement débat et vote les lois européennes conjointement avec le Conseil, contrôle la Commission, approuve le budget de l\'UE et peut censurer la Commission à la majorité des deux tiers.',
      trilogue: 'L\'équipe de trilogue du Parlement est dirigée par le Rapporteur — le député européen principal assigné au dossier — soutenu par les rapporteurs fictifs de tous les groupes politiques et les coordinateurs de commission. Ils portent un mandat approuvé par la commission.',
      facts: [
        '720 députés au Parlement européen, élus tous les 5 ans',
        'Organisés en ~7 groupes politiques, pas en délégations nationales',
        'Sessions plénières à Strasbourg ; commissions à Bruxelles',
        'Peut approuver, amender ou rejeter le budget de l\'UE',
        'Les commissions sont le moteur : 20+ commissions spécialisées'
      ]
    },
    council: {
      name: 'Conseil de l\'UE', short: 'Conseil',
      role: 'Représente les gouvernements des États membres · Co-législateur',
      desc: 'Le Conseil de l\'UE (aussi appelé Conseil des ministres) réunit les ministres des 27 États membres. Sa configuration change selon le sujet — ECOFIN pour les finances, Conseil Agriculture pour l\'agriculture, etc. Il partage le pouvoir législatif à parts égales avec le Parlement et coordonne les politiques des États membres.',
      trilogue: 'L\'équipe de trilogue du Conseil est dirigée par le pays assurant la présidence tournante (changeant tous les 6 mois) et soutenue par le COREPER — le Comité des représentants permanents (ambassadeurs). Le COREPER pré-négocie la plupart des positions avant la réunion des ministres.',
      facts: [
        'Un ministre par État membre (configuration variable selon le sujet)',
        'Présidence tournante de 6 mois : un pays différent chaque semestre',
        'COREPER I & II : ambassadeurs qui pré-négocient la plupart des décisions',
        'Vote à la majorité qualifiée (VMQ) : 55% des États + 65% de la population UE',
        'Certains domaines (fiscalité, politique étrangère) exigent encore l\'unanimité'
      ]
    }
  },
  journey: [
    {
      phase: 'Introduction', title: 'Le parcours législatif de l\'UE',
      desc: 'Comment une idée politique devient-elle une loi contraignante dans 27 pays ? Le parcours implique trois institutions — la Commission européenne, le Parlement européen et le Conseil de l\'UE — travaillant ensemble à travers un processus structuré. Au cœur de tout cela se trouve le « trilogue » : des négociations informelles à trois qui produisent la plupart des lois européennes.',
      callout: '<strong>La procédure législative ordinaire (PLO)</strong> est utilisée pour la majorité de la législation européenne. Le Parlement et le Conseil doivent s\'accorder sur un texte identique. Aucun des deux ne peut adopter une loi seul.'
    },
    {
      phase: 'Initiative de la Commission', title: 'La Commission propose',
      desc: 'Seule la Commission européenne peut formellement proposer une législation européenne — c\'est son « droit d\'initiative ». Les fonctionnaires de la Commission dans les Directions générales (DG) spécialisées passent des mois ou des années à rédiger des propositions : consultations publiques, auditions de parties prenantes et analyses d\'impact détaillées avant qu\'un texte soit prêt.',
      callout: '<strong>Pourquoi seulement la Commission ?</strong> Avoir un seul organe politiquement indépendant qui propose la législation garantit que les propositions sont techniquement solides et de portée européenne — non motivées par les intérêts nationaux d\'un seul gouvernement.'
    },
    {
      phase: 'Proposition lancée', title: 'Envoyée au Parlement et au Conseil',
      desc: 'Le Collège des 27 Commissaires adopte formellement la proposition. Elle est simultanément transmise au Parlement européen et au Conseil de l\'UE, lançant la procédure législative officielle. Les deux institutions peuvent désormais y travailler en parallèle.',
      callout: '<strong>Les parlements nationaux</strong> reçoivent également la proposition. Ils disposent de 8 semaines pour brandir un « carton jaune » s\'ils estiment que l\'UE outrepasse ses compétences — agissant là où les États membres devraient agir (le principe de subsidiarité).'
    },
    {
      phase: 'Parlement — Première lecture', title: 'Les commissions parlementaires au travail',
      desc: 'Au Parlement, la proposition est renvoyée à la commission compétente (par ex. ECON pour le droit financier, ENVI pour l\'environnement). Un Rapporteur — le député européen principal — rédige un rapport avec des amendements proposés. Tous les groupes politiques soumettent des contre-amendements. Après le vote en commission, le texte passe en séance plénière devant les 720 députés.',
      callout: '<strong>Le rôle de Rapporteur</strong> est très convoité : il donne à un seul député une influence considérable sur la loi finale. Les rapports sont attribués en fonction de la taille du groupe politique et de l\'affinité idéologique avec le sujet.'
    },
    {
      phase: 'Conseil — Première lecture', title: 'Les groupes de travail du Conseil délibèrent',
      desc: 'En parallèle, le Conseil travaille à travers sa hiérarchie : Groupes de travail (experts techniques des ministères nationaux) → COREPER (ambassadeurs des 27 États) → Ministres. Le pays assurant la présidence tournante coordonne, cherchant des ponts entre les 27 positions nationales.',
      callout: '<strong>Le COREPER</strong> (Comité des représentants permanents) est la salle des machines. Ces ambassadeurs pré-négocient la plupart des décisions avant même la réunion des ministres. Les points convenus deviennent des « points A » — entérinés sans débat au niveau ministériel.'
    },
    {
      phase: 'Premières lectures', title: 'Positions adoptées',
      desc: 'Le Parlement adopte sa position en première lecture en séance plénière. Le Conseil adopte sa propre position. Si les deux textes sont identiques, la loi est immédiatement adoptée. Cela n\'arrive presque jamais en pratique — les textes diffèrent trop, et les vraies négociations se déroulent ailleurs.',
      callout: '<strong>Depuis les années 1990</strong>, environ 90% des lois européennes sont réglées par des négociations informelles en trilogue avant la conclusion des lectures formelles. Les votes formels ratifient ensuite ce qui a déjà été convenu à huis clos.'
    },
    {
      phase: 'Trilogue', title: 'Les négociations en trilogue commencent',
      desc: 'Des représentants du Parlement et du Conseil — plus la Commission comme médiateur — se réunissent de manière informelle autour d\'une même table. Ces « trilogues » sont le lieu de la véritable négociation. Le Rapporteur du Parlement fait face à la Présidence du Conseil, avec les fonctionnaires de la Commission fournissant un soutien technique et un langage de compromis.',
      callout: '<strong>Les trilogues sont techniquement officieux</strong> — ils ne produisent eux-mêmes aucun acte juridique contraignant. Pourtant, ils déterminent le contenu de la plupart des lois européennes. Les critiques les qualifient d\'opaques ; les défenseurs affirment qu\'ils rendent la législation européenne plus rapide et pragmatique.'
    },
    {
      phase: 'Trilogue', title: 'À la table des négociations',
      desc: 'Trois équipes se font face autour de la table. Le Parlement pousse pour des règles plus strictes ; le Conseil tente de limiter l\'impact sur le droit national ; la Commission défend sa proposition initiale. Les accords globaux sont courants — céder sur un article pour gagner sur un autre. Les rounds peuvent s\'étendre sur des mois ou des années.',
      callout: '<strong>Le veto de la Commission :</strong> à tout moment, la Commission peut retirer sa proposition si les négociations prennent une direction qu\'elle rejette fondamentalement. Ce pouvoir rarement utilisé est un garde-fou puissant qui empêche les discussions de trop dévier.'
    },
    {
      phase: 'Accord politique', title: 'Un accord est trouvé',
      desc: 'Les trois délégations parviennent à un « accord politique » — un accord informel sur le texte de compromis. Celui-ci est annoncé par un communiqué de presse de la Présidence et du Rapporteur. Mais ce n\'est pas encore une loi : le texte doit encore être formellement approuvé par les deux institutions selon leurs procédures normales.',
      callout: '<strong>L\'accord n\'est pas toujours la fin :</strong> le compromis doit être confirmé par la commission et la plénière du Parlement, et par le COREPER et le Conseil. Dans de rares cas, ces confirmations échouent et les négociations reprennent — provoquant un embarras politique.'
    },
    {
      phase: 'Adoption formelle', title: 'Le Parlement et le Conseil votent',
      desc: 'Le Parlement vote en séance plénière (majorité simple pour la plupart des lois). Le Conseil vote — généralement à la majorité qualifiée : 55% des États membres représentant 65% de la population de l\'UE doivent approuver. Avec l\'accord de trilogue conclu, ces votes sont généralement des formalités, bien que les lois controversées rencontrent parfois des résistances.',
      callout: '<strong>Le VMQ (Vote à la Majorité Qualifiée)</strong> a été une réforme historique : il a empêché un seul État de bloquer toute la législation. Mais les domaines sensibles — fiscalité, politique étrangère, règles budgétaires de l\'UE, modifications des traités — exigent encore l\'accord unanime des 27 États membres.'
    },
    {
      phase: 'Entrée en vigueur', title: 'Publié au Journal officiel',
      desc: 'La loi est signée par les présidents du Parlement et du Conseil, puis publiée au Journal officiel de l\'Union européenne. Les règlements s\'appliquent directement dans les 27 États membres dès le premier jour. Les directives accordent aux États membres un délai — généralement 2 ans — pour transposer les règles en droit national.',
      callout: '<strong>Le parcours prend du temps :</strong> de la proposition de la Commission à la loi finale, il faut généralement 1 à 3 ans ; une législation complexe peut prendre une décennie. L\'UE a adopté plus de 100 000 actes juridiques depuis 1958. Chaque étape que vous venez de voir est conçue pour garantir la légitimité démocratique pour 450 millions de personnes.'
    }
  ],
  explore: {
    teaser: '🌐 L\'UE est bien plus grande que trois bâtiments. Cliquez sur <strong>Explorer</strong> pour découvrir l\'écosystème complet d\'agences, de tribunaux et d\'organes qui font fonctionner le droit européen.',
    finishBtn: 'Explorer l\'écosystème de l\'UE →',
    title: 'Explorez l\'écosystème de l\'UE',
    subtitle: 'Survolez les institutions pour en savoir plus',
    back: '← Retour au parcours',
    bodies: {
      eeas: { name: 'Service européen pour l\'action extérieure', desc: 'Le service diplomatique de l\'UE, gérant les affaires étrangères et la politique de sécurité sous le Haut Représentant.' },
      dg_comp: { name: 'DG Concurrence', desc: 'La direction de la Commission chargée de faire respecter le droit européen de la concurrence, d\'examiner les fusions et de lutter contre les cartels.' },
      dg_trade: { name: 'DG Commerce', desc: 'Négocie des accords commerciaux au nom des 27 États membres avec des pays du monde entier.' },
      eurostat: { name: 'Eurostat', desc: 'L\'office statistique de l\'UE, fournissant des données comparables pour tous les États membres.' },
      jrc: { name: 'Centre commun de recherche', desc: 'Le service scientifique interne de la Commission, fournissant des preuves indépendantes pour l\'élaboration des politiques européennes.' },
      olaf: { name: 'OLAF', desc: 'L\'Office européen de lutte antifraude, enquêtant sur les fraudes au budget de l\'UE et la corruption dans les institutions européennes.' },
      ombudsman: { name: 'Médiateur européen', desc: 'Enquête sur les plaintes de mauvaise administration par les institutions et organes de l\'UE.' },
      eprs: { name: 'Service de recherche du PE', desc: 'Fournit des recherches et analyses indépendantes aux membres du Parlement européen.' },
      court_auditors: { name: 'Cour des comptes européenne', desc: 'Audite les finances de l\'UE pour s\'assurer que le budget est correctement dépensé et que les contribuables en ont pour leur argent.' },
      european_council: { name: 'Conseil européen', desc: 'Chefs d\'État ou de gouvernement des 27 membres, définissant l\'orientation politique et les priorités de l\'UE.' },
      coreper: { name: 'COREPER', desc: 'Comité des représentants permanents — ambassadeurs qui pré-négocient la plupart des décisions du Conseil.' },
      presidency: { name: 'Présidence du Conseil', desc: 'Un État membre qui préside les réunions du Conseil pendant 6 mois, fixant l\'agenda législatif.' },
      ecb: { name: 'Banque centrale européenne', desc: 'Gère l\'euro et définit la politique monétaire pour les 20 États membres de la zone euro.' },
      cjeu: { name: 'Cour de justice de l\'UE', desc: 'La cour suprême de l\'UE, garantissant que le droit européen est interprété et appliqué uniformément dans tous les États membres.' },
      eesc: { name: 'Comité économique et social européen', desc: 'Organe consultatif représentant les employeurs, les travailleurs et la société civile dans la législation européenne.' },
      cor: { name: 'Comité des régions', desc: 'Organe consultatif donnant aux autorités régionales et locales une voix dans la législation européenne.' },
      eib: { name: 'Banque européenne d\'investissement', desc: 'Le bras financier de l\'UE, finançant des projets soutenant les objectifs politiques européens en Europe et au-delà.' },
      frontex: { name: 'Frontex', desc: 'Agence européenne de garde-frontières et de garde-côtes, soutenant les États membres dans la gestion des frontières extérieures.' }
    }
  }
});
