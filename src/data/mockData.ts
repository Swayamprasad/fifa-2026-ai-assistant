import type {
  CrowdAlert,
  TransportOption,
  StadiumZone,
  SustainabilityMetric,
  QuickAction,
  Match,
} from '../types';

export const MATCHES: Match[] = [
  {
    id: 'm1',
    team1: 'USA',
    team2: 'Mexico',
    flag1: '🇺🇸',
    flag2: '🇲🇽',
    stadium: 'MetLife Stadium',
    city: 'New York/New Jersey',
    time: '19:00',
    date: 'Jun 15, 2026',
    status: 'live',
    score: '2 - 1',
  },
  {
    id: 'm2',
    team1: 'Brazil',
    team2: 'Argentina',
    flag1: '🇧🇷',
    flag2: '🇦🇷',
    stadium: 'SoFi Stadium',
    city: 'Los Angeles',
    time: '21:00',
    date: 'Jun 15, 2026',
    status: 'upcoming',
  },
  {
    id: 'm3',
    team1: 'France',
    team2: 'England',
    flag1: '🇫🇷',
    flag2: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    stadium: 'AT&T Stadium',
    city: 'Dallas',
    time: '17:00',
    date: 'Jun 16, 2026',
    status: 'upcoming',
  },
  {
    id: 'm4',
    team1: 'Germany',
    team2: 'Spain',
    flag1: '🇩🇪',
    flag2: '🇪🇸',
    stadium: 'Estadio Azteca',
    city: 'Mexico City',
    time: '20:00',
    date: 'Jun 16, 2026',
    status: 'upcoming',
  },
];

export const CROWD_ALERTS: CrowdAlert[] = [
  {
    id: 'ca1',
    zone: 'Gate A – North Entrance',
    level: 'high',
    message: 'High congestion detected. 94% capacity reached.',
    timestamp: new Date(Date.now() - 5 * 60000),
    action: 'Redirect fans to Gate C or Gate D',
  },
  {
    id: 'ca2',
    zone: 'Concourse Level 2',
    level: 'medium',
    message: 'Moderate crowding near food courts.',
    timestamp: new Date(Date.now() - 12 * 60000),
    action: 'Open additional food stalls in Section 3',
  },
  {
    id: 'ca3',
    zone: 'Metro Station Exit',
    level: 'critical',
    message: 'Overflow detected. Emergency crowd control needed.',
    timestamp: new Date(Date.now() - 2 * 60000),
    action: 'Deploy 4 additional stewards immediately',
  },
  {
    id: 'ca4',
    zone: 'Parking Zone B',
    level: 'low',
    message: 'Normal flow. 45% capacity.',
    timestamp: new Date(Date.now() - 20 * 60000),
    action: 'No action required',
  },
];

export const TRANSPORT_OPTIONS: TransportOption[] = [
  {
    id: 't1',
    type: 'metro',
    name: 'Metro Line 7 – Stadium Express',
    eta: 8,
    crowdLevel: 'medium',
    eco: true,
    description: 'Direct service every 4 min. Departs Platform 3.',
  },
  {
    id: 't2',
    type: 'shuttle',
    name: 'FIFA Fan Shuttle',
    eta: 15,
    crowdLevel: 'low',
    eco: true,
    description: 'Electric shuttle from Fan Zone Hub. Free with match ticket.',
  },
  {
    id: 't3',
    type: 'bus',
    name: 'City Bus Route 42',
    eta: 22,
    crowdLevel: 'low',
    eco: true,
    description: 'Stops at Stadium West Gate. Runs every 10 min.',
  },
  {
    id: 't4',
    type: 'bike',
    name: 'FIFA Bike Share',
    eta: 18,
    crowdLevel: 'low',
    eco: true,
    description: '12 docking stations near stadium. $0 for ticket holders.',
  },
  {
    id: 't5',
    type: 'walk',
    name: 'Pedestrian Green Route',
    eta: 25,
    crowdLevel: 'low',
    eco: true,
    description: 'Scenic 1.8 km walk along the river. Well-lit and safe.',
  },
];

