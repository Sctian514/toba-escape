import type { Activity, CaptionedPhoto, Food, ItineraryDay, Place, PlanDays, Story, Tour } from "./model";

export const LAKE_PATH =
  "M493.0,321.1 L505.3,324.0 L511.2,331.3 L505.9,342.8 L505.5,343.2 L504.1,346.3 L501.2,348.7 L496.5,350.5 L487.9,342.8 L482.4,349.5 L472.6,357.2 L460.7,363.7 L448.9,366.4 L426.8,359.7 L423.5,360.4 L420.5,362.2 L406.2,368.4 L400.8,369.9 L393.5,370.0 L388.0,369.2 L364.6,363.0 L359.7,362.4 L353.8,362.2 L346.7,362.9 L333.6,365.7 L326.2,366.4 L324.2,365.7 L323.1,364.4 L321.1,362.9 L317.0,362.2 L312.5,363.4 L309.0,368.7 L305.2,369.9 L297.6,370.9 L294.7,371.9 L293.7,370.0 L291.7,362.2 L292.9,358.0 L295.5,351.5 L296.6,345.5 L294.1,342.8 L283.9,338.7 L278.0,328.6 L274.1,317.1 L269.0,308.0 L230.3,273.2 L227.1,271.2 L220.1,263.1 L216.8,261.2 L216.4,259.0 L208.3,254.4 L199.1,250.4 L196.0,249.9 L191.3,241.5 L190.5,231.0 L194.2,222.0 L203.1,218.3 L212.3,223.7 L227.7,250.5 L237.3,261.2 L279.8,283.4 L316.0,312.6 L328.3,318.3 L342.2,319.6 L351.4,316.6 L373.9,306.4 L385.1,304.1 L394.7,299.9 L395.5,290.4 L391.4,279.9 L387.1,273.2 L344.4,231.5 L321.7,196.3 L306.6,178.6 L273.7,148.6 L254.3,138.4 L231.8,134.7 L210.9,141.0 L196.0,160.2 L192.9,200.5 L194.2,207.0 L184.7,204.8 L172.9,199.5 L162.1,193.0 L155.5,187.3 L150.6,167.9 L142.6,153.4 L141.6,150.4 L138.1,145.4 L122.8,140.0 L119.3,134.9 L117.7,129.9 L114.0,126.4 L104.8,121.2 L93.6,108.7 L88.3,95.0 L86.6,59.1 L92.3,61.8 L97.0,61.4 L101.1,60.1 L104.8,59.1 L133.0,59.8 L143.0,62.4 L148.2,63.1 L177.8,63.1 L203.8,68.3 L227.7,78.3 L265.3,102.2 L289.4,128.5 L306.6,135.5 L342.2,156.2 L350.7,165.6 L356.3,175.9 L359.7,186.8 L360.6,197.0 L356.1,204.8 L354.8,210.6 L358.3,216.3 L378.4,238.4 L426.0,274.9 L433.7,284.8 L436.8,297.9 L437.4,325.1 L442.3,337.7 L453.4,336.7 L478.7,323.1 L493.0,321.1 Z";
