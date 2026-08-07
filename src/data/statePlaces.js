/**
 * statePlaces.js
 * Comprehensive state → places mapping for the IndiaVerse Itinerary Planner.
 * Each place has: id, name, category, description, tags, icon, bestTime
 */

export const statePlacesMap = {
  "Andhra Pradesh": [
    { id: "vizag",       name: "Visakhapatnam",   category: "City",         icon: "🏖️", tags: ["Beach", "Hills", "Urban"],      description: "Port city with stunning beaches, submarine museum & gateway to Araku Valley.", bestTime: "Oct–Mar" },
    { id: "araku",       name: "Araku Valley",    category: "Nature",       icon: "🌿", tags: ["Hills", "Tribal", "Coffee"],    description: "Lush hill station with coffee plantations, tribal culture & breathtaking gorges.", bestTime: "Oct–Feb" },
    { id: "vijayawada",  name: "Vijayawada",      category: "City",         icon: "🏛️", tags: ["Temples", "Culture", "River"],  description: "City on the Krishna River with historic Kanaka Durga Temple & vibrant ghats.", bestTime: "Nov–Feb" },
    { id: "amaravati",   name: "Amaravati",       category: "Heritage",     icon: "🗿", tags: ["Heritage", "Buddhist", "Capital"], description: "Ancient Buddhist capital with historic stupa ruins & the new state capital complex.", bestTime: "Nov–Feb" },
    { id: "tirupati",    name: "Tirupati",        category: "Spiritual",    icon: "🙏", tags: ["Temple", "Pilgrimage", "Hills"], description: "Home to Tirumala Venkateswara Temple, the world's most visited pilgrimage site.", bestTime: "Sep–Mar" },
    { id: "srisailam",   name: "Srisailam",       category: "Spiritual",    icon: "⛰️", tags: ["Temple", "Forest", "Dam"],     description: "Jyotirlinga temple town surrounded by dense forest reserve & massive dam.", bestTime: "Oct–Mar" },
    { id: "gandikota",   name: "Gandikota",       category: "Nature",       icon: "🏜️", tags: ["Canyon", "Fort", "Offbeat"],   description: "India's Grand Canyon — dramatic gorge of Penna River with a medieval fort.", bestTime: "Oct–Mar" },
    { id: "lepakshi",    name: "Lepakshi",        category: "Heritage",     icon: "🏯", tags: ["Temple", "Vijayanagara", "Art"], description: "16th-century Veerabhadra temple with hanging pillar & world's largest Nandi.", bestTime: "Nov–Feb" },
  ],
  "Arunachal Pradesh": [
    { id: "tawang",      name: "Tawang",          category: "Spiritual",    icon: "🏔️", tags: ["Monastery", "High Altitude", "Scenic"], description: "Home to Asia's largest Buddhist monastery at 10,000+ ft altitude.", bestTime: "Apr–Oct" },
    { id: "ziro",        name: "Ziro Valley",     category: "Nature",       icon: "🌾", tags: ["Valley", "Tribal", "Bamboo"],   description: "UNESCO tentative-listed valley with Apatani tribal culture & pine forests.", bestTime: "Mar–Oct" },
    { id: "dirang",      name: "Dirang",          category: "Nature",       icon: "🏞️", tags: ["Hot Springs", "Fort", "Scenic"], description: "Mountain village with hot springs, dzong-style fort & yak pastures.", bestTime: "Apr–Oct" },
    { id: "namdapha",    name: "Namdapha NP",     category: "Wildlife",     icon: "🐆", tags: ["Wildlife", "Rainforest", "Tiger"], description: "Easternmost tiger reserve with subtropical rainforest & rare clouded leopards.", bestTime: "Nov–Apr" },
  ],
  "Assam": [
    { id: "guwahati",    name: "Guwahati",        category: "City",         icon: "🌊", tags: ["City", "Culture", "Brahmaputra"], description: "Gateway to Northeast, set on the banks of mighty Brahmaputra with Kamakhya temple.", bestTime: "Oct–Apr" },
    { id: "kaziranga",   name: "Kaziranga NP",    category: "Wildlife",     icon: "🦏", tags: ["Wildlife", "Rhino", "UNESCO"],   description: "UNESCO World Heritage site — home to 2/3 of world's one-horned rhinos.", bestTime: "Nov–Apr" },
    { id: "majuli",      name: "Majuli Island",   category: "Culture",      icon: "🏝️", tags: ["River Island", "Culture", "Satra"], description: "World's largest river island with Vaishnava monasteries & Mising tribal culture.", bestTime: "Oct–Mar" },
    { id: "haflong",     name: "Haflong",         category: "Nature",       icon: "⛰️", tags: ["Hills", "Lake", "Dimasa"],       description: "Assam's only hill station with beautiful Haflong lake & Dimasa tribal culture.", bestTime: "Oct–Apr" },
  ],
  "Bihar": [
    { id: "bodh-gaya",   name: "Bodh Gaya",       category: "Spiritual",    icon: "🙏", tags: ["Buddhist", "UNESCO", "Pilgrimage"], description: "Where Gautama Buddha attained enlightenment under the Bodhi Tree. UNESCO heritage.", bestTime: "Oct–Mar" },
    { id: "nalanda",     name: "Nalanda",         category: "Heritage",     icon: "🏛️", tags: ["University", "Buddhist", "Ruins"], description: "Ruins of the ancient world's greatest university, founded in 5th century CE.", bestTime: "Oct–Mar" },
    { id: "rajgir",      name: "Rajgir",          category: "Heritage",     icon: "🏯", tags: ["Buddhist", "Jain", "Hot Springs"], description: "Ancient capital of Magadha with Buddha's hot springs, Vishwa Shanti Stupa.", bestTime: "Oct–Mar" },
    { id: "vaishali",    name: "Vaishali",        category: "Heritage",     icon: "🗿", tags: ["Buddhist", "Historic", "Ashoka Pillar"], description: "Where Buddha preached his last sermon — Ashoka pillar & ancient ruins.", bestTime: "Oct–Feb" },
  ],
  "Chhattisgarh": [
    { id: "jagdalpur",   name: "Jagdalpur",       category: "Nature",       icon: "🌊", tags: ["Waterfall", "Tribal", "Bastar"], description: "Gateway to Bastar region with Chitrakote waterfall (India's widest) & tribal markets.", bestTime: "Oct–Mar" },
    { id: "raipur",      name: "Raipur",          category: "City",         icon: "🏙️", tags: ["City", "Culture", "Temple"],    description: "State capital with vibrant culture, Mahant Ghasidas Museum & Nandanvan Zoo.", bestTime: "Oct–Mar" },
    { id: "barnawapara", name: "Barnawapara WLS", category: "Wildlife",     icon: "🐯", tags: ["Wildlife", "Forest", "Safari"],  description: "Wildlife sanctuary with leopards, hyenas & rich birdlife in dense Sal forests.", bestTime: "Nov–May" },
    { id: "sirpur",      name: "Sirpur",          category: "Heritage",     icon: "🏛️", tags: ["Buddhist", "Heritage", "Ruins"], description: "5th-8th century temple town with brick temples, monasteries & rock-cut caves.", bestTime: "Oct–Mar" },
  ],
  "Goa": [
    { id: "panaji",      name: "Panaji",          category: "City",         icon: "🏙️", tags: ["Capital", "Colonial", "River"], description: "Charming capital with Portuguese architecture, Mandovi riverfront & Latin Quarter.", bestTime: "Nov–Feb" },
    { id: "baga",        name: "Baga Beach",      category: "Beach",        icon: "🏖️", tags: ["Beach", "Nightlife", "Water Sports"], description: "North Goa's most vibrant beach with water sports, shacks & lively nightlife.", bestTime: "Nov–Mar" },
    { id: "arambol",     name: "Arambol",         category: "Beach",        icon: "🌊", tags: ["Beach", "Bohemian", "Yoga"],    description: "Laid-back north Goa beach known for sweet water lake, yoga retreats & sunsets.", bestTime: "Oct–Feb" },
    { id: "old-goa",     name: "Old Goa",         category: "Heritage",     icon: "⛪", tags: ["UNESCO", "Church", "Portuguese"], description: "Rome of the East — UNESCO heritage churches including Basilica of Bom Jesus.", bestTime: "Nov–Mar" },
    { id: "dudhsagar",   name: "Dudhsagar Falls", category: "Nature",       icon: "🌊", tags: ["Waterfall", "Forest", "Trek"],  description: "Spectacular four-tiered waterfall on the Goa-Karnataka border, milk-white cascades.", bestTime: "Sep–Feb" },
    { id: "palolem",     name: "Palolem Beach",   category: "Beach",        icon: "🏖️", tags: ["Beach", "Dolphin Spotting", "Serene"], description: "South Goa's most beautiful crescent beach with dolphin trips & silent discos.", bestTime: "Nov–Mar" },
  ],
  "Gujarat": [
    { id: "ahmedabad",   name: "Ahmedabad",       category: "City",         icon: "🏙️", tags: ["UNESCO Heritage City", "Food", "Heritage"], description: "India's first UNESCO World Heritage City with Sabarmati Ashram & Pol architecture.", bestTime: "Oct–Mar" },
    { id: "rann-kutch",  name: "Rann of Kutch",   category: "Nature",       icon: "🏜️", tags: ["Salt Desert", "Festival", "Stargazing"], description: "World's largest salt desert — magical white expanse, Rann Utsav & tribal crafts.", bestTime: "Nov–Feb" },
    { id: "somnath",     name: "Somnath",         category: "Spiritual",    icon: "🙏", tags: ["Jyotirlinga", "Pilgrimage", "Beach"], description: "One of the 12 Jyotirlinga temples, magnificently restored on the Arabian Sea.", bestTime: "Oct–Mar" },
    { id: "gir",         name: "Gir National Park", category: "Wildlife",   icon: "🦁", tags: ["Lion", "Safari", "UNESCO"],      description: "World's only habitat of Asiatic Lions — thrilling wildlife encounters.", bestTime: "Dec–Jun" },
    { id: "dwarka",      name: "Dwarka",          category: "Spiritual",    icon: "🙏", tags: ["Pilgrimage", "Krishna", "Char Dham"], description: "One of Hinduism's Char Dham sites — sacred city of Lord Krishna on Arabian Sea.", bestTime: "Oct–Mar" },
    { id: "champaner",   name: "Champaner-Pavagadh", category: "Heritage",  icon: "🏯", tags: ["UNESCO", "Fort", "Mosque"],     description: "UNESCO heritage site with pre-Mughal & Mughal mosques, fort & Pavagadh temple.", bestTime: "Oct–Mar" },
  ],
  "Haryana": [
    { id: "kurukshetra", name: "Kurukshetra",     category: "Spiritual",    icon: "🙏", tags: ["Mahabharata", "Pilgrimage", "Heritage"], description: "Sacred land of the Mahabharata war — Brahma Sarovar, Jyotisar & museums.", bestTime: "Oct–Mar" },
    { id: "pinjore",     name: "Pinjore Gardens", category: "Heritage",     icon: "🌺", tags: ["Mughal Gardens", "Heritage", "Weekend"], description: "17th-century Mughal terraced gardens with water fountains & heritage structures.", bestTime: "Oct–Mar" },
    { id: "morni-hills", name: "Morni Hills",     category: "Nature",       icon: "⛰️", tags: ["Hills", "Trekking", "Lakes"],    description: "Haryana's only hill station with twin lakes, forest trails & birdwatching.", bestTime: "Oct–Jun" },
    { id: "sultanpur",   name: "Sultanpur Bird Sanctuary", category: "Wildlife", icon: "🐦", tags: ["Birds", "Wetland", "Migratory"], description: "Wetland sanctuary hosting 100+ migratory & resident bird species near Delhi.", bestTime: "Oct–Mar" },
  ],
  "Himachal Pradesh": [
    { id: "shimla",      name: "Shimla",          category: "Hill Station", icon: "🏔️", tags: ["Colonial", "Ridge", "Snow"],    description: "Queen of Hill Stations — Mall Road, Christ Church & Heritage Railway.", bestTime: "Mar–Jun, Oct–Nov" },
    { id: "manali",      name: "Manali",          category: "Hill Station", icon: "🏔️", tags: ["Adventure", "Snow", "Rohtang"], description: "Adventure capital of Himachal with Rohtang Pass, Solang Valley & Old Manali.", bestTime: "Oct–Jun" },
    { id: "dharamshala", name: "Dharamshala",     category: "Spiritual",    icon: "🙏", tags: ["Tibetan", "Monastery", "Trek"],  description: "Little Lhasa — Dalai Lama's home, Namgyal Monastery & Dharamkot trekking.", bestTime: "Mar–Jun, Sep–Nov" },
    { id: "spiti",       name: "Spiti Valley",    category: "Nature",       icon: "🏜️", tags: ["Desert Mountain", "Monastery", "High Altitude"], description: "Remote cold desert valley with ancient monasteries, stargazing & fossil sites.", bestTime: "May–Oct" },
    { id: "kasol",       name: "Kasol",           category: "Nature",       icon: "🌲", tags: ["Trekking", "Backpacker", "Parvati Valley"], description: "Backpacker's paradise in Parvati Valley with river camping & Kheerganga trek.", bestTime: "Mar–Jun, Oct–Nov" },
    { id: "dalhousie",   name: "Dalhousie",       category: "Hill Station", icon: "⛰️", tags: ["Colonial", "Scenic", "Chamba"], description: "Scottish town-style hill station with Panchpula waterfall & Khajjiar grasslands.", bestTime: "Apr–Jun, Oct–Nov" },
  ],
  "Jharkhand": [
    { id: "ranchi",      name: "Ranchi",          category: "City",         icon: "🌊", tags: ["Waterfall", "City", "Capital"],  description: "Waterfall city with Hundru Falls, Jonha Falls & Jagannath Temple.", bestTime: "Oct–Mar" },
    { id: "jamshedpur",  name: "Jamshedpur",      category: "City",         icon: "🏙️", tags: ["Industrial", "Jubilee Park", "Culture"], description: "Tata's planned steel city with beautiful Jubilee Park & Dimna Lake.", bestTime: "Oct–Mar" },
    { id: "betla",       name: "Betla National Park", category: "Wildlife", icon: "🐯", tags: ["Tiger", "Elephant", "Forest"],   description: "One of India's first national parks with tigers, elephants & ancient ruins.", bestTime: "Nov–May" },
    { id: "deoghar",     name: "Deoghar",         category: "Spiritual",    icon: "🙏", tags: ["Jyotirlinga", "Pilgrimage", "Shiva"], description: "Baidyanath Jyotirlinga — one of the 12 sacred Shiva temples, major pilgrimage.", bestTime: "Jul–Aug, Oct–Mar" },
  ],
  "Karnataka": [
    { id: "bengaluru",   name: "Bengaluru",       category: "City",         icon: "🏙️", tags: ["Tech City", "Garden City", "Culture"], description: "Silicon Valley of India — Cubbon Park, Lalbagh Botanical Garden & vibrant food scene.", bestTime: "Oct–Mar" },
    { id: "mysuru",      name: "Mysuru",          category: "Heritage",     icon: "🏯", tags: ["Palace", "Heritage", "Dasara"],  description: "City of Palaces — Mysore Palace, Chamundi Hills & grand Dasara festival.", bestTime: "Oct–Mar" },
    { id: "hampi",       name: "Hampi",           category: "Heritage",     icon: "🗿", tags: ["UNESCO", "Vijayanagara", "Ruins"], description: "UNESCO heritage ruins of Vijayanagara Empire — boulderscapes, temples & river.", bestTime: "Oct–Mar" },
    { id: "coorg",       name: "Coorg",           category: "Nature",       icon: "☕", tags: ["Coffee", "Misty Hills", "Waterfall"], description: "Scotland of India — coffee estates, Abbey Falls, misty valleys & Kodava culture.", bestTime: "Oct–May" },
    { id: "gokarna",     name: "Gokarna",         category: "Beach",        icon: "🏖️", tags: ["Beach", "Spiritual", "Offbeat"], description: "Sacred temple town with pristine Om Beach & secluded coves — Goa's quieter cousin.", bestTime: "Oct–Mar" },
    { id: "chikmagalur", name: "Chikmagalur",     category: "Nature",       icon: "🌿", tags: ["Coffee", "Trek", "Mullayanagiri"], description: "Coffee country with highest peak Mullayanagiri, Bhadra Wildlife Sanctuary & waterfalls.", bestTime: "Sep–Mar" },
    { id: "badami",      name: "Badami",          category: "Heritage",     icon: "🏛️", tags: ["Cave Temples", "Chalukya", "Heritage"], description: "Rock-cut Chalukyan cave temples with ancient frescoes in stunning red sandstone setting.", bestTime: "Nov–Mar" },
  ],
  "Kerala": [
    { id: "kochi",       name: "Kochi",           category: "City",         icon: "🚢", tags: ["Harbour", "Colonial", "Culture"], description: "Queen of Arabian Sea — Fort Kochi's Chinese fishing nets, Mattancherry & spice trade.", bestTime: "Oct–Mar" },
    { id: "munnar",      name: "Munnar",          category: "Nature",       icon: "🌿", tags: ["Tea", "Misty Hills", "Wildlife"], description: "Emerald tea gardens at 1600m — Eravikulam NP, Neelakurinji & rolling tea estates.", bestTime: "Sep–Mar" },
    { id: "alleppey",    name: "Alleppey",        category: "Nature",       icon: "🛶", tags: ["Backwaters", "Houseboat", "Kerala"], description: "Venice of the East — serene backwater cruises on traditional kettuvallam houseboats.", bestTime: "Sep–Mar" },
    { id: "wayanad",     name: "Wayanad",         category: "Nature",       icon: "🌲", tags: ["Forest", "Tribal", "Trekking"], description: "Green paradise with Edakkal Caves, Chembra Peak, Banasura Sagar Dam & tribal culture.", bestTime: "Oct–May" },
    { id: "thekkady",    name: "Thekkady",        category: "Wildlife",     icon: "🐘", tags: ["Periyar", "Elephant", "Spices"], description: "Periyar Wildlife Sanctuary — boat safaris through misty lake with wild elephants.", bestTime: "Sep–Apr" },
    { id: "varkala",     name: "Varkala",         category: "Beach",        icon: "🏖️", tags: ["Cliff Beach", "Spiritual", "Sunset"], description: "Red cliffs above turquoise sea with Papanasam beach & Janardana Swamy temple.", bestTime: "Oct–Mar" },
    { id: "kovalam",     name: "Kovalam",         category: "Beach",        icon: "🌊", tags: ["Beach", "Lighthouse", "Ayurveda"], description: "Crescent-shaped beach with lighthouse, surf & world-class Ayurveda resorts.", bestTime: "Sep–Mar" },
    { id: "thrissur",    name: "Thrissur",        category: "Culture",      icon: "🐘", tags: ["Pooram", "Temple", "Culture"],   description: "Cultural capital of Kerala with iconic Thrissur Pooram elephant procession.", bestTime: "Apr–May, Oct–Mar" },
  ],
  "Madhya Pradesh": [
    { id: "khajuraho",   name: "Khajuraho",       category: "Heritage",     icon: "🏛️", tags: ["UNESCO", "Temple", "Erotic Sculpture"], description: "UNESCO heritage temples with exquisite medieval sculptures depicting life & spirituality.", bestTime: "Oct–Mar" },
    { id: "bhopal",      name: "Bhopal",          category: "City",         icon: "🏙️", tags: ["Lake City", "Culture", "Museum"], description: "City of Lakes with Upper & Lower Lake, Bharat Bhavan & tribal art museums.", bestTime: "Oct–Mar" },
    { id: "bandhavgarh", name: "Bandhavgarh NP",  category: "Wildlife",     icon: "🐯", tags: ["Tiger", "Safari", "Forest"],     description: "Highest tiger density reserve in India — almost guaranteed tiger sightings.", bestTime: "Oct–Jun" },
    { id: "orchha",      name: "Orchha",          category: "Heritage",     icon: "🏯", tags: ["Fort", "Cenotaphs", "Bundelkhand"], description: "Forgotten Bundela kingdom — magnificent fort, temples & chhatris on Betwa River.", bestTime: "Oct–Mar" },
    { id: "pachmarhi",   name: "Pachmarhi",       category: "Nature",       icon: "🌲", tags: ["Hill Station", "Waterfall", "Caves"], description: "Satpura's Queen — caves, Bee Falls, Dhoopgarh summit & colonial charm.", bestTime: "Oct–Jun" },
    { id: "gwalior",     name: "Gwalior",         category: "Heritage",     icon: "🏯", tags: ["Fort", "Scindia", "Music"],       description: "One of India's largest forts with rock-cut Jain statues & Tansen's tomb.", bestTime: "Oct–Mar" },
  ],
  "Maharashtra": [
    { id: "mumbai",      name: "Mumbai",          category: "City",         icon: "🏙️", tags: ["Gateway of India", "Bollywood", "Marine Drive"], description: "City of Dreams — Gateway of India, Marine Drive, Elephanta Caves & street food.", bestTime: "Oct–Mar" },
    { id: "aurangabad",  name: "Aurangabad",      category: "Heritage",     icon: "🏛️", tags: ["UNESCO", "Ajanta", "Ellora"],    description: "UNESCO heritage gateway — base for Ajanta & Ellora cave complexes.", bestTime: "Nov–Mar" },
    { id: "pune",        name: "Pune",            category: "City",         icon: "🏙️", tags: ["Oxford of East", "Heritage", "Culture"], description: "Cultural capital with Shaniwar Wada, Aga Khan Palace & vibrant café culture.", bestTime: "Oct–Mar" },
    { id: "lonavala",    name: "Lonavala",        category: "Nature",       icon: "🌧️", tags: ["Hill Station", "Chikki", "Waterfall"], description: "Monsoon escape from Mumbai — Bhushi Dam, Rajmachi Fort & famous chikki sweets.", bestTime: "Jun–Sep, Oct–Feb" },
    { id: "kolhapur",    name: "Kolhapur",        category: "Heritage",     icon: "🏯", tags: ["Palace", "Wrestling", "Temple"], description: "Royal city with Mahalaxmi Temple, Shahu Chhatrapati Palace Museum & misal pav.", bestTime: "Oct–Mar" },
    { id: "mahabaleshwar", name: "Mahabaleshwar", category: "Nature",       icon: "⛰️", tags: ["Strawberry", "Viewpoints", "Hill Station"], description: "Strawberry capital with Arthur's Seat viewpoint, Venna Lake & Pratapgad Fort.", bestTime: "Oct–Jun" },
  ],
  "Manipur": [
    { id: "imphal",      name: "Imphal",          category: "City",         icon: "🏙️", tags: ["Polo", "Kangla Fort", "War Cemetery"], description: "World's only floating national park, Ima Keithel women's market & Kangla Fort.", bestTime: "Oct–Mar" },
    { id: "loktak",      name: "Loktak Lake",     category: "Nature",       icon: "🌿", tags: ["Floating Island", "Sangai Deer", "Phumdis"], description: "World's only floating national park with phumdis — habitat of rare Sangai deer.", bestTime: "Oct–Mar" },
    { id: "moirang",     name: "Moirang",         category: "Heritage",     icon: "🏛️", tags: ["INA", "History", "Culture"],     description: "Historic INA Memorial & Thangjing festival site — culturally rich lakeside town.", bestTime: "Oct–Mar" },
  ],
  "Meghalaya": [
    { id: "shillong",    name: "Shillong",        category: "Hill Station", icon: "🎸", tags: ["Music", "Lakes", "Colonial"],    description: "Scotland of the East — Ward's Lake, Don Bosco Museum & vibrant music scene.", bestTime: "Oct–Jun" },
    { id: "cherrapunji", name: "Cherrapunji",     category: "Nature",       icon: "🌧️", tags: ["Wettest Place", "Waterfall", "Caves"], description: "Wettest place on Earth with Nohkalikai Falls, Mawsmai Cave & double-decker root bridges.", bestTime: "Sep–Apr" },
    { id: "mawlynnong",  name: "Mawlynnong",      category: "Culture",      icon: "🌿", tags: ["Cleanest Village", "Root Bridge", "Tribal"], description: "Asia's cleanest village with living root bridges & Khasi tribal lifestyle.", bestTime: "Oct–Apr" },
    { id: "dawki",       name: "Dawki",           category: "Nature",       icon: "🌊", tags: ["Crystal River", "Border", "Scenic"], description: "Umngot river so clear boats appear to float on air — magical Indo-Bangladesh border.", bestTime: "Oct–May" },
  ],
  "Mizoram": [
    { id: "aizawl",      name: "Aizawl",          category: "City",         icon: "🏙️", tags: ["Capital", "Church", "Culture"],  description: "Hillside capital city with Solomon's Temple, Mizoram State Museum & Aizawl Zoo.", bestTime: "Oct–Apr" },
    { id: "phawngpui",   name: "Phawngpui",       category: "Nature",       icon: "🏔️", tags: ["Blue Mountain", "Trek", "Wildlife"], description: "Blue Mountain — Mizoram's highest peak with stunning rhododendrons & rare wildlife.", bestTime: "Mar–May, Sep–Nov" },
    { id: "champhai",    name: "Champhai",        category: "Nature",       icon: "🌸", tags: ["Valley", "Myanmar Border", "Orchid"], description: "Fruit bowl of Mizoram with panoramic views of Myanmar valley & orchid forests.", bestTime: "Oct–Apr" },
  ],
  "Nagaland": [
    { id: "kohima",      name: "Kohima",          category: "Heritage",     icon: "⚔️", tags: ["War Cemetery", "Naga Culture", "History"], description: "Site of WWII's fiercest battle — stunning war cemetery & vibrant Naga tribal culture.", bestTime: "Oct–Apr" },
    { id: "hornbill",    name: "Hornbill Festival", category: "Culture",    icon: "🦅", tags: ["Festival", "Tribal", "December"], description: "Festival of Festivals — 10 days of all Naga tribal cultures, music & traditional sports.", bestTime: "Dec 1–10" },
    { id: "dzukou",      name: "Dzukou Valley",   category: "Nature",       icon: "🌺", tags: ["Trekking", "Flowers", "Valley"],  description: "Valley of flowers at 2450m — seasonal blooms of Dzukou lily & rhododendrons.", bestTime: "Jun–Sep" },
  ],
  "Odisha": [
    { id: "bhubaneswar", name: "Bhubaneswar",     category: "Heritage",     icon: "🏛️", tags: ["Temple City", "Lingraj", "Heritage"], description: "Temple city with 700+ ancient temples — Lingaraja Temple & Mukteshwar Temple.", bestTime: "Oct–Mar" },
    { id: "puri",        name: "Puri",            category: "Spiritual",    icon: "🙏", tags: ["Jagannath", "Rath Yatra", "Beach"], description: "Lord Jagannath's abode — one of Char Dhams, famous Rath Yatra chariot festival.", bestTime: "Oct–Feb" },
    { id: "konark",      name: "Konark",          category: "Heritage",     icon: "🏛️", tags: ["UNESCO", "Sun Temple", "Sculpture"], description: "UNESCO Sun Temple — colossal chariot-shaped temple with intricate erotic carvings.", bestTime: "Oct–Mar" },
    { id: "chilika",     name: "Chilika Lake",    category: "Wildlife",     icon: "🦅", tags: ["Migratory Birds", "Dolphins", "Lake"], description: "Asia's largest brackish lake — Irrawaddy dolphins & lakhs of migratory birds.", bestTime: "Nov–Feb" },
    { id: "bhitarkanika", name: "Bhitarkanika",   category: "Wildlife",     icon: "🐊", tags: ["Mangrove", "Crocodile", "Olive Ridley"], description: "Mangrove paradise with saltwater crocodiles & Olive Ridley turtle nesting.", bestTime: "Nov–Apr" },
  ],
  "Punjab": [
    { id: "amritsar",    name: "Amritsar",        category: "Spiritual",    icon: "🙏", tags: ["Golden Temple", "Wagah Border", "Sikh Heritage"], description: "Sacred city of Sikhism — Golden Temple, Jallianwala Bagh & Wagah Border ceremony.", bestTime: "Oct–Mar" },
    { id: "chandigarh",  name: "Chandigarh",      category: "City",         icon: "🏙️", tags: ["Planned City", "Rock Garden", "Sukhna Lake"], description: "Le Corbusier's planned city — Rock Garden, Sukhna Lake & Rose Garden.", bestTime: "Oct–Mar" },
    { id: "anandpur",    name: "Anandpur Sahib",  category: "Spiritual",    icon: "🙏", tags: ["Sikh Heritage", "Hola Mohalla", "Fort"], description: "Birthplace of Khalsa — Virasat-e-Khalsa museum & spiritual Hola Mohalla festival.", bestTime: "Oct–Mar" },
    { id: "pathankot",   name: "Pathankot",       category: "Nature",       icon: "🌿", tags: ["Ranjit Sagar Dam", "Gateway", "NE HP"], description: "Gateway to Himachal Pradesh & J&K with Ranjit Sagar Dam & Mukteshwar Temple.", bestTime: "Oct–Mar" },
  ],
  "Rajasthan": [
    { id: "jaipur",      name: "Jaipur",          category: "Heritage",     icon: "🏯", tags: ["Pink City", "Amber Fort", "UNESCO"], description: "Pink City — Amber Fort, Hawa Mahal, City Palace & UNESCO Jantar Mantar.", bestTime: "Oct–Mar" },
    { id: "udaipur",     name: "Udaipur",         category: "Heritage",     icon: "🏰", tags: ["Lake City", "Palaces", "Romance"], description: "Venice of the East — Lake Pichola, City Palace & Jag Mandir island palace.", bestTime: "Sep–Mar" },
    { id: "jodhpur",     name: "Jodhpur",         category: "Heritage",     icon: "🏯", tags: ["Blue City", "Mehrangarh", "Desert"], description: "Blue City — mighty Mehrangarh Fort towering over indigo-painted old city.", bestTime: "Oct–Mar" },
    { id: "jaisalmer",   name: "Jaisalmer",       category: "Heritage",     icon: "🏜️", tags: ["Golden City", "Desert", "Living Fort"], description: "Living fort city in Thar Desert — camel safaris, havelis & Sam sand dunes.", bestTime: "Oct–Feb" },
    { id: "pushkar",     name: "Pushkar",         category: "Spiritual",    icon: "🐪", tags: ["Brahma Temple", "Camel Fair", "Ghats"], description: "Only Brahma Temple in world — sacred lake, ashrams & world-famous camel fair.", bestTime: "Oct–Mar" },
    { id: "mount-abu",   name: "Mount Abu",       category: "Hill Station", icon: "⛰️", tags: ["Hill Station", "Dilwara", "Nakki Lake"], description: "Rajasthan's only hill station with marble Dilwara Jain Temples & Nakki Lake.", bestTime: "Oct–Jun" },
    { id: "ranthambore", name: "Ranthambore NP",  category: "Wildlife",     icon: "🐯", tags: ["Tiger", "Fort", "Safari"],         description: "Most photogenic tiger reserve with 10th-century Ranthambore Fort inside park.", bestTime: "Oct–Jun" },
    { id: "bikaner",     name: "Bikaner",         category: "Heritage",     icon: "🐪", tags: ["Camel", "Junagarh Fort", "Desert"], description: "Camel country — magnificent Junagarh Fort, Karni Mata Rat Temple & camel research station.", bestTime: "Oct–Mar" },
  ],
  "Sikkim": [
    { id: "gangtok",     name: "Gangtok",         category: "Hill Station", icon: "🏔️", tags: ["Capital", "Rumtek", "Ropeway"],  description: "Peaceful capital with Rumtek Monastery, MG Marg & stunning Kanchenjunga views.", bestTime: "Mar–May, Oct–Dec" },
    { id: "pelling",     name: "Pelling",         category: "Nature",       icon: "🏔️", tags: ["Kanchenjunga View", "Monastery", "Skywalk"], description: "Best Kanchenjunga panoramas with Pemayangtse Monastery & glass skywalk.", bestTime: "Mar–May, Oct–Nov" },
    { id: "lachung",     name: "Lachung",         category: "Nature",       icon: "❄️", tags: ["Yumthang Valley", "Hot Springs", "Flower Valley"], description: "Gateway to Zero Point — Yumthang Valley of Flowers & natural hot springs at 8800ft.", bestTime: "Apr–Jun, Oct–Dec" },
    { id: "ravangla",    name: "Ravangla",        category: "Spiritual",    icon: "🙏", tags: ["Buddha Park", "Tea Garden", "View"], description: "Giant Buddha statue with Kanchenjunga backdrop, tea gardens & Ralang Monastery.", bestTime: "Mar–May, Oct–Nov" },
  ],
  "Tamil Nadu": [
    { id: "chennai",     name: "Chennai",         category: "City",         icon: "🏙️", tags: ["Marina Beach", "Culture", "Film"], description: "Cultural capital — Marina Beach (world's 2nd longest), Kapaleeshwarar Temple & heritage.", bestTime: "Nov–Feb" },
    { id: "madurai",     name: "Madurai",         category: "Heritage",     icon: "🏛️", tags: ["Meenakshi Temple", "Culture", "Ancient City"], description: "Athens of the East — spectacular Meenakshi Amman Temple & vibrant flower market.", bestTime: "Oct–Mar" },
    { id: "ooty",        name: "Ooty",            category: "Hill Station", icon: "🚞", tags: ["Nilgiris", "Toy Train", "Tea"],   description: "Queen of Hill Stations — UNESCO Nilgiri Mountain Railway & Ooty Lake.", bestTime: "Apr–Jun, Sep–Nov" },
    { id: "kodaikanal",  name: "Kodaikanal",      category: "Hill Station", icon: "🌸", tags: ["Star-Shaped Lake", "Coaker's Walk", "Mist"], description: "Princess of Hill Stations — star-shaped lake, Coaker's Walk & silver cascade falls.", bestTime: "Apr–Jun" },
    { id: "thanjavur",   name: "Thanjavur",       category: "Heritage",     icon: "🏛️", tags: ["Brihadeeswarar", "UNESCO", "Chola"], description: "Chola kingdom capital with UNESCO Brihadeeswarar Temple — finest Dravidian architecture.", bestTime: "Oct–Mar" },
    { id: "rameswaram",  name: "Rameswaram",      category: "Spiritual",    icon: "🙏", tags: ["Char Dham", "Rameshwaram", "Island"], description: "Southernmost Char Dham on Pamban Island — longest temple corridor & Dhanushkodi ruins.", bestTime: "Oct–Mar" },
    { id: "mahabalipuram", name: "Mahabalipuram", category: "Heritage",     icon: "🗿", tags: ["UNESCO", "Shore Temple", "Pallava"], description: "UNESCO heritage site with 7th-century Shore Temple, Arjuna's Penance rock relief & mandapas.", bestTime: "Oct–Feb" },
  ],
  "Telangana": [
    { id: "hyderabad",   name: "Hyderabad",       category: "City",         icon: "🏙️", tags: ["Biryani", "Charminar", "Pearl City"], description: "City of Nizams — Charminar, Golconda Fort, Ramoji Film City & finest biryani.", bestTime: "Oct–Mar" },
    { id: "warangal",    name: "Warangal",        category: "Heritage",     icon: "🏯", tags: ["Kakatiya", "Fort", "Temple"],     description: "Kakatiya capital with thousand-pillar temple, Warangal Fort & scenic Pakhal Lake.", bestTime: "Oct–Mar" },
    { id: "nagarjunasagar", name: "Nagarjunasagar", category: "Heritage",   icon: "🏛️", tags: ["Dam", "Buddhist", "Museum"],     description: "Massive dam lake with Buddhist museum on Nagarjuna island & stunning panoramas.", bestTime: "Oct–Mar" },
    { id: "ramappa",     name: "Ramappa Temple",  category: "Heritage",     icon: "🏛️", tags: ["UNESCO", "Kakatiya", "Temple"],   description: "UNESCO Kakatiya Rudreshwara Temple — 800-year-old float-brick marvel.", bestTime: "Oct–Mar" },
  ],
  "Tripura": [
    { id: "agartala",    name: "Agartala",        category: "City",         icon: "🏙️", tags: ["Capital", "Palace", "Durgabari"], description: "Ujjayanta Palace (state legislature), Durgabari temple & vibrant Bengali culture.", bestTime: "Oct–Mar" },
    { id: "unakoti",     name: "Unakoti",         category: "Heritage",     icon: "🗿", tags: ["Rock Carvings", "Shiva", "Ancient"], description: "9th-century rock-cut Shaivite carvings in jungle — millions of bas-relief sculptures.", bestTime: "Oct–Mar" },
    { id: "neermahal",   name: "Neermahal",       category: "Heritage",     icon: "🏰", tags: ["Water Palace", "Lake", "Unique"], description: "Only water palace in India — Mughal & Hindu architecture floating on Rudrasagar Lake.", bestTime: "Oct–Mar" },
  ],
  "Uttar Pradesh": [
    { id: "agra",        name: "Agra",            category: "Heritage",     icon: "🕌", tags: ["Taj Mahal", "UNESCO", "Mughal"],  description: "Taj Mahal — Seven Wonder of the World, Agra Fort & Fatehpur Sikri.", bestTime: "Oct–Mar" },
    { id: "varanasi",    name: "Varanasi",        category: "Spiritual",    icon: "🙏", tags: ["Ganga Aarti", "Ghats", "Oldest City"], description: "World's oldest living city — Ganga Aarti, 88 ghats & Buddhist Sarnath nearby.", bestTime: "Oct–Mar" },
    { id: "lucknow",     name: "Lucknow",         category: "Heritage",     icon: "🏛️", tags: ["Nawabi Culture", "Kebabs", "Imambara"], description: "City of Nawabs — Bara Imambara's labyrinth, Rumi Darwaza & world-class kebabs.", bestTime: "Oct–Mar" },
    { id: "mathura",     name: "Mathura-Vrindavan", category: "Spiritual",  icon: "🙏", tags: ["Krishna", "Holi", "Pilgrimage"],  description: "Lord Krishna's birthplace — 5000 temples, grand Holi & Yamuna ghats.", bestTime: "Oct–Mar" },
    { id: "ayodhya",     name: "Ayodhya",         category: "Spiritual",    icon: "🙏", tags: ["Ram Mandir", "Pilgrimage", "Saryu Ghats"], description: "Sacred birthplace of Lord Ram — newly built Ram Mandir & ancient Saryu River ghats.", bestTime: "Oct–Mar" },
    { id: "allahabad",   name: "Prayagraj",       category: "Spiritual",    icon: "🙏", tags: ["Kumbh Mela", "Triveni Sangam", "Heritage"], description: "Triveni Sangam of Ganga-Yamuna-Saraswati — Kumbh Mela site & Allahabad Fort.", bestTime: "Oct–Mar" },
  ],
  "Uttarakhand": [
    { id: "rishikesh",   name: "Rishikesh",       category: "Spiritual",    icon: "🧘", tags: ["Yoga", "Rafting", "Ganga Ghats"], description: "Yoga capital of the world — Laxman Jhula, Ganga aarti & white-water rafting.", bestTime: "Sep–Jun" },
    { id: "haridwar",    name: "Haridwar",        category: "Spiritual",    icon: "🙏", tags: ["Ganga Aarti", "Kumbh", "Pilgrimage"], description: "Gateway to Char Dham — Har Ki Pauri ghats, evening Ganga Aarti & temples.", bestTime: "Feb–Apr, Sep–Nov" },
    { id: "nainital",    name: "Nainital",        category: "Hill Station", icon: "⛵", tags: ["Lake", "Hill Station", "Boating"], description: "Lake district hill station — Naini Lake, Snow View & Cable Car to Naini Peak.", bestTime: "Mar–Jun, Oct–Nov" },
    { id: "mussoorie",   name: "Mussoorie",       category: "Hill Station", icon: "🏔️", tags: ["Queen of Hills", "Mall Road", "Kempty Falls"], description: "Queen of Hills — Mall Road, Kempty Falls & stunning Himalayan views.", bestTime: "Apr–Jun, Sep–Nov" },
    { id: "jim-corbett", name: "Jim Corbett NP",  category: "Wildlife",     icon: "🐯", tags: ["Tiger", "Elephant", "Safari"],   description: "India's oldest national park & first Project Tiger reserve — guaranteed wildlife.", bestTime: "Nov–Jun" },
    { id: "auli",        name: "Auli",            category: "Adventure",    icon: "🎿", tags: ["Skiing", "Snow", "Nanda Devi View"], description: "India's best ski resort with stunning Nanda Devi & Trishul Himalayan panoramas.", bestTime: "Dec–Mar, Jun–Sep" },
  ],
  "West Bengal": [
    { id: "kolkata",     name: "Kolkata",         category: "City",         icon: "🏙️", tags: ["Cultural Capital", "Victoria Memorial", "Howrah Bridge"], description: "City of Joy — Victoria Memorial, Howrah Bridge, Durga Puja & world-class sweets.", bestTime: "Oct–Mar" },
    { id: "darjeeling",  name: "Darjeeling",      category: "Hill Station", icon: "🚞", tags: ["Tea", "Toy Train", "Himalaya"],  description: "Queen of Hills with Tiger Hill sunrise over Kanchenjunga, UNESCO Darjeeling Himalayan Railway.", bestTime: "Mar–May, Oct–Nov" },
    { id: "sundarbans",  name: "Sundarbans",      category: "Wildlife",     icon: "🐅", tags: ["Mangrove", "Royal Bengal Tiger", "UNESCO"], description: "UNESCO Biosphere — world's largest mangrove delta, home to Royal Bengal Tigers.", bestTime: "Sep–Mar" },
    { id: "bishnupur",   name: "Bishnupur",       category: "Heritage",     icon: "🏯", tags: ["Terracotta Temples", "Malla", "Craft"], description: "17th-century Malla kingdom terracotta temples & famous Bishnupur school of music.", bestTime: "Oct–Mar" },
  ],
  "Delhi": [
    { id: "old-delhi",   name: "Old Delhi",       category: "Heritage",     icon: "🕌", tags: ["Mughal", "Chandni Chowk", "Street Food"], description: "Mughal Delhi — Red Fort, Jama Masjid, Chandni Chowk lanes & chaotic street food.", bestTime: "Oct–Mar" },
    { id: "new-delhi",   name: "New Delhi",       category: "Heritage",     icon: "🏛️", tags: ["India Gate", "Lutyens Delhi", "Museum"], description: "Lutyens Delhi — India Gate, Rashtrapati Bhavan, National Museum & Rajpath.", bestTime: "Oct–Mar" },
    { id: "qutub-minar", name: "Qutub Minar",     category: "Heritage",     icon: "🗼", tags: ["UNESCO", "Minaret", "Medieval"],  description: "UNESCO World Heritage — India's tallest brick minaret & Mehrauli Archaeological Park.", bestTime: "Oct–Mar" },
    { id: "lotus-temple", name: "Lotus Temple",   category: "Spiritual",    icon: "🌸", tags: ["Bahai Temple", "Modern Architecture", "Meditation"], description: "Iconic lotus-shaped Bahai House of Worship — one of Delhi's most visited monuments.", bestTime: "Oct–Mar" },
    { id: "humayun-tomb", name: "Humayun's Tomb", category: "Heritage",     icon: "🕌", tags: ["UNESCO", "Mughal", "Garden Tomb"], description: "UNESCO Mughal garden tomb that inspired the Taj Mahal — Charbagh garden layout.", bestTime: "Oct–Mar" },
  ],
};

/**
 * Get places for a specific state.
 * Returns empty array for "any" or unknown states.
 */
export function getPlacesForState(state) {
  if (!state || state === "any") return [];
  return statePlacesMap[state] || [];
}
