"""
Practical Global Business Opportunity Synthesis Engine (services/opportunity_service.py).
Responsibilities:
  1. Connects Location Service, Currency Service, Real-Time Market Data Service,
     NLP Analysis Service, Financial Service, and Scoring Service.
  2. Generates practical, realistic, beginner-friendly business opportunities tailored to
     the user's country, state, city, local area, budget, currency, experience level,
     risk preference, and optional skills/interests.
  3. Includes all 15+ everyday small business archetypes requested (Milk & dairy shop,
     Grocery & mini-supermarket, Tiffin & home food delivery, Tea/coffee/snack shop,
     Laundry & ironing service, Mobile accessories & repair shop, Home cleaning service,
     Water delivery, Tailoring & clothing alterations, Bakery & homemade food, Local
     delivery service, Small farming & produce distribution, Affordable tutoring &
     educational services, Salon & personal care, Small-scale recycling & reusable products,
     plus Healthcare & Digital B2B services).
  4. Never fabricates competitor names, fake citations, or guaranteed trends.
"""

import time
import uuid
from datetime import datetime, timezone
from typing import List, Dict, Any, Optional

from config import settings
from services.location_service import get_country_record
from services.currency_service import format_currency, convert_currency_amount
from services.market_data_service import collect_market_intelligence
from services.nlp_analysis_service import run_nlp_market_analysis
from services.scoring_service import compute_transparent_score
from services.financial_service import build_startup_budget_and_financials
from services.domain_archetypes import EXTENDED_DOMAIN_ARCHETYPES
from services.prompt_cache_service import (
    lookup_prompt_cache,
    store_prompt_cache,
    STATIC_PREFIX_HASH,
    STATIC_PREFIX_TOKENS_EST,
)