export const places: Place[] = [
  {
    id: "samosir",
    name: "Pulau Samosir",
    en: "Samosir Island",
    area: ["Pulau & budaya", "Island & culture"],
    cat: "budaya",
    loc: "Kabupaten Samosir",
    coords: [98.75, 2.63],
    intro: [
      "Seberangi danau menuju kampung-kampung Batak, tepian air yang tenang, dan jalan kecil yang menghubungkan Tomok dengan Tuktuk.",
      "Cross the lake to Batak villages, sheltered shores and quiet lanes linking Tomok and Tuktuk.",
    ],
    acts: ["village", "kayak", "sigale"],
  },
  {
    id: "waterfall",
    name: "Air Terjun Sipiso-piso",
    en: "Sipiso-piso Falls",
    area: ["Air terjun", "Waterfall"],
    cat: "alam",
    loc: "Kabupaten Karo",
    coords: [98.522, 2.916],
    intro: [
      "Dari bibir ngarai di Tongging, aliran putih Sipiso-piso jatuh di antara tebing hijau. Pilih dek pandang untuk panorama luas atau susuri anak tangga menuju lembah.",
      "From the edge of the Tongging gorge, a white ribbon of water drops between green cliffs. Stop at the lookout or follow the steps into the valley.",
    ],
    acts: ["hike", "village", "fish"],
  },
  {
    id: "holbung",
    name: "Bukit Holbung",
    en: "Holbung Hill",
    area: ["Bukit & panorama", "Hills & views"],
    cat: "alam",
    loc: "Kabupaten Samosir",
    coords: [98.679, 2.55],
    intro: [
      "Ikuti jalur setapak di punggung bukit. Dari sela rerumputan, permukaan danau muncul perlahan dan garis pantai Samosir terbentang di bawah kaki.",
      "Follow the path along a grassy ridge. At each rise, more of the lake comes into view and Samosir’s shoreline unfolds below.",
    ],
    acts: ["hike", "para", "fish"],
  },
  {
    id: "tomok",
    name: "Tomok",
    en: "Tomok",
    area: ["Desa adat", "Heritage village"],
    cat: "budaya",
    loc: "Kabupaten Samosir",
    coords: [98.855, 2.651],
    intro: [
      "Singgahi kampung di sisi timur Samosir untuk mengenal kisah Raja Sidabutar, ukiran kayu, dan pertunjukan Sigale-gale bersama pemandu setempat.",
      "Visit this village on Samosir’s eastern shore for the story of King Sidabutar, carved woodwork and a local Sigale-gale performance.",
    ],
    acts: ["sigale", "village", "kayak"],
  },
  {
    id: "tuktuk",
    name: "Tuktuk",
    en: "Tuktuk",
    area: ["Tepian danau", "Lakeside"],
    cat: "danau",
    loc: "Kabupaten Samosir",
    coords: [98.847, 2.674],
    intro: [
      "Semenanjung Tuktuk mengundangmu bersepeda melewati penginapan kecil dan menikmati kopi sambil menyaksikan perahu merapat di dermaga.",
      "Cycle past small guesthouses on the Tuktuk peninsula, then linger over coffee as boats pull in at the jetty.",
    ],
    acts: ["kayak", "fish", "village"],
  },
  {
    id: "parapat",
    name: "Parapat",
    en: "Parapat",
    area: ["Kota tepi danau", "Lakeside town"],
    cat: "danau",
    loc: "Kabupaten Simalungun",
    coords: [98.934, 2.663],
    intro: [
      "Dermaga, pasar, dan jalur pejalan kaki menjadikan Parapat tempat memulai perjalanan. Dari sini, lanjutkan penyeberangan menuju Samosir.",
      "Start with the jetty, market and waterfront paths of Parapat, then continue across the lake to Samosir.",
    ],
    acts: ["fish", "kayak", "village"],
  },
  {
    id: "beach",
    name: "Pantai Pasir Putih",
    en: "Pasir Putih Beach",
    area: ["Pantai air tawar", "Freshwater beach"],
    cat: "danau",
    loc: "Parbaba, Samosir",
    coords: [98.684, 2.714],
    intro: [
      "Di Parbaba, pasir terang bertemu air tawar. Pilih tempat duduk menghadap danau dan nikmati sore dengan perbukitan di seberang air.",
      "At Parbaba, pale sand meets freshwater. Settle in facing the lake and watch the hills across the water change colour.",
    ],
    acts: ["kayak", "fish", "village"],
  },
  {
    id: "tele",
    name: "Menara Pandang Tele",
    en: "Tele Lookout",
    area: ["Menara pandang", "Lookout"],
    cat: "alam",
    loc: "Kabupaten Samosir",
    coords: [98.638, 2.601],
    intro: [
      "Berhenti di ruas Tele untuk melihat bentang kaldera dari ketinggian. Pada pagi yang cerah, lapisan bukit tampak jelas di balik danau.",
      "Pause on the Tele road to see the caldera from above. On clear mornings, layers of hills appear beyond the lake.",
    ],
    acts: ["hike", "village", "para"],
  },
];
export const activities: Record<string, Activity> = {
  kayak: {
    pic: "kayak",
    icon: "sailboat",
    title: ["Mendayung kayak", "Kayak the lake"],
    place: ["Perairan Tuktuk", "Tuktuk waterfront"],
    story: [
      "Mulai dari teluk yang tenang bersama pemandu, lalu ikuti garis pantai dengan dayung. Tanyakan kondisi angin sebelum berangkat.",
      "Start in a sheltered bay with a guide and paddle along the shoreline. Ask about wind conditions before setting out.",
    ],
  },
  para: {
    pic: "para",
    icon: "wind",
    title: ["Paralayang", "Paragliding"],
    place: ["Perbukitan sekitar Toba", "Toba highlands"],
    story: [
      "Rencanakan penerbangan tandem bersama operator lokal. Titik lepas landas dan jadwal bergantung pada angin hari itu.",
      "Arrange a tandem flight with a local operator. The launch site and schedule depend on winds that day.",
    ],
  },
  hike: {
    pic: "holbung",
    icon: "mountain",
    title: ["Hiking di Holbung", "Hike Holbung"],
    place: ["Bukit Holbung", "Holbung Hill"],
    story: [
      "Mulailah pagi hari untuk cahaya lembut di jalur punggung bukit. Bawa air dan beri waktu untuk berhenti di titik pandang.",
      "Start early for soft light along the ridge. Carry water and allow time to stop at the viewpoints.",
    ],
  },
  sigale: {
    pic: "sigale",
    icon: "eye",
    title: ["Pertunjukan Sigale-gale", "Sigale-gale performance"],
    place: ["Tomok, Samosir", "Tomok, Samosir"],
    story: [
      "Seorang pemandu memperkenalkan kisah patung kayu yang menari diiringi musik Batak. Konfirmasikan jadwal pada pengelola desa.",
      "A local guide introduces the story of the wooden figure dancing to Batak music. Confirm the performance schedule with the village.",
    ],
  },
  village: {
    pic: "village",
    icon: "house",
    title: ["Tur desa adat", "Heritage village walk"],
    place: ["Kampung di Samosir", "Villages of Samosir"],
    story: [
      "Berjalanlah bersama warga untuk membaca bentuk atap, ukiran, serta tata ruang kampung. Minta izin sebelum memotret penghuni.",
      "Walk with a resident to learn about rooflines, carving and village layouts. Ask before taking portraits.",
    ],
  },
  fish: {
    pic: "fish",
    icon: "fish",
    title: ["Memancing di danau", "Lakeside fishing"],
    place: ["Pesisir Parapat", "Parapat shoreline"],
    story: [
      "Nikmati pagi perlahan di tepi air. Pemandu setempat dapat menunjukkan lokasi yang diperbolehkan dan cara menyewa perlengkapan.",
      "Enjoy a slow morning by the water. A local guide can identify permitted fishing spots and help arrange equipment.",
    ],
  },
};
export const foods: Food[] = [
  [
    "arsik",
    ["Ikan arsik", "Ikan arsik"],
    ["IKAN & REMPAH", "FISH & SPICES"],
    [
      "Ikan mas yang dimasak perlahan bersama andaliman dan kunyit.",
      "Carp gently simmered with andaliman pepper and turmeric.",
    ],
  ],
  [
    "gomak",
    ["Mie gomak", "Mie gomak"],
    ["MIE TRADISIONAL", "TRADITIONAL NOODLES"],
    [
      "Mie lidi berkuah atau digoreng dengan racikan rempah Batak.",
      "Thick noodles in a spiced broth or stir-fried with Batak seasonings.",
    ],
  ],
  [
    "saksang",
    ["Saksang", "Saksang"],
    ["MASAKAN ADAT", "CEREMONIAL DISH"],
    [
      "Olahan daging berbumbu pekat. Bahan dan cara masak dapat berbeda menurut keluarga.",
      "A richly spiced meat dish with ingredients and techniques that vary by family.",
    ],
  ],
  [
    null,
    ["Naniura", "Naniura"],
    ["IKAN & JERUK", "FISH & CITRUS"],
    [
      "Ikan yang dimarinasi dengan asam dan bumbu, lalu disajikan tanpa dimasak dengan api.",
      "Fish marinated with citrus and spices, traditionally served without heat cooking.",
    ],
  ],
  [
    "coffee",
    ["Kopi Sidikalang", "Sidikalang coffee"],
    ["KOPI DATARAN TINGGI", "HIGHLAND COFFEE"],
    [
      "Singgah untuk secangkir kopi dari dataran tinggi Dairi, tetangga kaldera Toba.",
      "Stop for coffee from the Dairi highlands next to the Toba caldera.",
    ],
  ],
];
export const tours: Tour[] = [
  {
    id: "slow",
    pic: "samosir",
    name: ["Samosir Perlahan", "Slow Samosir"],
    tag: ["Budaya & danau", "Culture & lake"],
    days: 3,
    price: 1450000,
    rate: "4,9",
    route: ["Parapat · Tomok · Tuktuk", "Parapat · Tomok · Tuktuk"],
    places: ["samosir", "tomok", "tuktuk", "parapat"],
    kind: "paket",
  },
  {
    id: "ridge",
    pic: "holbung",
    name: ["Pagi di Holbung", "Morning on Holbung"],
    tag: ["Alam & hiking", "Nature & hiking"],
    days: 2,
    price: 850000,
    rate: "4,8",
    route: ["Tele · Holbung · Parbaba", "Tele · Holbung · Parbaba"],
    places: ["holbung", "tele", "beach", "samosir"],
    kind: "paket",
  },
  {
    id: "caldera",
    pic: "waterfall",
    name: ["Lingkar Kaldera", "Around the Caldera"],
    tag: ["Alam & budaya", "Nature & culture"],
    days: 4,
    price: 2350000,
    rate: "4,9",
    route: ["Sipiso-piso · Tele · Samosir", "Sipiso-piso · Tele · Samosir"],
    places: places.map((x) => x.id),
    kind: "paket",
  },
  {
    id: "baystay",
    pic: "stay",
    name: ["Wisma Teluk Tuktuk", "Tuktuk Bay Guesthouse"],
    tag: ["Wisma tepi danau", "Lakeside guesthouse"],
    price: 450000,
    rate: "4,8",
    route: ["Tuktuk · Kamar berdua", "Tuktuk · Double room"],
    places: ["tuktuk", "samosir"],
    kind: "inap",
  },
  {
    id: "hillstay",
    pic: "hut",
    name: ["Pondok Punggung Bukit", "Ridge Cottage"],
    tag: ["Pondok perbukitan", "Highland cottage"],
    price: 625000,
    rate: "4,7",
    route: ["Tele · Kamar berdua", "Tele · Double room"],
    places: ["tele", "holbung"],
    kind: "inap",
  },
];
export const itineraries: Record<PlanDays, ItineraryDay[]> = {
  2: [
    [
      "Parapat dan Tuktuk",
      "Parapat and Tuktuk",
      "Tiba di Parapat, seberangi danau dan jalan sore di Tuktuk.",
      "Arrive in Parapat, cross the lake and explore Tuktuk on foot.",
    ],
    [
      "Tomok dan perjalanan pulang",
      "Tomok and the return journey",
      "Kunjungi desa Tomok, lalu kembali ke dermaga untuk penyeberangan.",
      "Visit Tomok village, then head back to the jetty for the crossing.",
    ],
  ],
  3: [
    [
      "Menyeberang ke Samosir",
      "Cross to Samosir",
      "Parapat → Tuktuk. Nikmati matahari sore di tepian danau.",
      "Parapat → Tuktuk. Catch the evening light by the lake.",
    ],
    [
      "Kisah kampung Batak",
      "Stories of Batak villages",
      "Tomok → Ambarita. Jelajahi kampung adat bersama pemandu lokal.",
      "Tomok → Ambarita. Explore heritage villages with a local guide.",
    ],
    [
      "Pagi di Bukit Holbung",
      "Morning on Holbung Hill",
      "Susuri punggung bukit, lalu kembali lewat Pangururan.",
      "Walk the ridge before returning via Pangururan.",
    ],
  ],
  4: [
    [
      "Dari Karo ke danau",
      "From Karo to the lake",
      "Singgah di Sipiso-piso, lalu lanjutkan ke Parapat.",
      "Stop at Sipiso-piso before continuing to Parapat.",
    ],
    [
      "Tomok dan Tuktuk",
      "Tomok and Tuktuk",
      "Seberangi danau dan dengarkan cerita kampung di Tomok.",
      "Cross the lake and listen to village stories in Tomok.",
    ],
    [
      "Menyusuri Holbung",
      "Along the Holbung ridge",
      "Berjalan pagi, kemudian beristirahat di Pantai Parbaba.",
      "Take a morning walk and rest at Parbaba Beach.",
    ],
    [
      "Panorama dari Tele",
      "Views from Tele",
      "Lihat kaldera dari menara pandang sebelum perjalanan pulang.",
      "Take in the caldera from the lookout before your return.",
    ],
  ],
};
export const galleryItems: CaptionedPhoto[] = [
  ["cover", ["Fajar dari Bukit Gajah Bobok", "Dawn from Gajah Bobok Hill"]],
  ["bolon", ["Rumah Bolon di Samosir", "A Bolon house on Samosir"]],
  ["waterfall", ["Air Terjun Sipiso-piso", "Sipiso-piso Falls"]],
  ["ulos", ["Tenun ulos", "Ulos weaving"]],
  ["ferry", ["Menyeberangi danau", "Crossing the lake"]],
  ["holbung", ["Punggung Bukit Holbung", "The ridge of Holbung Hill"]],
];
export const coverSlides: CaptionedPhoto[] = [
  ["cover", ["Bukit Gajah Bobok · Merek", "Gajah Bobok Hill · Merek"]],
  ["bay", ["Bukit Holbung · Samosir", "Holbung Hill · Samosir"]],
  ["dawn", ["Tuktuk · Pulau Samosir", "Tuktuk · Samosir Island"]],
];
export const stories: Story[] = [
  [
    ["Rumah Bolon", "Bolon houses"],
    "bolon",
    [
      "Lihat lengkung atap dari halaman kampung. Pemandu setempat dapat memperkenalkan fungsi ruang dan ukiran gorga pada rumah Batak Toba.",
      "Look up at the curved roofs from the village courtyard. A local guide can explain the rooms and gorga carvings on a Batak Toba house.",
    ],
  ],
  [
    ["Tenun ulos", "Ulos weaving"],
    "ulos",
    [
      "Benang disilangkan satu per satu. Motif serta cara pemberian ulos memiliki makna dalam hubungan keluarga dan upacara Batak.",
      "Threads cross one by one. Patterns and the giving of ulos carry meaning in Batak family ties and ceremonies.",
    ],
  ],
  [
    ["Tarian Tor-tor", "Tor-tor dance"],
    "tortor",
    [
      "Gerak tangan dan langkah Tor-tor mengikuti musik gondang. Dengarkan penjelasan tuan rumah untuk memahami konteks pertunjukannya.",
      "The hand movements and steps of Tor-tor follow gondang music. Listen to your host for the context of the performance.",
    ],
  ],
];
