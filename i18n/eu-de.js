I18N.register('de', {
  meta: { title: 'EU-Politikreise: Von der Idee zum Gesetz' },
  welcome: {
    stars: '★ ★ ★ ★ ★',
    heading: 'Die EU-Politikreise',
    subheading: 'Von der Idee zum europäischen Gesetz',
    body: 'Wie wird aus einer politischen Idee ein verbindliches Gesetz in 27 Ländern für 450 Millionen Menschen? Diese interaktive Reise führt Sie durch den EU-Gesetzgebungsprozess — von den Entwurfsräumen der Kommission bis zum Trilog-Tisch, an dem Parlament, Rat und Kommission einen Kompromiss schmieden.',
    button: 'Reise beginnen'
  },
  story: {
    introPhase: 'Einführung',
    introTitle: 'Die EU-Gesetzgebungsreise'
  },
  nav: {
    back: '← Zurück',
    next: 'Weiter →',
    finish: 'Abschließen ✓',
    stepCounter: 'Schritt {{current}} von {{total}}'
  },
  controls: {
    hint: '🖱 Ziehen zum Drehen  ·  Scrollen zum Zoomen',
    click: 'Gebäude anklicken für Details'
  },
  tooltip: {
    institutionDetail: '<strong>{{name}}</strong><br>{{role}}'
  },
  institutions: {
    commission: {
      name: 'Europäische Kommission', short: 'Kommission',
      role: 'Schlägt Gesetze vor · Hüterin der Verträge',
      desc: 'Die Europäische Kommission ist das politisch unabhängige Exekutivorgan der EU. Nur sie hat das Recht, neue EU-Gesetze vorzuschlagen. Sie setzt auch EU-Beschlüsse um, wahrt die EU-Verträge und verwaltet das Tagesgeschäft der EU. Ihre 27 Kommissare — einer pro Mitgliedstaat — bilden das Kollegium der Kommissare und tagen wöchentlich.',
      trilogue: 'Im Trilog fungiert die Kommission als ehrlicher Makler und technischer Experte. Sie kann Kompromisstexte vorschlagen und — entscheidend — kann ihren Vorschlag vollständig zurückziehen, wenn die Verhandlungen zu weit von der ursprünglichen Absicht abweichen.',
      facts: [
        '27 Kommissare, einer pro Mitgliedstaat, politisch unabhängig',
        'Etwa 32.000 Mitarbeiter in den Generaldirektionen (GD)',
        'Hauptsitz im Berlaymont-Gebäude, Brüssel',
        'Alleiniges Initiativrecht: nur sie kann formell EU-Gesetze vorschlagen',
        'Präsident vom Parlament gewählt nach Nominierung durch den Europäischen Rat'
      ]
    },
    parliament: {
      name: 'Europäisches Parlament', short: 'Parlament',
      role: 'Direkt gewählte Legislative · Stimme der EU-Bürger',
      desc: 'Das Europäische Parlament ist die einzige direkt gewählte EU-Institution — 720 Abgeordnete, alle fünf Jahre von den Bürgern gewählt. Das Parlament debattiert und verabschiedet EU-Gesetze gemeinsam mit dem Rat, kontrolliert die Kommission, genehmigt den EU-Haushalt und kann der Kommission mit Zweidrittelmehrheit das Misstrauen aussprechen.',
      trilogue: 'Das Trilog-Team des Parlaments wird vom Berichterstatter geleitet — dem federführenden Abgeordneten für die Akte — unterstützt von Schattenberichterstattern aller Fraktionen und Ausschusskoordinatoren. Sie tragen ein vom Ausschuss genehmigtes Mandat.',
      facts: [
        '720 Mitglieder des Europäischen Parlaments (MdEP), alle 5 Jahre gewählt',
        'Organisiert in ~7 Fraktionen, nicht in nationalen Delegationen',
        'Plenartagungen in Straßburg; Ausschüsse tagen in Brüssel',
        'Kann den EU-Haushalt genehmigen, ändern oder ablehnen',
        'Ausschüsse sind der Motor: 20+ Fachausschüsse'
      ]
    },
    council: {
      name: 'Rat der EU', short: 'Rat',
      role: 'Vertritt die Regierungen der Mitgliedstaaten · Mitgesetzgeber',
      desc: 'Der Rat der EU (auch Ministerrat genannt) bringt Minister aller 27 Mitgliedstaaten zusammen. Die Zusammensetzung wechselt je nach Thema — ECOFIN für Finanzen, Agrarrat für Landwirtschaft usw. Er teilt die Gesetzgebungsbefugnis gleichberechtigt mit dem Parlament und koordiniert die Politik der Mitgliedstaaten.',
      trilogue: 'Das Trilog-Team des Rates wird vom rotierenden Vorsitzland geleitet (alle 6 Monate wechselnd) und vom AStV unterstützt — dem Ausschuss der Ständigen Vertreter (Botschafter). Der AStV einigt sich vorab auf die meisten Positionen, bevor die Minister zusammenkommen.',
      facts: [
        'Ein Minister pro Mitgliedstaat (Zusammensetzung je nach Thema)',
        'Halbjährlich rotierende Präsidentschaft: jedes Semester ein anderes Land',
        'AStV I & II: Botschafter, die die meisten Entscheidungen vorverhandeln',
        'Qualifizierte Mehrheit (QMV): 55% der Staaten + 65% der EU-Bevölkerung',
        'Einige Bereiche (Steuern, Außenpolitik) erfordern weiterhin Einstimmigkeit'
      ]
    }
  },
  journey: [
    {
      phase: 'Einführung', title: 'Die EU-Gesetzgebungsreise',
      desc: 'Wie wird aus einer politischen Idee ein verbindliches Gesetz in 27 Ländern? Die Reise umfasst drei Institutionen — die Europäische Kommission, das Europäische Parlament und den Rat der EU — die in einem strukturierten Prozess zusammenarbeiten. Im Mittelpunkt steht der „Trilog": informelle Dreierverhandlungen, die den Großteil der europäischen Gesetze hervorbringen.',
      callout: '<strong>Das ordentliche Gesetzgebungsverfahren (OGV)</strong> wird für die meiste EU-Gesetzgebung verwendet. Sowohl das Parlament als auch der Rat müssen einem identischen Text zustimmen. Keiner kann allein Gesetze verabschieden.'
    },
    {
      phase: 'Kommissionsinitiative', title: 'Die Kommission schlägt vor',
      desc: 'Nur die Europäische Kommission kann formell EU-Gesetze vorschlagen — dies ist ihr „Initiativrecht". Kommissionsbeamte in spezialisierten Generaldirektionen (GD) verbringen Monate oder Jahre mit der Ausarbeitung von Vorschlägen: öffentliche Konsultationen, Anhörungen von Interessengruppen und detaillierte Folgenabschätzungen, bevor ein Text fertig ist.',
      callout: '<strong>Warum nur die Kommission?</strong> Ein einziges politisch unabhängiges Organ, das Gesetze vorschlägt, stellt sicher, dass Vorschläge technisch fundiert und EU-weit ausgerichtet sind — nicht von den nationalen Interessen einer einzelnen Regierung getrieben.'
    },
    {
      phase: 'Vorschlag gestartet', title: 'An Parlament und Rat gesendet',
      desc: 'Das Kollegium der 27 Kommissare nimmt den Vorschlag formell an. Er wird gleichzeitig an das Europäische Parlament und den Rat der EU übermittelt, womit das offizielle Gesetzgebungsverfahren eingeleitet wird. Beide Institutionen können nun parallel daran arbeiten.',
      callout: '<strong>Nationale Parlamente</strong> erhalten den Vorschlag ebenfalls. Sie haben 8 Wochen Zeit, eine „gelbe Karte" zu ziehen, wenn sie glauben, dass die EU ihre Kompetenzen überschreitet — dort handelt, wo die Mitgliedstaaten handeln sollten (das Subsidiaritätsprinzip).'
    },
    {
      phase: 'Parlament — Erste Lesung', title: 'Parlamentarische Ausschüsse bei der Arbeit',
      desc: 'Im Parlament geht der Vorschlag an den zuständigen Ausschuss (z.B. ECON für Finanzrecht, ENVI für Umwelt). Ein Berichterstatter — der federführende Abgeordnete — erstellt einen Bericht mit Änderungsanträgen. Alle Fraktionen reichen Gegenänderungsanträge ein. Nach der Abstimmung im Ausschuss geht der Text ins Plenum der 720 Abgeordneten.',
      callout: '<strong>Die Rolle des Berichterstatters</strong> ist sehr begehrt: Sie gibt einem einzelnen Abgeordneten enormen Einfluss auf das endgültige Gesetz. Berichterstatterschaften werden nach Fraktionsgröße und ideologischer Nähe zum Thema vergeben.'
    },
    {
      phase: 'Rat — Erste Lesung', title: 'Ratsarbeitsgruppen beraten',
      desc: 'Parallel dazu arbeitet der Rat über seine Hierarchie: Arbeitsgruppen (Fachexperten aus den Ministerien der Mitgliedstaaten) → AStV (Botschafter aller 27 Staaten) → Minister. Das rotierende Vorsitzland koordiniert und sucht Brücken zwischen den 27 nationalen Positionen.',
      callout: '<strong>Der AStV</strong> (Ausschuss der Ständigen Vertreter) ist der Maschinenraum. Diese Botschafter verhandeln die meisten Entscheidungen vor, bevor die Minister überhaupt zusammenkommen. Vereinbarte Punkte werden zu „A-Punkten" — ohne Debatte auf Ministerebene abgestempelt.'
    },
    {
      phase: 'Erste Lesungen', title: 'Standpunkte angenommen',
      desc: 'Das Parlament nimmt seinen Standpunkt in erster Lesung im Plenum an. Der Rat nimmt seinen eigenen Standpunkt an. Sind beide Texte identisch, wird das Gesetz sofort angenommen. In der Praxis geschieht dies fast nie — die Texte weichen zu stark voneinander ab, und die eigentlichen Verhandlungen finden anderswo statt.',
      callout: '<strong>Seit den 1990er Jahren</strong> werden etwa 90% der EU-Gesetze durch informelle Trilog-Verhandlungen geregelt, bevor die formellen Lesungen abgeschlossen sind. Die formellen Abstimmungen ratifizieren dann, was bereits hinter verschlossenen Türen vereinbart wurde.'
    },
    {
      phase: 'Trilog', title: 'Trilog-Verhandlungen beginnen',
      desc: 'Vertreter des Parlaments und des Rates — plus die Kommission als Vermittler — treffen sich informell an einem Tisch. Diese „Triloge" sind der Ort der eigentlichen Verhandlung. Der Berichterstatter des Parlaments steht der Ratspräsidentschaft gegenüber, während Kommissionsbeamte technische Unterstützung und Kompromissformulierungen liefern.',
      callout: '<strong>Triloge sind technisch gesehen inoffiziell</strong> — sie erzeugen selbst keine verbindlichen Rechtsakte. Dennoch bestimmen sie den Inhalt der meisten EU-Gesetze. Kritiker nennen sie intransparent; Befürworter sagen, sie machen die EU-Gesetzgebung schneller und pragmatischer.'
    },
    {
      phase: 'Trilog', title: 'Am Verhandlungstisch',
      desc: 'Drei Teams sitzen sich am Tisch gegenüber. Das Parlament drängt auf strengere Regeln; der Rat versucht, die Auswirkungen auf nationales Recht zu begrenzen; die Kommission verteidigt ihren ursprünglichen Vorschlag. Paketlösungen sind üblich — bei einem Artikel nachgeben, um bei einem anderen zu gewinnen. Runden können sich über Monate oder Jahre erstrecken.',
      callout: '<strong>Das Veto der Kommission:</strong> Die Kommission kann jederzeit ihren Vorschlag zurückziehen, wenn die Verhandlungen eine Richtung einschlagen, die sie grundlegend ablehnt. Diese selten genutzte Befugnis ist ein mächtiges Sicherheitsnetz, das verhindert, dass die Gespräche zu weit abdriften.'
    },
    {
      phase: 'Politische Einigung', title: 'Ein Deal ist geschlossen',
      desc: 'Die drei Delegationen erreichen eine „politische Einigung" — einen informellen Deal über den Kompromisstext. Dies wird mit einer Pressemitteilung der Präsidentschaft und des Berichterstatters angekündigt. Aber es ist noch kein Gesetz: Der Text muss noch formell von beiden Institutionen durch ihre normalen Verfahren gebilligt werden.',
      callout: '<strong>Eine Einigung ist nicht immer das Ende:</strong> Der Kompromiss muss vom Ausschuss und Plenum des Parlaments sowie vom AStV und dem Rat bestätigt werden. In seltenen Fällen scheitern diese Bestätigungen und die Verhandlungen werden wieder aufgenommen — was zu politischer Blamage führt.'
    },
    {
      phase: 'Formelle Annahme', title: 'Parlament und Rat stimmen ab',
      desc: 'Das Parlament stimmt im Plenum ab (einfache Mehrheit für die meisten Gesetze). Der Rat stimmt ab — üblicherweise mit qualifizierter Mehrheit: 55% der Mitgliedstaaten, die 65% der EU-Bevölkerung repräsentieren, müssen zustimmen. Nach dem Trilog-Deal sind diese Abstimmungen meist Formalitäten, obwohl kontroverse Gesetze manchmal auf Widerstand stoßen.',
      callout: '<strong>QMV (Qualifizierte Mehrheit)</strong> war eine wegweisende Reform: Sie verhinderte, dass einzelne Staaten alle Gesetzgebung blockieren konnten. Aber sensible Bereiche — Besteuerung, Außenpolitik, EU-Haushaltsregeln, Vertragsänderungen — erfordern weiterhin die einstimmige Zustimmung aller 27 Mitgliedstaaten.'
    },
    {
      phase: 'Inkrafttreten', title: 'Im Amtsblatt veröffentlicht',
      desc: 'Das Gesetz wird von den Präsidenten des Parlaments und des Rates unterzeichnet und dann im Amtsblatt der Europäischen Union veröffentlicht. Verordnungen gelten ab dem ersten Tag unmittelbar in allen 27 Mitgliedstaaten. Richtlinien geben den Mitgliedstaaten eine Frist — üblicherweise 2 Jahre — um die Regeln in nationales Recht umzusetzen.',
      callout: '<strong>Die Reise braucht Zeit:</strong> Vom Kommissionsvorschlag bis zum endgültigen Gesetz dauert es typischerweise 1–3 Jahre; komplexe Gesetzgebung kann ein Jahrzehnt dauern. Die EU hat seit 1958 über 100.000 Rechtsakte verabschiedet. Jeder Schritt, den Sie gerade gesehen haben, ist darauf ausgelegt, demokratische Legitimität für 450 Millionen Menschen zu gewährleisten.'
    }
  ],
  explore: {
    teaser: '🌐 Die EU ist größer als drei Gebäude. Klicken Sie auf <strong>Erkunden</strong>, um das vollständige Ökosystem aus Behörden, Gerichten und Gremien zu entdecken, die das europäische Recht zum Leben erwecken.',
    finishBtn: 'EU-Ökosystem erkunden →',
    title: 'Das EU-Ökosystem erkunden',
    subtitle: 'Bewegen Sie die Maus über Institutionen, um mehr zu erfahren',
    back: '← Zurück zur Reise',
    bodies: {
      eeas: { name: 'Europäischer Auswärtiger Dienst', desc: 'Der diplomatische Dienst der EU, der Außenpolitik und Sicherheitspolitik unter dem Hohen Vertreter verwaltet.' },
      dg_comp: { name: 'GD Wettbewerb', desc: 'Die Kommissionsdirektion, die EU-Wettbewerbsrecht durchsetzt, Fusionen prüft und Kartelle bekämpft.' },
      dg_trade: { name: 'GD Handel', desc: 'Verhandelt Handelsabkommen im Namen aller 27 Mitgliedstaaten mit Ländern weltweit.' },
      eurostat: { name: 'Eurostat', desc: 'Das Statistikamt der EU, das vergleichbare Daten über alle Mitgliedstaaten bereitstellt.' },
      jrc: { name: 'Gemeinsame Forschungsstelle', desc: 'Der hauseigene Wissenschaftsdienst der Kommission, der unabhängige Evidenz für die EU-Politikgestaltung liefert.' },
      olaf: { name: 'OLAF', desc: 'Das Europäische Amt für Betrugsbekämpfung, das Betrug am EU-Haushalt und Korruption in EU-Institutionen untersucht.' },
      ombudsman: { name: 'Europäischer Bürgerbeauftragter', desc: 'Untersucht Beschwerden über Missstände in der Verwaltung von EU-Institutionen und -Organen.' },
      eprs: { name: 'Wissenschaftlicher Dienst des EP', desc: 'Bietet den Mitgliedern des Europäischen Parlaments unabhängige Forschung und Analysen.' },
      court_auditors: { name: 'Europäischer Rechnungshof', desc: 'Prüft die EU-Finanzen, um sicherzustellen, dass der Haushalt korrekt ausgegeben wird und die Steuerzahler Wert für ihr Geld erhalten.' },
      european_council: { name: 'Europäischer Rat', desc: 'Staats- und Regierungschefs aller 27 Mitglieder, die die politische Richtung und Prioritäten der EU festlegen.' },
      coreper: { name: 'AStV', desc: 'Ausschuss der Ständigen Vertreter — Botschafter, die die meisten Ratsentscheidungen vorverhandeln.' },
      presidency: { name: 'Ratspräsidentschaft', desc: 'Ein Mitgliedstaat, der 6 Monate lang den Vorsitz der Ratssitzungen führt und die Gesetzgebungsagenda bestimmt.' },
      ecb: { name: 'Europäische Zentralbank', desc: 'Verwaltet den Euro und bestimmt die Geldpolitik für die 20 Mitgliedstaaten der Eurozone.' },
      cjeu: { name: 'Gerichtshof der EU', desc: 'Das oberste Gericht der EU, das sicherstellt, dass EU-Recht einheitlich ausgelegt und angewendet wird.' },
      eesc: { name: 'Europäischer Wirtschafts- und Sozialausschuss', desc: 'Beratendes Gremium, das Arbeitgeber, Arbeitnehmer und die Zivilgesellschaft in der EU-Gesetzgebung vertritt.' },
      cor: { name: 'Ausschuss der Regionen', desc: 'Beratendes Gremium, das regionalen und lokalen Behörden eine Stimme in der EU-Gesetzgebung gibt.' },
      eib: { name: 'Europäische Investitionsbank', desc: 'Der Finanzierungsarm der EU, der Projekte zur Unterstützung der EU-Politikziele in Europa und darüber hinaus finanziert.' },
      frontex: { name: 'Frontex', desc: 'Europäische Agentur für die Grenz- und Küstenwache, die Mitgliedstaaten bei der Verwaltung der Außengrenzen unterstützt.' }
    }
  }
});
