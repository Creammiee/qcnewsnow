import { Article } from '@/types/news';

export const INITIAL_ARTICLES: Article[] = [
  {
    id: 'd5-news-001',
    title: 'MRT-7 Quirino Station 85% Complete; Fairview-Novaliches Commuters Eye Mid-2027 Partial Operations',
    slug: 'mrt-7-quirino-station-progress-fairview-novaliches',
    summary: 'The Department of Transportation and Quezon City local government conduct a joint inspection along Quirino Highway, confirming civil works are entering final electro-mechanical phases.',
    content: `NOVALICHES, QUEZON CITY — Commuters traversing Quirino Highway and Commonwealth Avenue received welcome news this week as civil works on the MRT-7 Quirino and Sacred Heart stations reached 85% completion.

During a site inspection led by city engineers and transportation officials, project contractors highlighted that the viaduct structures across District 5 are fully linked, paving the way for track laying and overhead catenary installations.

"District 5 has shouldered significant traffic bottlenecks along Quirino Highway and Belfast Avenue for years," explained Engr. Ramon Santos of the District 5 Action Office. "With the completion of this station, travel time between SM City Fairview and North Avenue will be cut to under 25 minutes, down from the usual 1.5 to 2 hours during rush hours."

Local transport groups representing UV Express and modern jeepney cooperatives in Greater Lagro and Kaligayahan also met with the QC Traffic and Transport Management Department (TTMD) to coordinate designated intermodal transport bays underneath the elevated stations.

Full trial runs with train sets manufactured in South Korea are expected to begin by early next year along the Fairview-North Avenue segment.`,
    category: 'Traffic & Infrastructure',
    barangay: 'Greater Lagro',
    author: 'Mark Angelo Rivera',
    authorRole: 'QC D5 Infrastructure Correspondent',
    publishedAt: '2026-11-28T08:30:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Elevated guideway inspection along Quirino Highway near Greater Lagro and Fairview.',
    isBreaking: true,
    isFeatured: true,
    status: 'published',
    views: 4820,
    readTime: '4 min read',
    tags: ['MRT-7', 'Quirino Highway', 'Greater Lagro', 'Fairview', 'Traffic'],
  },
  {
    id: 'd5-news-002',
    title: 'Novaliches District Hospital Unveils Upgraded Pediatric ICU and Diagnostic Imaging Wing',
    slug: 'novaliches-district-hospital-upgrades-pediatric-icu',
    summary: 'Residents of San Bartolome, Bagbag, and surrounding barangays can now access advanced CT scans, digital ultrasound, and zero-balance billing for qualified indigent patients.',
    content: `SAN BARTOLOME, QUEZON CITY — Healthcare accessibility in Northern Quezon City received a major boost as the Novaliches District Hospital (NDH) on Quirino Highway officially unveiled its newly refurbished 4-story diagnostic center and expanded Pediatric Intensive Care Unit (PICU).

The upgrade adds 30 specialized beds, a 64-slice high-resolution CT scan unit, digital fluoroscopy, and a 24-hour pediatric emergency bay. The initiative was funded under the Quezon City Health Modernization Masterplan in partnership with the 5th Congressional District and city councilors.

"Patients in Novaliches will no longer have to endure long ambulance transfers to Quezon City General Hospital or East Avenue Medical Center just for urgent imaging scans," said Medical Director Dr. Elena Bautista during the ribbon-cutting ceremony.

Through the Quezon City QCitizen Card and PhilHealth Konsulta program, indigent patients from District 5 barangays can avail themselves of diagnostic tests with zero out-of-pocket balance. Free transport shuttles will also connect barangay health stations in Capri, Gulod, and Nagkaisang Nayon directly to NDH for scheduled checkups.`,
    category: 'Health & Safety',
    barangay: 'San Bartolome',
    author: 'Dr. Maria Ramos-Cruz',
    authorRole: 'Health & Community Editor',
    publishedAt: '2026-11-27T14:15:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'The new wing of Novaliches District Hospital on Quirino Highway in San Bartolome.',
    isBreaking: false,
    isFeatured: true,
    status: 'published',
    views: 3210,
    readTime: '3 min read',
    tags: ['NDH', 'Health', 'San Bartolome', 'QCitizen', 'Hospitals'],
  },
  {
    id: 'd5-news-003',
    title: 'Tullahan River Desilting and Retaining Wall Completed Ahead of La Niña Rains',
    slug: 'tullahan-river-desilting-flood-control-gulod-bagbag',
    summary: 'Quezon City Engineering Department clears over 1,400 tons of silt along barangays Gulod, Bagbag, and Santa Lucia to mitigate overflow risks.',
    content: `GULOD, QUEZON CITY — The city government has wrapped up the first phase of its preventive flood control operation along the Tullahan River basin traversing District 5, successfully excavating 1,400 metric tons of sediment and reinforcing vulnerable bank embankments.

Barangay Captains of Gulod, Bagbag, and Santa Lucia conducted a joint inspection of the concrete revetment walls and newly installed sensor-equipped trash traps designed to prevent urban debris from choking drainage spillways.

Automated river level sensors connected to the Quezon City Disaster Risk Reduction and Management Council (QCDRRMC) are now operational. Residents in low-lying riverside compounds will receive automated early warning SMS broadcasts whenever water levels reach Alert Level 1 (Yellow).

"This annual dredging operation, combined with regular community estero cleanup drives, has significantly reduced flood recession time from 6 hours to under 45 minutes in our sector," noted Barangay Gulod Councilman Fernando Reyes.`,
    category: 'Public Works & Flood',
    barangay: 'Gulod',
    author: 'Jericho Mendoza',
    authorRole: 'Environment & Calamity Reporter',
    publishedAt: '2026-11-26T16:00:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1541888946425-d0fbb186f5f8?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Reinforced flood revetment walls and river dredging in Barangay Gulod.',
    isBreaking: false,
    isFeatured: false,
    status: 'published',
    views: 1890,
    readTime: '3 min read',
    tags: ['Flood Control', 'Tullahan River', 'Gulod', 'Bagbag', 'QCDRRMC'],
  },
  {
    id: 'd5-news-004',
    title: 'QC University San Bartolome Campus Opens 500 New Tech and Nursing Scholarships',
    slug: 'qcu-san-bartolome-tech-nursing-scholarships',
    summary: 'District 5 high school graduates are invited to apply for full-tuition coverage with monthly book allowance for academic year 2027.',
    content: `SAN BARTOLOME, QUEZON CITY — Quezon City University (QCU) San Bartolome Main Campus has opened early applications for 500 full scholarships earmarked specifically for residents of District 5 barangays.

The scholarship program covers degree courses in BS Information Technology, BS Electronics Engineering, BS Entrepreneurship, and the newly established Associate in Nursing Support. In addition to 100% free tuition and miscellaneous fees, recipients will receive a monthly stipend of ₱4,000 for learning materials and digital connectivity.

Applicants must be bona fide residents of District 5 with a valid QCitizen ID or Barangay Certificate of Residency. Priority screening is given to youth from underprivileged families in Capri, Nagkaisang Nayon, and Bagbag.

Applications are accepted online via the official QCitizen Scholarship Portal and in-person at the QCU Admissions Hall along 673 Quirino Highway until December 20.`,
    category: 'Education & Youth',
    barangay: 'San Bartolome',
    author: 'Kristine Mae Alcantara',
    authorRole: 'Education Desk',
    publishedAt: '2026-11-25T11:20:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Students at Quezon City University (QCU) San Bartolome Campus.',
    isBreaking: false,
    isFeatured: false,
    status: 'published',
    views: 4120,
    readTime: '2 min read',
    tags: ['QCU', 'Scholarships', 'Youth', 'San Bartolome', 'Education'],
  },
  {
    id: 'd5-news-005',
    title: 'Fairview Terraces & SM City Fairview Launch District 5 "Bazaar ng Bayan" for Micro-Entrepreneurs',
    slug: 'fairview-bazaar-ng-bayan-micro-entrepreneurs',
    summary: 'Over 80 local home-based bakers, artisans, and handicraft makers from Novaliches receive free mall kiosks to showcase homegrown products.',
    content: `FAIRVIEW, QUEZON CITY — Homegrown entrepreneurs from across the 14 barangays of District 5 are taking center stage at the central activity courts of Fairview Terraces and SM City Fairview in an inter-mall livelihood showcase dubbed "Bazaar ng Bayan: Dangal ng Novaliches."

Organized by the QC Small Business Cooperatives Development and Promotions Office (SBCDPO) and the District 5 Councilors Alliance, the two-week trade fair offers zero-rent booth space to micro-entrepreneurs.

Featured goods include Novaliches-style native rice delicacies, handcrafted woven baskets from Barangay Capri, organic urban garden produce from North Fairview, and custom apparel made by seamstress guilds in Santa Monica.

"This gives our barangay micro-enterprises direct access to thousands of daily weekend mall shoppers without steep rental overheads," said SBCDPO representative Janice Domingo. "We aim to incubate these makers into formally registered MSMEs."`,
    category: 'Business & Economy',
    barangay: 'Fairview',
    author: 'Carlos Antonio David',
    authorRole: 'Business & Livelihood Desk',
    publishedAt: '2026-11-24T09:45:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Artisan booths and food stalls at the Bazaar ng Bayan in Fairview.',
    isBreaking: false,
    isFeatured: false,
    status: 'published',
    views: 2650,
    readTime: '3 min read',
    tags: ['Fairview', 'SM Fairview', 'SME', 'Bazaar', 'Livelihood'],
  },
  {
    id: 'd5-news-006',
    title: 'Novaliches District Center Expands Night-Shift Business Permit and Civil Registry Counters',
    slug: 'novaliches-district-center-night-shift-permits',
    summary: 'Workers and business owners can now renew business permits, birth certificate requests, and real property tax payments until 8:00 PM on weekdays.',
    content: `NOVALICHES PROPER, QUEZON CITY — In an effort to cater to working residents who cannot visit government offices during normal banking hours, the Novaliches District Center (NDC) at Jordan Plains, Novaliches Proper, has extended service hours until 8:00 PM Monday through Friday.

The "Serbisyong Gabi sa D5" program includes counters for:
- Business Permits and Licensing Department (BPLD) renewal and inspection submissions
- City Civil Registry (birth, marriage, and death certificate copies)
- City Treasurer’s Office (Real Property Tax payments and assessment)
- QCitizen Card enrollment and biometric verification

District Director Hon. Patricia Morales noted that more than 600 taxpayers took advantage of the evening service on its opening week. "Many residents of Novaliches work in Ortigas, BGC, or South QC. By keeping our mini-city hall open until 8 PM, they avoid taking leaves from work just to settle community documents."`,
    category: 'Governance & City Hall',
    barangay: 'Novaliches Proper',
    author: 'Mark Angelo Rivera',
    authorRole: 'QC D5 Infrastructure Correspondent',
    publishedAt: '2026-11-23T18:00:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'The Novaliches District Center (NDC) main service hall.',
    isBreaking: false,
    isFeatured: false,
    status: 'published',
    views: 3880,
    readTime: '3 min read',
    tags: ['City Hall', 'Novaliches Proper', 'BPLD', 'Civil Registry', 'Public Service'],
  },
  {
    id: 'd5-news-007',
    title: 'North Fairview Green Corridor Initiative Plants 2,000 Native Trees Along Maligaya Creek',
    slug: 'north-fairview-green-corridor-native-trees',
    summary: 'Community youth, bikers, and senior citizens join hands to plant narra, banaba, and fruit-bearing saplings to fight the urban heat island effect.',
    content: `NORTH FAIRVIEW, QUEZON CITY — Over 350 volunteers gathered at sunrise along the green buffer zone of Maligaya Creek in Barangay North Fairview to plant 2,000 native Philippine tree saplings, creating what organizers call District 5’s newest "cooling corridor."

Spearheaded by the North Fairview Homeowners Federation in collaboration with the QC Climate Change and Environmental Sustainability Department (CCESD), the initiative selected hard-canopy species such as narra, katmon, and banaba, which provide dense shade and natural soil stabilization.

"Urban temperatures in paved residential subdivisions can soar 4 to 6 degrees higher than greener areas during dry months," explained environmental planner Arlene Solis. "This green linear park also serves as a recreational walking trail and bicycle lane connecting North Fairview to Greater Lagro."

Solar-powered night lamps and compost pits have also been installed along the 1.8-kilometer trail, which is monitored by volunteer green marshals.`,
    category: 'Community & Barangay',
    barangay: 'North Fairview',
    author: 'Kristine Mae Alcantara',
    authorRole: 'Community Correspondent',
    publishedAt: '2026-11-22T07:15:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Volunteers and tree planting activity along Maligaya green corridor in North Fairview.',
    isBreaking: false,
    isFeatured: false,
    status: 'published',
    views: 1940,
    readTime: '3 min read',
    tags: ['North Fairview', 'Environment', 'Green Corridor', 'Community', 'Sustainability'],
  },
  {
    id: 'd5-news-008',
    title: 'Pasong Putik Modern Jeepney Terminal Launches Real-Time Dispatch and Digital Fare Cards',
    slug: 'pasong-putik-modern-jeepney-terminal-digital-fares',
    summary: 'Passengers traveling to Balintawak, Cubao, and San Jose Del Monte can now track passenger loads and board with beep cards and QR payments.',
    content: `PASONG PUTIK PROPER, QUEZON CITY — Commuters boarding modern public utility vehicles (MPUVs) at the Pasong Putik Transport Hub can now enjoy an upgraded, tech-enabled transit experience with the rollout of passenger information displays and cashless fare readers.

The terminal, located near the boundary of Quirino Highway and Belfast Avenue, accommodates over 120 air-conditioned modern jeepneys servicing key routes across Greater Lagro, Fairview, Novaliches, and neighboring northern transit points.

Through newly installed digital monitors, passengers can view expected departure intervals, available seating capacity, and real-time highway traffic conditions.

Transport cooperatives operating at the terminal announced discounts for students, persons with disabilities (PWDs), and senior citizens paying through registered beep cards or verified e-wallets. "No more scrambling for exact coins while boarding," shared terminal master Boyet Cruz.`,
    category: 'Traffic & Infrastructure',
    barangay: 'Pasong Putik Proper',
    author: 'Jericho Mendoza',
    authorRole: 'Transport & Urban Mobility Desk',
    publishedAt: '2026-11-21T13:30:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Modern public transport vehicles lined up at the Pasong Putik terminal.',
    isBreaking: false,
    isFeatured: false,
    status: 'published',
    views: 2470,
    readTime: '3 min read',
    tags: ['Pasong Putik', 'Modern Jeepneys', 'Transport', 'Quirino Highway', 'Commuters'],
  },
  {
    id: 'd5-news-009',
    title: 'Santa Monica Multi-Purpose Sports Complex Breaks Ground: Futsal, Basketball, and Youth Center',
    slug: 'santa-monica-sports-complex-groundbreaking',
    summary: 'A 2,500-square-meter civic facility featuring an indoor FIBA-standard court, gymnastics studio, and e-library will rise on Dumalay Street.',
    content: `SANTA MONICA, QUEZON CITY — Barangay officials and District 5 youth representatives broke ground on the upcoming Santa Monica Civic and Sports Center on Dumalay Street, scheduled for inauguration in late 2027.

The state-of-the-art facility will replace an aging open court with a fully air-conditioned community complex. Features include:
- Convertible hardwood court for basketball, volleyball, and futsal
- 2nd-floor fitness gym and martial arts dojo
- 24-station digital e-library with high-speed internet for public school students
- Dedicated Senior Citizens activity and wellness lounge
- Evacuation-ready amenities with solar backup power and rain-harvesting tanks

"Our goal is to give Novaliches youth productive, world-class spaces for athletics, arts, and digital study, keeping them inspired and away from street vices," said Barangay Captain Roberto Valenzuela.`,
    category: 'Community & Barangay',
    barangay: 'Santa Monica',
    author: 'Carlos Antonio David',
    authorRole: 'Sports & Community Affairs',
    publishedAt: '2026-11-20T10:00:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Architectural rendering and ceremonial groundbreaking in Santa Monica, Novaliches.',
    isBreaking: false,
    isFeatured: false,
    status: 'published',
    views: 1820,
    readTime: '2 min read',
    tags: ['Santa Monica', 'Sports Complex', 'Youth', 'Community', 'Novaliches'],
  },
  {
    id: 'd5-news-010',
    title: 'Advisory: Scheduled Water Pressure Interruption in Portions of Kaligayahan and San Agustin',
    slug: 'maynilad-water-advisory-kaligayahan-san-agustin',
    summary: 'Maynilad pipe interconnection works scheduled on Tuesday, 10:00 PM to 4:00 AM; water tankers on standby at designated barangay halls.',
    content: `KALIGAYAHAN, QUEZON CITY — Water concessionaire Maynilad has announced a 6-hour temporary low-pressure to zero-water interruption affecting selected streets in Barangay Kaligayahan and Barangay San Agustin on Tuesday night, from 10:00 PM to 4:00 AM.

The scheduled maintenance will facilitate valve testing and pipeline interconnections along Susano Road and Zabarte Road in preparation for the upcoming road widening and drainage reconstruction.

Affected zones include:
- Zabarte Subdivision and Jordan Heights (Kaligayahan)
- Villarica Subdivision and Susano Road corridor (San Agustin)
- Portions of Damong Maliit Road

The Quezon City Disaster Risk Reduction and Management Office has coordinated with the Bureau of Fire Protection Novaliches Station to station mobile potable water tankers at Barangay Halls in Kaligayahan and San Agustin for emergency water distribution. Residents are advised to store sufficient water for kitchen and sanitation needs.`,
    category: 'Health & Safety',
    barangay: 'Kaligayahan',
    author: 'QC D5 Emergency Desk',
    authorRole: 'Public Advisory',
    publishedAt: '2026-11-28T06:00:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Maynilad maintenance crew conducting pipeline valve operations.',
    isBreaking: true,
    isFeatured: false,
    status: 'published',
    views: 2980,
    readTime: '2 min read',
    tags: ['Water Advisory', 'Kaligayahan', 'San Agustin', 'Maynilad', 'Alert'],
  },
  {
    id: 'd5-news-011',
    title: 'Nagkaisang Nayon Weavers and Capri Recyclers Earn National DTI Green MSME Award',
    slug: 'nagkaisang-nayon-capri-green-msme-award',
    summary: 'Women-led upcycling cooperatives turn textile waste into export-quality bags and eco-planters, earning recognition at the Philippine Trade Center.',
    content: `NAGKAISANG NAYON, QUEZON CITY — A joint cooperative of women artisans from Barangay Nagkaisang Nayon and Barangay Capri was conferred the "Outstanding Sustainable MSME Award" by the Department of Trade and Industry (DTI) during the National Micro Enterprises Summit.

The group, known as the Novaliches Eco-Weavers Collective, gathers remnant fabric from garment factories in Valenzuela and Novaliches industrial zones and transforms them into sturdy tote bags, laptop sleeves, and acoustic decorative wall tiles.

Over the past year, the social enterprise has provided sustained home-based income to 120 mothers and out-of-school youth, diverting an estimated 8 metric tons of fabric scrap away from sanitary landfills.

"Our mothers can earn without leaving their young children behind," shared cooperative president Luisa Hernandez. "We prove that Novaliches is not just a bedroom community; we are an innovation powerhouse for circular economy products."`,
    category: 'Business & Economy',
    barangay: 'Nagkaisang Nayon',
    author: 'Kristine Mae Alcantara',
    authorRole: 'Livelihood & Features Writer',
    publishedAt: '2026-11-19T15:40:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Handcrafted upcycled textiles by the Novaliches Eco-Weavers Collective.',
    isBreaking: false,
    isFeatured: false,
    status: 'published',
    views: 1650,
    readTime: '3 min read',
    tags: ['Nagkaisang Nayon', 'Capri', 'Livelihood', 'MSME', 'Sustainability'],
  },
  {
    id: 'd5-news-012',
    title: 'QC Mobile Health Caravan Visits Bagbag and Santa Lucia; Over 1,200 Avail Free Dental & Eye Checks',
    slug: 'qc-mobile-health-caravan-bagbag-santa-lucia',
    summary: 'Free prescription reading eyeglasses, dental extractions, and maintenance medications distributed to seniors and indigent families.',
    content: `BAGBAG, QUEZON CITY — The Quezon City Health Department’s "Serbisyo sa Kalusugan Caravan" deployed five mobile clinic buses to Barangay Bagbag Covered Court and Santa Lucia Elementary School, providing comprehensive diagnostic and treatment services to over 1,200 local residents.

Services provided free of charge included:
- Eye examinations with on-the-spot distribution of 450 prescription eyeglasses
- Dental prophylaxis, cavity restorations, and extractions
- Fasting blood sugar (FBS), uric acid, and cholesterol rapid screenings
- Mammography and cervical screening for women aged 30 and above
- Free 3-month supply of hypertension and diabetes maintenance drugs

District 5 health officers confirmed that the mobile clinic caravan will rotate next week to Barangay Capri and Barangay San Bartolome. Senior citizens unable to walk to the venue were visited by community nurses for homebound care.`,
    category: 'Health & Safety',
    barangay: 'Bagbag',
    author: 'Dr. Maria Ramos-Cruz',
    authorRole: 'Health & Community Editor',
    publishedAt: '2026-11-18T12:00:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Mobile dental and clinic bus deployed in Barangay Bagbag.',
    isBreaking: false,
    isFeatured: false,
    status: 'published',
    views: 2130,
    readTime: '3 min read',
    tags: ['Bagbag', 'Santa Lucia', 'Medical Mission', 'Health', 'Seniors'],
  },
];