export const STADIUM_ZONES: StadiumZone[] = [
  {
    id: 'z1',
    name: 'Gate A – North',
    capacity: 5000,
    current: 4700,
    status: 'crowded',
    facilities: ['Toilets', 'First Aid', 'Info Desk'],
  },
  {
    id: 'z2',
    name: 'Gate B – South',
    capacity: 5000,
    current: 2800,
    status: 'open',
    facilities: ['Toilets', 'Food Court', 'ATM'],
  },
  {
    id: 'z3',
    name: 'Gate C – East',
    capacity: 5000,
    current: 1200,
    status: 'open',
    facilities: ['Toilets', 'Souvenir Shop', 'Accessibility Ramp'],
  },
  {
    id: 'z4',
    name: 'Gate D – West (VIP)',
    capacity: 2000,
    current: 1800,
    status: 'restricted',
    facilities: ['VIP Lounge', 'Press Box', 'Private Parking'],
  },
  {
    id: 'z5',
    name: 'Fan Zone – Plaza',
    capacity: 10000,
    current: 6500,
    status: 'open',
    facilities: ['Food & Drinks', 'Live Screen', 'Kids Area', 'Medical'],
  },
  {
    id: 'z6',
    name: 'Accessibility Hub',
    capacity: 500,
    current: 120,
    status: 'open',
    facilities: ['Wheelchair Access', 'Sign Language', 'Audio Guide', 'Dedicated Staff'],
  },
];

export const SUSTAINABILITY_METRICS: SustainabilityMetric[] = [
  {
    label: 'Carbon Offset Today',
    value: '12.4',
    unit: 'tonnes CO₂',
    icon: '🌱',
    trend: 'up',
    color: 'green',
  },
  {
    label: 'Renewable Energy Used',
    value: '87',
    unit: '%',
    icon: '☀️',
    trend: 'up',
    color: 'yellow',
  },
  {
    label: 'Waste Recycled',
    value: '76',
    unit: '%',
    icon: '♻️',
    trend: 'up',
    color: 'blue',
  },
  {
    label: 'Water Saved vs. Avg',
    value: '34',
    unit: '%',
    icon: '💧',
    trend: 'down',
    color: 'cyan',
  },
  {
    label: 'Electric Vehicles Used',
    value: '218',
    unit: 'vehicles',
    icon: '⚡',
    trend: 'up',
    color: 'purple',
  },
  {
    label: 'Fans Using Green Transit',
    value: '63',
    unit: '%',
    icon: '🚇',
    trend: 'up',
    color: 'emerald',
  },
];

export const FAN_QUICK_ACTIONS: QuickAction[] = [
  {
    id: 'q1',
    label: 'Find My Seat',
    icon: '🎟️',
    prompt: 'I have ticket for Section 114, Row G, Seat 22. How do I get to my seat from Gate B?',
    category: 'navigation',
  },
  {
    id: 'q2',
    label: 'Nearest Restroom',
    icon: '🚻',
    prompt: 'Where is the nearest restroom to Section 114? How long is the wait?',
    category: 'navigation',
  },
  {
    id: 'q3',
    label: 'Transport Options',
    icon: '🚇',
    prompt: 'What are the best eco-friendly ways to get back to downtown after the match?',
    category: 'transport',
  },
  {
    id: 'q4',
    label: 'Food & Drinks',
    icon: '🌮',
    prompt: 'What food options are available near Section 114? Are there vegetarian or halal options?',
    category: 'navigation',
  },
  {
    id: 'q5',
    label: 'Lost & Found',
    icon: '🔍',
    prompt: 'I lost my bag near Gate A. How do I report it and where is the lost and found center?',
    category: 'general',
  },
  {
    id: 'q6',
    label: 'Accessibility Help',
    icon: '♿',
    prompt: 'I use a wheelchair and need help navigating to my accessible seat. What services are available?',
    category: 'accessibility',
  },
];