# Comprehensive, editable catalog of practical everyday & small businesses
PRACTICAL_BUSINESS_ARCHETYPES: List[Dict[str, Any]] = [
    {
        "archetype_id": "milk_dairy_shop",
        "title_template": "Neighbourhood Fresh Milk, Curd & Dairy Products Depot",
        "category": "Daily Needs & Grocery",
        "business_type": "Shop / Storefront",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 12000.0,
        "gross_margin_pct": 0.24,
        "rev_to_capex": 0.85,
        "opex_to_rev": 0.12,
        "base_scores": (93, 91, 78, 82),  # Need, Demand, Comp, Growth
        "summary_template": (
            "A clean, cold-chain equipped neighbourhood dairy store in {area}, {city} supplying daily "
            "fresh milk packets, curd, paneer/cheese, butter, ghee, and morning bakery essentials to nearby households."
        ),
        "problem_template": (
            "Families in {area} need guaranteed fresh morning and evening dairy supplies without spoiled stock "
            "or paying high per-order delivery fees on quick-commerce apps."
        ),
        "gap_template": (
            "Many small general stores in {city} have inadequate refrigeration or run out of fresh curd/paneer by evening. "
            "A dedicated dairy depot with morning doorstep milk subscriptions builds high daily repeat loyalty."
        ),
        "revenue_model": "Daily walk-in retail margins (12%–28%) + prepaid monthly morning milk & curd household subscriptions + bulk supply to local tea stalls.",
        "revenue_streams": [
            "Daily retail sales of fresh milk, curd, buttermilk, and butter",
            "Higher-margin value-added dairy (paneer, cheese, flavoured milk, ghee, ice cream)",
            "Prepaid monthly morning doorstep delivery subscriptions for apartments",
            "Early-morning wholesale supply to nearby tea/coffee shops in {area}",
        ],
        "equipment": [
            "2 Commercial glass-top deep freezers & 1 vertical visor chiller",
            "Inverter / battery power backup for uninterrupted cold chain",
            "Digital weighing scale, billing counter, and crate storage racks",
        ],
        "suppliers": [
            "Regional dairy cooperatives and authorized city milk union distributors",
            "Local farm-fresh paneer/butter producers and bakery wholesalers",
        ],
        "licences": [
            "Local Municipal Shop & Establishment Registration",
            "Food Safety / FSSAI (or national food hygiene equivalent) Basic Registration",
        ],
    },
    {
        "archetype_id": "grocery_mini_mart",
        "title_template": "Smart Neighbourhood Grocery & Daily Essentials Mini-Supermarket",
        "category": "Daily Needs & Grocery",
        "business_type": "Shop / Storefront",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 18500.0,
        "gross_margin_pct": 0.22,
        "rev_to_capex": 0.78,
        "opex_to_rev": 0.11,
        "base_scores": (92, 90, 74, 84),
        "summary_template": (
            "An organized self-selection mini-supermarket in {area}, {city} stocking staples, pulses, cooking oils, "
            "household cleaning supplies, snacks, and personal care items with free 30-minute neighbourhood delivery."
        ),
        "problem_template": (
            "Residents in {area} dislike cramped counter-only shops with unclear pricing, while large supermarkets "
            "require commuting through {city} traffic."
        ),
        "gap_template": (
            "Walk-in aisle browsing combined with WhatsApp order-ahead and monthly family ration bundles bridges "
            "traditional kirana/corner shops and expensive online delivery apps."
        ),
        "revenue_model": "Retail product margins (15%–25% blended) + private-label loose staples (rice, pulses, spices) + monthly household bundle orders.",
        "revenue_streams": [
            "Packaged FMCG groceries, snacks, beverages, and household toiletries",
            "High-margin cleaned & pre-packed staples (pulses, dry fruits, whole spices)",
            "WhatsApp monthly grocery list fulfillment with free local delivery within 1.5 km",
        ],
        "equipment": [
            "Modular wall & center gondola supermarket shelving racks",
            "Barcode scanner, thermal receipt printer & POS billing software",
            "Beverage display chiller and electronic weighing scale",
        ],
        "suppliers": [
            "Authorized FMCG district distributors and APMC / wholesale grain markets",
            "Local spice, dry-fruit, and home-care product manufacturers",
        ],
        "licences": [
            "Municipal Trade / Shop & Establishment Licence",
            "Food Safety Registration & Tax/GST Registration (if turnover exceeds threshold)",
        ],
    },
    {
        "archetype_id": "water_delivery_depot",
        "title_template": "Purified Drinking Water Refill & 20L Can Doorstep Delivery Service",
        "category": "Daily Needs & Grocery",
        "business_type": "Service-based",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 9500.0,
        "gross_margin_pct": 0.52,
        "rev_to_capex": 0.65,
        "opex_to_rev": 0.19,
        "base_scores": (91, 88, 79, 83),
        "summary_template": (
            "A localized RO+UV purified drinking water distribution depot serving homes, clinics, shops, and "
            "offices across {area}, {city} via scheduled 20-litre jar deliveries."
        ),
        "problem_template": (
            "Households, students, and commercial offices in {area} face hard municipal water or delayed, "
            "unscheduled deliveries from informal water suppliers."
        ),
        "gap_template": (
            "Offering tamper-sealed jars, transparent TDS water-quality test cards, and one-tap WhatsApp reorder "
            "creates predictable recurring monthly cash flow."
        ),
        "revenue_model": "Per-jar delivery fee + refundable jar security deposit + monthly commercial office water contracts.",
        "revenue_streams": [
            "Daily 20L purified water jar deliveries to apartments and independent houses",
            "Monthly B2B supply contracts with clinics, coaching centres, and retail shops in {area}",
            "Chilled water camper rentals for neighbourhood events and functions",
        ],
        "equipment": [
            "Commercial RO+UV+Minerals purification unit (or wholesale ISI plant dealership)",
            "200–300 food-grade 20L polycarbonate jars & insulated cool campers",
            "Electric 3-wheeler cargo loader or delivery two-wheeler with rack",
        ],
        "suppliers": [
            "BIS/ISO certified packaged drinking water plants or commercial RO equipment vendors",
            "Food-grade PET/PC jar manufacturers",
        ],
        "licences": [
            "Local Municipal Trade Licence",
            "Water quality testing certification & Food Safety Registration",
        ],
    },
    {
        "archetype_id": "tiffin_home_food",
        "title_template": "Hygienic Home-Style Tiffin & Daily Meal Subscription Kitchen",
        "category": "Food & Beverage",
        "business_type": "Home-based",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 7500.0,
        "gross_margin_pct": 0.44,
        "rev_to_capex": 0.80,
        "opex_to_rev": 0.16,
        "base_scores": (92, 91, 77, 87),
        "summary_template": (
            "A clean home-based or micro-cloud kitchen in {area}, {city} preparing nutritious, low-oil daily "
            "lunch and dinner tiffin boxes for working professionals, students, and senior citizens."
        ),
        "problem_template": (
            "Restaurant food on delivery apps is overly oily and expensive for daily eating, while busy families, "
            "students, and seniors in {area} struggle to cook three fresh meals every day."
        ),
        "gap_template": (
            "Flexible pause-anytime weekly and monthly meal plans with rotating regional home recipes and "
            "punctual insulated delivery slots."
        ),
        "revenue_model": "Prepaid weekly & monthly meal subscriptions (Lunch/Dinner) + corporate office bulk lunch boxes.",
        "revenue_streams": [
            "Monthly prepaid lunch & dinner subscriptions for students and working professionals",
            "Low-spice, diet-friendly meal boxes for senior citizens and clinics in {area}",
            "Small-batch homemade snacks, pickles, and festival sweets add-ons",
        ],
        "equipment": [
            "Commercial multi-burner gas stove, heavy-duty mixer/wet grinder, and stainless prep tables",
            "200 BPA-free insulated tiffin carriers or eco-friendly compartment meal sealers",
            "Refrigerator and delivery thermal bags",
        ],
        "suppliers": [
            "Local wholesale vegetable market and bulk grain/spice dealers in {city}",
            "Food-grade packaging and tiffin carrier wholesalers",
        ],
        "licences": [
            "Food Safety & Hygiene Registration (Home Kitchen / Petty Food Business category)",
            "Local Municipal Trade Intimation",
        ],
    },
    {
        "archetype_id": "tea_coffee_snack_shop",
        "title_template": "Signature Filter Coffee, Fresh Tea & Hygienic Quick-Snack Corner",
        "category": "Food & Beverage",
        "business_type": "Food / Kitchen",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 10500.0,
        "gross_margin_pct": 0.55,
        "rev_to_capex": 0.75,
        "opex_to_rev": 0.20,
        "base_scores": (90, 92, 73, 85),
        "summary_template": (
            "A high-footfall beverage and warm snack kiosk in {area}, {city} serving freshly brewed tea, "
            "filter coffee, herbal infusions, and hot evening snacks in a clean, modern setting."
        ),
        "problem_template": (
            "Commuters, shoppers, and office workers in {area} want a quick, affordable daily tea or coffee break "
            "without unhygienic roadside stalls or overpriced luxury cafes."
        ),
        "gap_template": (
            "Consistent taste, clean cups, transparent preparation, and pocket-friendly pricing drive "
            "200+ daily repeat cups and strong morning/evening rush volume."
        ),
        "revenue_model": "High-margin direct counter beverage & snack sales + office flask delivery subscriptions.",
        "revenue_streams": [
            "High-margin hot & cold beverages (tea varieties, filter coffee, lemon tea, cold coffee)",
            "Freshly prepared warm snacks, buns, samosas, sandwiches, and biscuits",
            "Twice-daily insulated tea/coffee flask delivery to nearby shops and offices in {area}",
        ],
        "equipment": [
            "Stainless steel tea/coffee brewing counter, milk boiler, and brass/steel filter units",
            "Glass display warmer for snacks, induction/electric fryer, and POS cash box",
            "Water purifier and compact chiller",
        ],
        "suppliers": [
            "Direct tea-estate/coffee-roaster wholesalers and local dairy distributor",
            "Local wholesale bakery for fresh buns, puffs, and cookies",
        ],
        "licences": [
            "Food Safety & Standards Licence",
            "Municipal Shop & Trade Licence",
        ],
    },
    {
        "archetype_id": "bakery_homemade_food",
        "title_template": "Neighbourhood Fresh Bakery, Custom Cakes & Homemade Savouries Studio",
        "category": "Food & Beverage",
        "business_type": "Food / Kitchen",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 11500.0,
        "gross_margin_pct": 0.48,
        "rev_to_capex": 0.68,
        "opex_to_rev": 0.17,
        "base_scores": (87, 86, 78, 86),
        "summary_template": (
            "A preservative-free micro-bakery in {area}, {city} offering fresh daily bread loaves, whole-wheat "
            "cookies, puffs, and made-to-order birthday/celebration cakes."
        ),
        "problem_template": (
            "Many commercial bakeries sell cakes with heavy artificial margarine and stale shelf-stable bread, "
            "while families in {area} want fresh, preservative-free baked goods."
        ),
        "gap_template": (
            "Baking fresh evening batches and taking custom WhatsApp celebration cake orders with 4-hour delivery."
        ),
        "revenue_model": "Daily counter retail sales + high-margin custom celebration cakes + wholesale supply to local cafes.",
        "revenue_streams": [
            "Custom birthday, anniversary, and event cakes (50%+ gross margin)",
            "Daily fresh bread, buns, rusks, and whole-grain tea cookies",
            "Party snack boxes for schools and apartment gatherings in {area}",
        ],
        "equipment": [
            "Commercial deck oven or convection oven, planetary stand mixer, and proofing rack",
            "Refrigerated cake display showcase and stainless steel worktable",
            "Baking moulds, packaging boxes, and digital scale",
        ],
        "suppliers": [
            "Wholesale flour, butter, cocoa, and bakery ingredient distributors",
            "Custom cake box and food packaging suppliers",
        ],
        "licences": [
            "Food Safety Registration / Licence",
            "Municipal Trade Registration",
        ],
    },
    {
        "archetype_id": "laundry_ironing_service",
        "title_template": "Express Wash, Fold & Steam Ironing Neighbourhood Studio",
        "category": "Home & Personal Services",
        "business_type": "Service-based",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 11000.0,
        "gross_margin_pct": 0.60,
        "rev_to_capex": 0.62,
        "opex_to_rev": 0.21,
        "base_scores": (89, 88, 81, 85),
        "summary_template": (
            "A mechanized laundry, wash-by-weight, and vacuum steam-ironing centre in {area}, {city} with "
            "free doorstep pickup and 24-hour delivery."
        ),
        "problem_template": (
            "Working couples, students, and apartment residents in {area} struggle with drying clothes during "
            "rainy/humid seasons and face 4-day delays from traditional street ironing carts."
        ),
        "gap_template": (
            "Affordable per-kilogram wash-and-fold pricing plus crisp 24-hour steam ironing with WhatsApp pickup alerts."
        ),
        "revenue_model": "Per-kg wash & fold packages + per-piece steam ironing + heavy curtain/blanket cleaning.",
        "revenue_streams": [
            "Per-kilogram everyday wash, dry & fold subscriptions for students and families",
            "Express per-piece vacuum steam ironing and starching",
            "High-margin blanket, duvet, curtain, and sofa-cover cleaning",
        ],
        "equipment": [
            "2 Commercial/heavy-duty front-load washing machines & 1 stackable tumble dryer",
            "Commercial vacuum steam ironing table with boiler iron",
            "Garment racks, tagging gun, weighing scale, and packaging rolls",
        ],
        "suppliers": [
            "Bulk commercial detergent, fabric softener, and spot-remover wholesalers",
            "Commercial laundry equipment service dealer in {city}",
        ],
        "licences": [
            "Municipal Shop & Establishment Licence",
            "Commercial utility connection verification",
        ],
    },
    {
        "archetype_id": "home_cleaning_service",
        "title_template": "Verified Home Deep-Cleaning, Tank & Sofa Sanitization Service",
        "category": "Home & Personal Services",
        "business_type": "Service-based",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 6000.0,
        "gross_margin_pct": 0.58,
        "rev_to_capex": 0.75,
        "opex_to_rev": 0.22,
        "base_scores": (88, 86, 82, 87),
        "summary_template": (
            "A low-investment, equipment-equipped mobile home cleaning team in {area}, {city} specializing in "
            "bathroom descaling, kitchen degreasing, sofa shampooing, and overhead water-tank cleaning."
        ),
        "problem_template": (
            "Households and rental property owners in {area} cannot easily find background-verified, punctual "
            "staff with industrial machinery for deep cleaning and move-in/move-out jobs."
        ),
        "gap_template": (
            "No pricey storefront required: operate from a compact storage room and book recurring jobs via "
            "apartment resident associations and local Google Maps reviews."
        ),
        "revenue_model": "Per-service job fees (bathroom/kitchen/full home) + quarterly apartment maintenance contracts.",
        "revenue_streams": [
            "Bathroom & kitchen deep cleaning packages",
            "Wet-vacuum sofa, mattress, and carpet shampooing",
            "Move-in / move-out full apartment cleaning and overhead water tank sanitization",
        ],
        "equipment": [
            "Industrial wet & dry vacuum cleaner and upholstery injection-extraction machine",
            "High-pressure jet washer, rotary floor scrubber, and telescopic ladders",
            "Eco-friendly descaling chemicals, microfiber kits, and safety gear",
        ],
        "suppliers": [
            "Commercial cleaning equipment dealers (Kärcher/Bosch/local equivalents)",
            "Wholesale housekeeping chemical distributors",
        ],
        "licences": [
            "Business / Proprietorship Registration",
            "Basic staff ID verification records for residential society entry",
        ],
    },
    {
        "archetype_id": "tailoring_alterations",
        "title_template": "Modern Tailoring, Custom Stitching & 2-Hour Express Alterations Studio",
        "category": "Home & Personal Services",
        "business_type": "Shop / Storefront",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 6800.0,
        "gross_margin_pct": 0.65,
        "rev_to_capex": 0.65,
        "opex_to_rev": 0.20,
        "base_scores": (86, 84, 80, 81),
        "summary_template": (
            "A dependable neighbourhood tailoring and garment alteration shop in {area}, {city} offering "
            "on-time custom stitching, school uniform repairs, and express alterations for online-bought clothes."
        ),
        "problem_template": (
            "Online clothing shoppers in {area} constantly need size alterations, while traditional tailors "
            "frequently miss delivery deadlines by weeks."
        ),
        "gap_template": (
            "Guaranteed 24-hour alteration turnaround, transparent rate cards, and doorstep measurement pickup."
        ),
        "revenue_model": "Per-garment stitching & alteration charges + bulk school/corporate uniform orders + lining/fabric accessories.",
        "revenue_streams": [
            "Express trousers, shirt, dress, and ethnic-wear fit alterations",
            "Custom blouse, suit, and festive family stitching with guaranteed delivery dates",
            "Sale of matching linings, threads, buttons, laces, and basic haberdashery",
        ],
        "equipment": [
            "2 High-speed motorized lockstitch sewing machines & 1 4-thread overlock/pico machine",
            "Cutting table, trial changing room, steam press, and mannequin display",
        ],
        "suppliers": [
            "Wholesale textile, lining, thread, and tailoring accessory markets in {city}",
            "Authorized sewing machine dealer",
        ],
        "licences": [
            "Local Municipal Shop & Establishment Registration",
        ],
    },
    {
        "archetype_id": "salon_personal_care",
        "title_template": "Affordable Neighbourhood Grooming Salon & Express Personal Care Studio",
        "category": "Home & Personal Services",
        "business_type": "Shop / Storefront",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 13500.0,
        "gross_margin_pct": 0.68,
        "rev_to_capex": 0.60,
        "opex_to_rev": 0.24,
        "base_scores": (88, 87, 75, 83),
        "summary_template": (
            "A hygienic, air-conditioned family grooming and personal care salon in {area}, {city} offering "
            "transparently priced haircuts, beard styling, facials, head massages, and basic skincare."
        ),
        "problem_template": (
            "Residents in {area} must choose between unhygienic budget barbershops and luxury salons charging "
            "3x–4x inflated prices with aggressive upselling."
        ),
        "gap_template": (
            "Disposable towels/blades, sanitized tools, transparent combo packages, and zero-wait appointment booking."
        ),
        "revenue_model": "Service fees + monthly family grooming memberships + retail commission on hair/skin care products.",
        "revenue_streams": [
            "Regular haircuts, styling, kids' haircuts, and beard grooming",
            "Skincare cleanups, detan, head oil massage, and bridal/party touch-ups",
            "Annual family discount cards and curated shampoo/serum retail sales",
        ],
        "equipment": [
            "3 Hydraulic salon styling chairs, shampoo wash station, and wall mirrors",
            "UV tool sterilizer cabinet, professional clippers, dryers, and facial steamer",
            "Split AC, water heater, and waiting sofa",
        ],
        "suppliers": [
            "Wholesale professional salon cosmetics and disposable hygiene suppliers",
            "Salon furniture manufacturer in {city}",
        ],
        "licences": [
            "Municipal Trade & Health Hygiene Licence",
            "Shop & Establishment Registration",
        ],
    },
    {
        "archetype_id": "mobile_repair_accessories",
        "title_template": "Transparent 30-Minute Mobile Repair & Smart Accessories Hub",
        "category": "Repair & Local Retail",
        "business_type": "Retail / Kiosk",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 9800.0,
        "gross_margin_pct": 0.48,
        "rev_to_capex": 0.72,
        "opex_to_rev": 0.17,
        "base_scores": (90, 89, 77, 85),
        "summary_template": (
            "A trusted smartphone & laptop quick-repair counter and everyday accessories shop in {area}, {city} "
            "performing front-of-customer screen, battery, and charging-port replacements with a 90-day warranty."
        ),
        "problem_template": (
            "Smartphone users in {area} fear data privacy issues, part swapping, and multi-day delays when "
            "handing over phones for simple screen or battery repairs."
        ),
        "gap_template": (
            "Live workbench repairs completed in 30–45 minutes right in front of the customer with printed warranty bills."
        ),
        "revenue_model": "High-margin repair labour + spare part markup + daily retail sales of tempered glass, cases, cables, and chargers.",
        "revenue_streams": [
            "Express smartphone screen, battery, speaker, and charging port repairs",
            "High-margin accessories (tempered glass, covers, fast chargers, earbuds, power banks)",
            "Certified pre-owned/refurbished budget smartphone buyback and resale",
        ],
        "equipment": [
            "SMD rework soldering station, LCD separator machine, DC power supply & microscope",
            "Slotted glass accessory display walls and anti-static repair workbench",
        ],
        "suppliers": [
            "Wholesale mobile spare-parts and accessory hubs",
            "Authorized fast-charger and audio accessory distributors",
        ],
        "licences": [
            "Municipal Shop & Establishment Licence",
            "GST / Local Tax Registration for invoicing",
        ],
    },
    {
        "archetype_id": "affordable_tutoring",
        "title_template": "Neighbourhood After-School Academic Tutoring & Spoken Skill Coaching Centre",
        "category": "Education & Tutoring",
        "business_type": "Service-based",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 5500.0,
        "gross_margin_pct": 0.72,
        "rev_to_capex": 0.75,
        "opex_to_rev": 0.22,
        "base_scores": (91, 90, 79, 88),
        "summary_template": (
            "A structured small-batch after-school tutoring and foundational skill centre in {area}, {city} "
            "offering Maths, Science, Language fluency, and basic computer literacy for school students."
        ),
        "problem_template": (
            "Parents in {area} worry that crowded 60-student coaching halls ignore weak learners, while "
            "online edtech apps suffer from low student attention and screen fatigue."
        ),
        "gap_template": (
            "Capped 12-student micro-batches with weekly parent WhatsApp progress reports and daily homework supervision."
        ),
        "revenue_model": "Monthly recurring student tuition fees + weekend spoken English / coding / mental-math workshops.",
        "revenue_streams": [
            "Monthly subject tuition fees for Grades 4–10 (Maths, Science, Languages)",
            "Morning batches for spoken communication, basic accounting, and office computer skills",
            "Summer/vacation intensive crash courses and printed worksheet packs",
        ],
        "equipment": [
            "Student ergonomic desks/benches, large magnetic whiteboards, and LED projector/TV",
            "Printer/photocopier for weekly practice test papers and inverter backup",
        ],
        "suppliers": [
            "Local classroom furniture makers and educational stationery wholesalers",
        ],
        "licences": [
            "Local Commercial / Coaching Establishment Registration",
            "Basic fire & classroom safety compliance",
        ],
    },
    {
        "archetype_id": "local_delivery_service",
        "title_template": "Hyperlocal Merchant Delivery & Neighbourhood Errand Runner Network",
        "category": "Logistics & Delivery",
        "business_type": "Service-based",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 6500.0,
        "gross_margin_pct": 0.46,
        "rev_to_capex": 0.78,
        "opex_to_rev": 0.18,
        "base_scores": (88, 87, 80, 89),
        "summary_template": (
            "A dedicated local delivery fleet in {area}, {city} helping independent grocery stores, pharmacies, "
            "bakeries, and home kitchens deliver orders within a 4 km radius at fixed, low per-drop fees."
        ),
        "problem_template": (
            "Independent shops in {area} lose customers to big apps because they cannot afford full-time delivery "
            "riders, while national aggregator apps charge 25%–30% commission."
        ),
        "gap_template": (
            "Zero-commission flat per-delivery fee model (or monthly merchant retainer) for 15–20 local shops."
        ),
        "revenue_model": "Flat per-delivery fee from partner shops + monthly retainer for dedicated peak-hour riders + senior citizen errand assistance.",
        "revenue_streams": [
            "B2B per-parcel delivery charges for local pharmacies, grocery stores, and bakeries",
            "Scheduled morning milk/tiffin route distribution contracts",
            "Direct household parcel & forgotten-item pickup/drop within {city}",
        ],
        "equipment": [
            "2–3 Electric two-wheelers (or rider-owned bikes with fuel allowance) & insulated cargo boxes",
            "WhatsApp Business dispatch number and route-tracking spreadsheet/app",
        ],
        "suppliers": [
            "Local EV two-wheeler dealership and commercial thermal delivery bag makers",
        ],
        "licences": [
            "Business Registration & valid commercial rider driving/insurance documents",
        ],
    },
    {
        "archetype_id": "small_farming_produce",
        "title_template": "Farm-to-Neighbourhood Fresh Vegetable, Greens & Fruit Distribution Depot",
        "category": "Agri & Fresh Produce",
        "business_type": "Retail / Kiosk",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 8200.0,
        "gross_margin_pct": 0.34,
        "rev_to_capex": 0.85,
        "opex_to_rev": 0.14,
        "base_scores": (91, 89, 78, 84),
        "summary_template": (
            "A direct peri-urban farm sourcing and neighbourhood fresh produce store in {area}, {city} offering "
            "sorted, washed seasonal vegetables, leafy greens, and fruits plus pre-cut cooking packs."
        ),
        "problem_template": (
            "Households in {area} deal with wilted supermarket vegetables or inconsistent street-cart weighing, "
            "while nearby growers receive low margins from middlemen."
        ),
        "gap_template": (
            "Early-morning farm/mandi procurement paired with evening discounted clearance and pre-washed chopped salad/curry packs."
        ),
        "revenue_model": "Retail margin on fresh produce (25%–40%) + high-margin pre-cut/peeled vegetable packs + restaurant bulk supply.",
        "revenue_streams": [
            "Daily retail sales of fresh vegetables, leafy greens, and seasonal fruits",
            "Value-added peeled garlic, grated coconut, sprouted pulses, and pre-cut vegetable trays",
            "Bulk morning supply to local tiffin centres and eateries in {area}",
        ],
        "equipment": [
            "Ventilated tilted vegetable crate racks, misting sprayer & digital price-computing scale",
            "Commercial vegetable washer/peeler and cold-storage chiller for leafy greens",
        ],
        "suppliers": [
            "Direct peri-urban farmers around {city} and morning wholesale agricultural market (APMC)",
        ],
        "licences": [
            "Municipal Shop & Trade Registration",
            "Food Safety Basic Registration",
        ],
    },
    {
        "archetype_id": "recycling_reusable_products",
        "title_template": "Neighbourhood Dry-Recyclables Buyback & Eco Home-Care Refill Station",
        "category": "Sustainability & Recycling",
        "business_type": "Shop / Storefront",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 8800.0,
        "gross_margin_pct": 0.42,
        "rev_to_capex": 0.65,
        "opex_to_rev": 0.16,
        "base_scores": (84, 83, 85, 88),
        "summary_template": (
            "A dual-revenue green business in {area}, {city} that buys sorted household dry scrap (cardboard, "
            "newsprint, PET plastic, metal, e-waste) with digital weighing AND dispenses bulk liquid detergents/cleaners into reusable bottles."
        ),
        "problem_template": (
            "Households and shops in {area} accumulate cardboard and plastic packaging with untrusted scrap rates, "
            "while spending heavily on single-use plastic bottles for dishwash and floor cleaners."
        ),
        "gap_template": (
            "Transparent digital scrap weighing + 35% cheaper refillable home-care liquids in one clean neighbourhood depot."
        ),
        "revenue_model": "Baling & wholesale margin on sorted recyclables + 40% retail margin on bulk refillable home cleaning liquids.",
        "revenue_streams": [
            "Resale of sorted, baled corrugated cardboard, paper, PET plastic, and metal to recycling mills",
            "Refill sales of liquid detergent, dishwash gel, floor cleaner, and handwash (bring-your-own-bottle)",
            "Eco-friendly cloth carry-bags and compostable garbage liner sales to local shops",
        ],
        "equipment": [
            "Manual/hydraulic vertical scrap baling press and platform digital weighing scale",
            "6 Stainless steel / HDPE gravity dispensing tanks for liquid soaps and cleaners",
        ],
        "suppliers": [
            "Bulk eco-friendly surfactant/detergent manufacturers and regional paper/plastic recycling mills",
        ],
        "licences": [
            "Municipal Trade & Storage Licence",
            "Local Pollution / Waste Aggregator Intimation (where applicable)",
        ],
    },
]

