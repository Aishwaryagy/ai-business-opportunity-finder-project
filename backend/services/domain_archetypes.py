"""
Extended Domain-Specific Business Opportunity Archetypes (services/domain_archetypes.py).

Provides rich, distinct, non-duplicate small & mid-sized business models across all
supported sectors (Food & Beverage, Education & Tutoring, Healthcare & Wellness,
Finance & Digital/B2B Services, Daily Needs & Grocery, Home & Personal Services,
Repair & Local Retail, Logistics & Delivery, Agri & Fresh Produce, Sustainability)
with honest regional market-presence observations and strong keyword tags.
"""

from typing import List, Dict, Any

EXTENDED_DOMAIN_ARCHETYPES: List[Dict[str, Any]] = [
    # =========================================================================
    # FOOD & BEVERAGE (Healthy Food, Diet Subscriptions, Cold-Pressed, Snacks)
    # =========================================================================
    {
        "archetype_id": "fb_healthy_salad_protein_bowls",
        "title_template": "Fresh Salad, High-Protein Grain Bowls & Calorie-Tracked Meal Subscription",
        "category": "Food & Beverage",
        "business_type": "Food / Kitchen",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 8400.0,
        "gross_margin_pct": 0.50,
        "rev_to_capex": 0.82,
        "opex_to_rev": 0.17,
        "base_scores": (91, 90, 83, 91),
        "keywords": ["healthy", "food", "salad", "protein", "diet", "fitness", "nutrition", "subscription", "bowl", "low-cal", "organic", "clean eating"],
        "origin_country": "India",
        "origin_state": "Maharashtra & Delhi-NCR",
        "origin_cities": "Mumbai, Pune & Gurugram",
        "years_old": 3,
        "why_works_in_origin": (
            "Similar subscription-based salad and macro-counted bowl kitchens operate across Mumbai, Pune, and Gurugram "
            "near corporate parks and fitness studios where office workers seek consistent weekday healthy lunches."
        ),
        "adaptation_tip": (
            "Offer weekly weekday-only lunch subscriptions in {area}, {city} with clear protein/calorie labels and "
            "regional healthy dressings suited to local tastes."
        ),
        "summary_template": (
            "A focused healthy-eating kitchen in {area}, {city} delivering freshly assembled grain bowls, "
            "high-protein salads, and low-oil wraps to working professionals and gym-goers."
        ),
        "problem_template": (
            "Health-conscious professionals in {area}, {city} struggle to find affordable, genuinely fresh, "
            "low-oil meals on standard delivery apps."
        ),
        "gap_template": (
            "Direct WhatsApp weekly healthy lunch passes eliminate 25%+ aggregator commissions while maintaining "
            "same-morning vegetable and protein prep in {area}, {city}."
        ),
        "revenue_model": "Prepaid weekly/monthly healthy lunch & dinner plans + gym/office group meal tie-ups.",
        "revenue_streams": [
            "Weekly & monthly weekday healthy bowl and salad subscriptions",
            "High-protein post-workout wraps and grilled paneer/tofu/chicken boxes",
            "Corporate wellness lunch catering for offices in {area}, {city}",
        ],
        "equipment": [
            "Commercial salad prep chill counter, induction cooktop, and commercial grill",
            "Food-grade tamper-evident eco kraft bowls and digital kitchen nutrition scale",
        ],
        "suppliers": [
            "Local hydroponic/fresh greens growers and wholesale pulse/grain traders in {city}",
        ],
        "licences": ["FSSAI Food Safety Registration", "Municipal Trade Licence"],
    },
    {
        "archetype_id": "fb_cold_pressed_juice_smoothie_bar",
        "title_template": "Zero-Sugar Cold-Pressed Juice, Fruit Bowl & Herbal Detox Bar",
        "category": "Food & Beverage",
        "business_type": "Retail / Kiosk",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 7900.0,
        "gross_margin_pct": 0.56,
        "rev_to_capex": 0.78,
        "opex_to_rev": 0.18,
        "base_scores": (88, 87, 82, 89),
        "keywords": ["healthy", "food", "juice", "cold-pressed", "smoothie", "fruit", "wellness", "beverage", "detox", "morning", "sugar-free"],
        "origin_country": "India",
        "origin_state": "Gujarat & West Bengal",
        "origin_cities": "Ahmedabad, Surat & Kolkata",
        "years_old": 3,
        "why_works_in_origin": (
            "Compact morning juice and cut-fruit bars have an established presence near parks, gyms, and residential "
            "corridors in Ahmedabad and Mumbai, driven by morning-walker repeat traffic."
        ),
        "adaptation_tip": (
            "Position near morning parks, gyms, or clinic clusters in {area}, {city} with 6:30 AM opening hours and "
            "glass-bottle morning doorstep subscriptions."
        ),
        "summary_template": (
            "A hygienic cold-pressed vegetable/fruit juice, fresh cut-fruit bowl, and probiotic smoothie kiosk in "
            "{area}, {city} serving zero-added-sugar morning and afternoon refreshers."
        ),
        "problem_template": (
            "Street juice carts often use unpurified ice and added sugar, leaving health-focused residents in {area} "
            "without trustworthy fresh-pressed options."
        ),
        "gap_template": (
            "Slow masticating cold-press extraction with visible fruit washing and reusable glass bottles differentiates "
            "strongly from traditional roadside stalls in {city}."
        ),
        "revenue_model": "Direct counter juice/smoothie sales + monthly morning doorstep wellness bottle subscriptions.",
        "revenue_streams": [
            "Fresh cold-pressed ABC, green detox, citrus, and pomegranate juices",
            "Seasonal cut-fruit bowls with chia, flax, and nut toppings",
            "Monthly morning glass-bottle juice delivery plans in {area}",
        ],
        "equipment": [
            "Commercial slow cold-press juicer, heavy-duty blender, and glass-front display chiller",
            "RO water purifier and sanitized stainless fruit washing station",
        ],
        "suppliers": ["Local wholesale fruit mandi and direct orchard suppliers near {city}"],
        "licences": ["FSSAI Food Safety Registration", "Municipal Shop & Trade Licence"],
    },
    {
        "archetype_id": "fb_healthy_snack_subscription",
        "title_template": "Roasted Millet, Makhana & Nutritious Snack Box Subscription",
        "category": "Food & Beverage",
        "business_type": "Home-based",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 5200.0,
        "gross_margin_pct": 0.52,
        "rev_to_capex": 0.80,
        "opex_to_rev": 0.14,
        "base_scores": (87, 86, 85, 89),
        "keywords": ["healthy", "food", "snack", "snacks", "makhana", "millet", "roasted", "diet", "kids", "office", "subscription", "oil-free"],
        "origin_country": "India",
        "origin_state": "Rajasthan & Gujarat",
        "origin_cities": "Jaipur, Surat & Vadodara",
        "years_old": 2,
        "why_works_in_origin": (
            "Small-batch roasted makhana, millet puff, and dry-fruit trail-mix micro-brands have growing regional presence "
            "in Gujarat and Rajasthan, selling directly to families and office pantries."
        ),
        "adaptation_tip": (
            "Bundle school-tiffin healthy snack packs and office 4 PM desk-snack boxes for households and workplaces "
            "in {area}, {city}."
        ),
        "summary_template": (
            "A zero-palm-oil roasted snack micro-enterprise in {area}, {city} crafting spiced makhana, roasted "
            "chickpeas, millet trail mixes, and sugar-free date energy bites."
        ),
        "problem_template": (
            "Families and office teams in {area} want guilt-free evening snacks without deep-fried palm-oil packets "
            "or artificial flavour enhancers."
        ),
        "gap_template": (
            "Low-CapEx home/micro-unit production paired with monthly family & corporate pantry snack box refills."
        ),
        "revenue_model": "Monthly family & office snack box subscriptions + retail placement in local gyms and organic stores.",
        "revenue_streams": [
            "Curated monthly healthy snack boxes for kids' tiffins and office desks",
            "Flavoured roasted fox-nuts (makhana), sprouted chana, and seed trail mixes",
            "Bulk pantry supply to offices, co-working spaces, and cafes in {city}",
        ],
        "equipment": [
            "Commercial hot-air roaster / convection oven, flavour coating tumbler, and pouch band sealer",
            "Digital precision weighing scale and food-grade airtight storage bins",
        ],
        "suppliers": ["Wholesale dry-fruit, millet, and Bihar/regional makhana distributors"],
        "licences": ["FSSAI Basic / State Registration", "Udyam MSME Registration"],
    },
    {
        "archetype_id": "fb_diabetic_senior_nutrition_kitchen",
        "title_template": "Low-GI Diabetic, Senior-Friendly & Post-Recovery Meal Service",
        "category": "Food & Beverage",
        "business_type": "Home-based",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 6400.0,
        "gross_margin_pct": 0.46,
        "rev_to_capex": 0.78,
        "opex_to_rev": 0.16,
        "base_scores": (90, 88, 86, 90),
        "keywords": ["healthy", "food", "diabetic", "senior", "elderly", "nutrition", "low-gi", "meal", "tiffin", "diet", "hospital", "recovery"],
        "origin_country": "India",
        "origin_state": "Tamil Nadu & Kerala",
        "origin_cities": "Chennai, Coimbatore & Kochi",
        "years_old": 2,
        "why_works_in_origin": (
            "Specialized low-sodium, low-GI meal delivery services for senior citizens and post-hospital recovery "
            "households have emerging market presence in Chennai and Kochi."
        ),
        "adaptation_tip": (
            "Partner with local clinics, physiotherapists, and residential apartment communities in {area}, {city} "
            "to serve elderly parents whose children live elsewhere."
        ),
        "summary_template": (
            "A specialized clean-ingredient meal subscription kitchen in {area}, {city} providing low-sodium, "
            "low-glycemic, easy-to-digest meals tailored for seniors, diabetics, and recovering patients."
        ),
        "problem_template": (
            "Standard tiffin services use excess oil, salt, and refined grains unsuitable for diabetic or senior "
            "residents in {area}, {city}."
        ),
        "gap_template": (
            "Condition-aware home cooking with punctual doorstep drop-off and WhatsApp delivery confirmation for "
            "family members."
        ),
        "revenue_model": "Prepaid monthly senior/diabetic meal plans + hospital-discharge 14-day recovery packs.",
        "revenue_streams": [
            "Monthly diabetic & heart-friendly lunch/dinner subscriptions",
            "14-day post-surgery / maternity gentle-nutrition meal plans",
            "Clear soups, sprouted khichdi, and fermented gut-health add-ons",
        ],
        "equipment": [
            "Stainless steel commercial kitchen setup, steamer, and insulated thermal food carriers",
        ],
        "suppliers": ["Local organic/fresh produce vendors and whole-grain millet suppliers in {city}"],
        "licences": ["FSSAI Food Safety Registration", "Local Municipal Intimation"],
    },

    # =========================================================================
    # EDUCATION & TUTORING (Online Learning, Coding, Test Prep, Skills)
    # =========================================================================
    {
        "archetype_id": "edu_live_online_micro_cohort_studio",
        "title_template": "Live Online Micro-Cohort Tutoring & Interactive Doubt-Clearing Studio",
        "category": "Education & Tutoring",
        "business_type": "Online / Hybrid",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 4200.0,
        "gross_margin_pct": 0.74,
        "rev_to_capex": 0.82,
        "opex_to_rev": 0.20,
        "base_scores": (91, 90, 84, 92),
        "keywords": ["online", "learning", "education", "edtech", "tutoring", "live", "classes", "cohort", "remote", "school", "maths", "science", "doubt"],
        "origin_country": "India",
        "origin_state": "Karnataka & Maharashtra",
        "origin_cities": "Bengaluru, Pune & Mumbai",
        "years_old": 3,
        "why_works_in_origin": (
            "Small-group live online tutoring studios (6–10 students per batch) have strong adoption across Bengaluru, "
            "Pune, and Mumbai as parents prefer live teacher accountability over passive pre-recorded video courses."
        ),
        "adaptation_tip": (
            "Combine online weekday evening live sessions with optional Sunday in-person mock tests for families "
            "in {area}, {city} and surrounding districts."
        ),
        "summary_template": (
            "An online-first interactive small-batch learning studio based in {area}, {city} delivering live Maths, "
            "Science, and English concept mastery with weekly parent progress dashboards."
        ),
        "problem_template": (
            "Students in {city} lose focus on pre-recorded edtech apps while commuting to physical coaching consumes "
            "1–2 hours daily."
        ),
        "gap_template": (
            "Live 8-student camera-on micro-cohorts with structured homework feedback deliver personal attention at "
            "a fraction of 1-on-1 tuition fees."
        ),
        "revenue_model": "Monthly recurring cohort tuition fees + exam-season revision bootcamps + digital worksheet packs.",
        "revenue_streams": [
            "Monthly live online subject cohort subscriptions (Grades 5–12)",
            "1-on-1 exam doubt-clearing and board-paper evaluation sessions",
            "Weekend olympiad and foundational concept bootcamps",
        ],
        "equipment": [
            "Interactive pen-display tablet, HD webcam, studio microphone, ring light & high-speed dual-ISP fiber",
            "Cloud LMS / Zoom Pro subscription and digital assessment portal",
        ],
        "suppliers": ["Local IT hardware vendors and educational LMS platform providers"],
        "licences": ["Udyam MSME / Proprietorship Registration", "GST Registration (if exceeding threshold)"],
    },
    {
        "archetype_id": "edu_coding_ai_literacy_academy",
        "title_template": "Practical Coding, AI Tools & Digital Career Readiness Academy",
        "category": "Education & Tutoring",
        "business_type": "Online / Hybrid",
        "is_everyday": False,
        "beginner_friendly": True,
        "base_usd_capex": 6800.0,
        "gross_margin_pct": 0.70,
        "rev_to_capex": 0.78,
        "opex_to_rev": 0.22,
        "base_scores": (89, 91, 82, 93),
        "keywords": ["online", "learning", "education", "coding", "programming", "python", "ai", "career", "upskilling", "tech", "college", "digital", "skills"],
        "origin_country": "India",
        "origin_state": "Telangana & Karnataka",
        "origin_cities": "Hyderabad, Bengaluru & Chennai",
        "years_old": 2,
        "why_works_in_origin": (
            "Hybrid hands-on coding, data analytics, and AI-productivity bootcamps have an established presence in "
            "Hyderabad and Bengaluru serving college students and early-career job seekers."
        ),
        "adaptation_tip": (
            "Target engineering/degree colleges and high schools in {city} ({state}) with project-based weekend "
            "hybrid cohorts and portfolio-building labs."
        ),
        "summary_template": (
            "A hybrid online-and-local skills academy in {area}, {city} teaching Python, web development, Excel/data "
            "analytics, and practical AI productivity workflows through real-world projects."
        ),
        "problem_template": (
            "College graduates and job seekers in {city} hold degrees but lack practical portfolio projects, GitHub "
            "fluency, and interview readiness."
        ),
        "gap_template": (
            "Mentor-led 8-week hybrid cohorts focused on live project reviews and mock technical interviews rather "
            "than passive theory slides."
        ),
        "revenue_model": "8-week cohort course fees + college campus workshop contracts + weekend school coding clubs.",
        "revenue_streams": [
            "8-week live online + weekend lab job-readiness tracks (Data, Web, AI Tools)",
            "Saturday school-student logic, Scratch, and Python creative coding clubs",
            "B2B skill-training workshops for colleges and local SME teams in {city}",
        ],
        "equipment": [
            "10–12 student laptops/desktops (for hybrid lab), smart TV/projector, and high-speed Wi-Fi",
        ],
        "suppliers": ["Refurbished/commercial IT laptop leasing vendors in {city}"],
        "licences": ["Shop & Establishment / Skill Institute Registration", "Udyam MSME Registration"],
    },
    {
        "archetype_id": "edu_spoken_english_communication_hub",
        "title_template": "Spoken English, Interview Prep & Workplace Communication Studio",
        "category": "Education & Tutoring",
        "business_type": "Online / Hybrid",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 4600.0,
        "gross_margin_pct": 0.75,
        "rev_to_capex": 0.76,
        "opex_to_rev": 0.20,
        "base_scores": (90, 89, 81, 88),
        "keywords": ["online", "learning", "education", "english", "spoken", "communication", "interview", "ielts", "personality", "career", "language"],
        "origin_country": "India",
        "origin_state": "Gujarat & Punjab",
        "origin_cities": "Ahmedabad, Vadodara & Chandigarh",
        "years_old": 3,
        "why_works_in_origin": (
            "Practical spoken-English, IELTS, and interview-confidence coaching centres have high demand across "
            "Gujarat, Punjab, and Tier-1/Tier-2 university towns."
        ),
        "adaptation_tip": (
            "Offer morning online batches for working professionals and evening hybrid speaking clubs for college "
            "students in {area}, {city}."
        ),
        "summary_template": (
            "An interactive communication and career-readiness training hub in {area}, {city} running live speaking "
            "practice, mock interviews, email writing, and IELTS/aptitude preparation."
        ),
        "problem_template": (
            "Capable graduates and professionals in {city} frequently miss promotions or job offers due to lack of "
            "conversational fluency and interview practice."
        ),
        "gap_template": (
            "80% speaking-practice sessions (role-plays, group discussions, recorded feedback) instead of rote grammar."
        ),
        "revenue_model": "Monthly communication course fees + 1-on-1 interview/IELTS coaching packages.",
        "revenue_streams": [
            "60-day practical spoken English & presentation fluency cohorts (online + local)",
            "1-on-1 resume polishing and mock HR/campus interview coaching",
            "IELTS / TOEFL / PTE test preparation batches",
        ],
        "equipment": ["Audio-visual speaking lab setup, laptop, whiteboard, and online practice LMS"],
        "suppliers": ["Local classroom furnishings and digital assessment content providers"],
        "licences": ["Municipal Establishment Registration", "Udyam MSME Registration"],
    },
    {
        "archetype_id": "edu_competitive_exam_study_library",
        "title_template": "Quiet Self-Study Reading Room, Mock-Test & Mentorship Library",
        "category": "Education & Tutoring",
        "business_type": "Shop / Storefront",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 7200.0,
        "gross_margin_pct": 0.68,
        "rev_to_capex": 0.72,
        "opex_to_rev": 0.24,
        "base_scores": (88, 88, 84, 87),
        "keywords": ["education", "learning", "study", "library", "exam", "upsc", "neet", "jee", "ca", "banking", "reading room", "mentorship", "online"],
        "origin_country": "India",
        "origin_state": "Rajasthan & Uttar Pradesh",
        "origin_cities": "Jaipur, Kota, Prayagraj & Lucknow",
        "years_old": 3,
        "why_works_in_origin": (
            "Modern air-conditioned self-study reading rooms with high-speed Wi-Fi and online test-series terminals "
            "have widespread presence in Jaipur, Lucknow, and Pune student hubs."
        ),
        "adaptation_tip": (
            "Locate near colleges or PG/hostel clusters in {area}, {city} with shift-based monthly seat passes "
            "(morning/evening/full-day) and locker rentals."
        ),
        "summary_template": (
            "A peaceful, Wi-Fi equipped self-study library and online-exam practice lounge in {area}, {city} "
            "offering ergonomic desks, power outlets, and weekly mock tests for exam aspirants and remote learners."
        ),
        "problem_template": (
            "Students preparing for UPSC, banking, CA, NEET, or taking online courses in {area} lack quiet, "
            "distraction-free study environments with reliable fiber internet at home or in PGs."
        ),
        "gap_template": (
            "High seat utilization via split morning/afternoon/full-day passes with minimal daily staff overhead."
        ),
        "revenue_model": "Monthly seat subscriptions (half-day/full-day) + locker fees + online mock-test access.",
        "revenue_streams": [
            "Monthly reserved study-booth memberships (morning, afternoon, full-day shifts)",
            "Personal book-locker rentals and printing/photocopy services",
            "Weekend timed online mock-test sessions and peer accountability groups",
        ],
        "equipment": [
            "40–60 partitioned study cubicles with individual LED lamps & power sockets, AC, fiber Wi-Fi, RO cooler",
        ],
        "suppliers": ["Local modular office furniture fabricators and commercial ISP providers in {city}"],
        "licences": ["Municipal Shop & Establishment Licence", "Basic fire-safety compliance"],
    },
    {
        "archetype_id": "edu_stem_robotics_weekend_lab",
        "title_template": "Kids STEM, Robotics, Abacus & Creative Tinkering Lab",
        "category": "Education & Tutoring",
        "business_type": "Service-based",
        "is_everyday": False,
        "beginner_friendly": True,
        "base_usd_capex": 6200.0,
        "gross_margin_pct": 0.69,
        "rev_to_capex": 0.74,
        "opex_to_rev": 0.21,
        "base_scores": (86, 85, 86, 90),
        "keywords": ["education", "learning", "stem", "robotics", "kids", "science", "coding", "abacus", "school", "workshop", "online"],
        "origin_country": "India",
        "origin_state": "Karnataka & Tamil Nadu",
        "origin_cities": "Bengaluru, Chennai & Mysuru",
        "years_old": 3,
        "why_works_in_origin": (
            "Hands-on STEM, electronics tinkering, and weekend robotics clubs operate across Bengaluru and Chennai "
            "residential hubs as parents seek screen-balanced enrichment beyond textbook tuition."
        ),
        "adaptation_tip": (
            "Run after-school and weekend hands-on STEM kits in {area}, {city} plus summer/winter holiday camps "
            "and school activity partnerships."
        ),
        "summary_template": (
            "An experiential STEM, Arduino robotics, science-experiment, and logic-puzzle enrichment lab in {area}, "
            "{city} for students aged 7–15."
        ),
        "problem_template": (
            "School learning in {city} remains heavily rote-based, leaving parents looking for practical science, "
            "logic, and robotics exposure."
        ),
        "gap_template": (
            "Reusable modular robotics/science kits and structured weekend projects build word-of-mouth referrals across "
            "local schools and apartment societies."
        ),
        "revenue_model": "Quarterly weekend enrichment memberships + school holiday STEM camps + take-home kit sales.",
        "revenue_streams": [
            "Weekend hands-on STEM & robotics club fees",
            "Summer/Diwali 2-week science & maker bootcamps",
            "Partnered after-school enrichment programs with neighbourhood schools in {city}",
        ],
        "equipment": ["Reusable Arduino/micro:bit robotics kits, worktables, tablets/laptops, and safe craft tools"],
        "suppliers": ["Educational STEM kit distributors (Bengaluru/Delhi/Pune wholesalers)"],
        "licences": ["Local Establishment Registration", "Udyam MSME Registration"],
    },
    {
        "archetype_id": "edu_vernacular_accounting_office_skills",
        "title_template": "Practical Tally, GST, Excel & Office Productivity Training Centre",
        "category": "Education & Tutoring",
        "business_type": "Online / Hybrid",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 5800.0,
        "gross_margin_pct": 0.71,
        "rev_to_capex": 0.77,
        "opex_to_rev": 0.20,
        "base_scores": (88, 87, 81, 86),
        "keywords": ["education", "learning", "online", "tally", "gst", "excel", "accounting", "computer", "vocational", "job", "training", "skills"],
        "origin_country": "India",
        "origin_state": "Gujarat & Madhya Pradesh",
        "origin_cities": "Surat, Indore & Rajkot",
        "years_old": 3,
        "why_works_in_origin": (
            "Short practical job-oriented courses in Tally Prime, GST filing, and business Excel have steady enrolment "
            "across commercial hubs like Surat, Indore, and Rajkot."
        ),
        "adaptation_tip": (
            "Offer bilingual (local language + English) live online & evening classroom batches tailored to local "
            "traders, commerce graduates, and shop owners in {city}."
        ),
        "summary_template": (
            "A practical vocational training centre in {area}, {city} teaching Tally Prime, GST invoicing, business "
            "Excel, and digital office operations via hybrid online and lab sessions."
        ),
        "problem_template": (
            "Commerce graduates and small-shop staff in {city} need practical billing, GST, and spreadsheet skills "
            "that standard college curricula rarely teach hands-on."
        ),
        "gap_template": (
            "Real invoice datasets, local employer placement tie-ups, and flexible evening/online batches."
        ),
        "revenue_model": "Course fees (6–12 week certificates) + local SME staff upskilling contracts.",
        "revenue_streams": [
            "Practical Tally Prime + GST + Business Excel certification tracks",
            "Live online evening batches for working shopkeepers and accounts assistants",
            "Resume & local SME job-placement coordination in {city}",
        ],
        "equipment": ["10 desktop PCs, overhead projector, licensed accounting/office training software"],
        "suppliers": ["Local computer hardware dealers and educational curriculum partners"],
        "licences": ["Municipal Establishment Registration", "Udyam MSME Registration"],
    },
    {
        "archetype_id": "edu_early_childhood_montessori_hub",
        "title_template": "Neighbourhood Play-Based Early Learning, Phonics & After-School Care",
        "category": "Education & Tutoring",
        "business_type": "Shop / Storefront",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 8900.0,
        "gross_margin_pct": 0.62,
        "rev_to_capex": 0.72,
        "opex_to_rev": 0.25,
        "base_scores": (89, 88, 80, 88),
        "keywords": ["education", "learning", "kids", "phonics", "preschool", "daycare", "after-school", "early learning", "montessori", "reading"],
        "origin_country": "India",
        "origin_state": "West Bengal & Karnataka",
        "origin_cities": "Kolkata, Bengaluru & Mysuru",
        "years_old": 3,
        "why_works_in_origin": (
            "Combined morning playgroup/phonics centres and safe afternoon after-school care hubs operate successfully "
            "in residential townships across Pune, Navi Mumbai, and Bengaluru."
        ),
        "adaptation_tip": (
            "Locate inside or adjacent to large residential apartments in {area}, {city} with CCTV parent transparency "
            "and structured reading/homework hours."
        ),
        "summary_template": (
            "A safe, bright early-learning, phonics reading, and supervised after-school activity studio in {area}, "
            "{city} supporting dual-income parents."
        ),
        "problem_template": (
            "Working parents in {area} struggle to balance school dismissal hours with safe childcare and foundational "
            "reading/numeracy guidance."
        ),
        "gap_template": (
            "Dual-shift space usage (morning phonics/playgroup + afternoon homework/activity care) doubles revenue per sq.ft."
        ),
        "revenue_model": "Monthly tuition/daycare fees + holiday creative workshops.",
        "revenue_streams": [
            "Morning early-learning & phonics foundation batches (ages 3–6)",
            "Afternoon supervised homework & activity care for primary schoolers",
            "Weekend storytelling, art, and handwriting workshops",
        ],
        "equipment": ["Child-safe cushioned flooring, Montessori wooden learning aids, CCTV cameras, and reading shelves"],
        "suppliers": ["Certified preschool furniture and Montessori toy suppliers"],
        "licences": ["Local Municipal Establishment Registration", "Child safety & fire compliance"],
    },
    {
        "archetype_id": "edu_hybrid_test_prep_mentoring",
        "title_template": "Personalized Board-Exam, CUET & Aptitude Online-Hybrid Mentoring",
        "category": "Education & Tutoring",
        "business_type": "Online / Hybrid",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 4800.0,
        "gross_margin_pct": 0.73,
        "rev_to_capex": 0.79,
        "opex_to_rev": 0.19,
        "base_scores": (90, 89, 83, 89),
        "keywords": ["online", "learning", "education", "exam", "board", "cuet", "aptitude", "mentoring", "test prep", "coaching", "crash course"],
        "origin_country": "India",
        "origin_state": "Delhi-NCR & Telangana",
        "origin_cities": "Noida, Delhi & Hyderabad",
        "years_old": 2,
        "why_works_in_origin": (
            "Focused online-hybrid board exam and CUET/entrance mentoring cohorts have grown rapidly across Delhi-NCR "
            "and Hyderabad due to structured weekly testing and mentor feedback."
        ),
        "adaptation_tip": (
            "Align curriculum directly to CBSE, ICSE, and {state} State Board exam patterns for students in {city}."
        ),
        "summary_template": (
            "A targeted exam-preparation and weekly mock-test mentoring studio in {area}, {city} combining online "
            "concept classes with graded paper evaluations and individualized study plans."
        ),
        "problem_template": (
            "Students in {city} often cover syllabus content but lose marks due to poor time management and lack of "
            "graded mock-paper feedback."
        ),
        "gap_template": (
            "Weekly timed answer-sheet evaluation + 15-minute mentor check-ins significantly outperform generic video lectures."
        ),
        "revenue_model": "Term-based exam mentoring packages + mock-test series subscriptions.",
        "revenue_streams": [
            "Board Exam (Class 10 & 12) & CUET hybrid mentoring cohorts",
            "Graded mock test series with line-by-line answer feedback",
            "Pre-exam 45-day intensive revision sprints",
        ],
        "equipment": ["Teaching laptop, digital writing pad, online testing platform, and high-speed internet"],
        "suppliers": ["Online test-series SaaS tools and local print vendors"],
        "licences": ["Udyam MSME / Proprietorship Registration"],
    },

    # =========================================================================
    # HEALTHCARE & WELLNESS (Diagnostics, Home Care, Physio, Pharmacy, Telehealth)
    # =========================================================================
    {
        "archetype_id": "hc_diagnostic_sample_collection_hub",
        "title_template": "Neighbourhood Diagnostic Sample-Collection & Home Phlebotomy Centre",
        "category": "Healthcare & Wellness",
        "business_type": "Shop / Storefront",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 9200.0,
        "gross_margin_pct": 0.42,
        "rev_to_capex": 0.80,
        "opex_to_rev": 0.19,
        "base_scores": (93, 92, 82, 91),
        "keywords": ["healthcare", "health", "services", "diagnostic", "pathology", "lab", "blood test", "phlebotomy", "medical", "clinic", "preventive"],
        "origin_country": "India",
        "origin_state": "Maharashtra & Telangana",
        "origin_cities": "Mumbai, Pune & Hyderabad",
        "years_old": 3,
        "why_works_in_origin": (
            "Authorized NABL-partnered diagnostic collection centres with 6:30 AM doorstep sample pickup have an "
            "established presence across residential suburbs in Mumbai, Pune, and Hyderabad."
        ),
        "adaptation_tip": (
            "Partner with a certified NABL reference laboratory in {city} ({state}) so you operate an asset-light "
            "collection & home-visit centre without buying costly analyzers."
        ),
        "summary_template": (
            "A clean, certified diagnostic sample-collection point and home-phlebotomy service in {area}, {city} "
            "offering fasting blood tests, thyroid/diabetes panels, and same-day WhatsApp digital reports."
        ),
        "problem_template": (
            "Senior citizens and busy working families in {area} find visiting crowded hospital labs early in the "
            "morning stressful and time-consuming."
        ),
        "gap_template": (
            "Punctual 6:30 AM–9:30 AM home sample collection + preventive quarterly health checkup packages partnered "
            "with NABL-accredited processing labs."
        ),
        "revenue_model": "Reference-lab commission/margin (30%–45%) on pathology tests + preventive health checkup packages.",
        "revenue_streams": [
            "Routine diabetes (HbA1c), lipid, thyroid, and vitamin blood panels",
            "Doorstep morning sample collection for seniors and apartments in {area}",
            "Annual preventive health packages for families and small offices in {city}",
        ],
        "equipment": [
            "Phlebotomy chair, medical sample refrigerator, centrifuge, bio-medical waste bins & barcode printer",
        ],
        "suppliers": ["NABL-accredited reference pathology networks and certified medical consumables vendors"],
        "licences": [
            "Clinical Establishment / Local Health Dept Registration",
            "Bio-Medical Waste (BMW) Authorization & certified phlebotomist qualification",
        ],
    },
    {
        "archetype_id": "hc_home_eldercare_nursing_coordination",
        "title_template": "Verified Home Elder-Care, Post-Hospital Attendant & Health Support Service",
        "category": "Healthcare & Wellness",
        "business_type": "Service-based",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 6500.0,
        "gross_margin_pct": 0.45,
        "rev_to_capex": 0.84,
        "opex_to_rev": 0.22,
        "base_scores": (92, 91, 86, 93),
        "keywords": ["healthcare", "health", "services", "elder care", "senior", "home care", "nursing", "attendant", "patient", "medical", "post-op"],
        "origin_country": "India",
        "origin_state": "Kerala & Tamil Nadu",
        "origin_cities": "Kochi, Chennai & Coimbatore",
        "years_old": 3,
        "why_works_in_origin": (
            "Organized home healthcare and trained elder-care attendant services have substantial demand in Kerala "
            "and Tamil Nadu, driven by nuclear families and NRI children supporting elderly parents."
        ),
        "adaptation_tip": (
            "Build strict background verification, basic vitals-training protocols, and daily WhatsApp family updates "
            "for households across {area}, {city}."
        ),
        "summary_template": (
            "A background-verified home healthcare and elder-care support service in {area}, {city} providing trained "
            "patient attendants, vitals monitoring, medication reminders, and doctor-visit escorts."
        ),
        "problem_template": (
            "Families in {city} struggle to find reliable, trained, and background-checked caregivers for elderly "
            "parents or post-surgery recovery at home."
        ),
        "gap_template": (
            "Standardized caregiver replacement guarantee, digital vitals logs, and transparent hourly/monthly plans."
        ),
        "revenue_model": "Monthly caregiver placement & management fees + hourly hospital-escort & vitals visits.",
        "revenue_streams": [
            "12-hour and 24-hour trained home patient attendant subscriptions",
            "Post-discharge wound-care/vitals nurse coordination (via licensed nurses)",
            "Hospital appointment escort & medical equipment rental (oxygen concentrators, wheelchairs)",
        ],
        "equipment": ["Digital BP/SpO2/glucometer kits, caregiver uniforms, ID verification & scheduling CRM"],
        "suppliers": ["Certified nursing/paramedic training institutes and medical-device rental wholesalers"],
        "licences": ["Shop & Establishment / Business Registration", "Police verification & healthcare staffing compliance"],
    },
    {
        "archetype_id": "hc_physiotherapy_mobility_rehab_studio",
        "title_template": "Neighbourhood Physiotherapy, Posture & Sports Mobility Clinic",
        "category": "Healthcare & Wellness",
        "business_type": "Shop / Storefront",
        "is_everyday": True,
        "beginner_friendly": False,
        "base_usd_capex": 11000.0,
        "gross_margin_pct": 0.65,
        "rev_to_capex": 0.72,
        "opex_to_rev": 0.24,
        "base_scores": (90, 90, 84, 91),
        "keywords": ["healthcare", "health", "services", "physiotherapy", "physio", "rehab", "pain", "back pain", "sports", "clinic", "mobility", "wellness"],
        "origin_country": "India",
        "origin_state": "Karnataka & Maharashtra",
        "origin_cities": "Bengaluru, Pune & Mumbai",
        "years_old": 3,
        "why_works_in_origin": (
            "Modern neighbourhood physiotherapy and ergonomic back/neck pain studios have expanded across IT and "
            "residential clusters in Bengaluru and Pune."
        ),
        "adaptation_tip": (
            "Partner with certified BPT/MPT physiotherapists in {city} and offer both in-clinic sessions in {area} "
            "and home-visit recovery packages for senior knee/stroke rehab."
        ),
        "summary_template": (
            "A modern physiotherapy and pain-management studio in {area}, {city} treating desk-related back/neck pain, "
            "sports injuries, and senior joint recovery through clinic and home-visit sessions."
        ),
        "problem_template": (
            "Desk workers and seniors in {area} experience chronic back, neck, and knee pain but delay treatment due "
            "to hospital queues."
        ),
        "gap_template": (
            "Appointment-based neighbourhood clinic + structured 10-session recovery packages with licensed therapists."
        ),
        "revenue_model": "Per-session therapy fees + 10-session pain/post-op rehab packages + home physiotherapy visits.",
        "revenue_streams": [
            "Cervical, lumbar, and ergonomic posture rehabilitation packages",
            "Post-orthopedic / knee-replacement home physiotherapy visits",
            "Corporate desk-ergonomics workshops for offices in {city}",
        ],
        "equipment": ["Treatment plinths, TENS/IFT/ultrasound therapy units, resistance bands, and rehab accessories"],
        "suppliers": ["Certified physiotherapy equipment manufacturers and distributors"],
        "licences": ["State Clinical Establishment Registration", "Licensed BPT/MPT practitioner registration"],
    },
    {
        "archetype_id": "hc_chronic_care_generic_pharmacy",
        "title_template": "Chronic-Care & Generic Medicine Pharmacy with Auto-Refill Delivery",
        "category": "Healthcare & Wellness",
        "business_type": "Shop / Storefront",
        "is_everyday": True,
        "beginner_friendly": False,
        "base_usd_capex": 13500.0,
        "gross_margin_pct": 0.26,
        "rev_to_capex": 0.88,
        "opex_to_rev": 0.14,
        "base_scores": (93, 92, 78, 88),
        "keywords": ["healthcare", "health", "services", "pharmacy", "medicine", "medical", "generic", "chemist", "chronic", "diabetes", "bp", "delivery"],
        "origin_country": "India",
        "origin_state": "Gujarat & Karnataka",
        "origin_cities": "Ahmedabad, Vadodara & Bengaluru",
        "years_old": 3,
        "why_works_in_origin": (
            "Neighbourhood pharmacies specializing in quality-assured generic alternatives and monthly chronic-care "
            "refill reminders have strong repeat retention in Gujarat and Karnataka."
        ),
        "adaptation_tip": (
            "Operate with a registered pharmacist in {area}, {city} offering monthly WhatsApp prescription refill "
            "reminders and 2-hour doorstep delivery for diabetic/hypertension patients."
        ),
        "summary_template": (
            "A licensed neighbourhood pharmacy in {area}, {city} focused on chronic-condition monthly refills, "
            "affordable quality generics, surgical/home-care supplies, and free local doorstep delivery."
        ),
        "problem_template": (
            "Chronic-care patients in {area} frequently miss medicine refills or overpay for branded molecules when "
            "quality-equivalent generics are available."
        ),
        "gap_template": (
            "Automated monthly refill reminders + verified cold-chain insulin storage + free 1.5 km home delivery."
        ),
        "revenue_model": "Retail pharmacy margins (18%–32% blended across ethical, generic & OTC wellness products).",
        "revenue_streams": [
            "Recurring monthly diabetes, cardiac, and thyroid prescription refills",
            "Quality-assured generic medicines and surgical/elder-care consumables",
            "OTC wellness, baby care, and orthopedic support products",
        ],
        "equipment": ["Air-conditioned medicine racks, vaccine/insulin refrigerator, billing POS with batch/expiry alerts"],
        "suppliers": ["Authorized pharmaceutical C&F stockists and licensed generic distributors in {city}"],
        "licences": ["State Drug Control Retail Pharmacy Licence (Form 20/21)", "Registered Pharmacist (D.Pharm/B.Pharm)"],
    },
    {
        "archetype_id": "hc_preventive_nutrition_lifestyle_clinic",
        "title_template": "Preventive Nutrition, Diabetes Reversal & Lifestyle Coaching Studio",
        "category": "Healthcare & Wellness",
        "business_type": "Online / Hybrid",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 4800.0,
        "gross_margin_pct": 0.72,
        "rev_to_capex": 0.78,
        "opex_to_rev": 0.19,
        "base_scores": (88, 88, 85, 91),
        "keywords": ["healthcare", "health", "services", "nutrition", "dietitian", "wellness", "diabetes", "weight", "lifestyle", "coaching", "pcos", "preventive"],
        "origin_country": "India",
        "origin_state": "Delhi-NCR & Maharashtra",
        "origin_cities": "Gurugram, Mumbai & Pune",
        "years_old": 2,
        "why_works_in_origin": (
            "Hybrid clinical-nutrition and metabolic-health coaching practices (diabetes, PCOS, weight management) have "
            "grown across Mumbai, Pune, and Gurugram using weekly WhatsApp check-ins."
        ),
        "adaptation_tip": (
            "Design practical meal plans built around local {state} home-cooked foods rather than costly imported "
            "ingredients, combining in-person body-composition scans in {area} with online follow-ups."
        ),
        "summary_template": (
            "A preventive nutrition and metabolic wellness practice in {area}, {city} partnering with certified "
            "dietitians to deliver personalized 90-day diabetes, PCOS, and healthy-weight programs."
        ),
        "problem_template": (
            "Lifestyle metabolic conditions are rising across {city}, yet generic internet diet charts fail because "
            "they ignore regional eating habits and lack weekly accountability."
        ),
        "gap_template": (
            "90-day structured regional-food nutrition coaching with fortnightly body-composition tracking."
        ),
        "revenue_model": "3-month wellness coaching packages + corporate health talks + diagnostic lab referrals.",
        "revenue_streams": [
            "90-day personalized diabetes, thyroid, PCOS, and weight-management plans",
            "Online weekly accountability check-ins and family meal guidance",
            "Preventive wellness workshops for local schools and offices in {city}",
        ],
        "equipment": ["Clinical BCA (Body Composition Analyzer) scale, consultation desk, and telehealth software"],
        "suppliers": ["Certified medical BCA equipment vendors and dietetic associations"],
        "licences": ["Business Registration", "Certified Clinical Nutritionist / Registered Dietitian collaboration"],
    },
    {
        "archetype_id": "hc_medical_equipment_rental_homecare",
        "title_template": "Home Medical Equipment Rental & Mobility Aid Supply Depot",
        "category": "Healthcare & Wellness",
        "business_type": "Service-based",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 9600.0,
        "gross_margin_pct": 0.58,
        "rev_to_capex": 0.75,
        "opex_to_rev": 0.17,
        "base_scores": (89, 87, 87, 89),
        "keywords": ["healthcare", "health", "services", "medical", "equipment", "rental", "oxygen", "wheelchair", "hospital bed", "homecare", "patient"],
        "origin_country": "India",
        "origin_state": "Tamil Nadu & Gujarat",
        "origin_cities": "Chennai, Coimbatore & Ahmedabad",
        "years_old": 3,
        "why_works_in_origin": (
            "Sanitized short-term rental depots for hospital beds, wheelchairs, BiPAP machines, and oxygen "
            "concentrators operate near hospital corridors in Chennai and Ahmedabad."
        ),
        "adaptation_tip": (
            "Set up near major hospitals or residential belts in {area}, {city} with 3-hour doorstep installation "
            "and documented sanitization tags on every rented unit."
        ),
        "summary_template": (
            "A local medical-device rental and surgical-consumables hub in {area}, {city} supplying sanitized hospital "
            "beds, wheelchairs, oxygen concentrators, and patient-care essentials on weekly or monthly plans."
        ),
        "problem_template": (
            "Families discharging patients in {city} rarely want to buy expensive hospital beds or concentrators "
            "needed for only 3–8 weeks."
        ),
        "gap_template": (
            "Same-day doorstep delivery, demo, and hospital-grade UV/chemical sanitization between rentals."
        ),
        "revenue_model": "Weekly/monthly device rentals + refundable security deposit + disposable home-care consumables.",
        "revenue_streams": [
            "Monthly rentals of semi-Fowler hospital beds, wheelchairs, walkers & air mattresses",
            "Oxygen concentrator, CPAP/BiPAP, and patient-monitor rentals",
            "Retail sales of adult diapers, underpads, BP monitors, and nebulizers",
        ],
        "equipment": ["Starter inventory of 10 beds, 10 wheelchairs, 4 concentrators, sanitization kit & delivery van/tie-up"],
        "suppliers": ["Wholesale surgical & medical-device manufacturers (Mumbai/Chennai/Delhi)"],
        "licences": ["Municipal Trade Registration", "Medical Device Retail/Rental Compliance (MD-42 where applicable)"],
    },
    {
        "archetype_id": "hc_optical_eye_screening_studio",
        "title_template": "Affordable Eye-Testing, Blue-Light Eyewear & Contact Lens Studio",
        "category": "Healthcare & Wellness",
        "business_type": "Shop / Storefront",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 10200.0,
        "gross_margin_pct": 0.56,
        "rev_to_capex": 0.72,
        "opex_to_rev": 0.21,
        "base_scores": (88, 87, 81, 88),
        "keywords": ["healthcare", "health", "services", "eye", "optical", "eyewear", "glasses", "optometry", "vision", "clinic", "lens"],
        "origin_country": "India",
        "origin_state": "Punjab & Maharashtra",
        "origin_cities": "Chandigarh, Ludhiana & Nagpur",
        "years_old": 3,
        "why_works_in_origin": (
            "Modern transparent-pricing optical studios with computerized eye screening have expanded rapidly in "
            "Pune, Surat, and Nagpur due to rising screen-time eyewear demand."
        ),
        "adaptation_tip": (
            "Offer free computerized optometrist screening in {area}, {city} with clear all-inclusive frame+lens "
            "pricing and same-day single-vision fitting."
        ),
        "summary_template": (
            "A modern neighbourhood optometry screening and prescription eyewear studio in {area}, {city} offering "
            "accurate digital eye tests, anti-glare computer glasses, and affordable frames."
        ),
        "problem_template": (
            "Students and screen-heavy professionals in {area} face eye strain but encounter opaque pricing at "
            "traditional opticians or slow online exchanges."
        ),
        "gap_template": (
            "Certified optometrist testing + transparent ₹999–₹2,499 combo pricing + local school/office screening camps."
        ),
        "revenue_model": "High-margin prescription frames & lenses (50%–65% margin) + contact lens refills.",
        "revenue_streams": [
            "Prescription spectacles, progressive lenses, and blue-cut computer eyewear",
            "Monthly contact lenses, solutions, and polarized sunglasses",
            "On-site vision screening camps for schools and companies in {city}",
        ],
        "equipment": ["Auto-refractometer, lensometer, trial lens set, display cabinets, and fitting tools"],
        "suppliers": ["Wholesale optical lens & frame hubs (Delhi/Mumbai/Bengaluru)"],
        "licences": ["Municipal Shop & Establishment Licence", "Qualified Optometrist engagement"],
    },
    {
        "archetype_id": "hc_mental_wellness_telehealth_hub",
        "title_template": "Preventive Stress-Management, Counselling & Telehealth Wellness Desk",
        "category": "Healthcare & Wellness",
        "business_type": "Online / Hybrid",
        "is_everyday": False,
        "beginner_friendly": True,
        "base_usd_capex": 4400.0,
        "gross_margin_pct": 0.70,
        "rev_to_capex": 0.74,
        "opex_to_rev": 0.21,
        "base_scores": (85, 86, 87, 92),
        "keywords": ["healthcare", "health", "services", "mental", "wellness", "therapy", "counselling", "telehealth", "stress", "yoga", "mindfulness"],
        "origin_country": "India",
        "origin_state": "Karnataka & Delhi-NCR",
        "origin_cities": "Bengaluru, Gurugram & Mumbai",
        "years_old": 2,
        "why_works_in_origin": (
            "Confidential hybrid mental-wellness, student counselling, and workplace stress-management practices have "
            "growing urban presence in Bengaluru, Mumbai, and Gurugram."
        ),
        "adaptation_tip": (
            "Collaborate with licensed counsellors/psychologists in {state} offering regional-language online and "
            "private soundproofed sessions in {area}, {city}."
        ),
        "summary_template": (
            "A calm, confidential hybrid counselling, teen/student stress-support, and workplace mental-wellness "
            "practice in {area}, {city}."
        ),
        "problem_template": (
            "Working professionals, parents, and exam-stressed students in {city} lack stigma-free, regional-language "
            "access to qualified counsellors."
        ),
        "gap_template": (
            "Flexible evening online sessions paired with school/corporate employee-assistance workshops."
        ),
        "revenue_model": "Per-session counselling fees + 6-session wellness packs + corporate/college workshops.",
        "revenue_streams": [
            "1-on-1 confidential online & in-person counselling (via qualified professionals)",
            "Exam-anxiety and parent-teen communication workshops for schools in {city}",
            "Monthly stress-management and mindfulness subscriptions for local SMEs",
        ],
        "equipment": ["Private quiet consultation room, secure telehealth booking software, and audio setup"],
        "suppliers": ["HIPAA/privacy-compliant telehealth scheduling platforms"],
        "licences": ["Business Registration", "Licensed Clinical/Counselling Psychologist credentials"],
    },

    # =========================================================================
    # FINANCE, ACCOUNTING & DIGITAL B2B SERVICES
    # =========================================================================
    {
        "archetype_id": "fin_gst_tax_msme_bookkeeping_desk",
        "title_template": "MSME Bookkeeping, GST Return Filing & Compliance Retainer Desk",
        "category": "Digital & B2B Services",
        "business_type": "Service-based",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 4800.0,
        "gross_margin_pct": 0.72,
        "rev_to_capex": 0.84,
        "opex_to_rev": 0.20,
        "base_scores": (93, 92, 83, 90),
        "keywords": ["finance", "financial", "services", "gst", "tax", "accounting", "bookkeeping", "compliance", "msme", "itr", "audit", "business", "b2b"],
        "origin_country": "India",
        "origin_state": "Gujarat & Maharashtra",
        "origin_cities": "Surat, Ahmedabad, Pune & Mumbai",
        "years_old": 3,
        "why_works_in_origin": (
            "Tech-enabled monthly bookkeeping, GST reconciliation, and ITR filing desks have widespread recurring "
            "demand across trading and MSME clusters in Gujarat and Maharashtra."
        ),
        "adaptation_tip": (
            "Serve local shopkeepers, clinics, contractors, and freelancers in {area}, {city} with flat monthly "
            "WhatsApp bill-upload bookkeeping retainers."
        ),
        "summary_template": (
            "A modern small-business accounting, GST filing, TDS compliance, and income-tax return desk in {area}, "
            "{city} simplifying monthly financial compliance for local merchants and freelancers."
        ),
        "problem_template": (
            "Small traders, doctors, and startups in {city} face late-filing penalties and messy spreadsheets because "
            "traditional accounting firms focus on large corporate clients."
        ),
        "gap_template": (
            "Transparent fixed monthly retainer packages (₹1,500–₹5,000/month) with WhatsApp invoice capture and "
            "timely compliance reminders."
        ),
        "revenue_model": "Monthly MSME accounting & GST retainers + annual ITR filing season + business registration fees.",
        "revenue_streams": [
            "Monthly GST-1/3B filing, invoice reconciliation, and Tally/Zoho Books maintenance",
            "Annual Income Tax Return (ITR) filing for salaried professionals and traders in {area}",
            "Udyam MSME, FSSAI, Shop Act, and partnership/LLP registration assistance",
        ],
        "equipment": ["3 Business laptops, cloud accounting licenses (TallyPrime/Zoho Books), scanner & secure backup"],
        "suppliers": ["Cloud accounting SaaS providers and local CA/CS review partners"],
        "licences": ["Shop & Establishment Registration", "GST Practitioner / Tax Consultant credentials (or CA tie-up)"],
    },
    {
        "archetype_id": "fin_personal_wealth_sip_advisory_hub",
        "title_template": "Personal Financial Planning, Mutual Fund SIP & Goal-Based Advisory Desk",
        "category": "Digital & B2B Services",
        "business_type": "Online / Hybrid",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 4200.0,
        "gross_margin_pct": 0.74,
        "rev_to_capex": 0.78,
        "opex_to_rev": 0.18,
        "base_scores": (91, 91, 84, 92),
        "keywords": ["finance", "financial", "services", "wealth", "mutual fund", "sip", "investment", "planning", "retirement", "advisory", "savings", "money"],
        "origin_country": "India",
        "origin_state": "Kerala & Maharashtra",
        "origin_cities": "Kochi, Nashik & Thane",
        "years_old": 3,
        "why_works_in_origin": (
            "AMFI-registered mutual fund distribution and goal-based family financial planning desks have seen rapid "
            "SIP participation growth across Maharashtra, Gujarat, and Tier-1/Tier-2 salaried hubs."
        ),
        "adaptation_tip": (
            "Obtain NISM Series V-A / AMFI ARN registration and build trust in {area}, {city} through transparent "
            "family retirement, education, and emergency-fund planning sessions."
        ),
        "summary_template": (
            "A transparent personal-finance and goal-based SIP distribution desk in {area}, {city} helping salaried "
            "families, doctors, and business owners structure long-term savings and asset allocation."
        ),
        "problem_template": (
            "Middle-income households in {city} either leave savings idle in low-yield deposits or get mis-sold "
            "opaque high-commission products."
        ),
        "gap_template": (
            "Clear goal-based financial reviews, quarterly portfolio rebalancing check-ins, and local language literacy."
        ),
        "revenue_model": "Regulated AMFI trail commissions (recurring AUM) or SEBI-compliant fixed advisory fees.",
        "revenue_streams": [
            "Recurring trail revenue from systematic investment plans (SIPs) and family portfolios",
            "Term-life & health insurance needs analysis (via licensed IRDAI PoSP)",
            "Financial literacy workshops for local employees and business owners in {city}",
        ],
        "equipment": ["Laptops, regulated mutual-fund distribution portal (NSE/BSE StarMF), and client CRM"],
        "suppliers": ["Regulated investment distribution platforms (BSE StarMF / MFU / NJ Wealth)"],
        "licences": ["NISM Series V-A Certification & AMFI ARN Registration (mandatory for MF distribution)"],
    },
    {
        "archetype_id": "fin_micro_insurance_credit_facilitation",
        "title_template": "MSME Loan Documentation, Credit-Score Repair & Insurance Facilitation Hub",
        "category": "Digital & B2B Services",
        "business_type": "Shop / Storefront",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 5400.0,
        "gross_margin_pct": 0.66,
        "rev_to_capex": 0.80,
        "opex_to_rev": 0.21,
        "base_scores": (90, 89, 82, 89),
        "keywords": ["finance", "financial", "services", "loan", "credit", "insurance", "msme", "mudra", "working capital", "dsa", "banking", "kiosk"],
        "origin_country": "India",
        "origin_state": "Tamil Nadu & Rajasthan",
        "origin_cities": "Coimbatore, Jaipur & Indore",
        "years_old": 3,
        "why_works_in_origin": (
            "Authorized bank/NBFC Direct Selling Agent (DSA) and IRDAI PoSP insurance facilitation offices serve "
            "small manufacturers and retail borrowers across Coimbatore, Jaipur, and Indore."
        ),
        "adaptation_tip": (
            "Partner with multiple RBI-regulated banks/NBFCs in {city} ({state}) to help local shopkeepers compare "
            "MUDRA, equipment, and home-loan options transparently."
        ),
        "summary_template": (
            "A local financial facilitation centre in {area}, {city} helping small businesses and families prepare "
            "bank-ready loan files, compare health/motor/shop insurance, and improve credit readiness."
        ),
        "problem_template": (
            "Small shop owners in {city} frequently face loan rejections due to disorganized financial paperwork "
            "rather than weak underlying cash flows."
        ),
        "gap_template": (
            "One-stop multi-bank comparison, clean project-report preparation, and honest claim-support insurance servicing."
        ),
        "revenue_model": "Authorized bank/NBFC payout commissions on disbursed loans + licensed IRDAI PoSP insurance renewals.",
        "revenue_streams": [
            "MSME working capital, MUDRA, machinery, and home-loan file facilitation",
            "Shop fire/stock, health, term-life, and commercial vehicle insurance renewals",
            "Bank-ready CMA project report and credit-profile preparation services",
        ],
        "equipment": ["Office workstations, high-speed document scanner/printer, and bank partner portals"],
        "suppliers": ["Authorized RBI-regulated Bank/NBFC DSA aggregators and IRDAI PoSP platforms"],
        "licences": ["Authorized Bank/NBFC DSA Empanelment", "IRDAI PoSP Insurance Certification"],
    },
    {
        "archetype_id": "fin_payroll_hr_compliance_outsourcing",
        "title_template": "SME Payroll, PF/ESIC Compliance & Digital HR Operations Desk",
        "category": "Digital & B2B Services",
        "business_type": "Online / Hybrid",
        "is_everyday": False,
        "beginner_friendly": True,
        "base_usd_capex": 4600.0,
        "gross_margin_pct": 0.74,
        "rev_to_capex": 0.79,
        "opex_to_rev": 0.19,
        "base_scores": (88, 87, 86, 90),
        "keywords": ["finance", "financial", "services", "payroll", "pf", "esic", "hr", "salary", "compliance", "b2b", "sme", "outsourcing", "business"],
        "origin_country": "India",
        "origin_state": "Karnataka & Telangana",
        "origin_cities": "Bengaluru, Hyderabad & Chennai",
        "years_old": 2,
        "why_works_in_origin": (
            "Outsourced monthly payroll, PF/ESIC filing, and attendance-automation desks serve 10–100 employee "
            "clinics, schools, factories, and startups across Bengaluru and Hyderabad."
        ),
        "adaptation_tip": (
            "Target private schools, diagnostic labs, showrooms, and mid-sized offices across {city} ({state}) with "
            "predictable per-employee monthly retainers."
        ),
        "summary_template": (
            "A specialized B2B payroll processing, statutory PF/ESIC/PT compliance, and automated payslip service "
            "in {area}, {city} built for 10–100 employee small businesses."
        ),
        "problem_template": (
            "Growing businesses in {city} cannot afford a full-time payroll & labour-compliance manager yet risk "
            "heavy penalties on PF/ESIC calculation mistakes."
        ),
        "gap_template": (
            "Cloud payroll automation + punctual statutory challan filing at ₹100–₹200 per employee/month."
        ),
        "revenue_model": "Recurring monthly per-employee payroll & compliance retainer fees.",
        "revenue_streams": [
            "Monthly salary computation, bank payout sheets, and automated PDF payslips",
            "EPF, ESIC, Professional Tax, and TDS salary compliance filings",
            "Employee onboarding documentation and leave/attendance setup",
        ],
        "equipment": ["2 Business laptops, cloud payroll SaaS subscription (Keka/Zoho Payroll/RazorpayX), digital signature"],
        "suppliers": ["Cloud payroll SaaS partners and labour-law advisory consultants"],
        "licences": ["Shop & Establishment Registration", "Udyam MSME Registration"],
    },
    {
        "archetype_id": "fin_cashflow_invoice_fractional_cfo",
        "title_template": "Small-Business Cash-Flow Tracking, Receivables & Virtual Finance Desk",
        "category": "Digital & B2B Services",
        "business_type": "Online / Hybrid",
        "is_everyday": False,
        "beginner_friendly": False,
        "base_usd_capex": 4500.0,
        "gross_margin_pct": 0.76,
        "rev_to_capex": 0.80,
        "opex_to_rev": 0.18,
        "base_scores": (88, 86, 87, 91),
        "keywords": ["finance", "financial", "services", "cashflow", "cfo", "invoice", "receivables", "profit", "dashboard", "advisory", "b2b", "startup"],
        "origin_country": "India",
        "origin_state": "Haryana & West Bengal",
        "origin_cities": "Gurugram, Faridabad & Kolkata",
        "years_old": 2,
        "why_works_in_origin": (
            "Fractional finance & monthly MIS dashboard services have grown rapidly in Mumbai, Gurugram, and "
            "Bengaluru for D2C brands, agencies, and wholesale distributors."
        ),
        "adaptation_tip": (
            "Deliver simple monthly P&L, overdue-invoice alerts, and working-capital dashboards to distributors, "
            "clinics, and growing SMEs in {city}."
        ),
        "summary_template": (
            "A virtual finance-controller service in {area}, {city} providing monthly P&L clarity, overdue invoice "
            "follow-up workflows, and vendor-payment planning for growing SMEs."
        ),
        "problem_template": (
            "Many profitable-looking SMEs in {city} suffer cash crunches because they only view their accounts once "
            "a year during tax filing."
        ),
        "gap_template": (
            "Monthly 1-page visual cash-flow health reports + automated WhatsApp/email receivables reminders."
        ),
        "revenue_model": "Monthly fractional finance retainer fees (₹8,000–₹25,000/client).",
        "revenue_streams": [
            "Monthly MIS P&L, margin-by-product, and cash-runway dashboards",
            "Accounts-receivable tracking and structured payment-reminder workflows",
            "Annual budgeting and bank-loan financial modeling support",
        ],
        "equipment": ["Business laptops, Power BI / Excel / Zoho Analytics templates, and secure cloud storage"],
        "suppliers": ["Cloud accounting & BI software providers"],
        "licences": ["Proprietorship / LLP Registration", "Udyam MSME Registration"],
    },
    {
        "archetype_id": "fin_digital_payments_pos_sme_onboarding",
        "title_template": "Local Merchant Billing POS, UPI Automation & ONDC/E-Commerce Setup Agency",
        "category": "Digital & B2B Services",
        "business_type": "Service-based",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 5000.0,
        "gross_margin_pct": 0.64,
        "rev_to_capex": 0.80,
        "opex_to_rev": 0.20,
        "base_scores": (89, 88, 84, 90),
        "keywords": ["finance", "financial", "services", "payments", "pos", "billing", "upi", "ondc", "ecommerce", "digital", "merchant", "sme", "software"],
        "origin_country": "India",
        "origin_state": "Madhya Pradesh & Gujarat",
        "origin_cities": "Indore, Bhopal & Ahmedabad",
        "years_old": 2,
        "why_works_in_origin": (
            "Local merchant-digitization agencies setting up barcode billing, UPI reconciliation, WhatsApp catalogues, "
            "and ONDC storefronts have growing adoption in Bengaluru, Ahmedabad, and Indore."
        ),
        "adaptation_tip": (
            "Offer hands-on shop-floor setup and staff training for retail stores, pharmacies, and restaurants in "
            "{area}, {city}."
        ),
        "summary_template": (
            "A local B2B digitization service in {area}, {city} installing simple GST billing/POS systems, automated "
            "UPI ledger reconciliation, WhatsApp storefronts, and ONDC seller profiles for retail merchants."
        ),
        "problem_template": (
            "Shop owners in {city} buy billing software or want online orders but lack technical help to upload "
            "inventory SKUs, barcodes, and payment links."
        ),
        "gap_template": (
            "Done-for-you on-site setup + annual local maintenance support with zero jargon."
        ),
        "revenue_model": "One-time POS/catalogue setup fee + annual support retainer + software/hardware reseller margin.",
        "revenue_streams": [
            "GST POS software installation, thermal printer/barcode setup, and SKU digitization",
            "WhatsApp Business catalogue, Google Business Profile & ONDC seller onboarding",
            "Quarterly hardware/software support retainers for local shops in {city}",
        ],
        "equipment": ["Demo thermal printer/barcode kit, laptops, and merchant software partner accounts"],
        "suppliers": ["Indian retail POS SaaS partners and barcode hardware distributors"],
        "licences": ["Shop & Establishment / Udyam MSME Registration"],
    },
    {
        "archetype_id": "b2b_local_seo_whatsapp_growth_studio",
        "title_template": "Local Google Maps SEO, Reputation & WhatsApp Marketing Studio for SMEs",
        "category": "Digital & B2B Services",
        "business_type": "Online / Hybrid",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 4000.0,
        "gross_margin_pct": 0.76,
        "rev_to_capex": 0.82,
        "opex_to_rev": 0.18,
        "base_scores": (88, 89, 83, 91),
        "keywords": ["digital", "b2b", "business", "marketing", "seo", "google maps", "whatsapp", "social media", "agency", "sme", "leads", "services"],
        "origin_country": "India",
        "origin_state": "Telangana & Rajasthan",
        "origin_cities": "Hyderabad, Jaipur & Udaipur",
        "years_old": 3,
        "why_works_in_origin": (
            "Focused local-SEO and WhatsApp retention micro-agencies serving clinics, salons, restaurants, and coaching "
            "centres have strong small-business adoption in Pune, Hyderabad, and Jaipur."
        ),
        "adaptation_tip": (
            "Package measurable local results (Google Maps calls, review growth, WhatsApp repeat offers) for "
            "neighbourhood businesses in {area}, {city}."
        ),
        "summary_template": (
            "A practical digital-growth studio in {area}, {city} helping local clinics, cafes, salons, and retailers "
            "rank higher on Google Maps, manage reviews, and run repeat-customer WhatsApp campaigns."
        ),
        "problem_template": (
            "Good local businesses in {city} lose daily walk-ins to inferior competitors simply because their Google "
            "Maps listing, photos, and inquiry replies are neglected."
        ),
        "gap_template": (
            "Affordable ₹5,000–₹12,000/month transparent local-growth retainers instead of vague agency ad spend."
        ),
        "revenue_model": "Monthly local-SEO & WhatsApp marketing retainers + one-time landing-page/photo-shoot setups.",
        "revenue_streams": [
            "Google Business Profile optimization, local SEO, and review-generation systems",
            "Short-form reels, product photography, and festive WhatsApp broadcast campaigns",
            "Simple fast-loading booking websites for clinics, gyms, and tutors in {city}",
        ],
        "equipment": ["Laptops, smartphone gimbal/lighting kit, Canva/design & WhatsApp Business API tools"],
        "suppliers": ["Cloud marketing/design software tools"],
        "licences": ["Udyam MSME / Proprietorship Registration"],
    },
    {
        "archetype_id": "b2b_sme_it_support_cyber_backup_desk",
        "title_template": "Managed IT Support, Cloud Backup & Billing-PC Care for Local Offices",
        "category": "Digital & B2B Services",
        "business_type": "Service-based",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 5200.0,
        "gross_margin_pct": 0.70,
        "rev_to_capex": 0.76,
        "opex_to_rev": 0.20,
        "base_scores": (87, 86, 85, 89),
        "keywords": ["digital", "b2b", "it", "support", "cybersecurity", "backup", "computer", "network", "cctv", "office", "business", "finance", "services"],
        "origin_country": "India",
        "origin_state": "Tamil Nadu & Karnataka",
        "origin_cities": "Chennai, Coimbatore & Bengaluru",
        "years_old": 3,
        "why_works_in_origin": (
            "Annual Maintenance Contract (AMC) IT & automated Tally/cloud-backup support desks serve clinics, CA "
            "offices, and showrooms reliably across Chennai and Bengaluru."
        ),
        "adaptation_tip": (
            "Offer quarterly preventive PC maintenance + automated encrypted daily Tally/billing backups to shops and "
            "clinics across {area}, {city}."
        ),
        "summary_template": (
            "An annual-maintenance IT support and automated cloud-backup service in {area}, {city} keeping local "
            "office PCs, printers, Wi-Fi networks, CCTV, and accounting databases secure and running."
        ),
        "problem_template": (
            "Clinics, CA firms, and retail stores in {city} risk losing years of Tally/patient records to hard-disk "
            "crashes or ransomware and struggle with unreliable ad-hoc technicians."
        ),
        "gap_template": (
            "4-hour local response SLA + automated nightly encrypted cloud backups on predictable annual contracts."
        ),
        "revenue_model": "Quarterly/annual IT AMC contracts + automated cloud-backup subscriptions + hardware upgrades.",
        "revenue_streams": [
            "Per-PC annual maintenance contracts for clinics, CA offices, and retail showrooms",
            "Automated daily cloud backup for Tally, billing software, and office records",
            "Business Wi-Fi mesh, UPS backup, and CCTV security setup",
        ],
        "equipment": ["Diagnostic toolkit, spare SSD/RAM/router test stock, remote-support software & backup cloud accounts"],
        "suppliers": ["Authorized IT hardware & cloud-backup distributors in {city}"],
        "licences": ["Municipal Shop & Establishment Licence", "Udyam MSME Registration"],
    },
    {
        "archetype_id": "fin_cs_document_attestation_citizen_kiosk",
        "title_template": "Digital Financial Services, Tax Forms & Citizen Documentation Kendra",
        "category": "Digital & B2B Services",
        "business_type": "Shop / Storefront",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 4400.0,
        "gross_margin_pct": 0.68,
        "rev_to_capex": 0.82,
        "opex_to_rev": 0.21,
        "base_scores": (90, 89, 80, 86),
        "keywords": ["finance", "financial", "services", "documentation", "pan", "passport", "banking", "kiosk", "csc", "tax", "forms", "digital"],
        "origin_country": "India",
        "origin_state": "Uttar Pradesh & Maharashtra",
        "origin_cities": "Lucknow, Nagpur & Nashik",
        "years_old": 3,
        "why_works_in_origin": (
            "Organized multi-service digital documentation, PAN/tax assistance, and assisted banking kiosks see steady "
            "daily walk-in footfall across residential hubs in Maharashtra and Uttar Pradesh."
        ),
        "adaptation_tip": (
            "Combine fast PAN/tax/passport/MSME form filing with transparent printed rate cards and WhatsApp document "
            "pre-verification in {area}, {city}."
        ),
        "summary_template": (
            "A clean, transparent assisted digital-finance and documentation centre in {area}, {city} helping residents "
            "and small traders with PAN/KYC updates, utility payments, MSME/FSSAI forms, and basic tax filings."
        ),
        "problem_template": (
            "Many residents, seniors, and small shopkeepers in {area} struggle with complex online government and "
            "banking portals and face inconsistent charges at informal cyber cafes."
        ),
        "gap_template": (
            "Error-free digital form filing with transparent displayed fees, appointment slots, and WhatsApp tracking."
        ),
        "revenue_model": "Per-application service fees + annual renewal reminders for local businesses.",
        "revenue_streams": [
            "PAN, KYC, passport, pension life-certificate, and scholarship form assistance",
            "Shop Act, Udyam MSME, FSSAI basic registration, and basic salaried ITR filing",
            "High-speed colour scanning, lamination, and assisted bill/insurance payments",
        ],
        "equipment": ["2 Desktop PCs, duplex multifunction printer/scanner, biometric reader & UPS backup"],
        "suppliers": ["Local IT hardware dealers and authorized digital-service partner networks"],
        "licences": ["Municipal Shop & Establishment Licence", "Authorized digital-kiosk / CSC registration where applicable"],
    },

    # =========================================================================
    # ADDITIONAL EVERYDAY ARCHETYPES FOR RICH 8-10 VARIETY IN OTHER SECTORS
    # =========================================================================
    {
        "archetype_id": "dn_organic_millet_staples_refill_store",
        "title_template": "Zero-Waste Whole Grains, Native Millets & Bulk Staples Refill Store",
        "category": "Daily Needs & Grocery",
        "business_type": "Shop / Storefront",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 9400.0,
        "gross_margin_pct": 0.30,
        "rev_to_capex": 0.80,
        "opex_to_rev": 0.14,
        "base_scores": (89, 88, 84, 89),
        "keywords": ["grocery", "daily needs", "millet", "organic", "healthy", "grains", "pulses", "staples", "refill", "zero-waste", "food"],
        "origin_country": "India",
        "origin_state": "Karnataka & Tamil Nadu",
        "origin_cities": "Bengaluru, Mysuru & Coimbatore",
        "years_old": 3,
        "why_works_in_origin": (
            "Focused native-millet, unpolished pulses, and bring-your-own-container staple stores operate across "
            "residential hubs in Bengaluru and Coimbatore."
        ),
        "adaptation_tip": (
            "Curate clean unpolished dals, cold-pressed oils, and native millets sourced from regional FPOs for "
            "households in {area}, {city}."
        ),
        "summary_template": (
            "A clean neighbourhood staples and native-millets store in {area}, {city} selling unpolished pulses, "
            "chemical-free jaggery, cold-pressed oils, and freshly milled flours by weight."
        ),
        "problem_template": (
            "Families in {area} find supermarket organic brands heavily overpriced while loose market grains lack "
            "cleaning and grading."
        ),
        "gap_template": (
            "Direct farmer/FPO sourcing + live small-batch atta/millet milling delivers fresher nutrition at 20% "
            "below packaged organic MRP."
        ),
        "revenue_model": "Retail margin on cleaned staples & live-milled flours + monthly family pantry subscriptions.",
        "revenue_streams": [
            "Unpolished pulses, native millets, chemical-free jaggery, and stone-milled flours",
            "Monthly customized family grain & oil subscription boxes",
            "Bulk supply to healthy tiffin kitchens in {city}",
        ],
        "equipment": ["Food-grade gravity dispensers, compact stone flour mill (chakki), digital scale & POS"],
        "suppliers": ["Regional Farmer Producer Organizations (FPOs) and APMC grain traders"],
        "licences": ["FSSAI Basic/State Registration", "Municipal Shop & Trade Licence"],
    },
    {
        "archetype_id": "dn_pet_food_daily_essentials_hub",
        "title_template": "Neighbourhood Pet Food, Grooming Essentials & Express Delivery Store",
        "category": "Daily Needs & Grocery",
        "business_type": "Shop / Storefront",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 8600.0,
        "gross_margin_pct": 0.34,
        "rev_to_capex": 0.78,
        "opex_to_rev": 0.16,
        "base_scores": (87, 88, 84, 91),
        "keywords": ["pet", "dog", "cat", "food", "grocery", "daily needs", "grooming", "retail", "delivery", "subscription"],
        "origin_country": "India",
        "origin_state": "Maharashtra & Karnataka",
        "origin_cities": "Mumbai, Pune & Bengaluru",
        "years_old": 3,
        "why_works_in_origin": (
            "Neighbourhood pet-food & express grooming supply stores have expanded rapidly across urban apartment "
            "belts in Mumbai, Pune, and Bengaluru."
        ),
        "adaptation_tip": (
            "Offer monthly auto-ship kibble/litter deliveries and partner with a visiting groomer on weekends in "
            "{area}, {city}."
        ),
        "summary_template": (
            "A friendly neighbourhood pet-nutrition, litter, toys, and basic hygiene-care store in {area}, {city} "
            "with same-day doorstep delivery for pet parents."
        ),
        "problem_template": (
            "Pet owners in {area} often run out of kibble or cat litter and face limited local variety or slow "
            "e-commerce shipping."
        ),
        "gap_template": (
            "Auto-scheduled monthly pet-food delivery + curated healthy treats and weekend grooming tie-ups."
        ),
        "revenue_model": "Retail margin on pet food & accessories (22%–45%) + weekend grooming revenue share.",
        "revenue_streams": [
            "Monthly recurring dog & cat kibble, wet food, and litter deliveries",
            "High-margin treats, leashes, shampoos, and chew toys",
            "Weekend appointment-based pet bath & nail-trimming station",
        ],
        "equipment": ["Modular retail shelving, POS billing, and optional compact pet-wash tub"],
        "suppliers": ["Authorized regional pet-nutrition brand distributors in {city}"],
        "licences": ["Municipal Shop & Establishment Licence"],
    },
    {
        "archetype_id": "hs_appliance_ac_ro_maintenance_service",
        "title_template": "On-Time AC, Washing Machine & Water-Purifier Annual Service Team",
        "category": "Home & Personal Services",
        "business_type": "Service-based",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 5800.0,
        "gross_margin_pct": 0.62,
        "rev_to_capex": 0.80,
        "opex_to_rev": 0.20,
        "base_scores": (91, 90, 81, 88),
        "keywords": ["home", "services", "repair", "ac", "ro", "washing machine", "appliance", "maintenance", "amc", "technician"],
        "origin_country": "India",
        "origin_state": "Delhi-NCR & Maharashtra",
        "origin_cities": "Noida, Pune & Mumbai",
        "years_old": 3,
        "why_works_in_origin": (
            "Transparent rate-card multi-brand AC, RO, and washing-machine AMC teams operate across apartment "
            "societies in Pune, Mumbai, and Noida."
        ),
        "adaptation_tip": (
            "Bundle annual AC + RO filter + washing-machine checkup plans for apartment residents in {area}, {city} "
            "with a 30-day service warranty."
        ),
        "summary_template": (
            "A verified neighbourhood home-appliance servicing and repair team in {area}, {city} handling AC jet "
            "cleaning, RO filter replacements, and washing-machine repairs with upfront pricing."
        ),
        "problem_template": (
            "Households in {area} deal with unpredictable technician arrival times and surprise spare-part overcharging."
        ),
        "gap_template": (
            "Printed upfront rate card + 30-day service warranty + annual preventive maintenance bundles."
        ),
        "revenue_model": "Per-visit service fees + genuine spare-part margin + annual household AMC packages.",
        "revenue_streams": [
            "Seasonal AC foam-jet servicing and gas-leak inspection",
            "Scheduled RO membrane/candle replacements with TDS verification",
            "Washing machine, microwave, and geyser doorstep repairs",
        ],
        "equipment": ["High-pressure AC jet pump, manifold gauges, multimeter, vacuum pump & technician toolkits"],
        "suppliers": ["Wholesale appliance spare-part and RO filter distributors in {city}"],
        "licences": ["Municipal Establishment Registration", "Udyam MSME Registration"],
    },
    {
        "archetype_id": "rp_laptop_printer_refurbish_care_hub",
        "title_template": "Express Laptop Upgrade, Printer Refill & Student Tech Care Desk",
        "category": "Repair & Local Retail",
        "business_type": "Shop / Storefront",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 7800.0,
        "gross_margin_pct": 0.50,
        "rev_to_capex": 0.76,
        "opex_to_rev": 0.18,
        "base_scores": (88, 88, 82, 87),
        "keywords": ["repair", "laptop", "computer", "printer", "tech", "retail", "ssd", "student", "accessories", "refurbished"],
        "origin_country": "India",
        "origin_state": "Karnataka & Maharashtra",
        "origin_cities": "Bengaluru, Pune & Nagpur",
        "years_old": 3,
        "why_works_in_origin": (
            "Fast SSD/RAM upgrade and certified refurbished student-laptop counters operate near college and IT "
            "corridors in Bengaluru and Pune."
        ),
        "adaptation_tip": (
            "Offer 45-minute SSD/RAM speed-boost upgrades and warranty-backed refurbished laptops for students in "
            "{area}, {city}."
        ),
        "summary_template": (
            "A transparent laptop repair, SSD/RAM speed-upgrade, printer-ink refill, and student tech accessories "
            "shop in {area}, {city}."
        ),
        "problem_template": (
            "Students and remote workers in {area} often replace slow laptops unnecessarily when an affordable SSD "
            "upgrade or battery swap would extend life by 3+ years."
        ),
        "gap_template": (
            "Front-of-customer diagnostics, upfront upgrade pricing, and 6-month warranty on certified refurbished units."
        ),
        "revenue_model": "Repair/upgrade labour + SSD/RAM/battery markup + refurbished laptop sales + accessories.",
        "revenue_streams": [
            "Express SSD, RAM, keyboard, and battery upgrades for slow laptops",
            "Printer cartridge refilling and small-office printer servicing",
            "Quality-tested budget refurbished laptops for students in {city}",
        ],
        "equipment": ["Anti-static workbench, diagnostic tools, hot-air station, and starter SSD/RAM/cable stock"],
        "suppliers": ["Wholesale IT component & corporate-lease laptop refurbishers"],
        "licences": ["Municipal Shop & Establishment Licence", "GST Registration"],
    },
]
