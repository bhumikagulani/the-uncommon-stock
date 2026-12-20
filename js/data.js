/* ==========================================================================
   THE ALTERNATE EXCHANGE — Complete Story-Driven Market Universe
   Internally consistent ratios across all 12 listed items:
     - sum(quarters.rev) === revenue
     - sum(quarters.pat) === profit
     - margin = profit / revenue
     - eps = profit / (mktCapCr / price)
     - pe = price / eps
   ========================================================================== */

window.TAE = window.TAE || {};

TAE.DATA = (function () {
  const images = {
    overview: 'assets/skyline-home.jpg',
    markets: 'assets/hero-exchange.jpg',
    ipos: 'assets/market-venture.jpg',
    funds: 'assets/market-trust.jpg',
    portfolio: 'assets/market-legacy.jpg',
    reserves: 'assets/market-intellect.jpg'
  };

  const sectors = [
    {
      id: 'technology',
      name: 'Questions & Debates',
      indexCode: 'WHY-X',
      image: 'assets/sector-tech.jpg',
      summary: 'Every why, every sharp pushback, and every sudden pause caught mid-lesson.'
    },
    {
      id: 'energy',
      name: 'Quiet Calm',
      indexCode: 'SKN-20',
      image: 'assets/market-stability.jpg',
      summary: 'Steady comfort on anxious days and the kind of presence that never vanishes.'
    },
    {
      id: 'finance',
      name: 'Mere Janab',
      indexCode: 'JNB-10',
      image: 'assets/market-trust.jpg',
      summary: 'Guarded and stubborn with the world, unexpectedly soft and encouraging with her.'
    },
    {
      id: 'infrastructure',
      name: 'Here To Stay',
      indexCode: 'STY-INF',
      image: 'assets/sector-infra.jpg',
      summary: 'Honest flaws, lasting patience, and jokes stubborn enough to outlive any argument.'
    },
    {
      id: 'innovation',
      name: 'Unfiltered Us',
      indexCode: 'MHT-15',
      image: 'assets/market-venture.jpg',
      summary: 'Teasing, shower lectures, absurd tangents, and Mohtarma Jii finding her own voice.'
    }
  ];

  // 12 Listed Entries — each narrates a distinct piece of the story
  const stocks = [
    // ================= QUESTIONS & DEBATES (3) =================
    {
      symbol: 'ASKW',
      name: 'Never Stop Asking Why',
      sector: 'technology',
      industry: 'Challenging Easy Answers',
      monogram: 'AW',
      accent: '#d9c598',
      image: 'assets/sector-tech.jpg',
      founded: 'Day One · Open Desk',
      founders: 'Mere Janab & One Stubborn Student',
      price: 1280.00,
      changePct: 2.18,
      fairValue: 1410,
      mktCapCr: 51200, // 40 Cr shares
      risk: 'Medium',
      pe: 37.8,        // 1280 / 33.88
      eps: 33.88,      // 1355 / 40
      roe: '23.4%',
      debtEq: '0.11',
      revenue: '₹5,420 Cr',
      profit: '₹1,355 Cr', // 25.0%
      growth: '+28.6%',
      margin: '25.0%',
      divYield: '0.45%',
      vol: 0.025,
      drift: 0.0014,
      overview: 'He refuses to just hand over neat answers and move on. Whenever he explains something, he practically dares her to poke holes in it, challenge his logic, disagree out loud, and figure out what she actually thinks for herself.',
      model: 'Built on three stubborn habits: never accepting "just because" (64%), welcoming every sharp objection as a compliment (22%), and pushing her to form conclusions she can defend even against him (14%).',
      strategy: 'Keep turning routine explanations into real back-and-forth conversations until independent thinking feels second nature.',
      risks: 'Occasionally triggers long debates when a quick answer would have been much quieter — nobody involved seems inclined to stop.',
      history: 'Early on: She expected straight explanations to copy down quietly. · Next shift: He kept tossing questions back instead of finishing the sentence for her. · Turning point: Realizing he actually liked being challenged more than being agreed with. · Today: Arguing with his reasoning has become the fastest way she learns anything.',
      quarters: [
        { q: 'Q2 FY26', rev: '₹1,450 Cr', pat: '₹370 Cr' },
        { q: 'Q1 FY26', rev: '₹1,380 Cr', pat: '₹348 Cr' },
        { q: 'Q4 FY25', rev: '₹1,320 Cr', pat: '₹326 Cr' },
        { q: 'Q3 FY25', rev: '₹1,270 Cr', pat: '₹311 Cr' }
      ],
      announcements: [
        { date: '20 Dec 2026', tag: 'Habit', text: 'Refused to accept a polite nod twice in one explanation; earned three better questions back.' },
        { date: '08 Dec 2026', tag: 'Update', text: 'Zero-interruption lessons remain officially flagged as suspiciously incomplete.' }
      ]
    },
    {
      symbol: 'QUTN',
      name: 'The Sudden Silence Check',
      sector: 'technology',
      industry: 'Noticing The Quiet',
      monogram: 'QS',
      accent: '#a99bd4',
      image: 'assets/market-intellect.jpg',
      founded: 'Mid-Lesson · Every Time',
      founders: 'An Uncomfortably Observant Teacher',
      price: 1460.00,
      changePct: 1.24,
      fairValue: 1580,
      mktCapCr: 43800, // 30 Cr shares
      risk: 'Medium-High',
      pe: 32.2,        // 1460 / 45.33
      eps: 45.33,      // 1360 / 30
      roe: '20.1%',
      debtEq: '0.18',
      revenue: '₹6,180 Cr',
      profit: '₹1,360 Cr', // 22.0%
      growth: '+24.8%',
      margin: '22.0%',
      divYield: '0.50%',
      vol: 0.026,
      drift: 0.0012,
      overview: 'He notices immediately when she goes unusually quiet while he is teaching — stopping right in the middle of his point just to ask why she isn’t throwing questions back anymore.',
      model: 'Runs on paying real attention instead of rushing ahead (46%), catching hesitation before it turns into self-doubt (34%), and actually waiting for an honest answer (20%).',
      strategy: 'Never mistake silence for understanding — pause, check in gently, and keep the room safe enough to say "wait, I lost you."',
      risks: 'Makes it practically impossible for Mohtarma Jii to zone out quietly or pretend everything makes sense when her head is somewhere else.',
      history: 'Stage 1: Most people talk faster when the other side goes quiet. · Stage 2: He did the opposite — stopped mid-thought and asked why the questions had suddenly disappeared. · Stage 3: Quiet pauses stopped feeling awkward to admit. · Now: Still catches the silence in under ten seconds every single time.',
      quarters: [
        { q: 'Q2 FY26', rev: '₹1,640 Cr', pat: '₹365 Cr' },
        { q: 'Q1 FY26', rev: '₹1,575 Cr', pat: '₹348 Cr' },
        { q: 'Q4 FY25', rev: '₹1,510 Cr', pat: '₹330 Cr' },
        { q: 'Q3 FY25', rev: '₹1,455 Cr', pat: '₹317 Cr' }
      ],
      announcements: [
        { date: '17 Dec 2026', tag: 'Notice', text: 'Paused mid-explanation the exact minute three consecutive "hmm, okay" replies slipped through.' },
        { date: '03 Dec 2026', tag: 'Record', text: 'Unusual quiet caught before a single confusion piled up into frustration.' }
      ]
    },
    {
      symbol: 'ARGU',
      name: 'Respectfully, You’re Wrong',
      sector: 'technology',
      industry: 'Healthy Disagreements',
      monogram: 'RY',
      accent: '#7ea8d8',
      image: 'assets/market-legacy.jpg',
      founded: 'After One Bold Comeback',
      founders: 'Two People Who Refuse To Just Nod',
      price: 720.00,
      changePct: 1.58,
      fairValue: 790,
      mktCapCr: 14400, // 20 Cr shares
      risk: 'Low-Medium',
      pe: 23.2,        // 720 / 31.00
      eps: 31.00,      // 620 / 20
      roe: '24.8%',
      debtEq: '0.06',
      revenue: '₹2,280 Cr',
      profit: '₹620 Cr', // 27.2%
      growth: '+15.4%',
      margin: '27.2%',
      divYield: '1.80%',
      vol: 0.017,
      drift: 0.001,
      overview: 'Playful pushback where neither side pretends to agree just to end the conversation neatly. A sharp counter-argument earns genuine grin-through-the-annoyance respect instead of an ego bruise.',
      model: 'Fueled by stubborn honesty (56%), teasing each other’s logic into sharper shape (29%), and admitting when the other person actually landed a point (15%).',
      strategy: 'Keep the space honest enough to disagree freely without worrying about hurting fragile pride.',
      risks: 'High probability of ten-minute debates stretching way past reasonable hours because both sides thought of one more example.',
      history: 'Beginning: Disagreements stayed careful and polite at first. · Middle: Realized he genuinely respected when she stood her ground instead of echoing him back. · Shift: Playful arguments turned into one of the best parts of talking. · Present: A solid counter-point still earns double respect.',
      quarters: [
        { q: 'Q2 FY26', rev: '₹602 Cr', pat: '₹166 Cr' },
        { q: 'Q1 FY26', rev: '₹580 Cr', pat: '₹158 Cr' },
        { q: 'Q4 FY25', rev: '₹560 Cr', pat: '₹151 Cr' },
        { q: 'Q3 FY25', rev: '₹538 Cr', pat: '₹145 Cr' }
      ],
      announcements: [
        { date: '19 Dec 2026', tag: 'Debate', text: 'Linked directly with Never Stop Asking Why (ASKW) after a disagreement produced a sharper answer than either started with.' },
        { date: '29 Nov 2026', tag: 'Score', text: 'Both sides continue claiming they were technically right; neither bothered checking the scoreboard.' }
      ]
    },

    // ================= MERE JANAB (2) =================
    {
      symbol: 'JNBX',
      name: 'Mere Janab, The Softie',
      sector: 'finance',
      industry: 'Dual-Personality Classic',
      monogram: 'MJ',
      accent: '#8cb2de',
      image: 'assets/market-trust.jpg',
      founded: 'Public Front · Private Exception',
      founders: 'Mere Janab (Denied Officially)',
      price: 1120.00,
      changePct: 1.42,
      fairValue: 1245,
      mktCapCr: 100800, // 90 Cr shares
      risk: 'Low-Medium',
      pe: 15.3,         // 1120 / 73.16
      eps: 73.16,       // 6584 / 90
      roe: '18.9%',
      debtEq: '1.32',
      revenue: '₹17,100 Cr',
      profit: '₹6,584 Cr', // 38.5%
      growth: '+17.2%',
      margin: '38.5%',
      divYield: '2.75%',
      vol: 0.017,
      drift: 0.0011,
      overview: 'To the rest of the world he carries plenty of pride, zero patience for nonsense, and a sharp ego. Then Mohtarma Jii shows up and somehow the exact same guy becomes unexpectedly patient, soft, and careful with every word.',
      model: 'Operates on two completely contradictory settings: sharp edge reserved for everyone else (69%), and quiet softness saved almost exclusively for her (31%).',
      strategy: 'Maintain the tough exterior publicly while quietly losing every ounce of ego the second she actually needs him.',
      risks: 'High chance of Mere Janab pretending this contrast does not exist whenever teased about it.',
      history: 'Reputation: Plenty of ego, hard to impress, refuses to soften for crowds. · Surprise: The tone shifted noticeably whenever he spoke to her. · Pattern: Teases mercilessly one minute, checks gently if she is okay the next. · Current status: Officially still acting tough; practically fooling nobody.',
      quarters: [
        { q: 'Q2 FY26', rev: '₹4,460 Cr', pat: '₹1,724 Cr' },
        { q: 'Q1 FY26', rev: '₹4,320 Cr', pat: '₹1,665 Cr' },
        { q: 'Q4 FY25', rev: '₹4,200 Cr', pat: '₹1,615 Cr' },
        { q: 'Q3 FY25', rev: '₹4,120 Cr', pat: '₹1,580 Cr' }
      ],
      announcements: [
        { date: '19 Dec 2026', tag: 'Exception', text: 'Confirmed zero patience for nonsense everywhere else, yet stayed unexpectedly gentle through an entire conversation with Mohtarma Jii.' },
        { date: '05 Dec 2026', tag: 'Denial', text: 'Routine statement insisting he is "not soft" immediately contradicted five minutes later.' }
      ]
    },
    {
      symbol: 'BIGR',
      name: 'No Thinking Small Here',
      sector: 'finance',
      industry: 'Backing Her Potential',
      monogram: 'NS',
      accent: '#a2b2d1',
      image: 'assets/hero-exchange.jpg',
      founded: 'Every Time Doubt Crept In',
      founders: 'Someone Who Saw It Before She Did',
      price: 640.00,
      changePct: 0.94,
      fairValue: 695,
      mktCapCr: 32000, // 50 Cr shares
      risk: 'Medium',
      pe: 20.3,        // 640 / 31.48
      eps: 31.48,      // 1574 / 50
      roe: '22.8%',
      debtEq: '0.08',
      revenue: '₹3,720 Cr',
      profit: '₹1,574 Cr', // 42.3%
      growth: '+19.1%',
      margin: '42.3%',
      divYield: '2.35%',
      vol: 0.019,
      drift: 0.001,
      overview: 'He simply refuses to let her sell herself short. Whenever hesitation shrinks her plans or self-doubt tries to talk her out of trying, he stays in her corner and reminds her how much sharper and more capable she really is.',
      model: 'No empty hype speeches — just honest belief in her mind (52%), stubborn encouragement to push past comfort zones (28%), and giving her space to become whoever she wants (20%).',
      strategy: 'Keep raising the ceiling she expects for herself without ever turning encouragement into pressure.',
      risks: 'Temporarily uncomfortable whenever growth asks her to step outside old habits.',
      history: 'Early habit: She routinely underestimated what she could figure out on her own. · Push: He kept refusing to accept small excuses or timid guesses. · Momentum: Little by little she began questioning louder and aiming higher. · Ongoing: Still quietly betting big on what she is becoming.',
      quarters: [
        { q: 'Q2 FY26', rev: '₹980 Cr', pat: '₹418 Cr' },
        { q: 'Q1 FY26', rev: '₹945 Cr', pat: '₹402 Cr' },
        { q: 'Q4 FY25', rev: '₹910 Cr', pat: '₹384 Cr' },
        { q: 'Q3 FY25', rev: '₹885 Cr', pat: '₹370 Cr' }
      ],
      announcements: [
        { date: '15 Dec 2026', tag: 'Belief', text: 'Zero patience recorded for self-doubt; conviction in her capability held near all-time highs.' },
        { date: '27 Nov 2026', tag: 'Milestone', text: 'Another round of hesitation cleared after one honest nudge to trust her own thinking.' }
      ]
    },

    // ================= QUIET CALM (2) =================
    {
      symbol: 'CALM',
      name: 'Comfort Without Asking',
      sector: 'energy',
      industry: 'Lower The Noise First',
      monogram: 'CA',
      accent: '#4dc291',
      image: 'assets/market-stability.jpg',
      founded: 'On The Hard Days',
      founders: 'Quiet Consistency',
      price: 550.00,
      changePct: 0.74,
      fairValue: 615,
      mktCapCr: 60500, // 110 Cr shares
      risk: 'Low',
      pe: 16.9,        // 550 / 32.58
      eps: 32.58,      // 3584 / 110
      roe: '15.4%',
      debtEq: '0.48',
      revenue: '₹11,200 Cr',
      profit: '₹3,584 Cr', // 32.0%
      growth: '+11.6%',
      margin: '32.0%',
      divYield: '3.60%',
      vol: 0.011,
      drift: 0.0007,
      overview: 'The relief of not having to compose a whole explanation just to get reassured. On days when anxiety spikes and everything feels too loud at once, he brings the room back down to a manageable volume.',
      model: 'Built from calm reassurance delivered before being asked (79%) and breaking overwhelming moments into smaller, breathable pieces (21%).',
      strategy: 'Stay steady on rough days first; solve the complicated stuff after the breathing slows down.',
      risks: 'Virtually impossible to panic out of position — designed specifically to absorb heavy swings without wobbling.',
      history: 'Before: Hard days felt heavier trying to keep a calm face alone. · Shift: He showed up evenly instead of brushing worry aside or rushing past it. · Habit: Anxiety still shows up sometimes, just rarely unchallenged anymore. · Today: Quietly the steadiest anchor on the entire board.',
      quarters: [
        { q: 'Q2 FY26', rev: '₹2,910 Cr', pat: '₹935 Cr' },
        { q: 'Q1 FY26', rev: '₹2,830 Cr', pat: '₹908 Cr' },
        { q: 'Q4 FY25', rev: '₹2,750 Cr', pat: '₹878 Cr' },
        { q: 'Q3 FY25', rev: '₹2,710 Cr', pat: '₹863 Cr' }
      ],
      announcements: [
        { date: '18 Dec 2026', tag: 'Calm', text: 'Overwhelming week successfully scaled down without requiring a single apology for feeling anxious.' },
        { date: '04 Dec 2026', tag: 'Steady', text: 'Zero disappearing acts logged across the toughest stretch on record.' }
      ]
    },
    {
      symbol: 'STAY',
      name: 'Still Here Tomorrow',
      sector: 'energy',
      industry: 'Showing Up Consistently',
      monogram: 'SH',
      accent: '#7aa894',
      image: 'assets/market-stability.jpg',
      founded: 'Every Heavy Evening',
      founders: 'Reliability Without Fanfare',
      price: 432.00,
      changePct: 0.85,
      fairValue: 472,
      mktCapCr: 30240, // 70 Cr shares
      risk: 'Low-Medium',
      pe: 16.0,        // 432 / 27.03
      eps: 27.03,      // 1892 / 70
      roe: '14.3%',
      debtEq: '0.56',
      revenue: '₹8,600 Cr',
      profit: '₹1,892 Cr', // 22.0%
      growth: '+8.9%',
      margin: '22.0%',
      divYield: '3.75%',
      vol: 0.014,
      drift: 0.0006,
      overview: 'Not the flashy promises — just the quiet certainty that when things get messy, tiring, or inconvenient, he doesn’t disappear. He stays right where he was and makes tomorrow feel easier to step into.',
      model: 'Unremarkable day-to-day consistency (68%) compounded by calm presence when moods dip low (32%).',
      strategy: 'Keep showing up the same steady way whether the day is effortless or exhausting.',
      risks: 'Easy to take for granted on smooth days; priceless the second a rough week hits.',
      history: 'Early days: Easy to sound supportive when everything is going smoothly. · Real test: Difficult stretches showed he doesn’t vanish when conversations stop being effortless. · Trust built: Consistency quietly turned into comfort. · Now: Steady 3.75% return in plain peace of mind.',
      quarters: [
        { q: 'Q2 FY26', rev: '₹2,210 Cr', pat: '₹490 Cr' },
        { q: 'Q1 FY26', rev: '₹2,160 Cr', pat: '₹476 Cr' },
        { q: 'Q4 FY25', rev: '₹2,130 Cr', pat: '₹468 Cr' },
        { q: 'Q3 FY25', rev: '₹2,100 Cr', pat: '₹458 Cr' }
      ],
      announcements: [
        { date: '12 Dec 2026', tag: 'Presence', text: 'Confirmed zero dramatic walkouts during tired, tangled conversations.' }
      ]
    },

    // ================= HERE TO STAY (2) =================
    {
      symbol: 'SRPN',
      name: 'The Surpnakha Precedent',
      sector: 'infrastructure',
      industry: 'Shameless Mutual Teasing',
      monogram: 'SP',
      accent: '#dca272',
      image: 'assets/sector-infra.jpg',
      founded: 'One Unforgettable Comeback',
      founders: 'Mere Janab vs. Surpnakha Jii',
      price: 380.00,
      changePct: 0.92,
      fairValue: 416,
      mktCapCr: 19000, // 50 Cr shares
      risk: 'Low-Medium',
      pe: 21.6,        // 380 / 17.56
      eps: 17.56,      // 878 / 50
      roe: '15.6%',
      debtEq: '0.29',
      revenue: '₹4,480 Cr',
      profit: '₹878 Cr', // 19.6%
      growth: '+10.9%',
      margin: '19.6%',
      divYield: '2.50%',
      vol: 0.015,
      drift: 0.0007,
      overview: 'Dedicated entirely to dramatic teasing and zero-mercy punchlines. Home to the infamous verdict: "Are meri surpnakha jii...apki naak pehle hi kaat di thi meine." — delivered straight-faced, impossible to answer without laughing.',
      model: 'Sustained by perfectly timed roasts (71%) and an unspoken rule that whoever laughs first pretends they didn’t (29%).',
      strategy: 'Preserve peak teasing quality without ever letting the joke actually mean anything unkind.',
      risks: 'High likelihood of retaliatory nicknames and dramatic indignation right after delivery.',
      history: 'Origin: Started as ridiculous banter escalating way past normal politeness. · Peak line: "Are meri surpnakha jii...apki naak pehle hi kaat di thi meine." officially entered permanent folklore. · Aftermath: Attempts to retire the nickname failed unanimously. · Status: Still undefeated on callback value.',
      quarters: [
        { q: 'Q2 FY26', rev: '₹1,170 Cr', pat: '₹232 Cr' },
        { q: 'Q1 FY26', rev: '₹1,135 Cr', pat: '₹222 Cr' },
        { q: 'Q4 FY25', rev: '₹1,105 Cr', pat: '₹216 Cr' },
        { q: 'Q3 FY25', rev: '₹1,070 Cr', pat: '₹208 Cr' }
      ],
      announcements: [
        { date: '14 Dec 2026', tag: 'Roast', text: 'Archived verbatim quote — "Are meri surpnakha jii...apki naak pehle hi kaat di thi meine." — remains top-performing comeback.' },
        { date: '21 Nov 2026', tag: 'Appeal', text: 'Motion to retire the Surpnakha nickname dismissed without a single sympathetic vote.' }
      ]
    },
    {
      symbol: 'REAL',
      name: 'Nothing Pretend About Us',
      sector: 'infrastructure',
      industry: 'Unedited & Honest',
      monogram: 'NP',
      accent: '#d9c598',
      image: 'assets/market-legacy.jpg',
      founded: 'Zero Filters Applied',
      founders: 'Real Moods, Not Brochures',
      price: 1500.00,
      changePct: -0.42,
      fairValue: 1640,
      mktCapCr: 37500, // 25 Cr shares
      risk: 'Medium',
      pe: 23.9,        // 1500 / 62.72
      eps: 62.72,      // 1568 / 25
      roe: '14.8%',
      debtEq: '0.52',
      revenue: '₹5,850 Cr',
      profit: '₹1,568 Cr', // 26.8%
      growth: '+13.2%',
      margin: '26.8%',
      divYield: '2.15%',
      vol: 0.018,
      drift: 0.0009,
      overview: 'Nothing shiny, scripted, or overly poetic for the sake of sounding nice. Just two actual people — ego, softness, teasing, quiet moods, bad days, and genuine care living comfortably in the same room.',
      model: 'Honest reactions instead of rehearsed lines (57%), room for imperfect moods (24%), and humour sharp enough to keep things grounded (19%).',
      strategy: 'Stay real enough that neither one ever has to perform a polished version of themselves.',
      risks: 'Occasionally messy around the edges; dramatically sturdier than perfection.',
      history: 'Early rule: Zero interest in postcard closeness. · Growth: Both learned rough edges and blunt teasing can sit right beside real affection. · Test: Survived ordinary annoying days without losing warmth. · Today: High retention specifically because nothing here is fake.',
      quarters: [
        { q: 'Q2 FY26', rev: '₹1,525 Cr', pat: '₹412 Cr' },
        { q: 'Q1 FY26', rev: '₹1,480 Cr', pat: '₹398 Cr' },
        { q: 'Q4 FY25', rev: '₹1,440 Cr', pat: '₹384 Cr' },
        { q: 'Q3 FY25', rev: '₹1,405 Cr', pat: '₹374 Cr' }
      ],
      announcements: [
        { date: '16 Dec 2026', tag: 'Honesty', text: 'Refused to sand off stubborn streaks or blunt jokes; stayed effortlessly recognizable.' },
        { date: '01 Dec 2026', tag: 'Check', text: 'Warmth and teasing continue coexisting with zero compatibility issues.' }
      ]
    },

    // ================= UNFILTERED US (3) =================
    {
      symbol: 'MHTJ',
      name: 'Mohtarma Jii, Unfiltered',
      sector: 'innovation',
      industry: 'Finding Her Own Voice',
      monogram: 'MU',
      accent: '#d697a6',
      image: 'assets/hero-exchange.jpg',
      founded: 'Loud Questions · Bright Mind',
      founders: 'Mohtarma Jii Herself',
      price: 520.00,
      changePct: 2.76,
      fairValue: 595,
      mktCapCr: 7800, // 15 Cr shares
      risk: 'Medium-High',
      pe: 41.3,       // 520 / 12.60
      eps: 12.60,     // 189 / 15
      roe: '16.8%',
      debtEq: '0.16',
      revenue: '₹1,160 Cr',
      profit: '₹189 Cr', // 16.3%
      growth: '+51.4%',
      margin: '16.3%',
      divYield: '0.00%',
      vol: 0.036,
      drift: 0.0018,
      overview: 'Curious, slightly dramatic, fiercely capable, and rapidly realizing she doesn’t have to borrow anyone else’s opinion to trust her own. Watching her speak up sharper and bolder every single week.',
      model: 'Equal parts sharp curiosity (42%), dramatic comebacks (38%), and steady encouragement from Mere Janab sitting quietly in her corner (20%).',
      strategy: 'Keep asking the awkward questions, keep teasing back, and keep outgrowing every old limit.',
      risks: 'High probability of flipping straight from deep thinking to absurd giggles inside thirty seconds.',
      history: 'Start: A little hesitant before challenging explanations out loud. · Shift: Discovered her disagreements were welcomed, not dismissed. · Surge: Started claiming her own perspective — and throwing better jokes right back at him. · Now: Still compounding faster than she realizes.',
      quarters: [
        { q: 'Q2 FY26', rev: '₹335 Cr', pat: '₹59 Cr' },
        { q: 'Q1 FY26', rev: '₹300 Cr', pat: '₹50 Cr' },
        { q: 'Q4 FY25', rev: '₹275 Cr', pat: '₹43 Cr' },
        { q: 'Q3 FY25', rev: '₹250 Cr', pat: '₹37 Cr' }
      ],
      announcements: [
        { date: '19 Dec 2026', tag: 'Backed', text: 'Mere Janab, The Softie (JNBX) reaffirmed long-term quiet conviction — zero terms attached.' },
        { date: '06 Dec 2026', tag: 'Mood', text: 'Successfully balanced serious ambition with peak nonsense all in the same evening.' }
      ]
    },
    {
      symbol: 'SHWR',
      name: 'Bandariya & The Shower Lecture',
      sector: 'innovation',
      industry: 'Certified Inside Joke',
      monogram: 'BS',
      accent: '#63bfb2',
      image: 'assets/market-intellect.jpg',
      founded: 'One Ridiculous Reminder',
      founders: 'Self-Appointed Hygiene Desk',
      price: 630.00,
      changePct: 2.08,
      fairValue: 710,
      mktCapCr: 7560, // 12 Cr shares
      risk: 'High',
      pe: 45.6,       // 630 / 13.83
      eps: 13.83,     // 166 / 12
      roe: '14.4%',
      debtEq: '0.17',
      revenue: '₹1,440 Cr',
      profit: '₹166 Cr', // 11.5%
      growth: '+41.2%',
      margin: '11.5%',
      divYield: '0.00%',
      vol: 0.036,
      drift: 0.0017,
      overview: 'Immortalizing the single most absurdly iconic taunt in the archive: "Shower leke aaiye.....bandariya kya jane nahane ka swaad?" — zero romance, pure comedy, guaranteed to turn any straight face into laughter.',
      model: 'Fueled by relentless hygiene-related teasing (62%) and completely unrepentant delivery from someone who definitely thinks he is hilarious (38%).',
      strategy: 'Deploy selectively at the exact moment Mohtarma Jii expects a serious sentence.',
      risks: 'Extreme volatility when paired with fake outrage and dramatic eye-rolls.',
      history: 'First broadcast: Dropped casually mid-conversation with absurd confidence. · Reaction: Immediate indignation followed by losing the fight not to laugh. · Legacy: Permanently outlived every ordinary polite message. · Outlook: Zero signs of retiring from rotation.',
      quarters: [
        { q: 'Q2 FY26', rev: '₹402 Cr', pat: '₹50 Cr' },
        { q: 'Q1 FY26', rev: '₹368 Cr', pat: '₹43 Cr' },
        { q: 'Q4 FY25', rev: '₹348 Cr', pat: '₹39 Cr' },
        { q: 'Q3 FY25', rev: '₹322 Cr', pat: '₹34 Cr' }
      ],
      announcements: [
        { date: '15 Dec 2026', tag: 'Quote', text: '"Shower leke aaiye.....bandariya kya jane nahane ka swaad?" — officially preserved without a single edit.' },
        { date: '26 Nov 2026', tag: 'Cross', text: 'Frequently paired alongside The Surpnakha Precedent (SRPN) for maximum teasing volume.' }
      ]
    },
    {
      symbol: 'TANG',
      name: 'Zero Plan, Peak Chaos',
      sector: 'innovation',
      industry: 'Ridiculous Conversations',
      monogram: 'ZP',
      accent: '#d9846c',
      image: 'assets/market-venture.jpg',
      founded: 'Every Time Topics Derail',
      founders: 'Zero Agenda Committee',
      price: 850.00,
      changePct: 3.12,
      fairValue: 960,
      mktCapCr: 17000, // 20 Cr shares
      risk: 'High',
      pe: 43.1,        // 850 / 19.70
      eps: 19.70,      // 394 / 20
      roe: '14.9%',
      debtEq: '0.10',
      revenue: '₹1,840 Cr',
      profit: '₹394 Cr', // 21.4%
      growth: '+44.8%',
      margin: '21.4%',
      divYield: '0.00%',
      vol: 0.041,
      drift: 0.0019,
      overview: 'Starts as one completely normal question. Twenty minutes later it has detoured through absurd humour, mock arguments, weird logic, random teasing, and nobody remembers what the original point was.',
      model: 'Unpredictable conversational detours (60%), questionable hypotheticals (25%), and refusing to end on a boring note (15%).',
      strategy: 'Never force a tidy ending when a ridiculous tangent is way better.',
      risks: 'Wild mood swings between serious insight and total nonsense inside the very same paragraph.',
      history: 'Pattern 1: Tried staying strictly on topic. · Pattern 2: Failed almost immediately because someone said one absurd line. · Discovery: The detours turned out to be the best part of talking. · Present: Consistently highest energy on the board.',
      quarters: [
        { q: 'Q2 FY26', rev: '₹508 Cr', pat: '₹116 Cr' },
        { q: 'Q1 FY26', rev: '₹442 Cr', pat: '₹92 Cr' },
        { q: 'Q4 FY25', rev: '₹475 Cr', pat: '₹106 Cr' },
        { q: 'Q3 FY25', rev: '₹415 Cr', pat: '₹80 Cr' }
      ],
      announcements: [
        { date: '18 Dec 2026', tag: 'Detour', text: 'One serious question successfully turned into three debates and two completely unrelated roasts.' }
      ]
    }
  ];

  // 4 Unfolding IPOs — parts of the story still ahead
  const ipos = [
    {
      id: 'IPO-NEXT',
      symbol: 'NEXT',
      name: 'Who She Is Becoming',
      sector: 'technology',
      status: 'Open',
      image: 'assets/market-intellect.jpg',
      founders: 'Mohtarma Jii & Her Own Questions',
      priceLow: 455,
      priceHigh: 480,
      lotSize: 30,
      issueSizeCr: 1320,
      subTotal: '7.4x',
      subRetail: '8.9x',
      subQib: '7.1x',
      openDate: '20 Dec 2026',
      closeDate: '23 Dec 2026',
      financials: 'Rev ₹780 Cr (+38% YoY) · PAT ₹136 Cr · Margin 17.4%',
      projection: 'Upside driven by sharper confidence, bolder questions, and trusting her own voice faster.',
      summary: 'Every new thing she learns, every time she stops doubting her own mind, and every big swing she chooses to take without shrinking herself first.',
      growth: 'Compounds quietly every time she challenges an assumption and proves herself right.',
      risks: 'Occasional hesitation before trying something unfamiliar — usually clears quickly once she starts.'
    },
    {
      id: 'IPO-BADD',
      symbol: 'BADD',
      name: 'Harder Days, Lighter Loads',
      sector: 'energy',
      status: 'Open',
      image: 'assets/market-stability.jpg',
      founders: 'Two Shoulders Instead Of One',
      priceLow: 305,
      priceHigh: 325,
      lotSize: 45,
      issueSizeCr: 1540,
      subTotal: '4.9x',
      subRetail: '6.5x',
      subQib: '4.1x',
      openDate: '19 Dec 2026',
      closeDate: '22 Dec 2026',
      financials: 'Rev ₹1,220 Cr (+23% YoY) · PAT ₹202 Cr · Margin 16.6%',
      projection: 'Built for future stressful weeks that feel much lighter when somebody refuses to leave you sitting in them solo.',
      summary: 'For every overwhelming stretch still ahead — quieter panic, steadier grounding, and reassurance that doesn’t wait for a formal plea.',
      growth: 'Grows stronger every time a bad day passes without feeling insurmountable.',
      risks: 'Loud outside stress can test nerves briefly; steady presence keeps resetting the baseline.'
    },
    {
      id: 'IPO-SILL',
      symbol: 'SILL',
      name: 'Arguments Worth Laughing At',
      sector: 'innovation',
      status: 'Upcoming',
      image: 'assets/market-venture.jpg',
      founders: 'Teasing Dept. · No Apologies',
      priceLow: 215,
      priceHigh: 230,
      lotSize: 60,
      issueSizeCr: 2380,
      subTotal: 'Opens Soon',
      subRetail: '—',
      subQib: '—',
      openDate: '28 Dec 2026',
      closeDate: '30 Dec 2026',
      financials: 'Rev ₹1,910 Cr (+15% YoY) · PAT ₹278 Cr · Margin 14.6%',
      projection: 'Strong pipeline of petty mock-debates, dramatic comebacks, and future inside jokes.',
      summary: 'All the ridiculous disagreements still waiting to happen — nobody actually keeping score, both quietly grinning before the banter even wraps up.',
      growth: 'Guaranteed repeat demand whenever either side takes things slightly too seriously.',
      risks: 'Zero risk of staying mad for long; high risk of laughing mid-sentence.'
    },
    {
      id: 'IPO-AMBN',
      symbol: 'AMBN',
      name: 'What We Build Next',
      sector: 'infrastructure',
      status: 'Upcoming',
      image: 'assets/sector-infra.jpg',
      founders: 'Shared Ambition Desk',
      priceLow: 335,
      priceHigh: 355,
      lotSize: 40,
      issueSizeCr: 1180,
      subTotal: 'Opens Soon',
      subRetail: '—',
      subQib: '—',
      openDate: '04 Jan 2027',
      closeDate: '06 Jan 2027',
      financials: 'Rev ₹560 Cr (+52% YoY) · PAT ₹78 Cr · Margin 13.9%',
      projection: 'Long-term upside powered by two sharp minds refusing to settle for ordinary.',
      summary: 'Growing independently while still cheering loudly for the other person’s next step — shared drive without losing who either one actually is.',
      growth: 'Unfolding steadily as plans get bolder and conversations go deeper.',
      risks: 'Requires patience, honest check-ins, and keeping the teasing intact along the way.'
    }
  ];

  // 4 Mutual Funds — combining related chapters (weights sum strictly to 1.00)
  const mutualFunds = [
    {
      id: 'MF-MIND',
      name: 'Thinking Together Fund',
      category: 'Conversations & Growth',
      image: 'assets/sector-tech.jpg',
      manager: 'Curated From Real Debates',
      nav: 51.40,
      ret1Y: '+15.4%',
      ret3Y: '+13.8%',
      expense: '0.18%',
      risk: 'Moderate',
      minInvest: 1000,
      allocation: { equity: 96, debt: 2, cash: 2 },
      weights: { ASKW: 0.26, QUTN: 0.22, ARGU: 0.20, BIGR: 0.18, MHTJ: 0.14 },
      holdings: ['ASKW', 'QUTN', 'ARGU', 'BIGR', 'MHTJ'],
      objective: 'Brings together every why, every quiet check-in mid-lesson, every healthy disagreement, and every nudge to think bigger.'
    },
    {
      id: 'MF-EGO',
      name: 'Tough Outside, Soft Inside Fund',
      category: 'The Contrast Collection',
      image: 'assets/market-trust.jpg',
      manager: 'Mere Janab & Exception',
      nav: 74.85,
      ret1Y: '+24.8%',
      ret3Y: '+19.6%',
      expense: '0.70%',
      risk: 'Medium',
      minInvest: 2000,
      allocation: { equity: 95, debt: 0, cash: 5 },
      weights: { JNBX: 0.28, MHTJ: 0.22, CALM: 0.18, BIGR: 0.18, REAL: 0.14 },
      holdings: ['JNBX', 'MHTJ', 'CALM', 'BIGR', 'REAL'],
      objective: 'Pairs his guarded side with the world against his soft patience, encouragement, and honesty with Mohtarma Jii.'
    },
    {
      id: 'MF-JOKE',
      name: 'Ridiculous Chemistry Fund',
      category: 'Playful & Unfiltered',
      image: 'assets/market-venture.jpg',
      manager: 'Teasing & Chaos Desk',
      nav: 36.12,
      ret1Y: '+11.8%',
      ret3Y: '+10.9%',
      expense: '0.44%',
      risk: 'High',
      minInvest: 1000,
      allocation: { equity: 90, debt: 5, cash: 5 },
      weights: { SHWR: 0.28, SRPN: 0.26, TANG: 0.24, ARGU: 0.22 },
      holdings: ['SHWR', 'SRPN', 'TANG', 'ARGU'],
      objective: 'Shower lectures, Surpnakha comebacks, absurd tangents, and playful arguments bundled into one gloriously unserious basket.'
    },
    {
      id: 'MF-ANCH',
      name: 'Every Version Of Us Fund',
      category: 'All-Weather Balanced',
      image: 'assets/market-stability.jpg',
      manager: 'Quiet Days & Loud Laughs',
      nav: 64.50,
      ret1Y: '+18.6%',
      ret3Y: '+16.2%',
      expense: '0.50%',
      risk: 'Low-Medium',
      minInvest: 2000,
      allocation: { equity: 68, debt: 24, cash: 8 },
      weights: { CALM: 0.22, STAY: 0.18, JNBX: 0.16, MHTJ: 0.14, ASKW: 0.12, REAL: 0.10, SHWR: 0.08 },
      holdings: ['CALM', 'STAY', 'JNBX', 'MHTJ', 'ASKW'],
      objective: 'Holds the quiet reassurance, the sharp debates, the tough-to-soft contrast, and the ridiculous jokes side by side.'
    }
  ];

  // 4 Bonds — quieter promises & enduring chapters
  const bonds = [
    {
      id: 'CALM-B30',
      issuer: 'Comfort Without Asking',
      name: 'Always-Here Calm 7.85% 2030',
      faceValue: 1000,
      price: 997.00,
      coupon: '7.85%',
      ytm: '7.91%',
      maturity: '15 Nov 2030',
      rating: 'AAA',
      schedule: 'Semi-Annual (May & Nov)',
      repayment: 'Steady reassurance returned on schedule — no begging, no conditions.',
      risk: 'Low',
      note: 'Shows up quietly through loud weeks and calm ones alike, without asking what changed.'
    },
    {
      id: 'STAY-B32',
      issuer: 'Still Here Tomorrow',
      name: 'Won’t Vanish On Bad Days 8.20% 2032',
      faceValue: 1000,
      price: 994.50,
      coupon: '8.20%',
      ytm: '8.29%',
      maturity: '20 Mar 2032',
      rating: 'AA+',
      schedule: 'Semi-Annual (Mar & Sep)',
      repayment: 'Long-term promise built to stay steady during overwhelming stretches.',
      risk: 'Low-Medium',
      note: 'Made for anxious evenings when everything feels heavier than it really is.'
    },
    {
      id: 'JNBX-B28',
      issuer: 'Mere Janab, The Softie',
      name: 'Soft Spot Guarantee 8.40% 2028',
      faceValue: 1000,
      price: 996.20,
      coupon: '8.40%',
      ytm: '8.53%',
      maturity: '05 Jun 2028',
      rating: 'AA',
      schedule: 'Quarterly (Mar / Jun / Sep / Dec)',
      repayment: 'Protected exception carved cleanly out of his usual ego.',
      risk: 'Low-Medium',
      note: 'Even while acting tough with everyone else, the patience saved for Mohtarma Jii stays fully funded.'
    },
    {
      id: 'BIGR-B34',
      issuer: 'No Thinking Small Here',
      name: 'Keep Betting On Yourself 7.65% 2034',
      faceValue: 1000,
      price: 991.80,
      coupon: '7.65%',
      ytm: '7.74%',
      maturity: '10 Aug 2034',
      rating: 'AAA',
      schedule: 'Annual (Aug)',
      repayment: 'Multi-year backing until she sees her own capability just as clearly.',
      risk: 'Low',
      note: 'Quiet reminder not to shrink plans whenever temporary doubt gets noisy.'
    }
  ];

  // Initial Market Wire (6 story dispatches)
  const news = [
    {
      tag: 'Notice',
      date: '20 Dec 2026',
      headline: 'Mere Janab Caught Pausing Mid-Lesson Because She Got Suspiciously Quiet',
      body: 'Instead of rushing ahead, he stopped immediately to ask why the usual volley of counter-questions had gone missing.',
      tickers: ['QUTN', 'ASKW']
    },
    {
      tag: 'Contrast',
      date: '19 Dec 2026',
      headline: 'Guy Famous For Having Ego Turns Unexpectedly Soft Again — Nobody Surprised',
      body: 'Official denials continue; patience reserved strictly for Mohtarma Jii remains stubbornly intact.',
      tickers: ['JNBX', 'MHTJ']
    },
    {
      tag: 'Classic',
      date: '19 Dec 2026',
      headline: 'Shower Lecture Taunt Returns Unedited: "Bandariya Kya Jane Nahane Ka Swaad?"',
      body: 'Dropped straight-faced during an ordinary moment; laughter immediately derailed the serious tone.',
      tickers: ['SHWR', 'TANG']
    },
    {
      tag: 'Tease',
      date: '18 Dec 2026',
      headline: 'Surpnakha Comeback Retains Undefeated Status Without A Single Revision',
      body: '"Are meri surpnakha jii...apki naak pehle hi kaat di thi meine." still draws dramatic indignation every callback.',
      tickers: ['SRPN']
    },
    {
      tag: 'Steady',
      date: '17 Dec 2026',
      headline: 'Overwhelming Day Cut Down To Size Without Needing To Ask For Comfort',
      body: 'Calm reassurance arrived early, turning an anxious evening back into something manageable.',
      tickers: ['CALM', 'STAY']
    },
    {
      tag: 'Debate',
      date: '16 Dec 2026',
      headline: 'Healthy Disagreement Runs Twenty Minutes Late; Both Sides Grin Anyway',
      body: 'Turns out pushing back sharply beats politely agreeing every single time.',
      tickers: ['ARGU', 'BIGR']
    }
  ];

  // Dynamic Session News (12 varied moments continuing the exact same story)
  const dynamicNews = [
    {
      tag: 'Debate',
      headline: 'She Pushed Back On His Explanation — Earned Immediate Respect',
      body: 'Never Stop Asking Why ticked higher after another polite nod was traded for a sharp question.',
      tickers: ['ASKW', 'ARGU'],
      impacts: { ASKW: 0.026, ARGU: 0.018 }
    },
    {
      tag: 'Inside Joke',
      headline: 'Back-To-Back Shower & Surpnakha Callbacks Flip Evening Mood Completely',
      body: 'Attempt to stay serious collapsed inside thirty seconds.',
      tickers: ['SHWR', 'SRPN'],
      impacts: { SHWR: 0.036, SRPN: 0.021 }
    },
    {
      tag: 'Calm',
      headline: 'Heavy Week Tests Patience; Quiet Presence Refuses To Budge',
      body: 'Chaotic noise swung wider while Comfort Without Asking held completely steady.',
      tickers: ['CALM', 'STAY', 'TANG'],
      impacts: { TANG: -0.028, CALM: 0.016, STAY: 0.012 }
    },
    {
      tag: 'Honest',
      headline: 'Unfiltered Mood Accepted Over Polished Small Talk Again',
      body: 'Real laughs and real stubbornness keep outperforming pretend perfection.',
      tickers: ['REAL'],
      impacts: { REAL: 0.022 }
    },
    {
      tag: 'Softie',
      headline: 'Mere Janab Insists He Isn’t Soft — Immediately Checks If She’s Okay',
      body: 'Zero credibility left on the tough-guy disclaimer; Mohtarma Jii quietly smirks.',
      tickers: ['JNBX', 'MHTJ'],
      impacts: { JNBX: 0.021, MHTJ: 0.019 }
    },
    {
      tag: 'Potential',
      headline: 'Small-Thinking Doubt Shut Down Early With One Honest Nudge',
      body: 'She paused, rethought the question, and aimed higher anyway.',
      tickers: ['BIGR', 'MHTJ'],
      impacts: { BIGR: 0.024, MHTJ: 0.016 }
    },
    {
      tag: 'Pause',
      headline: 'Unusual Silence Caught Mid-Sentence Before It Turned Into Overthinking',
      body: 'Quick check-in cleared the air before frustration had room to grow.',
      tickers: ['QUTN', 'CALM'],
      impacts: { QUTN: 0.029, CALM: 0.009 }
    },
    {
      tag: 'Chaos',
      headline: 'Simple Question Derails Into Three Absurd Theories And Zero Answers',
      body: 'Original topic officially lost; both agree the detour was better.',
      tickers: ['TANG'],
      impacts: { TANG: 0.041 }
    },
    {
      tag: 'Tease',
      headline: 'Hygiene Advice Nobody Requested Gets Delivered With Maximum Confidence',
      body: 'Bandariya outrage spikes briefly before laughter takes over.',
      tickers: ['SHWR'],
      impacts: { SHWR: -0.017, TANG: 0.014 }
    },
    {
      tag: 'Anchor',
      headline: 'Long, Tired Evening Ends Lighter Than It Started',
      body: 'Didn’t vanish, didn’t rush, didn’t minimize — just stayed steady.',
      tickers: ['STAY'],
      impacts: { STAY: 0.018 }
    },
    {
      tag: 'Respect',
      headline: 'Disagreement Ends With "Wait, Actually That’s A Good Point"',
      body: 'Rare admission logged; ego survived surprisingly intact.',
      tickers: ['ARGU', 'JNBX'],
      impacts: { ARGU: 0.027, JNBX: 0.011 }
    },
    {
      tag: 'Callback',
      headline: 'Surpnakha Joke Strikes Again Right When Least Expected',
      body: 'Zero warning, instant grin, mild mock-threat returned promptly.',
      tickers: ['SRPN'],
      impacts: { SRPN: 0.019 }
    }
  ];

  const indexDefs = [
    { id: 'all', name: 'US-50', base: 22540.20, sector: null },
    { id: 'finance', name: 'JNB-10', base: 49310.40, sector: 'finance' },
    { id: 'technology', name: 'WHY-X', base: 19180.60, sector: 'technology' },
    { id: 'energy', name: 'SKN-20', base: 12465.10, sector: 'energy' },
    { id: 'infrastructure', name: 'STY-INF', base: 16128.80, sector: 'infrastructure' },
    { id: 'innovation', name: 'MHT-15', base: 32490.25, sector: 'innovation' }
  ];

  return {
    startingCapital: 1000000,
    images,
    sectors,
    sectorMap: Object.fromEntries(sectors.map((s) => [s.id, s])),
    stocks,
    stockMap: Object.fromEntries(stocks.map((s) => [s.symbol, s])),
    ipos,
    mutualFunds,
    bonds,
    news,
    dynamicNews,
    indexDefs
  };
})();