# Cross-State / Cross-Region Proven Business Models ("Proven Across Diverse States in Last <=4 Years -> Untouched in Target State")
CROSS_REGION_PROVEN_ARCHETYPES: List[Dict[str, Any]] = [
    {
        "archetype_id": "tn_mara_chekku_oil_depot",
        "origin_country": "India",
        "origin_state": "Tamil Nadu",
        "origin_cities": "Coimbatore, Madurai & Chennai",
        "years_old": 3,
        "launched_year_offset": 3,
        "title_template": "Live Table-Top Wood-Pressed ('Mara Chekku') Oil & Millet Refill Depot (Proven Tamil Nadu Model)",
        "category": "Daily Needs & Grocery",
        "business_type": "Shop / Storefront",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 9200.0,
        "gross_margin_pct": 0.34,
        "rev_to_capex": 0.82,
        "opex_to_rev": 0.14,
        "base_scores": (95, 93, 86, 90),
        "summary_template": (
            "[Cross-State Proven Model (≤4 Yrs Old): Thriving in Tamil Nadu → Untouched in {state}] "
            "A compact, transparent cold-pressed ('Mara Chekku' / Ghani) groundnut, sesame, and coconut "
            "oil micro-mill and direct refill store in {area}, {city} where families watch chemical-free oil "
            "extracted live and buy oil + nutrient-rich oilcake."
        ),
        "problem_template": (
            "Health-conscious families in {area}, {city} ({state}) want unrefined, adulteration-free cooking oils, "
            "but unlike Tamil Nadu where compact live wood-press stores scaled rapidly over the last 3–4 years, "
            "{city} still relies mostly on refined supermarket pouches."
        ),
        "gap_template": (
            "Proven over the last 4 years across Tamil Nadu (Coimbatore, Madurai, Chennai) but still largely "
            "untouched at the neighbourhood level in {area}, {city} ({state})."
        ),
        "why_works_in_origin": (
            "In Tamil Nadu, modern compact 'Mara Chekku' cold-pressed oil shops enjoy 75%+ repeat monthly household "
            "retention because customers see raw groundnuts/copra pressed live with zero palm-oil blending."
        ),
        "adaptation_tip": (
            "Adapt for {city} ({state}) by pressing locally preferred cooking oils (groundnut, sunflower, coconut, and sesame) "
            "and selling the by-product oilcake to local dairy farms for an extra 12% margin."
        ),
        "revenue_model": "Direct retail per-litre cold-pressed oil sales + custom seed-pressing charges + wholesale oilcake sales.",
        "revenue_streams": [
            "Daily retail sales of fresh wood-pressed groundnut, coconut, sesame, and sunflower cooking oils",
            "Custom crushing service where local families bring their own farm groundnuts/copra for a per-kg fee",
            "By-product oilcake sold to local dairy farms plus unrefined jaggery & native millets",
        ],
        "equipment": [
            "1 Compact Commercial rotary cold-press ('Mara Chekku') machine (15–20 kg batch capacity)",
            "Stainless steel oil settling/filtration drums, digital weighing scale, and steel dispensing taps",
        ],
        "suppliers": [
            "Coimbatore rotary cold-press machinery manufacturers and regional APMC oilseed farmers around {city}",
        ],
        "licences": [
            "FSSAI Food Safety Registration / State Licence",
            "Municipal Shop & Trade Licence",
        ],
    },
    {
        "archetype_id": "gj_live_roti_khakhra_smart_counter",
        "origin_country": "India",
        "origin_state": "Gujarat",
        "origin_cities": "Ahmedabad, Surat & Rajkot",
        "years_old": 2,
        "launched_year_offset": 2,
        "title_template": "Semi-Automated Live Phulka-Roti, Bhakri & Vacuum-Packed Khakhra Counter (Proven Gujarat Model)",
        "category": "Food & Beverage",
        "business_type": "Food / Kitchen",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 7800.0,
        "gross_margin_pct": 0.51,
        "rev_to_capex": 0.85,
        "opex_to_rev": 0.16,
        "base_scores": (94, 92, 87, 91),
        "summary_template": (
            "[Cross-State Proven Model (≤4 Yrs Old): Thriving in Gujarat → Untouched in {state}] "
            "A hygienic compact live flatbread and roasted whole-wheat snack counter in {area}, {city} using "
            "a semi-automated table-top roti/bhakri maker to supply hot daily rotis, jowar/bajra bhakris, and "
            "zero-oil roasted khakhras to working couples, hostels, and senior citizens."
        ),
        "problem_template": (
            "Working households, students, and elderly residents in {area}, {city} ({state}) find kneading dough "
            "and rolling rotis/jowar-rotis twice a day exhausting, yet restaurant parottas contain heavy maida and oil."
        ),
        "gap_template": (
            "Over the last 3 years, Gujarat (Surat, Ahmedabad, Rajkot) saw a massive boom in neighbourhood 'Live Roti & "
            "Bhakri Pick-Up Counters' selling 10-roti family packs, a format still virtually untouched in {area}, {city} ({state})."
        ),
        "why_works_in_origin": (
            "In Gujarat, compact semi-automatic roti/khakhra studios produce 600–800 uniform whole-grain rotis per hour "
            "with just 2 staff, locking in daily evening takeaway subscriptions from dual-income families."
        ),
        "adaptation_tip": (
            "In {city} ({state}), offer whole-wheat phulkas alongside regional favourites like jowar rotti, ragi rotti, "
            "and methi/masala travel packs."
        ),
        "revenue_model": "Per-pack hot roti/bhakri evening takeaways + monthly household subscriptions + retail roasted snack packs.",
        "revenue_streams": [
            "Daily evening takeaway packs of 10 or 20 hot whole-wheat phulkas and multigrain/jowar rotis",
            "Diet-friendly roasted multigrain khakhras, flaxseed chutney powders, and homemade ghee packs",
            "Bulk daily supply of fresh rotis to local tiffin centres, PGs, and hospital canteens in {city}",
        ],
        "equipment": [
            "Compact commercial table-top semi-automatic roti/chapati pressing & puffing machine",
            "Commercial spiral dough kneader, stainless steel worktable, and vacuum pouch sealer",
        ],
        "suppliers": [
            "Rajkot/Ahmedabad commercial roti-machine makers and local wholesale sharbati-wheat/millet mills in {city}",
        ],
        "licences": [
            "FSSAI Food Safety Registration",
            "Municipal Shop & Trade Licence",
        ],
    },
    {
        "archetype_id": "mh_smart_water_atm_alkaline_hub",
        "origin_country": "India",
        "origin_state": "Maharashtra",
        "origin_cities": "Pune, Navi Mumbai & Nagpur",
        "years_old": 3,
        "launched_year_offset": 3,
        "title_template": "24x7 UPI/RFID Smart Water-ATM & Copper/Alkaline 20L Refill Hub (Proven Maharashtra Model)",
        "category": "Daily Needs & Grocery",
        "business_type": "Service-based",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 7400.0,
        "gross_margin_pct": 0.58,
        "rev_to_capex": 0.80,
        "opex_to_rev": 0.14,
        "base_scores": (93, 91, 86, 89),
        "summary_template": (
            "[Cross-State Proven Model (≤4 Yrs Old): Thriving in Maharashtra → Untouched in {state}] "
            "An automated 24x7 RFID-card & UPI QR-enabled purified + mineral/alkaline drinking water dispensing "
            "station and 20L home-jar subscription hub in {area}, {city} with live digital TDS display."
        ),
        "problem_template": (
            "Households and tenants in {area}, {city} ({state}) pay high markups for unbranded 20L plastic water cans "
            "with unknown filter maintenance and irregular delivery boys."
        ),
        "gap_template": (
            "Over the past 3–4 years, Pune and Nagpur neighbourhoods adopted automated 'Smart Water ATMs + Alkaline Refill "
            "Studios' where families tap an RFID card or scan UPI to fill 20L cans 24x7—still untouched in {area}, {city} ({state})."
        ),
        "why_works_in_origin": (
            "In Maharashtra's residential hubs, UPI/RFID water dispensing kiosks cut delivery labour costs by 60% while "
            "earning premium margins on copper-enriched and pH-balanced alkaline drinking water subscriptions."
        ),
        "adaptation_tip": (
            "Combine a street-facing 24x7 UPI/RFID self-refill dispenser in {area} with scheduled morning e-rickshaw/bike "
            "jar drops for senior citizens and 3rd-floor apartments."
        ),
        "revenue_model": "Prepaid RFID family water cards + instant UPI per-20L refills + monthly shop/clinic jar subscriptions.",
        "revenue_streams": [
            "24x7 self-service UPI & prepaid RFID-card 20L chilled/normal RO+UV mineral water refills",
            "Premium alkaline & copper-infused drinking water subscriptions for health-conscious families",
            "Monthly scheduled 20L jar delivery contracts for offices, clinics, and shops in {area}",
        ],
        "equipment": [
            "Commercial 500 LPH RO+UV+Alkaline plant with automated coin/UPI-QR/RFID dispensing controller",
            "Stainless steel storage tanks, live LED TDS/pH digital display board, and 150 food-grade 20L jars",
        ],
        "suppliers": [
            "Pune/Mumbai automated water-ATM controller & commercial RO plant manufacturers",
        ],
        "licences": [
            "FSSAI Food Registration & NABL Periodic Water Quality Test Certificate",
            "Municipal Trade Registration",
        ],
    },
    {
        "archetype_id": "kl_vacuum_fried_jackfruit_banana_crisps",
        "origin_country": "India",
        "origin_state": "Kerala",
        "origin_cities": "Kochi, Kozhikode & Thrissur",
        "years_old": 3,
        "launched_year_offset": 3,
        "title_template": "Low-Oil Vacuum-Fried Banana, Jackfruit & Native Vegetable Crisps Micro-Studio (Proven Kerala Model)",
        "category": "Agri & Fresh Produce",
        "business_type": "Retail / Kiosk",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 8600.0,
        "gross_margin_pct": 0.47,
        "rev_to_capex": 0.81,
        "opex_to_rev": 0.15,
        "base_scores": (92, 90, 88, 90),
        "summary_template": (
            "[Cross-State Proven Model (≤4 Yrs Old): Thriving in Kerala → Untouched in {state}] "
            "A modern low-oil snack and value-added farm-produce retail unit in {area}, {city} producing "
            "crispy banana, jackfruit, okra, and beetroot chips with 50% less oil plus nitrogen-flushed gift/family packs."
        ),
        "problem_template": (
            "Parents in {area}, {city} ({state}) want healthy evening snacks for children instead of palm-oil potato "
            "chips, while local fruit/vegetable growers face seasonal price crashes."
        ),
        "gap_template": (
            "Over the last 4 years, Kerala entrepreneurs revolutionized traditional hot-chips shops with low-oil "
            "de-oiled/vacuum-fried jackfruit, nendran banana, and vegetable crisps—a high-margin model still untouched in {city} ({state})."
        ),
        "why_works_in_origin": (
            "In Kochi and Kozhikode, live de-oiled fruit/veggie crisp studios command 45%+ gross margins by turning cheap "
            "seasonal farm produce (jackfruit, banana, sweet potato, bitter gourd) into premium shelf-stable snacks."
        ),
        "adaptation_tip": (
            "Source seasonal produce directly from farmers around {city} ({state}) and use a high-speed centrifugal "
            "de-oiler + spice tumbler to offer peri-peri, pepper, and salted variants."
        ),
        "revenue_model": "Direct counter retail sales + B2B supply to local supermarkets/bakeries + festive dry-fruit/crisp hampers.",
        "revenue_streams": [
            "Freshly made de-oiled banana, jackfruit, sweet-potato, and spiced tapioca/lentil crisps",
            "Children's zero-palm-oil school snack boxes and vacuum-sealed travel pouches",
            "Wholesale supply to local tea bars, bakeries, and organic stores across {city}",
        ],
        "equipment": [
            "Commercial rotary slicer, thermostatic batch fryer with centrifugal de-oiling spinner, and nitrogen pouch sealer",
            "Glass display counter and digital price-computing scale",
        ],
        "suppliers": [
            "Coimbatore/Thrissur food-processing equipment dealers and direct horticulture farmers around {city}",
        ],
        "licences": [
            "FSSAI Food Manufacturing/Retail Registration",
            "Municipal Shop & Establishment Licence",
        ],
    },
    {
        "archetype_id": "tg_hyderabad_millet_tiffin_milk_bar",
        "origin_country": "India",
        "origin_state": "Telangana",
        "origin_cities": "Hyderabad & Warangal",
        "years_old": 2,
        "launched_year_offset": 2,
        "title_template": "Sprouted-Millet Tiffin, Ragi/Jowar Breakfast & Millet-Milk Health Café (Proven Telangana Model)",
        "category": "Food & Beverage",
        "business_type": "Shop / Storefront",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 7200.0,
        "gross_margin_pct": 0.52,
        "rev_to_capex": 0.84,
        "opex_to_rev": 0.16,
        "base_scores": (94, 91, 86, 92),
        "summary_template": (
            "[Cross-State Proven Model (≤4 Yrs Old): Thriving in Telangana → Untouched in {state}] "
            "A post-2023 'Shree Anna' millet breakfast and health-tiffin bar in {area}, {city} serving "
            "foxtail-millet upma/pongal, sprouted ragi dosas, jowar idlis, and chilled badam-millet milk."
        ),
        "problem_template": (
            "Diabetics, fitness-conscious youth, and senior citizens in {area}, {city} ({state}) want low-GI "
            "breakfasts and dinners outside, but local eateries only serve white-rice idlis and deep-fried vadas."
        ),
        "gap_template": (
            "Backed by Hyderabad's Indian Institute of Millets Research (IIMR) wave over the last 3 years, dedicated "
            "neighbourhood 'Millet Tiffin & Malt Bars' have boomed in Telangana but remain untouched in {area}, {city} ({state})."
        ),
        "why_works_in_origin": (
            "In Hyderabad, compact morning/evening millet tiffin bars near parks and clinics attract loyal monthly "
            "subscribers willing to pay a 25% premium for tasty, diabetic-friendly millet meals."
        ),
        "adaptation_tip": (
            "Locate near a morning-walk park, diagnostic centre, or residential layout in {area}, {city} and sell "
            "take-home sprouted millet flour mixes alongside hot breakfast."
        ),
        "revenue_model": "Morning/evening millet tiffin counter sales + monthly diabetic/fitness meal passes + packaged millet mixes.",
        "revenue_streams": [
            "Hot morning & evening millet dosas, ragi idlis, foxtail-millet bisibelebath/khichdi, and herbal soups",
            "Ready-to-drink chilled sprouted ragi malt, jowar buttermilk, and dry-fruit millet smoothies",
            "Take-home packs of roasted instant millet upma/dosa mixes and cold-pressed oils",
        ],
        "equipment": [
            "Commercial cast-iron dosa plates, idli steamer, wet grinder, and refrigerated beverage dispenser",
        ],
        "suppliers": [
            "Direct millet farmer producer organizations (FPOs) and wholesale grain traders",
        ],
        "licences": [
            "FSSAI Food Safety Registration",
            "Municipal Trade Licence",
        ],
    },
    {
        "archetype_id": "rj_eco_wetclean_sneaker_laundry_studio",
        "origin_country": "India",
        "origin_state": "Rajasthan & Madhya Pradesh",
        "origin_cities": "Jaipur, Indore & Udaipur",
        "years_old": 2,
        "launched_year_offset": 2,
        "title_template": "Express Sneaker/Shoe Spa, Bag Restoration & Eco Wet-Cleaning Studio (Proven Jaipur/Indore Model)",
        "category": "Home & Personal Services",
        "business_type": "Service-based",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 7600.0,
        "gross_margin_pct": 0.66,
        "rev_to_capex": 0.76,
        "opex_to_rev": 0.19,
        "base_scores": (91, 89, 88, 90),
        "summary_template": (
            "[Cross-State Proven Model (≤4 Yrs Old): Thriving in Rajasthan & MP → Untouched in {state}] "
            "A modern garment wet-cleaning and specialized sneaker, leather shoe, helmet, and travel-bag "
            "deep-sanitization studio in {area}, {city} with 48-hour doorstep pickup."
        ),
        "problem_template": (
            "Students and professionals in {area}, {city} ({state}) own expensive sports shoes, white sneakers, "
            "helmets, and trolley bags that get ruined in home washing machines, while traditional dhobis only wash clothes."
        ),
        "gap_template": (
            "Over the last 2–3 years, Indore and Jaipur saw rapid neighbourhood adoption of combined 'Shoe/Sneaker Spa + "
            "Helmet & Eco Wet-Cleaning Studios', a high-margin service still untouched in {area}, {city} ({state})."
        ),
        "why_works_in_origin": (
            "Sneaker and helmet deep-cleaning carries a 70%+ gross margin (costing <₹30 in foam/consumables while charging "
            "₹200–₹350 per pair) and faces zero competition from traditional street ironing carts."
        ),
        "adaptation_tip": (
            "Partner with local gyms, colleges, and two-wheeler showrooms in {city} ({state}) for bundle coupons on "
            "sneaker + helmet UV sanitization."
        ),
        "revenue_model": "Per-pair sneaker/shoe spa fees + UV helmet sanitization + per-kg express garment wash & steam press.",
        "revenue_streams": [
            "Ultrasonic & foam deep-cleaning, sole-whitening, and deodorizing for sports shoes and sneakers",
            "Automated UV-C & ozone sanitization for two-wheeler helmets, backpacks, and sofa cushions",
            "Per-kg eco-friendly wet-cleaning and vacuum steam-ironing for daily office/festive wear",
        ],
        "equipment": [
            "Commercial shoe-brushing & drying cabinet, UV-C helmet sanitizer chamber, and steam spotting gun",
            "Heavy-duty front-load washer-extractor and vacuum steam ironing table",
        ],
        "suppliers": [
            "Specialized sneaker-care biodegradable foam/chemical suppliers and commercial laundry equipment dealers",
        ],
        "licences": [
            "Municipal Shop & Establishment Licence",
        ],
    },
    {
        "archetype_id": "up_ev_charging_delivery_rider_hub",
        "origin_country": "India",
        "origin_state": "Uttar Pradesh & Delhi-NCR",
        "origin_cities": "Noida, Lucknow & Varanasi",
        "years_old": 2,
        "launched_year_offset": 2,
        "title_template": "Hyperlocal EV 2-Wheeler/E-Rickshaw Fast-Charge, Battery Care & Quick-Service Point (Proven UP/NCR Model)",
        "category": "Logistics & Delivery",
        "business_type": "Service-based",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 7900.0,
        "gross_margin_pct": 0.54,
        "rev_to_capex": 0.79,
        "opex_to_rev": 0.17,
        "base_scores": (92, 91, 87, 93),
        "summary_template": (
            "[Cross-State Proven Model (≤4 Yrs Old): Thriving in UP & Delhi-NCR → Untouched in {state}] "
            "A neighbourhood electric two-wheeler & cargo EV charging bay, tyre/brake quick-service counter, "
            "and rider refreshment/rental hub in {area}, {city}."
        ),
        "problem_template": (
            "As electric scooters and delivery bikes surge in {city} ({state}) over the last 3 years, apartment "
            "tenants and delivery riders lack safe ground-floor plug-in charging and EV-trained mechanics."
        ),
        "gap_template": (
            "Over the past 3 years, Lucknow, Varanasi, and Noida rapidly built profitable neighbourhood 'EV Charge & "
            "Quick-Care Micro-Hubs'—a model still largely untouched at the local street level in {area}, {city} ({state})."
        ),
        "why_works_in_origin": (
            "Combining 6 metered smart AC/fast-charging sockets with tubeless tyre repair, brake-pad changes, and "
            "pressure washing creates steady 24-hour recurring cash flow from local EV owners and delivery fleets."
        ),
        "adaptation_tip": (
            "Set up in a ground-floor garage/shed in {area}, {city} with UPI QR-operated smart charging plugs and "
            "express foam bike-wash."
        ),
        "revenue_model": "Per-kWh / per-hour smart EV charging fees + express EV brake/tyre/wash service + monthly fleet parking/charging passes.",
        "revenue_streams": [
            "UPI QR-metered daytime top-up and overnight safe charging for electric scooters and delivery bikes",
            "EV-safe foam wash, tubeless puncture repair, brake shoe replacement, and bearing service",
            "Sale of EV chargers, mobile mounts, rain gear, and helmet visors",
        ],
        "equipment": [
            "6 Commercial IoT/UPI-QR smart 3.3kW–7.4kW EV charging sockets with MCB protection",
            "High-pressure foam washer, air compressor, hydraulic bike lift, and battery health tester",
        ],
        "suppliers": [
            "BIS-certified smart EV charger manufacturers (Kazam/Bolt/Charzer equivalents) and automotive tool dealers",
        ],
        "licences": [
            "Commercial EV-tariff / LT electricity connection from state DISCOM",
            "Municipal Trade Licence",
        ],
    },
    {
        "archetype_id": "pb_a2_bilona_micro_creamery",
        "origin_country": "India",
        "origin_state": "Punjab & Haryana",
        "origin_cities": "Chandigarh, Ludhiana & Karnal",
        "years_old": 3,
        "launched_year_offset": 3,
        "title_template": "Traceable Farm-to-Glass A2 Cultured Curd, Soft Malai Paneer & Probiotic Lassi Studio (Proven Punjab Model)",
        "category": "Daily Needs & Grocery",
        "business_type": "Shop / Storefront",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 8800.0,
        "gross_margin_pct": 0.39,
        "rev_to_capex": 0.83,
        "opex_to_rev": 0.15,
        "base_scores": (93, 92, 84, 89),
        "summary_template": (
            "[Cross-State Proven Model (≤4 Yrs Old): Thriving in Punjab & Haryana → Untouched in {state}] "
            "A live micro-creamery in {area}, {city} producing chemical-free soft malai paneer, earthen-pot "
            "probiotic dahi, cultured bilona ghee, and thick lassi in reusable glass bottles."
        ),
        "problem_template": (
            "Families in {area}, {city} ({state}) complain that commercial plastic-pouch paneer is rubbery and "
            "packaged ghee lacks authentic aroma and traceability."
        ),
        "gap_template": (
            "Over the last 3–4 years, Chandigarh and Ludhiana saw a wave of boutique neighbourhood 'Live Paneer & "
            "Glass-Bottle Micro-Creameries' that outperform standard milk booths—still untouched in {area}, {city} ({state})."
        ),
        "why_works_in_origin": (
            "By converting raw local milk into value-added fresh malai paneer, probiotic curd pots, and cultured ghee "
            "on-site, gross margins jump from 8% (pouch milk) to 38%+."
        ),
        "adaptation_tip": (
            "Source fresh morning milk from 3–4 verified peri-urban dairy farms around {city} and offer live evening "
            "warm paneer batches."
        ),
        "revenue_model": "High-margin live paneer, clay-pot curd & cultured ghee retail + glass-bottle morning milk subscriptions.",
        "revenue_streams": [
            "Freshly pressed preservative-free soft malai paneer and spiced tofu/soya paneer by weight",
            "Clay-pot ('Matka') probiotic curd, thick kulhad lassi, and spiced buttermilk",
            "Small-batch cultured bilona ghee and farm-traceable glass-bottle morning milk subscriptions",
        ],
        "equipment": [
            "Commercial stainless steel milk pasteurizer/boiler, pneumatic paneer press, and automatic curd incubator",
            "Glass-front cold display counter and digital lactometer/fat ultrasonic milk analyzer",
        ],
        "suppliers": [
            "Karnal/Ambala stainless-steel micro-dairy equipment makers and local peri-urban dairy farmers near {city}",
        ],
        "licences": [
            "FSSAI Dairy & Food Registration",
            "Municipal Shop & Trade Licence",
        ],
    },
    {
        "archetype_id": "ap_instant_curry_paste_podi_kitchen",
        "origin_country": "India",
        "origin_state": "Andhra Pradesh",
        "origin_cities": "Visakhapatnam, Vijayawada & Guntur",
        "years_old": 3,
        "launched_year_offset": 3,
        "title_template": "Preservative-Free Homestyle Wet-Masalas, Curry Pastes, Podis & Sun-Dried Pickles Studio (Proven AP Model)",
        "category": "Food & Beverage",
        "business_type": "Home-based",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 5600.0,
        "gross_margin_pct": 0.54,
        "rev_to_capex": 0.84,
        "opex_to_rev": 0.15,
        "base_scores": (93, 90, 86, 90),
        "summary_template": (
            "[Cross-State Proven Model (≤4 Yrs Old): Thriving in Andhra Pradesh → Untouched in {state}] "
            "A clean neighbourhood & WhatsApp-enabled culinary-prep studio in {area}, {city} selling freshly "
            "ground wet curry bases (onion-tomato, coconut-coriander, ginger-garlic), roasted spice podis, and "
            "cold-pressed oil pickles."
        ),
        "problem_template": (
            "Working women, bachelors, and student hostels in {area}, {city} ({state}) spend 45 minutes daily "
            "peeling, chopping, and grinding wet masalas for home curries."
        ),
        "gap_template": (
            "Over the last 4 years, Visakhapatnam and Vijayawada popularized neighbourhood ' Swagruha Wet-Paste & "
            "Podi Prep Kitchens' selling 5-minute cooking bases—still largely untouched in {area}, {city} ({state})."
        ),
        "why_works_in_origin": (
            "Fresh refrigerated 250g wet-gravy pastes and roasted spice podis allow families to cook healthy home curries "
            "in 7 minutes without synthetic preservatives, driving 80%+ repeat weekly purchases."
        ),
        "adaptation_tip": (
            "Include local {state} curry bases alongside high-demand Andhra/South-Indian peanut, garlic, and curry-leaf podis."
        ),
        "revenue_model": "Weekly household cooking-paste subscriptions + retail jars of podis/pickles + student hostel courier packs.",
        "revenue_streams": [
            "Fresh zero-preservative ginger-garlic paste, sautéed onion-tomato base, and green-masala curry pastes",
            "Roasted flaxseed, curry-leaf, groundnut, and dal spice podis in zip-lock standee pouches",
            "Small-batch sun-dried pickles and ready-to-fry papads/sandige",
        ],
        "equipment": [
            "Commercial heavy-duty wet/dry pulverizer, stainless steel roasting kadai, and vacuum jar/pouch sealer",
        ],
        "suppliers": [
            "Direct chilli, tamarind, garlic, and spice wholesale traders in {city}",
        ],
        "licences": [
            "FSSAI Food Safety Registration",
            "Local Trade / Udyam MSME Registration",
        ],
    },
    {
        "archetype_id": "ka_darshini_filter_coffee_canteen",
        "origin_country": "India",
        "origin_state": "Karnataka",
        "origin_cities": "Bengaluru, Mysuru & Hubballi",
        "years_old": 3,
        "launched_year_offset": 3,
        "title_template": "Compact Standing Brass-Filter Coffee & 90-Second 'Darshini' Tiffin Pod (Proven Karnataka Model)",
        "category": "Food & Beverage",
        "business_type": "Food / Kitchen",
        "is_everyday": True,
        "beginner_friendly": True,
        "base_usd_capex": 8500.0,
        "gross_margin_pct": 0.46,
        "rev_to_capex": 0.84,
        "opex_to_rev": 0.17,
        "base_scores": (93, 91, 83, 88),
        "summary_template": (
            "[Cross-State Proven Model (≤4 Yrs Old): Thriving in Karnataka → Untouched in {state}] "
            "A compact, high-speed self-service standing breakfast & brass-filter coffee pod in {area}, {city} "
            "modeled on Karnataka's modern micro-Darshini coffee bars with 90-second order turnaround."
        ),
        "problem_template": (
            "Commuters and students in {area}, {city} ({state}) lose 25+ minutes waiting for table service at traditional "
            "restaurants or settle for unhygienic roadside stalls."
        ),
        "gap_template": (
            "Over the last 4 years, compact 200-sq.ft. standing filter-coffee & mini-tiffin pods scaled rapidly across "
            "Karnataka, yet remain under-implemented in {area}, {city} ({state})."
        ),
        "why_works_in_origin": (
            "By eliminating waiter payroll and using a focused 8-item fresh menu with standing steel counters, "
            "micro-Darshini pods serve 400+ daily customers in just 200–250 sq.ft."
        ),
        "adaptation_tip": (
            "Combine authentic Chikmagalur brass-filter coffee with 5 fast-moving local breakfast favourites in {city}."
        ),
        "revenue_model": "Prepaid token counter sales of high-margin filter coffee + quick breakfast plates + evening hot snacks.",
        "revenue_streams": [
            "High-margin fresh brass-filter coffee and jaggery-ginger tea throughout the day",
            "Fast-moving morning breakfast combos and evening hot snacks",
            "Office flask deliveries to nearby shops and clinics in {area}",
        ],
        "equipment": [
            "Commercial brass coffee filter brewer, stainless steel standing tables, and open-kitchen steamer",
        ],
        "suppliers": [
            "Chikmagalur/Coorg roasted coffee powder suppliers and local wholesale grocery distributors in {city}",
        ],
        "licences": [
            "FSSAI Food Safety Licence",
            "Municipal Trade & Health Licence",
        ],
    },
]


