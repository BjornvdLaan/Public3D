I18N.register('en', {
  meta: { title: 'EU Policy Journey: From Idea to Law' },
  welcome: {
    stars: '★ ★ ★ ★ ★',
    heading: 'The EU Policy Journey',
    subheading: 'From Idea to European Law',
    body: 'How does a policy idea become binding law across 27 countries and 450 million people? This interactive journey takes you through the EU legislative process — from the Commission\'s drafting rooms to the trilogue table where Parliament, Council, and Commission forge a compromise.',
    button: 'Begin the Journey'
  },
  story: {
    introPhase: 'Introduction',
    introTitle: 'The EU Legislative Journey'
  },
  nav: {
    back: '← Back',
    next: 'Next →',
    finish: 'Finish ✓',
    stepCounter: 'Step {{current}} of {{total}}'
  },
  controls: {
    hint: '🖱 Drag to rotate  ·  Scroll to zoom',
    click: 'Click building for details'
  },
  tooltip: {
    institutionDetail: '<strong>{{name}}</strong><br>{{role}}'
  },
  institutions: {
    commission: {
      name: 'European Commission', short: 'Commission',
      role: 'Proposes legislation · Guardian of the Treaties',
      desc: 'The European Commission is the EU\'s politically independent executive arm. It alone has the right to propose new EU legislation. It also implements EU decisions, upholds EU treaties, and manages day-to-day EU business. Its 27 Commissioners — one per member state — form the College of Commissioners and meet weekly.',
      trilogue: 'In trilogue, the Commission acts as honest broker and technical expert. It can propose compromise texts and — crucially — can withdraw its proposal entirely if negotiations stray too far from the original intent.',
      facts: [
        '27 Commissioners, one per member state, politically independent',
        'About 32,000 staff across Directorates-General (DGs)',
        'Headquartered in the Berlaymont building, Brussels',
        'Sole "right of initiative": only it can formally propose EU law',
        'President elected by Parliament after European Council nomination'
      ]
    },
    parliament: {
      name: 'European Parliament', short: 'Parliament',
      role: 'Directly elected legislature · Voice of EU citizens',
      desc: 'The European Parliament is the only directly elected EU institution — 720 MEPs chosen by citizens every five years. Parliament debates and passes EU laws jointly with the Council, scrutinises the Commission, approves the EU budget, and can censure the Commission with a two-thirds majority.',
      trilogue: 'Parliament\'s trilogue team is led by the Rapporteur — the lead MEP assigned to the file — backed by shadow rapporteurs from all political groups and committee coordinators. They carry a mandate approved by the committee.',
      facts: [
        '720 Members of European Parliament (MEPs), elected every 5 years',
        'Organised into ~7 political groups, not national delegations',
        'Plenary sessions in Strasbourg; committees meet in Brussels',
        'Can approve, amend, or reject the EU budget',
        'Committees are the engine room: 20+ specialised committees'
      ]
    },
    council: {
      name: 'Council of the EU', short: 'Council',
      role: 'Represents member state governments · Co-legislator',
      desc: 'The Council of the EU (also called the Council of Ministers) brings together ministers from all 27 member states. Configuration changes by topic — ECOFIN for finance, Agri Council for agriculture, etc. It shares legislative power equally with Parliament and coordinates member state policies.',
      trilogue: 'The Council\'s trilogue team is led by the rotating Presidency country (changing every 6 months) and supported by COREPER — the Committee of Permanent Representatives (ambassadors). COREPER pre-agrees most positions before ministers meet.',
      facts: [
        'One minister per member state (configuration varies by topic)',
        '6-month rotating Presidency: different country chairs each semester',
        'COREPER I & II: ambassadors who pre-negotiate most decisions',
        'Qualified Majority Voting (QMV): 55% states + 65% of EU population',
        'Some areas (tax, foreign policy) still require unanimity'
      ]
    }
  },
  journey: [
    {
      phase: 'Introduction', title: 'The EU Legislative Journey',
      desc: 'How does a policy idea become binding law across 27 countries? The journey involves three institutions — the European Commission, the European Parliament, and the Council of the EU — working together through a structured process. At the heart of it all is the "trilogue": informal three-way negotiations that produce most of Europe\'s laws.',
      callout: '<strong>The Ordinary Legislative Procedure (OLP)</strong> is used for most EU legislation. Both Parliament and the Council must agree on an identical text. Neither can adopt law alone.'
    },
    {
      phase: 'Commission Initiative', title: 'The Commission Proposes',
      desc: 'Only the European Commission can formally propose EU legislation — this is its "right of initiative." Commission officials in specialised Directorates-General (DGs) spend months or years drafting proposals: running public consultations, stakeholder hearings, and detailed impact assessments before a text is ready.',
      callout: '<strong>Why only the Commission?</strong> Having a single politically independent body propose legislation ensures proposals are technically sound and EU-wide in scope — not driven by the national interests of any one government.'
    },
    {
      phase: 'Proposal Launched', title: 'Sent to Parliament & Council',
      desc: 'The College of 27 Commissioners formally adopts the proposal. It is simultaneously transmitted to the European Parliament and the Council of the EU, launching the official legislative procedure. Both institutions can now work on it in parallel.',
      callout: '<strong>National parliaments</strong> also receive the proposal. They have 8 weeks to raise a "yellow card" if they believe the EU is overstepping — acting where member states should act instead (the subsidiarity principle).'
    },
    {
      phase: 'Parliament — First Reading', title: 'Parliamentary Committees at Work',
      desc: 'In Parliament, the proposal goes to the relevant committee (e.g. ECON for financial law, ENVI for environment). A Rapporteur — the lead MEP — drafts a report with proposed amendments. All political groups submit counter-amendments. After the committee votes, the text goes to the full plenary of 720 MEPs.',
      callout: '<strong>The Rapporteur</strong> role is highly sought after: it gives one MEP enormous influence over the final law. Rapporteurships are allocated by political group size and ideological affinity with the topic.'
    },
    {
      phase: 'Council — First Reading', title: 'Council Working Parties Deliberate',
      desc: 'In parallel, the Council works through its hierarchy: Working Parties (technical experts from member state ministries) → COREPER (ambassadors of all 27 states) → Ministers. The rotating Presidency country coordinates, finding bridges between the 27 national positions.',
      callout: '<strong>COREPER</strong> (the Committee of Permanent Representatives) is the engine room. These ambassadors pre-negotiate most decisions before ministers even meet. Agreed items become "A points" — rubber-stamped without debate at ministerial level.'
    },
    {
      phase: 'First Readings', title: 'Positions Adopted',
      desc: 'Parliament adopts its First Reading Position in plenary. The Council adopts its own position. If both texts are identical, the law is immediately adopted. This almost never happens in practice — the texts differ too much, and the real deal-making happens elsewhere.',
      callout: '<strong>Since the 1990s</strong>, roughly 90% of EU laws are settled through informal trilogue negotiations before the formal readings conclude. The formal votes then ratify what was already agreed behind closed doors.'
    },
    {
      phase: 'Trilogue', title: 'Trilogue Negotiations Begin',
      desc: 'Representatives of Parliament and the Council — plus the Commission as broker — meet informally at a single table. These "trilogues" are where the real negotiation happens. Parliament\'s Rapporteur faces the Council Presidency, with Commission officials providing technical support and compromise language.',
      callout: '<strong>Trilogues are technically unofficial</strong> — they produce no binding legal acts themselves. Yet they determine the content of most EU laws. Critics call them opaque; defenders say they make EU lawmaking faster and more pragmatic.'
    },
    {
      phase: 'Trilogue', title: 'At the Negotiating Table',
      desc: 'Three teams face each other across the table. Parliament pushes for stronger rules; the Council tries to limit impact on national law; the Commission defends its original proposal. Package deals are common — conceding on one article to win on another. Rounds can stretch over months or years.',
      callout: '<strong>The Commission\'s veto:</strong> at any point, the Commission can withdraw its proposal if negotiations move in a direction it fundamentally opposes. This rarely used power is a powerful backstop that keeps talks from straying too far.'
    },
    {
      phase: 'Political Agreement', title: 'A Deal Is Struck',
      desc: 'The three delegations reach a "political agreement" — an informal deal on the compromise text. This is announced with a press release from the Presidency and Rapporteur. But it is not yet law: the text must still be formally endorsed by both institutions through their normal procedures.',
      callout: '<strong>Agreement isn\'t always the end:</strong> the compromise must be confirmed by Parliament\'s committee and plenary, and by COREPER and the Council. In rare cases these confirmations fail and negotiations reopen — causing political embarrassment.'
    },
    {
      phase: 'Formal Adoption', title: 'Parliament and Council Vote',
      desc: 'Parliament votes in plenary (simple majority for most laws). The Council votes — usually by Qualified Majority Voting: 55% of member states representing 65% of the EU\'s population must approve. With the trilogue deal done, these votes are usually formalities, though controversial laws sometimes face rebellions.',
      callout: '<strong>QMV (Qualified Majority Voting)</strong> was a landmark reform: it stopped single states from blocking all legislation. But sensitive areas — taxation, foreign policy, EU budget rules, treaty changes — still require unanimous agreement by all 27 member states.'
    },
    {
      phase: 'Into Force', title: 'Published in the Official Journal',
      desc: 'The law is signed by the Presidents of Parliament and the Council, then published in the Official Journal of the European Union. Regulations apply directly in all 27 member states from day one. Directives give member states a deadline — typically 2 years — to write the rules into national law.',
      callout: '<strong>The journey takes time:</strong> from Commission proposal to final law typically 1–3 years; complex legislation can take a decade. The EU has passed over 100,000 legal acts since 1958. Every step you\'ve just seen is designed to ensure democratic legitimacy across 450 million people.'
    }
  ],
  explore: {
    teaser: '🌐 The EU is bigger than three buildings. Click <strong>Explore</strong> to discover the full ecosystem of agencies, courts, and bodies that make European law work.',
    finishBtn: 'Explore EU Ecosystem →',
    title: 'Explore the EU Ecosystem',
    subtitle: 'Hover over institutions to learn more',
    back: '← Back to Journey',
    bodies: {
      eeas: { name: 'European External Action Service', desc: 'The EU\'s diplomatic service, managing foreign affairs and security policy under the High Representative.' },
      dg_comp: { name: 'DG Competition', desc: 'The Commission directorate enforcing EU competition law, reviewing mergers, and fighting cartels.' },
      dg_trade: { name: 'DG Trade', desc: 'Negotiates trade agreements on behalf of all 27 member states with countries worldwide.' },
      eurostat: { name: 'Eurostat', desc: 'The EU\'s statistical office, providing comparable data across all member states.' },
      jrc: { name: 'Joint Research Centre', desc: 'The Commission\'s in-house science service, providing independent evidence for EU policymaking.' },
      olaf: { name: 'OLAF', desc: 'The European Anti-Fraud Office, investigating fraud against the EU budget and corruption in EU institutions.' },
      ombudsman: { name: 'European Ombudsman', desc: 'Investigates complaints about maladministration by EU institutions and bodies.' },
      eprs: { name: 'EP Research Service', desc: 'Provides independent research and analysis to Members of the European Parliament.' },
      court_auditors: { name: 'European Court of Auditors', desc: 'Audits EU finances to ensure the budget is correctly spent and taxpayers get value for money.' },
      european_council: { name: 'European Council', desc: 'Heads of state or government of all 27 members, setting the EU\'s political direction and priorities.' },
      coreper: { name: 'COREPER', desc: 'Committee of Permanent Representatives — ambassadors who pre-negotiate most Council decisions.' },
      presidency: { name: 'Council Presidency', desc: 'A member state that chairs Council meetings for 6 months, setting the legislative agenda.' },
      ecb: { name: 'European Central Bank', desc: 'Manages the euro and sets monetary policy for the eurozone\'s 20 member states.' },
      cjeu: { name: 'Court of Justice of the EU', desc: 'The EU\'s supreme court, ensuring EU law is interpreted and applied uniformly across all member states.' },
      eesc: { name: 'European Economic & Social Committee', desc: 'Advisory body representing employers, workers, and civil society in EU lawmaking.' },
      cor: { name: 'Committee of the Regions', desc: 'Advisory body giving regional and local authorities a voice in EU legislation.' },
      eib: { name: 'European Investment Bank', desc: 'The EU\'s lending arm, financing projects that support EU policy objectives across Europe and beyond.' },
      frontex: { name: 'Frontex', desc: 'European Border and Coast Guard Agency, supporting member states in managing external borders.' }
    }
  }
});