export const ORGANIZER_QUICK_ACTIONS: QuickAction[] = [
  {
    id: 'o1',
    label: 'Crowd Density Report',
    icon: '📊',
    prompt: 'Give me a real-time crowd density analysis for all stadium zones right now.',
    category: 'crowd',
  },
  {
    id: 'o2',
    label: 'Deploy Resources',
    icon: '🚨',
    prompt: 'Gate A is at critical capacity. What resources should I deploy immediately?',
    category: 'operations',
  },
  {
    id: 'o3',
    label: 'Sustainability Report',
    icon: '🌍',
    prompt: "Generate a sustainability operations report for today's match event.",
    category: 'sustainability',
  },
  {
    id: 'o4',
    label: 'Staff Allocation',
    icon: '👥',
    prompt: 'Optimize staff allocation across all gates for the next 2 hours based on crowd predictions.',
    category: 'operations',
  },
];

export const VOLUNTEER_QUICK_ACTIONS: QuickAction[] = [
  {
    id: 'v1',
    label: 'My Assignment',
    icon: '📋',
    prompt: 'What is my volunteer assignment for today and what are my responsibilities?',
    category: 'operations',
  },
  {
    id: 'v2',
    label: 'Emergency Protocol',
    icon: '🆘',
    prompt: 'There is a medical emergency near Section 108. What steps should I take right now?',
    category: 'operations',
  },
  {
    id: 'v3',
    label: 'Fan Assistance',
    icon: '🤝',
    prompt: 'A fan is asking for directions in Spanish and I do not speak the language. Can you help translate?',
    category: 'multilingual',
  },
  {
    id: 'v4',
    label: 'Report Incident',
    icon: '📝',
    prompt: 'How do I report a suspicious item found near Gate C?',
    category: 'operations',
  },
];

export const STAFF_QUICK_ACTIONS: QuickAction[] = [
  {
    id: 's1',
    label: 'Operations Dashboard',
    icon: '🖥️',
    prompt: 'Give me a complete operational status summary of the stadium right now.',
    category: 'operations',
  },
  {
    id: 's2',
    label: 'Transport Status',
    icon: '🚌',
    prompt: 'What is the real-time status of all transport routes serving the stadium?',
    category: 'transport',
  },
  {
    id: 's3',
    label: 'Vendor Management',
    icon: '🏪',
    prompt: 'Which food and merchandise vendors are running low on stock? Suggest restocking priorities.',
    category: 'operations',
  },
  {
    id: 's4',
    label: 'Security Briefing',
    icon: '🔒',
    prompt: 'Provide a security briefing for the current shift. Any flagged incidents or areas of concern?',
    category: 'operations',
  },
];

// ─── AI Responses ──────────────────────────────────────────────────────────

type AIResponseMap = Record<string, string[]>;