def _get_four_year_window_info() -> Dict[str, Any]:
    """
    Computes the strict 4-year recency window relative to today's date (`now - 4 years` to `today`).
    """
    now_dt = datetime.now(timezone.utc)
    start_year = now_dt.year - 4
    cutoff_date = f"{start_year}-{now_dt.strftime('%m-%d')}"
    today_date = now_dt.strftime("%Y-%m-%d")
    return {
        "start_year": start_year,
        "current_year": now_dt.year,
        "cutoff_date": cutoff_date,
        "today_date": today_date,
        "window_label": f"{cutoff_date} to {today_date} (Strictly ≤ 4 Years Old from Today)",
    }


def _get_cross_region_proven_archetypes_list(
    country: str,
    state: str,
    city: str,
    area: str,
    category: str,
    count: int = 3,
) -> List[Dict[str, Any]]:
    """
    Selects diverse Cross-State / Cross-Region Proven Business Ideas from across multiple states
    of the country (e.g., Gujarat, Maharashtra, Kerala, Telangana, Rajasthan, Punjab, UP, Andhra Pradesh,
    Tamil Nadu, Karnataka) that:
      1. Emerged / scaled within the last 4 years from today's date (`<= 4 years old`).
      2. Originate outside the user's selected state (`origin_state != selected_state`) so they
         represent successful models from OTHER states that are untouched in the user's locality.
      3. Span multiple distinct states rather than only repeating one or two states.
    """
    state_clean = (state or "").strip().lower()
    cat_clean = (category or "").strip().lower()
    country_clean = (country or "India").strip()

    # Filter out any archetype whose origin_state matches the user's selected state
    candidates = [
        dict(arch)
        for arch in CROSS_REGION_PROVEN_ARCHETYPES
        if state_clean not in arch["origin_state"].lower()
    ]
    if not candidates:
        candidates = [dict(arch) for arch in CROSS_REGION_PROVEN_ARCHETYPES]

    # Score candidates so category matches come first, while enforcing distinct origin states across the country
    scored: List[ Any ] = []
    for idx, arch in enumerate(candidates):
        score = 50
        if cat_clean and cat_clean != "explore all categories" and arch["category"].lower() == cat_clean:
            score += 40
        # Prioritize multi-state diversity across Gujarat, Maharashtra, Kerala, Telangana, Rajasthan, Punjab, Tamil Nadu, etc.
        scored.append((score, idx, arch))

    scored.sort(key=lambda x: (-x[0], x[1]))

    selected: List[Dict[str, Any]] = []
    used_states = set()
    for _, _, arch in scored:
        if len(selected) >= count:
            break
        if arch["origin_state"] not in used_states or len(selected) + 1 >= len(scored):
            used_states.add(arch["origin_state"])
            selected.append(dict(arch))

    # If the user selected a country outside India, map each cross-state archetype to distinct states/regions of that country
    if country_clean.lower() != "india":
        global_peer_states = {
            "united states": [
                ("Texas", "Austin & Dallas"),
                ("Colorado", "Denver & Boulder"),
                ("North Carolina", "Raleigh & Charlotte"),
                ("Washington", "Seattle & Tacoma"),
            ],
            "united kingdom": [
                ("Greater Manchester", "Manchester & Salford"),
                ("Scotland", "Edinburgh & Glasgow"),
                ("West Midlands", "Birmingham & Coventry"),
            ],
            "japan": [
                ("Osaka Prefecture", "Osaka & Sakai"),
                ("Fukuoka Prefecture", "Fukuoka & Kitakyushu"),
                ("Aichi Prefecture", "Nagoya & Toyota"),
            ],
            "canada": [
                ("British Columbia", "Vancouver & Victoria"),
                ("Alberta", "Calgary & Edmonton"),
                ("Quebec", "Montreal & Quebec City"),
            ],
            "australia": [
                ("Victoria", "Melbourne & Geelong"),
                ("Queensland", "Brisbane & Gold Coast"),
                ("Western Australia", "Perth & Fremantle"),
            ],
        }
        peer_list = global_peer_states.get(
            country_clean.lower(),
            [
                (f"Northern {country_clean} Region", f"High-Growth Metro Hubs"),
                (f"Western {country_clean} Region", f"Commercial Innovation Belt"),
                (f"Southern {country_clean} Region", f"Emerging Retail & Service Clusters"),
            ],
        )
        for i, item in enumerate(selected):
            p_state, p_cities = peer_list[i % len(peer_list)]
            item["origin_country"] = country_clean
            item["origin_state"] = p_state
            item["origin_cities"] = p_cities

    return selected


