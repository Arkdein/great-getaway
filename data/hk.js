window.TRIPS = window.TRIPS || [];
window.TRIPS.push({
  id: "hk",
  code: "HKG",
  name: "Hong Kong",
  nameZh: "香港",
  color: "#E63946",
  hero: "Victoria Harbour",
  tagline: "Comic Con weekend, a new Pixar show at Disneyland, and malls stacked on malls.",
  dates: "Sat 29 May to Fri 4 Jun 2027",
  dateShort: "29 MAY - 04 JUN",
  why: "Hong Kong Comic Con's second edition runs 28 to 30 May 2027 at the Convention Centre, so flying out on the first Saturday of the holidays catches the weekend. Hong Kong Disneyland's new Pixar theatre show in Toy Story Land is scheduled for the first half of 2027.",
  flight: { hours: 4, text: "About 4 hours, Singapore to Hong Kong" },
  weatherShort: "Hot, humid, 27 to 31°C; wet, early typhoon season",
  entryShort: "Visa-free",
  boardName: "Hong Kong",
  weather: "Hot and humid, roughly 27 to 31°C. June is one of the wettest months and typhoon season has started, so keep indoor back-ups (every day below has them).",
  entry: "Singapore passports are visa-free for a short visit.",
  money: "Hong Kong dollars. Octopus card or contactless cards almost everywhere.",
  base: "Two bases work: Tsim Sha Tsui (Kowloon side, harbour views, K11 and Harbour City) or Wan Chai (next to the Comic Con venue).",
  fit: { malls: 5, creative: 4, gaming: 4, disney: 4 },
  budget: { flights: 450, daily: 110, tickets: 260, hotel: { budget: 200, mid: 330, upscale: 650 } },
  onlyNow: [
    "Hong Kong Comic Con 2027, 28 to 30 May, in HKCEC's biggest hall",
    "A brand-new Pixar theatrical show in Toy Story Land (due first half of 2027)",
    "World of Frozen, still the only Frozen land outside Tokyo"
  ],
  days: [
    {
      title: "Touch down, straight to Comic Con",
      area: "Wan Chai and Tsim Sha Tsui",
      items: [
        { t: "09:00", n: "Land at HKG, Airport Express to the city", k: "move", tags: [], d: "In-town check-in works on the way home too. Buy or load an Octopus card at the airport.", w: "Airport Express (MTR)", ll: [22.3080, 113.9185] },
        { t: "12:30", n: "Hong Kong Comic Con", k: "play", tags: ["gaming", "disney"], d: "Day two of the three-day convention: artist alley, collectibles, cosplay and celebrity panels. 2027 moves into Hall 1, the largest hall at the Convention Centre.", w: "Hong Kong Convention and Exhibition Centre", ll: [22.2830, 114.1735], book: "Tickets not yet on sale; 2026 prices ran HK$158 to HK$688." },
        { t: "18:30", n: "Kam's Roast Goose", k: "eat", tags: [], d: "Michelin-listed roast goose and char siu, a five-minute walk from HKCEC. Expect a short queue.", ll: [22.2779, 114.1756] },
        { t: "20:00", n: "Star Ferry across the harbour", k: "see", tags: [], d: "The cheapest harbour view in the world: Wan Chai pier to Tsim Sha Tsui.", w: "Star Ferry", ll: [22.2826, 114.1752] },
        { t: "20:30", n: "Avenue of Stars and the skyline", k: "night", tags: ["creative"], d: "Waterfront promenade with the nightly light show over the island skyline.", w: "Avenue of Stars, Hong Kong", ll: [22.2933, 114.1747] }
      ]
    },
    {
      title: "Mong Kok: comics, games and street food",
      area: "Mong Kok, Yau Ma Tei, Jordan",
      items: [
        { t: "09:30", n: "Australia Dairy Company", k: "eat", tags: [], d: "Cha chaan teng institution: scrambled egg sandwich and steamed milk pudding. Fast, brusque, perfect.", ll: [22.3049, 114.1709] },
        { t: "11:00", n: "Sino Centre", k: "play", tags: ["gaming"], d: "Four floors of tiny shops selling manga, figures, trading cards and retro games. Hong Kong's original otaku mall.", w: "Sino Centre", ll: [22.3143, 114.1702] },
        { t: "13:30", n: "T.O.P This is Our Place", k: "shop", tags: ["gaming", "malls"], d: "Youth-culture mall on Nathan Road. Animate Cafe Hong Kong (Shop 311A) runs rotating anime collab menus; check what's on before you go.", ll: [22.3165, 114.1704] },
        { t: "15:00", n: "Langham Place", k: "shop", tags: ["malls"], d: "Vertical mall with the 'Xpresscalators' up to the top floors. Good rainy-afternoon stop.", w: "Langham Place, Hong Kong", ll: [22.3185, 114.1686] },
        { t: "16:30", n: "Sneaker Street and Ladies' Market", k: "shop", tags: [], d: "Fa Yuen Street sneakers, then the market stalls for cheap souvenirs.", ll: [22.3190, 114.1712] },
        { t: "19:30", n: "Temple Street Night Market and claypot rice", k: "eat", tags: [], d: "Claypot rice with crispy bottom at the dai pai dong stalls, then a wander through the night market.", w: "Temple Street, Hong Kong", ll: [22.3067, 114.1700] }
      ]
    },
    {
      title: "Hong Kong Disneyland",
      area: "Lantau Island",
      items: [
        { t: "09:30", n: "Hong Kong Disneyland: rope drop", k: "play", tags: ["disney"], d: "Head to World of Frozen first (Frozen Ever After, Wandering Oaken's Sliding Sleighs), then Toy Story Land for the new Pixar show if it has opened.", w: "Hong Kong Disneyland", ll: [22.3130, 114.0413], book: "Dated tickets, roughly HK$669 and up per adult. Consider Premier Access for Frozen." },
        { t: "13:00", n: "Castle of Magical Dreams and the parade", k: "see", tags: ["disney"], d: "Afternoon parade on Main Street, then Mystic Point and Grizzly Gulch while the crowds watch.", ll: [22.3125, 114.0420] },
        { t: "18:00", n: "Crystal Lotus at Hong Kong Disneyland Hotel", k: "eat", tags: ["disney"], d: "Cantonese restaurant famous for character-shaped dim sum. Our themed meal of the trip.", ll: [22.3087, 114.0370], book: "Reserve through the Disney app." },
        { t: "20:30", n: "Night show at the castle", k: "night", tags: ["disney"], d: "Stay for the castle projection and fireworks, then MTR Disneyland Resort Line back to the city.", ll: [22.3130, 114.0413] }
      ]
    },
    {
      title: "West Kowloon and the art malls",
      area: "West Kowloon Cultural District, Tsim Sha Tsui",
      items: [
        { t: "10:00", n: "M+", k: "see", tags: ["creative"], d: "Asia's museum of visual culture: design, architecture, moving image and a video game collection. The roof garden has the best harbour view in Kowloon.", w: "M+", ll: [22.3016, 114.1599] },
        { t: "13:00", n: "Hong Kong Palace Museum", k: "see", tags: ["creative"], d: "Treasures on loan from Beijing's Palace Museum in a striking modern building next door.", w: "Hong Kong Palace Museum", ll: [22.3009, 114.1563] },
        { t: "15:30", n: "Art Park and Elements", k: "shop", tags: ["malls"], d: "Lawn walk along the harbour, then Elements mall above Kowloon Station for air-con and shopping.", w: "Elements (Hong Kong)", ll: [22.3045, 114.1614] },
        { t: "17:30", n: "K11 Musea", k: "shop", tags: ["malls", "creative"], d: "The 'museum mall' at Victoria Dockside: art installations through the atrium, design shops, and the K11 Art Mall collab cafés nearby.", w: "K11 Musea", ll: [22.2944, 114.1745] },
        { t: "19:30", n: "Special dinner: Hutong", k: "eat", tags: [], d: "Northern Chinese at One Peking with floor-to-ceiling harbour views, timed for the evening lights.", ll: [22.2950, 114.1700], book: "Book a window table." }
      ]
    },
    {
      title: "Central and Sheung Wan: heritage turned creative",
      area: "Central, SoHo, The Peak",
      items: [
        { t: "09:30", n: "Lan Fong Yuen", k: "eat", tags: [], d: "'Silk stocking' milk tea and pork chop bun at the original stall.", ll: [22.2834, 114.1547] },
        { t: "10:30", n: "PMQ", k: "shop", tags: ["creative"], d: "Former police married quarters, now studios and shops for local designers. Good for gifts nobody else will have.", w: "PMQ", ll: [22.2836, 114.1518] },
        { t: "12:30", n: "Tai Kwun", k: "see", tags: ["creative"], d: "Restored police station and prison turned arts centre, with free contemporary art galleries and courtyard cafés.", w: "Tai Kwun", ll: [22.2812, 114.1541] },
        { t: "14:00", n: "Tai Cheong Bakery egg tarts", k: "eat", tags: [], d: "Buttery shortcrust egg tarts, eaten warm on Lyndhurst Terrace.", ll: [22.2826, 114.1539] },
        { t: "14:30", n: "Mid-Levels Escalator and SoHo lanes", k: "see", tags: ["creative"], d: "Ride the outdoor escalator up through street art and small galleries.", w: "Central–Mid-Levels escalator", ll: [22.2820, 114.1532] },
        { t: "17:30", n: "Peak Tram to The Peak", k: "night", tags: [], d: "Up for sunset and the city lighting up below.", w: "Peak Tram", ll: [22.2711, 114.1500], book: "Book Peak Tram tickets online to skip the long queue." },
        { t: "20:00", n: "Mott 32", k: "eat", tags: [], d: "Stylish Cantonese in a bank vault basement; famous for apple-wood Peking duck (pre-order).", ll: [22.2808, 114.1592], book: "Reserve, and pre-order the duck." }
      ]
    },
    {
      title: "Kai Tak and Causeway Bay",
      area: "Kai Tak, Causeway Bay",
      items: [
        { t: "10:30", n: "Kai Tak Sports Park and AIRSIDE", k: "shop", tags: ["malls", "creative"], d: "Hong Kong's newest district on the old airport. AIRSIDE and The Twins malls host anime exhibitions on rotation (Detective Conan and Evangelion ran in 2026).", w: "Kai Tak Sports Park", ll: [22.3226, 114.1985] },
        { t: "14:00", n: "Times Square and Hysan Place", k: "shop", tags: ["malls"], d: "Causeway Bay's big two. Hysan Place has a large Eslite bookstore upstairs.", w: "Times Square (Hong Kong)", ll: [22.2782, 114.1822] },
        { t: "16:30", n: "Island Beverley and the side-street malls", k: "shop", tags: ["gaming"], d: "Tiny indie fashion, idol and anime goods shops packed into old mini-malls.", ll: [22.2805, 114.1838] },
        { t: "19:00", n: "Yat Lok roast goose", k: "eat", tags: [], d: "Second roast-goose test: Yat Lok versus Kam's. Settle the debate.", ll: [22.2823, 114.1557] }
      ]
    },
    {
      title: "Sham Shui Po, then home",
      area: "Sham Shui Po",
      items: [
        { t: "09:30", n: "Tim Ho Wan, Sham Shui Po", k: "eat", tags: [], d: "The cheapest Michelin-starred dim sum famous for baked char siu buns.", ll: [22.3308, 114.1648] },
        { t: "10:30", n: "Apliu Street and Fuk Wing toy street", k: "play", tags: ["gaming"], d: "Electronics flea market, retro consoles, and a whole street of toy wholesalers.", w: "Apliu Street", ll: [22.3299, 114.1625] },
        { t: "13:00", n: "Sham Shui Po design shops", k: "shop", tags: ["creative"], d: "Fabric streets turned café-and-design neighbourhood. Easy last souvenir run.", w: "Sham Shui Po", ll: [22.3305, 114.1600] },
        { t: "16:00", n: "Airport Express from Kowloon Station", k: "move", tags: [], d: "Check bags in town, then a light dinner at the airport.", ll: [22.3045, 114.1614] }
      ]
    }
  ],
  day8: {
    title: "Optional Day 8: Lantau slow day",
    area: "Lantau Island",
    items: [
      { t: "10:00", n: "Ngong Ping 360 cable car", k: "see", tags: [], d: "25 minutes over the hills to the Big Buddha. Choose the glass-bottom cabin.", w: "Ngong Ping 360", ll: [22.2893, 113.9425] },
      { t: "13:30", n: "Tai O fishing village", k: "see", tags: [], d: "Stilt houses, dried seafood, and dolphins if you're lucky.", w: "Tai O", ll: [22.2530, 113.8620] },
      { t: "18:00", n: "Second Disney evening", k: "play", tags: ["disney"], d: "Swap in a Disney Explorers Lodge night and go back for the night show.", ll: [22.3130, 114.0413] }
    ]
  },
  hotels: {
    budget: [
      { n: "The Salisbury YMCA", area: "Tsim Sha Tsui", price: "S$180 to 260", why: "Unbeatable location next to the Peninsula and Star Ferry, simple rooms, some with harbour views.", ll: [22.2952, 114.1712] },
      { n: "iclub Wan Chai Hotel", area: "Wan Chai", price: "S$150 to 220", why: "Compact, clean, walkable to the Comic Con venue and Kam's.", ll: [22.2756, 114.1735] }
    ],
    mid: [
      { n: "Hyatt Regency Tsim Sha Tsui", area: "Tsim Sha Tsui", price: "S$300 to 420", why: "Above K11 Art Mall and the MTR. Everything on Days 2 and 4 is walkable.", ll: [22.2983, 114.1735] },
      { n: "Hotel Indigo Hong Kong Island", area: "Wan Chai", price: "S$260 to 380", why: "Design hotel with a glass-bottom rooftop pool, near Comic Con and Causeway Bay.", ll: [22.2745, 114.1730] }
    ],
    upscale: [
      { n: "Rosewood Hong Kong", area: "Victoria Dockside", price: "S$750 and up", why: "Harbour views, connected to K11 Musea. The splurge pick.", ll: [22.2948, 114.1745] },
      { n: "Disney Explorers Lodge", area: "Hong Kong Disneyland", price: "S$450 to 650", why: "One themed night before or after the park day; early-entry perks.", ll: [22.3155, 114.0395] }
    ]
  },
  dining: {
    local: [
      { n: "Kam's Roast Goose", d: "Roast goose on rice, Wan Chai" },
      { n: "Australia Dairy Company", d: "Steamed milk pudding, Jordan" },
      { n: "Tim Ho Wan", d: "Baked char siu buns" },
      { n: "Lan Fong Yuen", d: "Milk tea and pork chop bun" },
      { n: "Tai Cheong Bakery", d: "Egg tarts" },
      { n: "Temple Street dai pai dong", d: "Claypot rice" }
    ],
    themed: [
      { n: "Crystal Lotus", d: "Character dim sum at Hong Kong Disneyland Hotel" },
      { n: "Animate Cafe Hong Kong", d: "Rotating anime collabs at T.O.P, Mong Kok" },
      { n: "K11 Art Mall collab cafés", d: "Seasonal Sanrio and anime pop-ups; check closer to the date" }
    ],
    special: [
      { n: "Hutong", d: "Northern Chinese with a harbour view, Day 4" },
      { n: "Mott 32", d: "Peking duck in a former bank vault, Day 5" }
    ]
  },
  bookAhead: [
    "Hong Kong Comic Con tickets (watch hkcomiccon.com)",
    "Hong Kong Disneyland dated tickets, plus Crystal Lotus via the Disney app",
    "Hutong and Mott 32 tables (and the Peking duck pre-order)",
    "Peak Tram timed tickets",
    "Check the Pixar show in Toy Story Land has opened before fixing the Disney day"
  ],
  sources: [
    { t: "Hong Kong Comic Con 2027 dates (Time Out)", u: "https://www.timeout.com/hong-kong/news/hong-kong-comic-con-confirms-dates-for-second-edition-in-may-2027-072126" },
    { t: "HK Disneyland Pixar and Marvel expansions (The Standard)", u: "https://www.thestandard.com.hk/news/article/340045/Hong-Kong-Disneyland-unveils-Pixar-and-Marvel-expansions-at-D23" },
    { t: "Hong Kong public holidays 2027 (GovHK)", u: "https://www.gov.hk/en/about/abouthk/holiday/2027.htm" },
    { t: "Animate Cafe Hong Kong at T.O.P (ANIHK)", u: "https://anihk.com/en/news/helluva-boss-animate-cafe-hong-kong-opening" }
  ]
});