export const AI_RESPONSES: AIResponseMap = {
  navigation: [
    `🗺️ **Navigation Guide – Section 114, Row G, Seat 22**

From **Gate B (South Entrance)**, here's your optimized route:

1. 📍 Enter through Gate B and scan your ticket at turnstile 4-6
2. ⬆️ Take **Elevator B2** or **Escalator B-Right** to **Level 2**
3. 🚶 Walk straight ahead ~80 metres along the blue floor markings
4. 🎯 Enter through **Portal 114** – your section is on the right

**🕐 Estimated walk time:** 4 minutes  
**♿ Accessible route:** Elevator available (no stairs needed)  
**⚠️ Tip:** Current crowd at Gate B is moderate – arrival 30 min early recommended.

Is there anything else you need help with along the way?`,

    `🚻 **Restroom Guide – Near Section 114**

**Nearest options:**
| Location | Distance | Wait Time |
|----------|----------|-----------|
| Concourse 2, Bay 11 | 45 m | ~2 min |
| Level 1, Gate B Side | 120 m | ~5 min |
| Accessible Restroom (Hub) | 60 m | No wait |

**💡 AI Tip:** Our sensors show Bay 11 is currently the least congested. Best choice right now!

**♿ Accessibility:** Full accessible facilities at the Accessibility Hub (60m away).`,

    `🌮 **Food & Beverages Near Section 114**

**Top Nearby Options:**
- 🌮 **Taco Fiesta** (Bay 12) – Mexican street food. ✅ Halal | ✅ Vegan options
- 🍔 **World Burger** (Bay 9) – Classic & gourmet burgers. ✅ Veggie burger
- 🥗 **Green Bowl** (Bay 15) – Salads & wraps. ✅ Vegan | ✅ Gluten-free
- ☕ **Stadium Café** (Bay 10) – Drinks, snacks, desserts

**💰 Payment:** All stalls accept card, Apple Pay & FIFA Pay  
**📱 Pre-order:** Use the FIFA 2026 app to skip queues (avg. 15 min saved)

Any dietary restrictions I should filter for?`,
  ],

  crowd: [
    `📊 **Real-Time Crowd Density Report – All Zones**

| Zone | Capacity | Current | Status |
|------|----------|---------|--------|
| Gate A – North | 5,000 | 4,700 (94%) | 🔴 High |
| Gate B – South | 5,000 | 2,800 (56%) | 🟢 Open |
| Gate C – East | 5,000 | 1,200 (24%) | 🟢 Open |
| Gate D – West (VIP) | 2,000 | 1,800 (90%) | 🟡 Restricted |
| Fan Zone Plaza | 10,000 | 6,500 (65%) | 🟢 Open |
| Accessibility Hub | 500 | 120 (24%) | 🟢 Open |

**🤖 AI Recommendation:**
- **Immediate:** Redirect Gate A overflow → Gates B & C
- **Deploy:** 6 additional stewards to Gate A & Metro Exit
- **Broadcast:** PA announcement for alternative entry routes
- **Predict:** Peak crowd in 18 minutes at Gate B based on metro schedule

Do you want me to send automated redirect messages to fan apps?`,

    `🚨 **Emergency Crowd Management – Gate A Critical**

**AI-Powered Response Plan:**

**⚡ Immediate Actions (0–5 min):**
1. Deploy 4 stewards from reserve pool to Gate A
2. Activate crowd barriers on North Concourse
3. Redirect arriving fans via electronic signboards to Gate C

**📻 Communications (2 min):**
- PA Announcement: *"Fans heading to Gate A, please use Gate C for faster entry – same sections accessible"*
- Push notification to 2,847 fans currently navigating to Gate A

**🔄 Medium-term (10–20 min):**
- Open auxiliary turnstiles A7-A10 (adds 30% throughput)
- Deploy 2 golf carts for elderly/mobility-impaired fans

**📈 Prediction:** Congestion will clear in ~22 minutes if actions taken now.

Shall I escalate to the emergency operations center?`,
  ],

  transport: [
    `🚇 **Post-Match Transport – Best Eco-Friendly Options**

Based on your location and real-time data:

**🥇 Recommended: Metro Line 7 – Stadium Express**
- ⏱️ ETA: 8 min | 🌱 Eco | 🟡 Moderate crowd
- Platform 3 – Direct to City Center (22 min)

**🥈 FIFA Electric Shuttle**
- ⏱️ ETA: 15 min | 🌱 Eco | 🟢 Low crowd
- Free with match ticket! Departs Fan Zone Hub

**🥉 Bike Share**
- ⏱️ 18 min ride | 🌱 Eco | Perfect weather tonight
- 12 docking stations near West Gate

**⚠️ Avoid:** Private cars/taxis – 45–90 min delay expected post-match

**🌍 Your green choice saves:** ~2.3 kg CO₂ vs. driving alone

Which option works best for you? I can provide turn-by-turn directions!`,
  ],

  accessibility: [
    `♿ **Accessibility Services – Full Guide**

Welcome! Our stadium is fully accessible. Here's what's available for you:

**🚗 Arrival:**
- Accessible parking: Zone P-Blue (closest to stadium, 80m from entrance)
- Drop-off zone: Gate C has a dedicated accessible drop-off

**🚪 Entry:**
- Gate C has **step-free access** with wide turnstiles
- Staff-assisted entry available at all gates
- Just show your accessibility badge for priority queue

**🏟️ Inside:**
- Wheelchair viewing platforms: Sections 101, 114, 127 (Level 1)
- Companion seating available next to all accessible spaces
- Elevators on all levels (never more than 50m away)

**🛠️ Services:**
- Sign language interpreters: Available at Info Desk (Gate B)
- Audio description service: Tune to FM 88.5
- Hearing loops: Installed in all accessible seating areas
- Sensory room: Level 1, Bay 7 (for fans with sensory needs)

**📞 Personal Assistance:** Text HELP to 2026 for immediate support

Is there a specific area you need help navigating to?`,
  ],

  sustainability: [
    `🌍 **Sustainability Operations Report – Match Day**

**⚡ Energy:**
- 87% of power from solar + wind (stadium rooftop panels)
- LED lighting reduced energy use by 34% vs. 2022 World Cup
- Backup generators: 100% biodiesel

**♻️ Waste Management:**
- 76% of waste recycled or composted
- 0 single-use plastics in all food stalls
- 14 smart waste sorting stations across concourses

**💧 Water:**
- Rainwater harvesting system: 45,000 litres collected
- Waterless urinals installed: saving 34% water
- Biodegradable cups only

**🚌 Transport:**
- 63% of fans arrived via public/green transport
- 218 EVs used for operations
- Carbon offsetting via FIFA's reforestation program

**📊 Today's Carbon Score:** 12.4 tonnes offset

**🏆 FIFA 2026 Sustainability Goals:** On track for net-zero event

Full PDF report can be generated and emailed to your team. Shall I proceed?`,
  ],

  multilingual: [
    `🌐 **Multilingual Fan Assistance**

I can communicate in **8 languages** instantly! Here's the translation you need:

**🇪🇸 Spanish (Español):**
*"Por favor, diríjase a la Puerta C para una entrada más rápida. Su asiento está en la Sección 114."*
*(Please head to Gate C for faster entry. Your seat is in Section 114.)*

**🇫🇷 French (Français):**
*"Veuillez vous diriger vers l'entrée C pour un accès plus rapide. Votre siège est en Section 114."*

**🇸🇦 Arabic (عربي):**
*"يرجى التوجه إلى البوابة C للدخول السريع. مقعدك في القسم 114."*

**🇧🇷 Portuguese:**
*"Por favor, dirija-se ao Portão C para uma entrada mais rápida. Seu assento está na Seção 114."*

**💡 Tip for volunteers:** Show the fan this translated message directly on your device!

Would you like me to translate anything else, or provide audio pronunciation guides?`,

    `🌐 **Real-Time Translation Service**

I detected the fan may be speaking **Arabic**. Here's what they're likely asking and how to respond:

**What they said:** "أين يمكنني إيجاد مقعدي؟"
**Translation:** *"Where can I find my seat?"*

**Your response in Arabic:** 
*"يمكنني مساعدتك! هل يمكنك إظهار تذكرتك؟ سأوجهك إلى مقعدك."*
**Meaning:** *"I can help you! Can you show me your ticket? I'll guide you to your seat."*

**📱 Pro tip:** Use the FIFA 2026 Volunteer App's scan feature – point camera at their ticket and I'll instantly show them the route in their own language!

Available languages: 🇺🇸🇲🇽🇫��🇸🇦🇧🇷🇩🇪🇨🇳🇮🇳 + 15 more`,
  ],

  operations: [
    `🖥️ **Stadium Operations Status – Live Dashboard**

**🟢 Systems Online:** 47/48  
**🔴 Alert:** CCTV Camera C-14 offline (maintenance dispatched)

**📊 Key Metrics:**
| Metric | Status | Value |
|--------|--------|-------|
| Total Attendance | ✅ Normal | 68,432 / 82,500 |
| Staff on Duty | ✅ Full | 1,247 active |
| Medical Teams | ✅ Standby | 8 units deployed |
| Security Posts | ✅ Active | 42 / 44 |
| Food Stalls Open | ⚠️ Note | 38 / 40 |
| Elevators | ✅ Running | 24 / 24 |

**🤖 AI Predictions for Next 2 Hours:**
- 📈 Gate A congestion: CRITICAL in 12 min (action needed now)
- 🌧️ Weather: Light rain in 45 min – activate covered walkways
- 🍔 Bay 12 food stall: Stock depletion predicted in 30 min

**📋 Priority Actions:**
1. ⚡ URGENT: Redirect Gate A crowd now
2. 🌂 MEDIUM: Alert fans of incoming rain via app
3. 📦 LOW: Restock Bay 12 (nachos running low)

Shall I auto-send alerts for all priority items?`,

    `👥 **AI Staff Allocation Optimization – Next 2 Hours**

Based on crowd flow predictions:

**Current Deployment vs. Recommended:**

| Zone | Current Staff | Recommended | Change |
|------|--------------|-------------|--------|
| Gate A – North | 12 | 18 | ➕ 6 |
| Gate B – South | 10 | 8 | ➖ 2 |
| Gate C – East | 6 | 10 | ➕ 4 |
| Concourse L2 | 8 | 8 | ✅ OK |
| Fan Zone | 15 | 12 | ➖ 3 |
| Medical Stations | 8 | 10 | ➕ 2 |

**📋 Redeployment Instructions:**
- Pull 2 staff from Gate B → Gate A (5 min travel)
- Pull 3 staff from Fan Zone → Gate A + Gate C
- Request 3 from reserve pool for Medical

**⏱️ Action needed in: 8 minutes** before metro wave arrives.

Approve and auto-notify staff via radio/app?`,

    `🆘 **Emergency Protocol – Medical Incident Section 108**

**IMMEDIATE STEPS:**

1. 🚨 **Call Now:** Press emergency button or radio Channel 3
2. 📍 **Your location:** Section 108 – Medical team ETA: **3 minutes**
3. 🧹 **Clear area:** Ask surrounding fans to move back 2 metres
4. 🚫 **Do not move** the person unless there is immediate danger

**Medical Team is being dispatched automatically to your location.**

**While you wait:**
- If unconscious & not breathing → Start CPR (30 compressions, 2 breaths)
- AED location: Section 108, Bay 108A (yellow box, 15m away)
- If conscious → Keep them calm, seated, do not give food/water

**📞 Direct line open with Medical Coordinator**

Is the fan conscious? Tell me more and I'll guide you step by step.`,
  ],

  general: [
    `🔍 **Lost & Found – Report & Recovery**

I've logged your report. Here's what to do:

**📍 Lost & Found Center:**
- Location: **Level 1, Gate B – Bay 5**
- Hours: Open until 2 hours after match ends
- Staff: Maria & James are on duty now

**🤖 AI-Powered Recovery Steps:**
1. ✅ Report logged in system (ID: #LF-2847)
2. 📸 If you have a photo of the item, share it – I'll flag it to all stewards
3. 📱 You'll receive SMS updates as soon as it's found
4. 📧 If not found today, email lost@fifa2026.com with report #LF-2847

**📊 Recovery Stats:** 78% of reported items found within 4 hours

**Security cameras** near Gate A are being checked now.

Describe your bag in detail so I can alert staff immediately!`,
  ],
};

export const LANGUAGES: Record<string, string> = {
  en: '🇺🇸 English',
  es: '🇪🇸 Español',
  fr: '🇫🇷 Français',
  ar: '🇸🇦 العربية',
  pt: '🇧🇷 Português',
  de: '🇩🇪 Deutsch',
  zh: '🇨🇳 中文',
  hi: '🇮🇳 हिन्दी',
};

export const GREETINGS: Record<string, string> = {
  en: 'Hello! Welcome to FIFA World Cup 2026! 🏆',
  es: '¡Hola! ¡Bienvenido a la Copa Mundial FIFA 2026! 🏆',
  fr: 'Bonjour! Bienvenue à la Coupe du Monde FIFA 2026! 🏆',
  ar: 'مرحباً! أهلاً بك في كأس العالم فيفا 2026! 🏆',
  pt: 'Olá! Bem-vindo à Copa do Mundo FIFA 2026! 🏆',
  de: 'Hallo! Willkommen bei der FIFA Weltmeisterschaft 2026! 🏆',
  zh: '你好！欢迎来到2026年FIFA世界杯！🏆',
  hi: 'नमस्ते! फीफा विश्व कप 2026 में आपका स्वागत है! 🏆',
};