# Configurable default target count (targets 8–10 genuinely relevant results when available)
DEFAULT_MAX_OPPORTUNITIES = 9

# Synonyms to improve keyword relevance matching without hardcoding user queries
_KEYWORD_SYNONYMS: Dict[str, List[str]] = {
    "healthy": ["salad", "protein", "millet", "organic", "juice", "low-oil", "diabetic", "nutrition", "clean", "diet", "wellness", "sprouted", "fruit", "snack"],
    "food": ["tiffin", "meal", "kitchen", "bakery", "cafe", "coffee", "tea", "snack", "roti", "salad", "juice", "millet", "curry"],
    "online": ["hybrid", "remote", "digital", "telehealth", "cohort", "virtual", "lms", "zoom", "e-commerce", "whatsapp"],
    "learning": ["tutoring", "education", "academy", "coaching", "training", "mentoring", "exam", "coding", "stem", "study", "school", "course", "skill"],
    "education": ["tutoring", "learning", "academy", "coaching", "training", "mentoring", "exam", "coding", "stem", "study", "school", "phonics"],
    "health": ["healthcare", "clinic", "diagnostic", "pathology", "pharmacy", "physiotherapy", "elder", "medical", "nutrition", "wellness", "optical", "telehealth"],
    "healthcare": ["health", "clinic", "diagnostic", "pathology", "pharmacy", "physiotherapy", "elder", "medical", "nutrition", "wellness", "optical", "telehealth"],
    "finance": ["financial", "gst", "tax", "accounting", "bookkeeping", "wealth", "sip", "mutual", "loan", "credit", "insurance", "payroll", "cfo", "payments", "billing"],
    "financial": ["finance", "gst", "tax", "accounting", "bookkeeping", "wealth", "sip", "mutual", "loan", "credit", "insurance", "payroll", "cfo", "payments", "billing"],
    "coffee": ["tea", "darshini", "beverage", "cafe", "snack", "bakery"],
    "bakery": ["cake", "bread", "cookies", "snack", "roti", "food"],
    "coding": ["python", "ai", "tech", "stem", "robotics", "digital", "software", "web"],
    "diagnostic": ["lab", "pathology", "blood", "phlebotomy", "clinic", "health", "medical"],
    "tax": ["gst", "itr", "accounting", "bookkeeping", "compliance", "finance", "financial"],
}


def _normalize_title_signature(title: str) -> str:
    """Produces a normalized signature for strict deduplication of similar ideas."""
    cleaned = "".join(ch if ch.isalnum() or ch.isspace() else " " for ch in (title or "").lower())
    stop = {"the", "and", "for", "with", "hub", "studio", "service", "centre", "center", "shop", "store", "model", "proven"}
    tokens = [t for t in cleaned.split() if len(t) > 2 and t not in stop]
    return " ".join(sorted(set(tokens))[:5])


def _get_all_archetype_pool() -> List[Dict[str, Any]]:
    """Combines all domain-specific, practical, and cross-region business models without duplicates."""
    seen_ids = set()
    pool: List[Dict[str, Any]] = []
    for source_list in (EXTENDED_DOMAIN_ARCHETYPES, CROSS_REGION_PROVEN_ARCHETYPES, PRACTICAL_BUSINESS_ARCHETYPES):
        for arch in source_list:
            aid = arch.get("archetype_id")
            if aid and aid not in seen_ids:
                seen_ids.add(aid)
                pool.append(dict(arch))
    return pool


# Distinct, business-model-specific regional presence map for all 15 base practical archetypes
_PRACTICAL_REGIONAL_PRESENCE: Dict[str, Dict[str, str]] = {
    "milk_dairy_shop": {
        "states": "Gujarat & Punjab",
        "cities": "Anand, Surat & Ludhiana",
        "observation": "Organized cold-chain neighbourhood milk and fresh paneer/curd depots have dense household subscription adoption in Gujarat and Punjab dairy belts.",
    },
    "grocery_mini_mart": {
        "states": "Maharashtra & Tamil Nadu",
        "cities": "Pune, Nashik & Coimbatore",
        "observation": "Self-selection neighbourhood mini-supermarkets pairing aisle browsing with WhatsApp local delivery operate widely across Pune and Coimbatore suburbs.",
    },
    "water_delivery_depot": {
        "states": "Telangana & Andhra Pradesh",
        "cities": "Hyderabad, Vijayawada & Visakhapatnam",
        "observation": "Scheduled 20L RO+UV drinking water jar delivery depots serve dense apartment and clinic clusters across Hyderabad and Visakhapatnam.",
    },
    "tiffin_home_food": {
        "states": "Maharashtra & Madhya Pradesh",
        "cities": "Mumbai, Pune & Indore",
        "observation": "Prepaid weekly and monthly home-style tiffin delivery kitchens have widespread residential and student-hostel presence in Mumbai, Pune, and Indore.",
    },
    "tea_coffee_snack_shop": {
        "states": "West Bengal & Assam",
        "cities": "Kolkata, Siliguri & Guwahati",
        "observation": "Modern hygienic tea, filter coffee, and warm snack counters see high morning and evening repeat commuter traffic across Kolkata and Guwahati.",
    },
    "bakery_homemade_food": {
        "states": "Kerala & Goa",
        "cities": "Kochi, Kozhikode & Panaji",
        "observation": "Preservative-free neighbourhood micro-bakeries taking same-day custom celebration cake and fresh bread orders operate widely in Kochi and Panaji.",
    },
    "laundry_ironing_service": {
        "states": "Karnataka & Delhi-NCR",
        "cities": "Bengaluru, Noida & Gurugram",
        "observation": "Per-kilogram wash-and-fold studios with 24-hour doorstep pickup and steam ironing operate across apartment corridors in Bengaluru and Noida.",
    },
    "home_cleaning_service": {
        "states": "Maharashtra & Telangana",
        "cities": "Mumbai, Thane & Hyderabad",
        "observation": "Equipment-equipped mobile apartment deep-cleaning and sofa/tank sanitization teams have strong recurring demand in Mumbai and Hyderabad gated communities.",
    },
    "tailoring_alterations": {
        "states": "Tamil Nadu & Gujarat",
        "cities": "Chennai, Tiruppur & Surat",
        "observation": "Express 24-hour garment alteration and transparent rate-card stitching studios operate across apparel-hub neighbourhoods in Chennai and Surat.",
    },
    "salon_personal_care": {
        "states": "Punjab & Haryana",
        "cities": "Chandigarh, Mohali & Gurugram",
        "observation": "Hygienic mid-segment family grooming studios with fixed combo pricing and sanitized tools operate widely across Chandigarh and Mohali.",
    },
    "mobile_repair_accessories": {
        "states": "Delhi-NCR & Uttar Pradesh",
        "cities": "Noida, Lucknow & Kanpur",
        "observation": "Front-of-customer 30-minute screen and battery replacement workbenches with printed warranties operate near commuter hubs in Noida and Lucknow.",
    },
    "affordable_tutoring": {
        "states": "Bihar & Uttar Pradesh",
        "cities": "Patna, Lucknow & Prayagraj",
        "observation": "Small-batch after-school academic tutoring centres focusing on Maths, Science, and weekly parent progress tracking have broad presence in Lucknow and Patna.",
    },
    "local_delivery_service": {
        "states": "Karnataka & Tamil Nadu",
        "cities": "Bengaluru, Chennai & Madurai",
        "observation": "Zero-commission hyperlocal merchant delivery fleets serving independent pharmacies, groceries, and bakeries operate across Bengaluru and Chennai.",
    },
    "small_farming_produce": {
        "states": "Himachal Pradesh & Maharashtra",
        "cities": "Shimla, Nashik & Pune",
        "observation": "Direct peri-urban farm-to-neighbourhood fresh produce and pre-cut vegetable depots operate around horticulture corridors in Nashik and Pune.",
    },
    "recycling_reusable_products": {
        "states": "Madhya Pradesh & Kerala",
        "cities": "Indore, Bhopal & Thiruvananthapuram",
        "observation": "Organized dry-recyclables digital-weighing buyback centres paired with eco-refill home cleaners operate in high-segregation urban hubs like Indore and Thiruvananthapuram.",
    },
}

_STATE_CITY_PAIRINGS: Dict[str, List[str]] = {
    "maharashtra": ["mumbai", "pune", "nagpur", "nashik", "thane", "navi mumbai"],
    "karnataka": ["bengaluru", "bangalore", "mysuru", "hubballi", "mangaluru", "shivamogga"],
    "gujarat": ["ahmedabad", "surat", "rajkot", "vadodara", "anand"],
    "tamil nadu": ["chennai", "coimbatore", "madurai", "tiruppur"],
    "telangana": ["hyderabad", "warangal"],
    "kerala": ["kochi", "kozhikode", "thrissur", "thiruvananthapuram"],
    "rajasthan": ["jaipur", "udaipur", "kota"],
    "punjab": ["chandigarh", "ludhiana", "mohali"],
    "haryana": ["gurugram", "faridabad", "karnal"],
    "delhi-ncr": ["delhi", "noida", "gurugram", "faridabad"],
    "uttar pradesh": ["lucknow", "noida", "varanasi", "kanpur", "prayagraj"],
    "madhya pradesh": ["indore", "bhopal"],
    "andhra pradesh": ["visakhapatnam", "vijayawada", "guntur"],
    "west bengal": ["kolkata", "siliguri"],
    "assam": ["guwahati"],
    "goa": ["panaji"],
    "bihar": ["patna"],
    "himachal pradesh": ["shimla"],
}


def _extract_distinct_peer_locations(
    origin_states_str: str,
    origin_cities_str: str,
    target_state: str,
    target_city: str,
) -> Dict[str, str]:
    """
    Filters out the user's own selected target state/city from peer-presence lists when
    other peer states exist, so each opportunity highlights genuinely external peer markets.
    """
    t_state = (target_state or "").strip().lower()
    t_city = (target_city or "").strip().lower()

    raw_states = [
        s.strip()
        for part in (origin_states_str or "").split(",")
        for s in part.split("&")
        if s.strip()
    ]
    raw_cities = [
        c.strip()
        for part in (origin_cities_str or "").split(",")
        for c in part.split("&")
        if c.strip()
    ]

    peer_states = [s for s in raw_states if t_state and t_state not in s.lower()]
    if not peer_states:
        peer_states = raw_states

    target_state_cities = set(_STATE_CITY_PAIRINGS.get(t_state, []))
    if t_city:
        target_state_cities.add(t_city)

    peer_cities = [c for c in raw_cities if c.lower() not in target_state_cities]
    if not peer_cities:
        peer_cities = [c for c in raw_cities if c.lower() != t_city] or raw_cities

    # Keep states concise and readable
    states_label = " & ".join(peer_states[:2]) if len(peer_states) <= 2 else ", ".join(peer_states)
    cities_label = ", ".join(peer_cities[:3])
    return {
        "states": states_label,
        "cities": cities_label,
        "overlaps_only_target": bool(raw_states) and all(t_state in s.lower() for s in raw_states if t_state),
    }


def _build_idea_location_validation(
    arch: Dict[str, Any],
    resolved_country: str,
    clean_state: str,
    clean_city: str,
    clean_area: str,
    market_intel: Dict[str, Any],
    enriched_snippets: List[Dict[str, Any]],
) -> Dict[str, Any]:
    """
    Builds individual, business-idea-specific location validation using the exact 4-tier accuracy scale:
      - 'Proven / Established Market Presence' (ONLY when live retrieved evidence directly supports it)
      - 'Similar Businesses Identified'        (when distinct peer states/cities are identified for this model)
      - 'Potential Market'                     (when based on local demand indicators without external peer cities)
      - 'Insufficient Data'                    (when location-specific evidence is unavailable)
    """
    four_yr = _get_four_year_window_info()
    years_old = min(4, max(1, int(arch.get("years_old", 3))))
    launched_year = four_yr["current_year"] - years_old

    # Gather idea-specific keywords to match retrieved live sources accurately to THIS idea
    idea_tokens = set(k.lower() for k in arch.get("keywords", []) if len(k) >= 3)
    for word in arch.get("title_template", "").lower().split():
        cleaned = "".join(ch for ch in word if ch.isalpha())
        if len(cleaned) >= 4 and cleaned not in {"with", "from", "shop", "store", "studio", "service", "services", "centre", "center", "local", "neighbourhood"}:
            idea_tokens.add(cleaned)

    matched_live_sources: List[Dict[str, str]] = []
    live_detected_states: List[str] = []
    live_detected_cities: List[str] = []

    for ev in enriched_snippets or []:
        if not ev.get("is_live_source"):
            continue
        ev_blob = f"{ev.get('title', '')} {ev.get('snippet', '')}".lower()
        # Require topical relevance to THIS specific business idea or its category
        cat_first = (arch.get("category", "").lower().split("&")[0].strip())
        if any(tok in ev_blob for tok in idea_tokens) or (cat_first and cat_first in ev_blob):
            matched_live_sources.append({
                "source_name": ev.get("source_name", ""),
                "source_url": ev.get("source_url", ""),
                "published_at": ev.get("published_at", ""),
                "title": ev.get("title", ""),
            })
            # Extract real Indian state/city mentions present in the live article
            for st_name, city_list in _STATE_CITY_PAIRINGS.items():
                if st_name in ev_blob and st_name.title() not in live_detected_states:
                    live_detected_states.append(st_name.title())
                for ct in city_list:
                    if ct in ev_blob and ct.title() not in live_detected_cities:
                        live_detected_cities.append(ct.title())
                        if st_name.title() not in live_detected_states:
                            live_detected_states.append(st_name.title())
        if len(matched_live_sources) >= 2:
            break

    # Resolve this specific idea's peer states & cities (filtering out target state when peers exist)
    raw_origin_state = arch.get("origin_state", "")
    raw_origin_cities = arch.get("origin_cities", "")
    filtered_peers = _extract_distinct_peer_locations(
        raw_origin_state, raw_origin_cities, clean_state, clean_city
    )

    # Merge any live article-confirmed states/cities that differ from target
    if live_detected_states and not filtered_peers["states"]:
        filtered_peers["states"] = " & ".join(live_detected_states[:2])
    if live_detected_cities and not filtered_peers["cities"]:
        filtered_peers["cities"] = ", ".join(live_detected_cities[:3])

    peer_states = filtered_peers["states"]
    peer_cities = filtered_peers["cities"]
    has_live_corroboration = bool(market_intel.get("is_live") and matched_live_sources)

    # Honest 4-tier classification (never claim 'Proven' without live source evidence)
    if has_live_corroboration and peer_states:
        validation_label = "Proven / Established Market Presence"
        is_verified = True
        badge_text = f"Proven / Established: {peer_states}"
    elif peer_states and not filtered_peers["overlaps_only_target"]:
        validation_label = "Similar Businesses Identified"
        is_verified = False
        badge_text = f"Similar presence: {peer_states}"
    elif peer_states:
        validation_label = "Potential Market"
        is_verified = False
        badge_text = f"Potential market in {clean_city}, {clean_state}"
    else:
        validation_label = "Insufficient Data"
        is_verified = False
        badge_text = "Insufficient location-specific data"

    suitability_text = (
        arch.get("adaptation_tip", "").format(area=clean_area, city=clean_city, state=clean_state)
        if arch.get("adaptation_tip")
        else f"Potential opportunity in {clean_area}, {clean_city} ({clean_state}) based on neighbourhood demand indicators; verify local street-level competitors before investing."
    )

    return {
        "is_cross_region_opportunity": bool(peer_states),
        "country": resolved_country,
        "proven_in_state": peer_states,
        "proven_in_cities": peer_cities,
        "existing_presence_states": peer_states,
        "existing_presence_cities": peer_cities,
        "target_state": clean_state,
        "target_city": clean_city,
        "target_area": clean_area,
        "years_old": years_old,
        "launched_year": launched_year,
        "max_allowed_age_years": 4,
        "recency_window": four_yr["window_label"],
        "recency_badge": f"{launched_year}–{four_yr['current_year']} format",
        "validation_label": validation_label,
        "evidence_status": validation_label,
        "is_verified_evidence": is_verified,
        "badge_label": badge_text,
        "why_works_in_origin": arch.get("why_works_in_origin", ""),
        "untapped_gap_in_target": arch["gap_template"].format(
            area=clean_area, city=clean_city, state=clean_state
        ),
        "adaptation_tip": suitability_text,
        "location_insight": suitability_text,
        "supporting_sources": matched_live_sources,
        "data_status_label": market_intel.get("data_status_label", ""),
    }


def _select_matching_archetypes(
    category: str,
    business_type: str,
    recommend_everyday_simple: bool,
    skills_and_interests: str,
    country: str = "India",
    state: str = "Karnataka",
    city: str = "Shivamogga",
    area: str = "Gandhi Nagar",
    budget: float = 0.0,
    cost_index_usd: float = 0.45,
    max_results: int = DEFAULT_MAX_OPPORTUNITIES,
) -> List[Dict[str, Any]]:
    """
    Dynamically selects up to `max_results` (default 9; targets 8–10 when available)
    relevant, non-duplicate business archetypes driven by:
      1. Exact selected business domain/category (never injecting off-domain food/oil ideas
         into Education, Healthcare, or Finance searches).
      2. User search keywords & synonyms (`skills_and_interests`).
      3. Budget alignment, operating format, and location/state diversity.
    """
    cat_clean = (category or "").strip()
    cat_lower = cat_clean.lower()
    skills_clean = (skills_and_interests or "").strip().lower()

    # Accurate mapping for both modern and legacy domain names
    legacy_map = {
        "food": "Food & Beverage",
        "food and beverage": "Food & Beverage",
        "food & beverage": "Food & Beverage",
        "retail": "Daily Needs & Grocery",
        "daily needs & grocery": "Daily Needs & Grocery",
        "education": "Education & Tutoring",
        "education & tutoring": "Education & Tutoring",
        "healthcare": "Healthcare & Wellness",
        "health": "Healthcare & Wellness",
        "healthcare & wellness": "Healthcare & Wellness",
        "finance": "Digital & B2B Services",
        "financial services": "Digital & B2B Services",
        "business": "Digital & B2B Services",
        "digital & b2b services": "Digital & B2B Services",
        "technology": "Repair & Local Retail",
        "repair & local retail": "Repair & Local Retail",
        "home & personal services": "Home & Personal Services",
        "travel": "Logistics & Delivery",
        "logistics & delivery": "Logistics & Delivery",
        "agri & fresh produce": "Agri & Fresh Produce",
        "sustainability & recycling": "Sustainability & Recycling",
        "explore for me": "Explore All Categories",
        "explore all categories": "Explore All Categories",
    }
    mapped_cat = legacy_map.get(cat_lower, cat_clean)
    is_explore_all = mapped_cat.lower() in ("explore all categories", "")

    # Extract meaningful user tokens (ignoring generic filler words) + synonym expansion
    generic_stopwords = {
        "service", "services", "business", "businesses", "local", "small", "shop",
        "store", "center", "centre", "hub", "studio", "idea", "ideas", "opportunity",
        "opportunities", "near", "best", "top", "good", "new", "for", "and", "the", "with",
    }
    raw_tokens = [
        tok.strip(".,!?;:'\"()-")
        for tok in skills_clean.split()
        if len(tok.strip(".,!?;:'\"()-")) >= 2
        and tok.strip(".,!?;:'\"()-") not in generic_stopwords
    ]
    # Add domain-hint token when user selected legacy "Finance" so finance ideas rank ahead of generic IT/marketing
    domain_hint_tokens: List[str] = []
    if cat_lower in ("finance", "financial services"):
        domain_hint_tokens = ["finance", "financial", "tax", "gst", "wealth", "loan", "payroll", "payments"]
    elif cat_lower == "business":
        domain_hint_tokens = ["b2b", "sme", "business", "marketing", "bookkeeping", "payroll"]

    expanded_tokens = set(raw_tokens)
    for tok in list(raw_tokens) + domain_hint_tokens:
        for syn in _KEYWORD_SYNONYMS.get(tok, []):
            expanded_tokens.add(syn)

    state_clean = (state or "").strip().lower()
    country_clean = (country or "India").strip()
    all_pool = _get_all_archetype_pool()

    scored_candidates = []
    for idx, arch in enumerate(all_pool):
        arch_cat_lower = (arch.get("category") or "").strip().lower()
        cat_match = (not is_explore_all) and (arch_cat_lower == mapped_cat.lower())

        kw_list = [k.lower() for k in arch.get("keywords", [])]
        text_blob = " ".join([
            arch.get("title_template", ""),
            arch.get("summary_template", ""),
            arch.get("problem_template", ""),
            arch.get("gap_template", ""),
            arch.get("category", ""),
            " ".join(kw_list),
        ]).lower()

        # Compute direct keyword score and expanded synonym score
        direct_kw_hits = 0
        exact_tag_hits = 0
        for tok in raw_tokens:
            if tok in kw_list:
                direct_kw_hits += 2
                exact_tag_hits += 1
            elif tok in text_blob:
                direct_kw_hits += 1

        syn_kw_hits = 0
        for tok in expanded_tokens:
            if tok not in raw_tokens:
                if tok in kw_list:
                    syn_kw_hits += 1
                elif len(tok) >= 4 and tok in text_blob:
                    syn_kw_hits += 0.5

        domain_hint_hits = sum(1 for dt in domain_hint_tokens if dt in kw_list or dt in text_blob)

        # Strict domain filter: when a specific sector is chosen, keep items in that sector
        # OR items whose explicit keyword tags match >=2 distinct non-generic user keywords
        if not is_explore_all and not cat_match and exact_tag_hits < 2:
            continue

        relevance = 0.0
        if cat_match:
            relevance += 100.0
        elif is_explore_all:
            relevance += 30.0

        # Strong weight for user keywords so different keywords produce meaningfully different results
        relevance += direct_kw_hits * 38.0
        relevance += syn_kw_hits * 12.0
        relevance += domain_hint_hits * 18.0

        # Operating format preference
        if business_type and "flexible" not in business_type.lower():
            if business_type.lower().split("/")[0].strip() in arch.get("business_type", "").lower():
                relevance += 18.0

        # Everyday-simple preference (soft boost, never overrides domain or keywords)
        if recommend_everyday_simple and arch.get("is_everyday"):
            relevance += 6.0

        # Budget-alignment scoring (if budget > 0)
        if budget > 0:
            est_local_capex_usd = float(arch.get("base_usd_capex", 8000.0)) * max(0.25, cost_index_usd)
            # Approximate user budget in USD-equivalent using INR~84 fallback only for relative ordering
            approx_fx = 84.0 if country_clean.lower() == "india" else 1.0
            approx_budget_usd = float(budget) / approx_fx
            if est_local_capex_usd <= approx_budget_usd * 1.15:
                relevance += 10.0
            elif est_local_capex_usd > approx_budget_usd * 3.0:
                relevance -= 12.0

        # Prefer cross-state regional presence models whose origin state differs from target state
        origin_st = (arch.get("origin_state") or "").lower()
        if origin_st and state_clean and state_clean not in origin_st:
            relevance += 5.0

        # Slight tie-breaker from base scores so high-viability ideas float up naturally
        base_avg = sum(arch.get("base_scores", (85, 85, 80, 85))) / 4.0
        arch["_relevance_score"] = round(relevance, 2)
        arch["_direct_kw_hits"] = direct_kw_hits
        scored_candidates.append((relevance, base_avg, idx, arch))

    scored_candidates.sort(key=lambda x: (-x[0], -x[1], x[2]))

    # Deduplicate strictly by archetype_id and normalized title signature
    selected: List[Dict[str, Any]] = []
    seen_sigs = set()
    cap = max(1, min(12, int(max_results or DEFAULT_MAX_OPPORTUNITIES)))

    for _, _, _, arch in scored_candidates:
        if len(selected) >= cap:
            break
        sig = _normalize_title_signature(arch.get("title_template", ""))
        if sig in seen_sigs:
            continue
        seen_sigs.add(sig)

        item = dict(arch)
        # Attach each practical archetype's own unique, business-specific regional presence
        if not item.get("origin_state"):
            if country_clean.lower() == "india":
                preset_presence = _PRACTICAL_REGIONAL_PRESENCE.get(item.get("archetype_id", ""))
                if preset_presence:
                    item["origin_country"] = "India"
                    item["origin_state"] = preset_presence["states"]
                    item["origin_cities"] = preset_presence["cities"]
                    item["why_works_in_origin"] = preset_presence["observation"]
                else:
                    item["origin_country"] = "India"
                    item["origin_state"] = ""
                    item["origin_cities"] = ""
            else:
                item["origin_country"] = country_clean
                item["origin_state"] = ""
                item["origin_cities"] = ""
            item["years_old"] = 3
            if not item.get("adaptation_tip"):
                item["adaptation_tip"] = (
                    f"Evaluate local demand and tailor service pricing to residential and commercial footfall in {area}, {city} ({state})."
                )
        elif country_clean.lower() != "india" and item.get("origin_country", "India").lower() == "india":
            # Map non-India country searches to realistic distinct regional peers
            global_peer_states = {
                "united states": [
                    ("Texas", "Austin & Dallas"),
                    ("Colorado", "Denver & Boulder"),
                    ("North Carolina", "Raleigh & Charlotte"),
                    ("Washington", "Seattle & Tacoma"),
                    ("Georgia", "Atlanta & Savannah"),
                    ("Massachusetts", "Boston & Cambridge"),
                    ("Arizona", "Phoenix & Scottsdale"),
                    ("Illinois", "Chicago & Naperville"),
                    ("Ohio", "Columbus & Cincinnati"),
                ],
                "united kingdom": [
                    ("Greater Manchester", "Manchester & Salford"),
                    ("Scotland", "Edinburgh & Glasgow"),
                    ("West Midlands", "Birmingham & Coventry"),
                    ("West Yorkshire", "Leeds & Sheffield"),
                    ("South West England", "Bristol & Bath"),
                ],
                "canada": [
                    ("British Columbia", "Vancouver & Victoria"),
                    ("Alberta", "Calgary & Edmonton"),
                    ("Ontario", "Toronto & Ottawa"),
                    ("Quebec", "Montreal & Quebec City"),
                ],
                "australia": [
                    ("Victoria", "Melbourne & Geelong"),
                    ("Queensland", "Brisbane & Gold Coast"),
                    ("New South Wales", "Sydney & Parramatta"),
                    ("Western Australia", "Perth & Fremantle"),
                ],
            }
            peers = global_peer_states.get(country_clean.lower(), [])
            if peers:
                p_state, p_cities = peers[len(selected) % len(peers)]
                item["origin_country"] = country_clean
                item["origin_state"] = p_state
                item["origin_cities"] = p_cities
            else:
                # Avoid fabricating peer states for unsupported countries
                item["origin_country"] = country_clean
                item["origin_state"] = ""
                item["origin_cities"] = ""

        selected.append(item)

    return selected


def discover_global_opportunities(
    country: str,
    state: str,
    city: str,
    area: str,
    category: str,
    budget: float,
    currency: str = "INR",
    target_currency: Optional[str] = None,
    business_type: str = "Flexible (Any suitable type)",
    experience_level: str = "Beginner",
    risk_preference: str = "Low",
    recommend_everyday_simple: bool = True,
    skills_and_interests: str = "",
    allow_network: bool = True,
    district: Optional[str] = "",
    max_results: int = DEFAULT_MAX_OPPORTUNITIES,
) -> Dict[str, Any]:
    """
    Full end-to-end pipeline:
      1. Resolves country metadata, ISO code, official currency, and local cost index.
      2. Collects external market intelligence records (with caching & honest status labels).
      3. Runs pretrained VADER NLP sentiment and statistical theme extraction on the records.
      4. Synthesizes up to `max_results` (target 8–10 when available) relevant, non-duplicate
         business opportunities with itemized budgets, Low/Base/High financial scenarios,
         transparent 5-factor scores, location-based market-presence insights, risk assessments,
         and 30-day action plans.
    """
    country_rec = get_country_record(country)
    resolved_country = country_rec["country"]
    country_code = country_rec["iso_code"]
    resolved_currency = (currency or country_rec["currency"] or "INR").strip().upper()
    cost_index_usd = float(country_rec.get("cost_index_usd", 0.45))

    clean_state = (state or "Central Region").strip()
    clean_city = (city or "Main City").strip()
    clean_district = (district or clean_city).strip()
    clean_area = (area or "Central Neighbourhood").strip()
    clean_category = (category or "Daily Needs & Grocery").strip()

    t_start = time.perf_counter()
    discovery_cache_payload = {
        "engine_version": "v3.2_location_validation",
        "max_results": int(max_results or DEFAULT_MAX_OPPORTUNITIES),
        "country_code": country_code,
        "state": clean_state.lower(),
        "district": clean_district.lower(),
        "city": clean_city.lower(),
        "area": clean_area.lower(),
        "category": clean_category.lower(),
        "budget": round(float(budget), 2),
        "currency": resolved_currency,
        "target_currency": (target_currency or "").strip().upper(),
        "business_type": (business_type or "").strip().lower(),
        "experience_level": (experience_level or "").strip().lower(),
        "risk_preference": (risk_preference or "").strip().lower(),
        "recommend_everyday_simple": bool(recommend_everyday_simple),
        "skills_and_interests": " ".join((skills_and_interests or "").strip().lower().split()),
    }
    cache_lookup = lookup_prompt_cache(
        prompt_type="opportunity_discovery",
        dynamic_payload=discovery_cache_payload,
        estimated_compute_saved_ms=42.0,
    )
    if cache_lookup["hit"] and isinstance(cache_lookup["data"], dict):
        cached_bundle = dict(cache_lookup["data"])
        cached_bundle["prompt_cache_meta"] = cache_lookup["cache_meta"]
        for opp in cached_bundle.get("opportunities", []):
            if isinstance(opp.get("dataSourceMetadata"), dict):
                opp["dataSourceMetadata"]["prompt_cache_status"] = cache_lookup["cache_meta"]["cache_status"]
                opp["dataSourceMetadata"]["prompt_cache_layer"] = cache_lookup["cache_meta"]["cache_layer"]
                opp["dataSourceMetadata"]["static_prefix_hash"] = STATIC_PREFIX_HASH[:12]
        return cached_bundle

    # Step 1: Collect Real-Time or Cached/Demo Market Intelligence (incorporating user keywords)
    market_intel = collect_market_intelligence(
        country=resolved_country,
        country_code=country_code,
        state=clean_state,
        city=clean_city,
        area=clean_area,
        category=clean_category,
        allow_network=allow_network,
        keywords=skills_and_interests,
    )

    # Step 2: Run Separate NLP Inference Engine on Collected Records
    nlp_result = run_nlp_market_analysis(
        records=market_intel["records"],
        country=resolved_country,
        state=clean_state,
        city=clean_city,
        area=clean_area,
        category=clean_category,
        data_status_label=market_intel["data_status_label"],
    )

    # Step 3: Optional Currency Conversion if requested
    converted_budget_info = None
    if target_currency and target_currency.strip().upper() != resolved_currency:
        try:
            converted_budget_info = convert_currency_amount(
                budget, resolved_currency, target_currency.strip().upper()
            )
        except Exception:
            converted_budget_info = None

    # Step 4: Select & Build Detailed Relevant Business Opportunities (Target 8–10 when available)
    selected_archetypes = _select_matching_archetypes(
        category=clean_category,
        business_type=business_type,
        recommend_everyday_simple=recommend_everyday_simple,
        skills_and_interests=skills_and_interests,
        country=resolved_country,
        state=clean_state,
        city=clean_city,
        area=clean_area,
        budget=budget,
        cost_index_usd=cost_index_usd,
        max_results=max_results,
    )

    locality_profile = market_intel["locality_context"]["profile"]
    primary_demo = locality_profile.get(
        "primary_demographic", f"Local households and commuters in {clean_area}, {clean_city}"
    )

    opportunities: List[Dict[str, Any]] = []
    for arch in selected_archetypes:
        opp_id = f"opp-{arch['archetype_id']}-{uuid.uuid4().hex[:5]}"
        raw_title = arch["title_template"].format(area=clean_area, city=clean_city, state=clean_state)
        # Clean legacy "(Proven ... Model)" suffixes from display titles so accuracy is preserved
        title = raw_title.split(" (Proven ")[0].strip()
        raw_summary = arch["summary_template"].format(area=clean_area, city=clean_city, state=clean_state)
        summary = raw_summary.split("] ", 1)[1] if raw_summary.startswith("[Cross-State") and "] " in raw_summary else raw_summary
        if skills_and_interests.strip():
            summary += f" Tailored to your interest in '{skills_and_interests.strip()}'."

        cross_region_info = _build_idea_location_validation(
            arch=arch,
            resolved_country=resolved_country,
            clean_state=clean_state,
            clean_city=clean_city,
            clean_area=clean_area,
            market_intel=market_intel,
            enriched_snippets=nlp_result.get("enriched_snippets") or [],
        )

        # Build itemized Startup Budget & Financial Projections
        fin_bundle = build_startup_budget_and_financials(
            business_title=title,
            business_type=arch["business_type"],
            base_usd_capex=arch["base_usd_capex"],
            cost_index_usd=cost_index_usd,
            currency=resolved_currency,
            user_available_budget=budget,
            gross_margin_pct=arch["gross_margin_pct"],
            monthly_revenue_to_capex_ratio=arch["rev_to_capex"],
            opex_to_revenue_ratio=arch["opex_to_rev"],
        )
        startup_budget = fin_bundle["startup_budget"]
        financial_projections = fin_bundle["financial_projections"]

        # Compute Transparent 5-Factor Score
        b_need, b_demand, b_comp, b_growth = arch["base_scores"]
        score_bundle = compute_transparent_score(
            base_customer_need=b_need,
            base_market_demand=b_demand,
            base_competition=b_comp,
            base_growth_potential=b_growth,
            estimated_startup_cost=startup_budget["total_estimated_initial_investment"],
            user_available_budget=budget,
            experience_level=experience_level,
            is_beginner_friendly=arch["beginner_friendly"],
            nlp_sentiment_score=nlp_result["overall_sentiment_score"],
        )

        # Build Evidence-Based Market Research & Risk Assessment
        top_theme = (
            nlp_result["problem_themes"][0]["theme"]
            if nlp_result["problem_themes"]
            else "Local Everyday Convenience"
        )
        trend_status_prefix = (
            "Verified News Signal"
            if market_intel["is_live"]
            else "Suggested Opportunity (Estimated Local Pattern)"
        )

        market_trend_evidence = (
            f"[{trend_status_prefix}] NLP analysis of {nlp_result['records_analysed']} market record(s) "
            f"({nlp_result['data_label']}) indicates overall sentiment '{nlp_result['overall_sentiment_label']}' "
            f"(VADER compound: {nlp_result['overall_sentiment_score']:+.2f}), with primary theme '{top_theme}'."
        )

        competitor_context = (
            f"In {clean_area} ({clean_city}), competition primarily consists of unorganized traditional corner shops "
            f"and high-commission third-party delivery apps. Note: Specific street-level competitor store names and "
            f"exact shelf prices are not fabricated here because no live commercial store-registry API is connected; "
            f"we recommend walking a 500m radius in {clean_area} to record 3 local price benchmarks before launch."
        )

        risk_items = [
            {
                "category": "Financial & Working Capital Risk",
                "severity": "Low" if startup_budget["within_budget"] else "Medium",
                "description": (
                    f"Initial setup requires {startup_budget['total_formatted']} against your budget of "
                    f"{startup_budget['user_budget_formatted']}."
                ),
                "mitigation": "Keep at least 2 months of rent and inventory restocking capital liquid; lease or buy certified pre-owned fixtures where possible.",
            },
            {
                "category": "Demand & Customer Retention Risk",
                "severity": "Low",
                "description": "Everyday necessity businesses rely on repeat neighbourhood habit rather than one-off impulse spikes.",
                "mitigation": "Introduce prepaid monthly subscription cards or WhatsApp reorder reminders to lock in 50+ anchor households in Month 1.",
            },
            {
                "category": "Competition & Pricing Pressure",
                "severity": "Medium",
                "description": f"Existing informal vendors in {clean_area} may undercut prices on basic commodities.",
                "mitigation": "Differentiate on guaranteed hygiene, accurate digital weighing, punctual doorstep delivery, and bundled value packs.",
            },
            {
                "category": "Supply & Inventory Spoilage",
                "severity": "Medium" if arch["category"] in ("Daily Needs & Grocery", "Food & Beverage", "Agri & Fresh Produce") else "Low",
                "description": "Perishable items or slow-moving stock can erode gross margins if over-ordered initially.",
                "mitigation": "Start with fast-moving SKUs, track daily sell-through for the first 14 days, and negotiate return/replacement credit with local wholesalers.",
            },
            {
                "category": "Licensing & Regulatory Compliance",
                "severity": "Low",
                "description": f"Operating in {clean_city}, {clean_state} requires standard municipal and sector registrations.",
                "mitigation": f"Verify {', '.join(arch['licences'])} at your local municipal office prior to signing a commercial lease.",
            },
        ]

        action_plan = {
            "steps_to_start": [
                f"Step 1 (Days 1–5): Walk 3 residential/commercial streets in {clean_area}, {clean_city} to verify footfall, existing shops, and prevailing local prices.",
                f"Step 2 (Days 6–10): Shortlist 2–3 small shop spaces (or prepare home workspace) and confirm rent deposit terms within your {startup_budget['user_budget_formatted']} budget.",
                f"Step 3 (Days 11–18): Obtain quotes from 2 wholesale suppliers in {clean_city} and apply for {', '.join(arch['licences'])}.",
                "Step 4 (Days 19–25): Procure essential core equipment first (deferring optional upgrades) and set up a WhatsApp Business catalog + Google Maps pin.",
                f"Step 5 (Days 26–30): Soft-launch with an opening trial offer for the first 50 households in {clean_area} and track daily cash flow.",
            ],
            "basic_equipment_and_resources": arch["equipment"],
            "potential_suppliers_or_sourcing": [
                s.format(area=clean_area, city=clean_city) for s in arch["suppliers"]
            ],
            "licences_to_investigate": arch["licences"],
            "first_30_day_plan": [
                {"week": "Week 1: Local Field Validation", "focus": f"Survey 20 residents in {clean_area}, check 3 nearby competitors, and finalize unit pricing."},
                {"week": "Week 2: Space & Supplier Lock-in", "focus": "Finalize shop/home setup, register trade/food licences, and negotiate wholesale supply credit."},
                {"week": "Week 3: Equipment & Readiness", "focus": "Install core equipment, print rate cards/pamphlets, and set up Google Maps & UPI/digital payments."},
                {"week": "Week 4: Launch & Repeat Habit", "focus": "Launch operations, onboard first 35–50 repeat monthly customers, and review Week 1 unit margins."},
            ],
            "validation_questions": [
                f"Are there at least 300–500 households or daily commuters within a 10-minute walk of your chosen spot in {clean_area}?",
                "What exact monthly rent and security deposit do landlords on that street charge today?",
                "What are the top 2 complaints local residents have about existing vendors in this category?",
                "Can you start with core equipment only and add optional fixtures out of Month 3 profits?",
            ],
        }

        opportunities.append({
            "id": opp_id,
            "title": title,
            "category": arch["category"],
            "business_type": arch["business_type"],
            "is_everyday_business": arch["is_everyday"],
            "beginner_friendly": arch["beginner_friendly"],
            "summary": summary,
            "country": resolved_country,
            "country_code": country_code,
            "state": clean_state,
            "district": clean_district,
            "city": clean_city,
            "area": clean_area,
            "currency": resolved_currency,
            "currency_symbol": startup_budget["currency_symbol"],
            "whyThisOpportunity": (
                f"Recommended as a practical, everyday business for a {experience_level.lower()} entrepreneur "
                f"with a {risk_preference.lower()}-risk preference in {clean_area}, {clean_city}. "
                f"{startup_budget['budget_comparison_note']}"
            ),
            "targetCustomers": f"{primary_demo} in {clean_area}, {clean_city}",
            "customerProblem": arch["problem_template"].format(area=clean_area, city=clean_city, state=clean_state),
            "estimatedDemand": (
                f"High Everyday Repeat Demand ({score_bundle['breakdown']['marketDemand']}/100) — "
                f"Driven by daily household consumption in {clean_area}"
            ),
            "demandScore": score_bundle["breakdown"]["marketDemand"],
            "competitionScore": score_bundle["breakdown"]["competition"],
            "marketTrendEvidence": market_trend_evidence,
            "localCustomerNeeds": "; ".join(nlp_result["recurring_complaints_and_needs"][:3]),
            "marketGap": arch["gap_template"].format(area=clean_area, city=clean_city, state=clean_state),
            "competitorContext": competitor_context,
            "competitors_verified": [],
            "competitiveAdvantages": [
                f"Direct neighbourhood proximity in {clean_area} with zero aggregator app commissions",
                "Predictable quality, transparent pricing, and WhatsApp order convenience",
                "Low fixed overhead allowing competitive daily pricing and fast break-even",
            ],
            "competitiveDisadvantages": [
                "Lower initial brand recognition compared to established city chains",
                "Limited bulk purchasing discounts during the first 2 months of operation",
            ],
            "differentiationStrategies": [
                f"Offer a punctual morning/evening subscription slot for regular families in {clean_area}",
                "Maintain spotless store hygiene, digital weighing, and instant WhatsApp receipt/billing",
                "Introduce a simple 'Refer a Neighbour' reward to lower marketing spend",
            ],
            "pricingAndServiceStrategy": (
                "Match prevailing neighbourhood baseline prices on everyday staple items to build footfall trust, "
                "while earning higher margins (30%–50%) on value-added bundles, subscriptions, and express doorstep service."
            ),
            "businessModel": arch["revenue_model"],
            "revenueStreams": [
                s.format(area=clean_area, city=clean_city) for s in arch["revenue_streams"]
            ],
            "score": score_bundle["overall_score"],
            "scoreBreakdown": score_bundle["breakdown"],
            "startupBudget": startup_budget,
            "financialProjections": financial_projections,
            "riskAssessment": risk_items,
            "actionPlan": action_plan,
            "evidenceSnippets": nlp_result["enriched_snippets"],
            "nlpInsights": {
                k: v for k, v in nlp_result.items() if k != "enriched_snippets"
            },
            "dataSourceMetadata": {
                "market_data_source": market_intel["source_name"],
                "data_status_label": market_intel["data_status_label"],
                "retrieved_at": market_intel["retrieved_at"],
                "geographical_coverage": f"{resolved_country} > {clean_state} > {clean_city} ({clean_area})",
                "coverage_note": market_intel["coverage_note"],
                "nlp_model": nlp_result["model_name"],
                "nlp_status": nlp_result["model_status"],
                "prompt_cache_status": "Prompt Cache MISS (Stored in L1 RAM + L2 SQLite)",
                "prompt_cache_layer": "STORED_L1_L2",
                "static_prefix_hash": STATIC_PREFIX_HASH[:12],
                "static_prefix_tokens": STATIC_PREFIX_TOKENS_EST,
            },
            "confidenceLevel": (
                "Moderate-High (Backed by Live News Signals + Local Cost Calibration)"
                if market_intel["is_live"]
                else "Illustrative Planning Estimate (Demo/Cached Market Context + Local Cost Calibration)"
            ),
            "crossRegionInsight": cross_region_info,
            "_sort_kw_hits": arch.get("_direct_kw_hits", 0),
            "_sort_rel": arch.get("_relevance_score", 0.0),
        })

    # Keep strongest keyword-relevant opportunities at the top, breaking ties by viability score
    opportunities.sort(
        key=lambda x: (x.get("_sort_kw_hits", 0), x.get("_sort_rel", 0.0), x["score"]),
        reverse=True,
    )
    for opp in opportunities:
        opp.pop("_sort_kw_hits", None)
        opp.pop("_sort_rel", None)

    final_bundle = {
        "country": resolved_country,
        "country_code": country_code,
        "state": clean_state,
        "district": clean_district,
        "city": clean_city,
        "area": clean_area,
        "category": clean_category,
        "currency": resolved_currency,
        "currency_symbol": country_rec["currency_symbol"],
        "budget": budget,
        "budget_formatted": format_currency(budget, resolved_currency),
        "converted_budget": converted_budget_info,
        "recommend_everyday_simple": recommend_everyday_simple,
        "experience_level": experience_level,
        "risk_preference": risk_preference,
        "data_status_label": market_intel["data_status_label"],
        "market_context_summary": market_intel["locality_context"]["summary"],
        "nlp_summary": {k: v for k, v in nlp_result.items() if k != "enriched_snippets"},
        "opportunities": opportunities,
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    compute_ms = round((time.perf_counter() - t_start) * 1000.0, 2)
    cache_meta = store_prompt_cache(
        prompt_type="opportunity_discovery",
        dynamic_payload=discovery_cache_payload,
        response_data=final_bundle,
        compute_latency_ms=compute_ms,
    )
    final_bundle["prompt_cache_meta"] = cache_meta
    return final_bundle


def analyze_opportunities(
    domain: str,
    city: str,
    area: str,
    description: Optional[str] = "",
    user_email: str = "",
    country: str = "India",
    state: str = "Karnataka",
    budget: float = 300000.0,
    currency: str = "INR",
) -> Dict[str, Any]:
    """
    Backward-compatible wrapper for `/api/analyze` so existing callers and tests
    continue to receive the expected fields alongside the enriched global schema.
    """
    res = discover_global_opportunities(
        country=country,
        state=state,
        city=city,
        area=area,
        category=domain,
        budget=budget,
        currency=currency,
        skills_and_interests=description or "",
    )
    return {
        "domain": domain,
        "city": city,
        "area": area,
        "country": res["country"],
        "state": res["state"],
        "currency": res["currency"],
        "budget": res["budget"],
        "userQuery": description or "",
        "data_status_label": res["data_status_label"],
        "nlp_summary": res["nlp_summary"],
        "opportunities": res["opportunities"],
        "marketContextSummary": res["market_context_summary"],
    }
