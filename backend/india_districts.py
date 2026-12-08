from typing import Dict, List, Any, Optional
INDIA_STATES_AND_DISTRICTS: Dict[str, List[str]] = {
    # --- 28 STATES ---
    "Andhra Pradesh": [
        "Alluri Sitharama Raju", "Anakapalli", "Anantapur", "Annamayya", "Bapatla",
        "Chittoor", "Dr. B.R. Ambedkar Konaseema", "East Godavari", "Eluru", "Guntur",
        "Kakinada", "Krishna", "Kurnool", "Nandyal", "NTR", "Palnadu",
        "Parvathipuram Manyam", "Prakasam", "Sri Potti Sriramulu Nellore",
        "Sri Sathya Sai", "Srikakulam", "Tirupati", "Visakhapatnam", "Vizianagaram",
        "West Godavari", "YSR Kadapa",
    ],
    "Arunachal Pradesh": [
        "Anjaw", "Bichom", "Changlang", "Dibang Valley", "East Kameng", "East Siang",
        "Kamle", "Keyi Panyor", "Kra Daadi", "Kurung Kumey", "Lepa Rada", "Lohit",
        "Longding", "Lower Dibang Valley", "Lower Siang", "Lower Subansiri", "Namsai",
        "Pakke Kessang", "Papum Pare", "Shi Yomi", "Siang", "Tawang", "Tirap",
        "Upper Siang", "Upper Subansiri", "West Kameng", "West Siang",
    ],
    "Assam": [
        "Bajali", "Baksa", "Barpeta", "Biswanath", "Bongaigaon", "Cachar", "Charaideo",
        "Chirang", "Darrang", "Dhemaji", "Dhubri", "Dibrugarh", "Dima Hasao",
        "Goalpara", "Golaghat", "Hailakandi", "Hojai", "Jorhat", "Kamrup",
        "Kamrup Metropolitan", "Karbi Anglong", "Karimganj", "Kokrajhar", "Lakhimpur",
        "Majuli", "Morigaon", "Nagaon", "Nalbari", "Sivasagar", "Sonitpur",
        "South Salmara-Mankachar", "Tamulpur", "Tinsukia", "Udalguri",
        "West Karbi Anglong",
    ],
    "Bihar": [
        "Araria", "Arwal", "Aurangabad", "Banka", "Begusarai", "Bhagalpur", "Bhojpur",
        "Buxar", "Darbhanga", "East Champaran", "Gaya", "Gopalganj", "Jamui",
        "Jehanabad", "Kaimur", "Katihar", "Khagaria", "Kishanganj", "Lakhisarai",
        "Madhepura", "Madhubani", "Munger", "Muzaffarpur", "Nalanda", "Nawada",
        "Patna", "Purnia", "Rohtas", "Saharsa", "Samastipur", "Saran", "Sheikhpura",
        "Sheohar", "Sitamarhi", "Siwan", "Supaul", "Vaishali", "West Champaran",
    ],
    "Chhattisgarh": [
        "Balod", "Baloda Bazar", "Balrampur", "Bastar", "Bemetara", "Bijapur",
        "Bilaspur", "Dantewada", "Dhamtari", "Durg", "Gariaband",
        "Gaurela-Pendra-Marwahi", "Janjgir-Champa", "Jashpur", "Kabirdham", "Kanker",
        "Khairagarh-Chhuikhadan-Gandai", "Kondagaon", "Korba", "Koriya", "Mahasamund",
        "Manendragarh-Chirmiri-Bharatpur", "Mohla-Manpur-Ambagarh Chowki", "Mungeli",
        "Narayanpur", "Raigarh", "Raipur", "Rajnandgaon", "Sakti",
        "Sarangarh-Bilaigarh", "Sukma", "Surajpur", "Surguja",
    ],
    "Goa": [
        "North Goa", "South Goa",
    ],
    "Gujarat": [
        "Ahmedabad", "Amreli", "Anand", "Aravalli", "Banaskantha", "Bharuch",
        "Bhavnagar", "Botad", "Chhota Udaipur", "Dahod", "Dang", "Devbhoomi Dwarka",
        "Gandhinagar", "Gir Somnath", "Jamnagar", "Junagadh", "Kheda", "Kutch",
        "Mahisagar", "Mehsana", "Morbi", "Narmada", "Navsari", "Panchmahal", "Patan",
        "Porbandar", "Rajkot", "Sabarkantha", "Surat", "Surendranagar", "Tapi",
        "Vadodara", "Valsad",
    ],
    "Haryana": [
        "Ambala", "Bhiwani", "Charkhi Dadri", "Faridabad", "Fatehabad", "Gurugram",
        "Hisar", "Jhajjar", "Jind", "Kaithal", "Karnal", "Kurukshetra", "Mahendragarh",
        "Nuh", "Palwal", "Panchkula", "Panipat", "Rewari", "Rohtak", "Sirsa",
        "Sonipat", "Yamunanagar",
    ],
    "Himachal Pradesh": [
        "Bilaspur", "Chamba", "Hamirpur", "Kangra", "Kinnaur", "Kullu",
        "Lahaul and Spiti", "Mandi", "Shimla", "Sirmaur", "Solan", "Una",
    ],
    "Jharkhand": [
        "Bokaro", "Chatra", "Deoghar", "Dhanbad", "Dumka", "East Singhbhum", "Garhwa",
        "Giridih", "Godda", "Gumla", "Hazaribagh", "Jamtara", "Khunti", "Koderma",
        "Latehar", "Lohardaga", "Pakur", "Palamu", "Ramgarh", "Ranchi", "Sahebganj",
        "Seraikela Kharsawan", "Simdega", "West Singhbhum",
    ],
    "Karnataka": [
        "Bagalkote", "Ballari", "Belagavi", "Bengaluru Rural", "Bengaluru Urban",
        "Bidar", "Chamarajanagar", "Chikkaballapura", "Chikkamagaluru", "Chitradurga",
        "Dakshina Kannada", "Davanagere", "Dharwad", "Gadag", "Hassan", "Haveri",
        "Kalaburagi", "Kodagu", "Kolar", "Koppal", "Mandya", "Mysuru", "Raichur",
        "Ramanagara", "Shivamogga", "Tumakuru", "Udupi", "Uttara Kannada",
        "Vijayanagara", "Vijayapura", "Yadgir",
    ],
    "Kerala": [
        "Alappuzha", "Ernakulam", "Idukki", "Kannur", "Kasaragod", "Kollam",
        "Kottayam", "Kozhikode", "Malappuram", "Palakkad", "Pathanamthitta",
        "Thiruvananthapuram", "Thrissur", "Wayanad",
    ],
    "Madhya Pradesh": [
        "Agar Malwa", "Alirajpur", "Anuppur", "Ashoknagar", "Balaghat", "Barwani",
        "Betul", "Bhind", "Bhopal", "Burhanpur", "Chhatarpur", "Chhindwara", "Damoh",
        "Datia", "Dewas", "Dhar", "Dindori", "Guna", "Gwalior", "Harda", "Indore",
        "Jabalpur", "Jhabua", "Katni", "Khandwa", "Khargone", "Maihar", "Mandla",
        "Mandsaur", "Mauganj", "Morena", "Narmadapuram", "Narsinghpur", "Neemuch",
        "Niwari", "Pandhurna", "Panna", "Raisen", "Rajgarh", "Ratlam", "Rewa",
        "Sagar", "Satna", "Sehore", "Seoni", "Shahdol", "Shajapur", "Sheopur",
        "Shivpuri", "Sidhi", "Singrauli", "Tikamgarh", "Ujjain", "Umaria", "Vidisha",
    ],
    "Maharashtra": [
        "Ahilyanagar (Ahmednagar)", "Akola", "Amravati", "Beed", "Bhandara",
        "Buldhana", "Chandrapur", "Chhatrapati Sambhajinagar", "Dharashiv", "Dhule",
        "Gadchiroli", "Gोंदिया (Gondia)", "Hingoli", "Jalgaon", "Jalna", "Kolhapur",
        "Latur", "Mumbai City", "Mumbai Suburban", "Nagpur", "Nanded", "Nandurbar",
        "Nashik", "Palghar", "Parbhani", "Pune", "Raigad", "Ratnagiri", "Sangli",
        "Satara", "Sindhudurg", "Solapur", "Thane", "Wardha", "Washim", "Yavatmal",
    ],
    "Manipur": [
        "Bishnupur", "Chandel", "Churachandpur", "Imphal East", "Imphal West",
        "Jiribam", "Kakching", "Kamjong", "Kangpokpi", "Noney", "Pherzawl",
        "Senapati", "Tamenglong", "Tengnoupal", "Thoubal", "Ukhrul",
    ],
    "Meghalaya": [
        "East Garo Hills", "East Jaintia Hills", "East Khasi Hills",
        "Eastern West Khasi Hills", "North Garo Hills", "Ri Bhoi",
        "South Garo Hills", "South West Garo Hills", "South West Khasi Hills",
        "West Garo Hills", "West Jaintia Hills", "West Khasi Hills",
    ],
    "Mizoram": [
        "Aizawl", "Champhai", "Hnahthial", "Khawzawl", "Kolasib", "Lawngtlai",
        "Lunglei", "Mamit", "Saitual", "Serchhip", "Siaha",
    ],
    "Nagaland": [
        "Chümoukedima", "Dimapur", "Kiphire", "Kohima", "Longleng", "Mokokchung",
        "Mon", "Niuland", "Noklak", "Peren", "Phek", "Shamator", "Tseminyü",
        "Tuensang", "Wokha", "Zünheboto",
    ],
    "Odisha": [
        "Angul", "Balangir", "Balasore", "Bargarh", "Bhadrak", "Boudh", "Cuttack",
        "Deogarh", "Dhenkanal", "Gajapati", "Ganjam", "Jagatsinghpur", "Jajpur",
        "Jharsuguda", "Kalahandi", "Kandhamal", "Kendrapara", "Kendujhar", "Khordha",
        "Koraput", "Malkangiri", "Mayurbhanj", "Nabarangpur", "Nayagarh", "Nuapada",
        "Puri", "Rayagada", "Sambalpur", "Subarnapur", "Sundargarh",
    ],
    "Punjab": [
        "Amritsar", "Barnala", "Bathinda", "Faridkot", "Fatehgarh Sahib", "Fazilka",
        "Ferozepur", "Gurdaspur", "Hoshiarpur", "Jalandhar", "Kapurthala", "Ludhiana",
        "Malerkotla", "Mansa", "Moga", "Mohali (SAS Nagar)", "Muktsar", "Pathankot",
        "Patiala", "Rupnagar", "Sangrur", "Shaheed Bhagat Singh Nagar", "Tarn Taran",
    ],
    "Rajasthan": [
        "Ajmer", "Alwar", "Anupgarh", "Balotra", "Banswara", "Baran", "Barmer",
        "Beawar", "Bharatpur", "Bhilwara", "Bikaner", "Bundi", "Chittorgarh", "Churu",
        "Dausa", "Deeg", "Dholpur", "Didwana-Kuchaman", "Dudu", "Dungarpur",
        "Ganganagar", "Gangapur City", "Hanumangarh", "Jaipur", "Jaisalmer", "Jalore",
        "Jhalawar", "Jhunjhunu", "Jodhpur", "Karauli", "Kekri", "Khairthal-Tijara",
        "Kota", "Kotputli-Behror", "Nagaur", "Neem Ka Thana", "Pali", "Phalodi",
        "Pratapgarh", "Rajsamand", "Salumbar", "Sanchore", "Sawai Madhopur",
        "Shahpura", "Sikar", "Sirohi", "Tonk", "Udaipur",
    ],
    "Sikkim": [
        "Gangtok", "Gyalshing", "Mangan", "Namchi", "Pakyong", "Soreng",
    ],
    "Tamil Nadu": [
        "Ariyalur", "Chengalpattu", "Chennai", "Coimbatore", "Cuddalore",
        "Dharmapuri", "Dindigul", "Erode", "Kallakurichi", "Kanchipuram",
        "Kanniyakumari", "Karur", "Krishnagiri", "Madurai", "Mayiladuthurai",
        "Nagapattinam", "Namakkal", "Nilgiris", "Perambalur", "Pudukkottai",
        "Ramanathapuram", "Ranipet", "Salem", "Sivaganga", "Tenkasi", "Thanjavur",
        "Theni", "Thoothukudi", "Tiruchirappalli", "Tirunelveli", "Tirupathur",
        "Tiruppur", "Tiruvallur", "Tiruvannamalai", "Tiruvarur", "Vellore",
        "Viluppuram", "Virudhunagar",
    ],
    "Telangana": [
        "Adilabad", "Bhadradri Kothagudem", "Hanumakonda", "Hyderabad", "Jagtial",
        "Jangaon", "Jayashankar Bhupalpally", "Jogulamba Gadwal", "Kamareddy",
        "Karimnagar", "Khammam", "Kumuram Bheem Asifabad", "Mahabubabad",
        "Mahabubnagar", "Mancherial", "Medak", "Medchal-Malkajgiri", "Mulugu",
        "Nagarkurnool", "Nalgonda", "Narayanpet", "Nirmal", "Nizamabad",
        "Peddapalli", "Rajanna Sircilla", "Rangareddy", "Sangareddy", "Siddipet",
        "Suryapet", "Vikarabad", "Wanaparthy", "Warangal", "Yadadri Bhuvanagiri",
    ],
    "Tripura": [
        "Dhalai", "Gomati", "Khowai", "North Tripura", "Sepahijala", "South Tripura",
        "Unakoti", "West Tripura",
    ],
    "Uttar Pradesh": [
        "Agra", "Aligarh", "Ambedkar Nagar", "Amethi", "Amroha", "Auraiya", "Ayodhya",
        "Azamgarh", "Baghpat", "Bahraich", "Ballia", "Balrampur", "Banda",
        "Barabanki", "Bareilly", "Basti", "Bhadohi", "Bijnor", "Budaun",
        "Bulandshahr", "Chandauli", "Chitrakoot", "Deoria", "Etah", "Etawah",
        "Farrukhabad", "Fatehpur", "Firozabad", "Gautam Buddha Nagar", "Ghaziabad",
        "Ghazipur", "Gonda", "Gorakhpur", "Hamirpur", "Hapur", "Hardoi", "Hathras",
        "Jalaun", "Jaunpur", "Jhansi", "Kannauj", "Kanpur Dehat", "Kanpur Nagar",
        "Kasganj", "Kaushambi", "Kheri", "Kushinagar", "Lalitpur", "Lucknow",
        "Maharajganj", "Mahoba", "Mainpuri", "Mathura", "Mau", "Meerut", "Mirzapur",
        "Moradabad", "Muzaffarnagar", "Pilibhit", "Pratapgarh", "Prayagraj",
        "Raebareli", "Rampur", "Saharanpur", "Sambhal", "Sant Kabir Nagar",
        "Shahjahanpur", "Shamli", "Shravasti", "Siddharthnagar", "Sitapur",
        "Sonbhadra", "Sultanpur", "Unnao", "Varanasi",
    ],
    "Uttarakhand": [
        "Almora", "Bageshwar", "Chamoli", "Champawat", "Dehradun", "Haridwar",
        "Nainital", "Pauri Garhwal", "Pithoragarh", "Rudraprayag", "Tehri Garhwal",
        "Udham Singh Nagar", "Uttarkashi",
    ],
    "West Bengal": [
        "Alipurduar", "Bankura", "Birbhum", "Cooch Behar", "Dakshin Dinajpur",
        "Darjeeling", "Hooghly", "Howrah", "Jalpaiguri", "Jhargram", "Kalimpong",
        "Kolkata", "Malda", "Murshidabad", "Nadia", "North 24 Parganas",
        "Paschim Bardhaman", "Paschim Medinipur", "Purba Bardhaman",
        "Purba Medinipur", "Purulia", "South 24 Parganas", "Uttar Dinajpur",
    ],

    # --- 8 UNION TERRITORIES ---
    "Andaman and Nicobar Islands": [
        "Nicobar", "North and Middle Andaman", "South Andaman",
    ],
    "Chandigarh": [
        "Chandigarh",
    ],
    "Dadra and Nagar Haveli and Daman and Diu": [
        "Dadra and Nagar Haveli", "Daman", "Diu",
    ],
    "Delhi (NCT)": [
        "Central Delhi", "East Delhi", "New Delhi", "North Delhi",
        "North East Delhi", "North West Delhi", "Shahdara", "South Delhi",
        "South East Delhi", "South West Delhi", "West Delhi",
    ],
    "Jammu and Kashmir": [
        "Anantnag", "Bandipora", "Baramulla", "Budgam", "Doda", "Ganderbal", "Jammu",
        "Kathua", "Kishtwar", "Kulgam", "Kupwara", "Poonch", "Pulwama", "Rajouri",
        "Ramban", "Reasi", "Samba", "Shopian", "Srinagar", "Udhampur",
    ],
    "Ladakh": [
        "Kargil", "Leh",
    ],
    "Lakshadweep": [
        "Lakshadweep",
    ],
    "Puducherry": [
        "Karaikal", "Mahe", "Puducherry", "Yanam",
    ],
}

# Normalize Gondia label cleanly
INDIA_STATES_AND_DISTRICTS["Maharashtra"] = [
    "Gondia" if "Gondia" in d else d for d in INDIA_STATES_AND_DISTRICTS["Maharashtra"]
]

# ==============================================================================
# 2. VERIFIED DISTRICT -> CITIES & MUNICIPAL TOWNS MAPPING
# ==============================================================================
# Maps districts to their verified municipal corporations, city councils, and taluk towns.
INDIA_DISTRICT_CITIES: Dict[str, List[str]] = {
    # Karnataka (All 31 Districts)
    "Shivamogga": ["Shivamogga", "Bhadravati", "Sagara", "Shikaripura", "Thirthahalli", "Soraba", "Hosanagara"],
    "Bengaluru Urban": ["Bengaluru", "Yelahanka", "Kengeri", "Whitefield", "Electronic City", "Anekal", "Dasarahalli", "Mahadevapura"],
    "Bengaluru Rural": ["Devanahalli", "Doddaballapura", "Hoskote", "Nelamangala", "Vijayapura Town"],
    "Mysuru": ["Mysuru", "Nanjangud", "Hunsur", "Krishnarajanagara", "T. Narasipura", "Periyapatna", "H.D. Kote"],
    "Dakshina Kannada": ["Mangaluru", "Puttur", "Bantwal", "Moodbidri", "Sullia", "Belthangady", "Ullal"],
    "Udupi": ["Udupi", "Manipal", "Kundapura", "Karkala", "Brahmavar", "Byndoor", "Kaup"],
    "Dharwad": ["Hubballi", "Dharwad", "Kalghatgi", "Kundgol", "Navalgund", "Alnavar"],
    "Belagavi": ["Belagavi", "Gokak", "Chikkodi", "Athani", "Bailhongal", "Savadatti", "Ramdurg", "Nipani"],
    "Ballari": ["Ballari", "Sandur", "Siruguppa", "Kurugodu", "Kampli"],
    "Vijayanagara": ["Hosapete", "Harapanahalli", "Hagaribommanahalli", "Kudligi", "Kotturu", "Hoovina Hadagali"],
    "Davanagere": ["Davanagere", "Harihar", "Channagiri", "Honnali", "Jagalur", "Nyamathi"],
    "Tumakuru": ["Tumakuru", "Tiptur", "Sira", "Gubbi", "Kunigal", "Madhugiri", "Chikkanayakanahalli", "Pavagada"],
    "Chikkamagaluru": ["Chikkamagaluru", "Kadur", "Tarikere", "Mudigere", "Koppa", "Sringeri", "Narasimharajapura"],
    "Hassan": ["Hassan", "Arsikere", "Channarayapatna", "Holenarasipura", "Sakleshpur", "Belur", "Alur"],
    "Mandya": ["Mandya", "Maddur", "Malavalli", "Srirangapatna", "Pandavapura", "Krishnarajpet", "Nagamangala"],
    "Kodagu": ["Madikeri", "Kushalnagar", "Virajpet", "Gonikoppal", "Somwarpet"],
    "Chitradurga": ["Chitradurga", "Hiriyur", "Challakere", "Hosadurga", "Holalkere", "Molakalmuru"],
    "Haveri": ["Haveri", "Ranebennur", "Byadgi", "Hangal", "Savanur", "Shiggaon", "Hirekerur"],
    "Gadag": ["Gadag-Betageri", "Lakshmeshwar", "Ron", "Nargund", "Mundargi", "Shirahatti"],
    "Uttara Kannada": ["Karwar", "Sirsi", "Dandeli", "Kumta", "Bhatkal", "Honnavar", "Ankola", "Haliyal", "Yellapur"],
    "Bagalkote": ["Bagalkote", "Jamkhandi", "Mudhol", "Ilkal", "Rabkavi-Banhatti", "Badami", "Guledgudda", "Hungund"],
    "Vijayapura": ["Vijayapura", "Indi", "Muddebihal", "Basavana Bagewadi", "Sindagi", "Talikoti"],
    "Kalaburagi": ["Kalaburagi", "Shahabad", "Wadi", "Sedam", "Chittapur", "Aland", "Afzalpur", "Jevargi"],
    "Bidar": ["Bidar", "Basavakalyan", "Bhalki", "Humnabad", "Aurad", "Chitgoppa"],
    "Raichur": ["Raichur", "Sindhanur", "Manvi", "Lingsugur", "Devadurga", "Maski"],
    "Koppal": ["Koppal", "Gangavathi", "Kushtagi", "Yelburga", "Karatagi"],
    "Yadgir": ["Yadgir", "Shorapur", "Shahapur", "Gurmitkal"],
    "Kolar": ["Kolar", "Robertsonpet (KGF)", "Bangarapet", "Malur", "Mulbagal", "Srinivaspur"],
    "Chikkaballapura": ["Chikkaballapura", "Chintamani", "Gauribidanur", "Sidlaghatta", "Bagepalli"],
    "Ramanagara": ["Ramanagara", "Channapatna", "Kanakapura", "Magadi", "Bidadi"],
    "Chamarajanagar": ["Chamarajanagar", "Kollegal", "Gundlupet", "Yelandur", "Hanur"],

    # Maharashtra
    "Pune": ["Pune", "Pimpri-Chinchwad", "Baramati", "Lonavala", "Talegaon Dabhade", "Chakan", "Alandi", "Daund", "Shirur"],
    "Mumbai City": ["Mumbai", "South Mumbai", "Dadar", "Lower Parel", "Worli", "Colaba", "Fort"],
    "Mumbai Suburban": ["Andheri", "Bandra", "Borivali", "Kurla", "Goregaon", "Malad", "Kandivali", "Powai", "Ghatkopar", "Mulund"],
    "Thane": ["Thane", "Navi Mumbai", "Kalyan-Dombivli", "Ulhasnagar", "Mira-Bhayandar", "Bhiwandi", "Ambernath", "Badlapur"],
    "Nagpur": ["Nagpur", "Kamptee", "Hingna", "Katol", "Umred", "Ramtek", "Savner"],
    "Nashik": ["Nashik", "Malegaon", "Sinnar", "Manmad", "Igatpuri", "Yeola", "Ozar"],
    "Chhatrapati Sambhajinagar": ["Chhatrapati Sambhajinagar (Aurangabad)", "Paithan", "Vaijapur", "Gangapur", "Sillod"],
    "Kolhapur": ["Kolhapur", "Ichalkaranji", "Jaysingpur", "Kagal", "Gadhinglaj"],
    "Solapur": ["Solapur", "Pandharpur", "Barshi", "Akkalkot", "Akluj", "Sangola"],
    "Amravati": ["Amravati", "Achalpur", "Anjangaon", "Warud", "Morshi"],
    "Satara": ["Satara", "Karad", "Phaltan", "Wai", "Mahabaleshwar"],
    "Sangli": ["Sangli", "Miraj", "Islampur", "Vita", "Tasgaon"],
    "Raigad": ["Panvel", "Alibag", "Khopoli", "Karjat", "Uran", "Pen", "Mahad"],
    "Palghar": ["Palghar", "Vasai-Virar", "Boisar", "Dahanu"],

    # Tamil Nadu
    "Chennai": ["Chennai", "Tambaram", "Avadi", "Ambattur", "Guindy", "Adyar"],
    "Coimbatore": ["Coimbatore", "Pollachi", "Mettupalayam", "Valparai", "Sulur", "Karumathampatti"],
    "Madurai": ["Madurai", "Melur", "Tirumangalam", "Usilampatti"],
    "Tiruchirappalli": ["Tiruchirappalli", "Srirangam", "Manapparai", "Thuraiyur", "Lalgudi"],
    "Salem": ["Salem", "Mettur", "Attur", "Edappadi", "Omalur"],
    "Tiruppur": ["Tiruppur", "Avinashi", "Palladam", "Udumalaipettai", "Dharapuram", "Kangeyam"],
    "Erode": ["Erode", "Gobichettipalayam", "Bhavani", "Perundurai", "Sathyamangalam"],
    "Vellore": ["Vellore", "Katpadi", "Gudiyatham", "Pernambut"],
    "Chengalpattu": ["Chengalpattu", "Mahabalipuram", "Maraimalai Nagar", "Madurantakam", "Kelambakkam"],
    "Kanchipuram": ["Kanchipuram", "Sriperumbudur", "Oragadam", "Walajabad"],
    "Tirunelveli": ["Tirunelveli", "Palayamkottai", "Ambasamudram", "Valliyur"],
    "Thoothukudi": ["Thoothukudi", "Kovilpatti", "Tiruchendur", "Kayalpattinam"],
    "Thanjavur": ["Thanjavur", "Kumbakonam", "Pattukkottai"],

    # Telangana
    "Hyderabad": ["Hyderabad", "Secunderabad", "Charminar", "Jubilee Hills", "Banjara Hills", "Ameerpet", "Begumpet"],
    "Rangareddy": ["Gachibowli", "Madhapur", "Kondapur", "Manikonda", "Shamshabad", "LB Nagar", "Ibrahimpatnam"],
    "Medchal-Malkajgiri": ["Kukatpally", "Kompally", "Uppal", "Alwal", "Malkajgiri", "Medchal", "Quthbullapur"],
    "Hanumakonda": ["Hanumakonda", "Warangal Urban", "Kazipet", "Hasanparthy"],
    "Warangal": ["Warangal", "Narsampet", "Wardhannapet"],
    "Karimnagar": ["Karimnagar", "Huzurabad", "Jammikunta"],
    "Nizamabad": ["Nizamabad", "Bodhan", "Armoor"],
    "Khammam": ["Khammam", "Sathupalli", "Madhira", "Wyra"],
    "Sangareddy": ["Sangareddy", "Patancheru", "Zaheerabad", "Sadasivpet"],
    "Nalgonda": ["Nalgonda", "Miryalaguda", "Devarakonda"],

    # Andhra Pradesh
    "Visakhapatnam": ["Visakhapatnam", "Gajuwaka", "Madhurawada", "Bheemunipatnam"],
    "NTR": ["Vijayawada", "Ibrahimpatnam", "Nandigama", "Jaggayyapeta"],
    "Guntur": ["Guntur", "Mangalagiri", "Tadepalle", "Tenali", "Ponnur"],
    "Tirupati": ["Tirupati", "Srikalahasti", "Gudur", "Sullurpeta", "Naidupeta"],
    "Kakinada": ["Kakinada", "Samalkot", "Peddapuram", "Tuni"],
    "East Godavari": ["Rajamahendravaram (Rajahmundry)", "Kovvur", "Nidadavole"],
    "Kurnool": ["Kurnool", "Adoni", "Yemmiganur"],
    "Anantapur": ["Anantapur", "Guntakal", "Tadipatri", "Rayadurg"],
    "Sri Potti Sriramulu Nellore": ["Nellore", "Kavali", "Atmakur"],

    # Kerala
    "Ernakulam": ["Kochi", "Aluva", "Kalamassery", "Thrippunithura", "Muvattupuzha", "Perumbavoor", "Angamaly"],
    "Thiruvananthapuram": ["Thiruvananthapuram", "Kazhakkoottam", "Neyyattinkara", "Attingal", "Varkala"],
    "Kozhikode": ["Kozhikode", "Vadakara", "Koyilandy", "Ramanattukara", "Feroke"],
    "Thrissur": ["Thrissur", "Guruvayur", "Chalakudy", "Irinjalakuda", "Kunnamkulam"],
    "Kottayam": ["Kottayam", "Changanassery", "Pala", "Ettumanoor"],
    "Palakkad": ["Palakkad", "Ottapalam", "Shoranur", "Chittur"],
    "Kannur": ["Kannur", "Thalassery", "Payyanur", "Taliparamba"],

    # Gujarat
    "Ahmedabad": ["Ahmedabad", "Sanand", "Bopal", "Viramgam", "Dholka"],
    "Surat": ["Surat", "Bardoli", "Kadodara", "Sachin"],
    "Vadodara": ["Vadodara", "Padra", "Karjan", "Dabhoi"],
    "Rajkot": ["Rajkot", "Gondal", "Jetpur", "Dhoraji"],
    "Gandhinagar": ["Gandhinagar", "Kalol", "Mansa", "Dahegam"],
    "Jamnagar": ["Jamnagar", "Dhrol", "Sikka"],
    "Bhavnagar": ["Bhavnagar", "Mahuva", "Palitana"],
    "Kutch": ["Bhuj", "Gandhidham", "Anjar", "Mundra", "Mandvi"],

    # Delhi (NCT)
    "New Delhi": ["New Delhi", "Connaught Place", "Chanakyapuri", "Parliament Street"],
    "South Delhi": ["Saket", "Hauz Khas", "Greater Kailash", "Malviya Nagar", "Vasant Kunj", "Mehrauli"],
    "South East Delhi": ["Lajpat Nagar", "Nehru Place", "Okhla", "Kalkaji", "Defence Colony", "Sarita Vihar"],
    "West Delhi": ["Rajouri Garden", "Janakpuri", "Punjabi Bagh", "Tilak Nagar", "Paschim Vihar"],
    "South West Delhi": ["Dwarka", "Vasant Vihar", "Najafgarh", "Palam"],
    "North West Delhi": ["Rohini", "Pitampura", "Shalimar Bagh"],
    "Central Delhi": ["Karol Bagh", "Paharganj", "Daryaganj", "Civil Lines"],
    "East Delhi": ["Preet Vihar", "Mayur Vihar", "Laxmi Nagar", "Patparganj"],

    # Haryana & Punjab & Chandigarh
    "Gurugram": ["Gurugram", "Sohna", "Manesar", "Pataudi"],
    "Faridabad": ["Faridabad", "Ballabgarh"],
    "Panchkula": ["Panchkula", "Kalka", "Pinjore"],
    "Karnal": ["Karnal", "Gharaunda", "Assandh"],
    "Panipat": ["Panipat", "Samalkha"],
    "Ambala": ["Ambala", "Ambala Cantt", "Naraingarh"],
    "Chandigarh": ["Chandigarh", "Manimajra"],
    "Ludhiana": ["Ludhiana", "Khanna", "Jagraon"],
    "Amritsar": ["Amritsar", "Ajnala", "Rayya"],
    "Jalandhar": ["Jalandhar", "Phagwara", "Nakodar"],
    "Mohali (SAS Nagar)": ["Mohali", "Zirakpur", "Kharar", "Derabassi"],

    # Uttar Pradesh
    "Gautam Buddha Nagar": ["Noida", "Greater Noida", "Dadri", "Jewar"],
    "Ghaziabad": ["Ghaziabad", "Indirapuram", "Vaishali", "Modinagar", "Loni"],
    "Lucknow": ["Lucknow", "Gomti Nagar", "Hazratganj", "Aliganj"],
    "Kanpur Nagar": ["Kanpur", "Kalyanpur", "Chakeri"],
    "Varanasi": ["Varanasi", "Ramnagar", "Sarnath"],
    "Agra": ["Agra", "Fatehpur Sikri", "Dayalbagh"],
    "Prayagraj": ["Prayagraj", "Naini", "Jhusi"],
    "Meerut": ["Meerut", "Modipuram"],
    "Gorakhpur": ["Gorakhpur", "Sahjanwa"],
    "Ayodhya": ["Ayodhya", "Faizabad"],
    "Mathura": ["Mathura", "Vrindavan"],

    # Rajasthan
    "Jaipur": ["Jaipur", "Sanganer", "Amer", "Chomu", "Bagru"],
    "Jodhpur": ["Jodhpur", "Bilara", "Pipar City"],
    "Udaipur": ["Udaipur", "Fatehnagar", "Bhinder"],
    "Kota": ["Kota", "Ramganj Mandi"],
    "Ajmer": ["Ajmer", "Kishangarh", "Pushkar", "Beawar"],
    "Bikaner": ["Bikaner", "Nokha"],

    # Madhya Pradesh
    "Indore": ["Indore", "Mhow", "Pithampur", "Sanwer"],
    "Bhopal": ["Bhopal", "Bairagarh", "Mandideep", "Kolar Road"],
    "Gwalior": ["Gwalior", "Dabra"],
    "Jabalpur": ["Jabalpur", "Sihora", "Katangi"],
    "Ujjain": ["Ujjain", "Nagda", "Khachrod"],

    # West Bengal
    "Kolkata": ["Kolkata", "Salt Lake (Bidhannagar)", "New Town", "Tollygunge", "Ballygunge"],
    "Howrah": ["Howrah", "Shibpur", "Bally", "Uluberia"],
    "North 24 Parganas": ["Bidhannagar", "Rajarhat", "Barasat", "Barrackpore", "Dum Dum"],
    "Darjeeling": ["Darjeeling", "Siliguri", "Kurseong"],
    "Paschim Bardhaman": ["Durgapur", "Asansol"],

    # Bihar, Odisha, Assam, Jharkhand, Chhattisgarh, Uttarakhand, Goa
    "Patna": ["Patna", "Danapur", "Phulwari Sharif", "Bihta"],
    "Khordha": ["Bhubaneswar", "Jatni", "Khordha Town"],
    "Cuttack": ["Cuttack", "Choudwar"],
    "Kamrup Metropolitan": ["Guwahati", "Dispur", "Sonapur"],
    "Ranchi": ["Ranchi", "Hatia", "Namkum"],
    "East Singhbhum": ["Jamshedpur", "Mango", "Ghatshila"],
    "Raipur": ["Raipur", "Nava Raipur", "Birgaon"],
    "Durg": ["Bhilai", "Durg"],
    "Dehradun": ["Dehradun", "Rishikesh", "Mussoorie", "Vikasnagar"],
    "Haridwar": ["Haridwar", "Roorkee"],
    "North Goa": ["Panaji", "Mapusa", "Calangute", "Porvorim", "Ponda"],
    "South Goa": ["Margao", "Vasco da Gama", "Colva", "Curchorem"],
    "Puducherry": ["Puducherry", "Oulgaret", "Villianur"],
    "Srinagar": ["Srinagar", "Lal Chowk", "Hazratbal"],
    "Jammu": ["Jammu", "Akhnoor", "Bari Brahmana"],
    "Leh": ["Leh", "Nubra"],
}


# ==============================================================================
# 3. VERIFIED CITY/TOWN -> LOCALITIES & AREAS DATASET
# ==============================================================================
INDIA_CITY_LOCALITIES: Dict[str, List[str]] = {
    # Karnataka
    "Shivamogga": [
        "Gandhi Nagar", "Vinoba Nagar", "Gopi Circle", "Savalanga Road",
        "Tunga Nagar", "Kuvempu Road", "B.H. Road", "Durgigudi",
        "Ravindra Nagar", "Gopala Gowda Extension", "Vidyanagar", "Alkola",
    ],
    "Bhadravati": ["Old Town Bhadravati", "New Town", "Paper Town", "B.H. Road Junction", "Jannapura"],
    "Sagara": ["Sagara Town Center", "Jog Road", "Nehru Nagar", "S.N. Nagar"],
    "Shikaripura": ["Town Municipal Market", "Bus Stand Road", "Kote Area"],
    "Thirthahalli": ["Car Street", "Kuvempu Road", "Agumbe Road", "Soppugudde"],
    "Bengaluru": [
        "Whitefield", "Koramangala", "Indiranagar", "Electronic City", "Yelahanka",
        "Jayanagar", "HSR Layout", "Malleshwaram", "JP Nagar", "Marathahalli",
        "Bellandur", "Rajajinagar", "Hebbal", "BTM Layout", "MG Road",
        "Banashankari", "Basavanagudi", "Sarjapur Road",
    ],
    "Bangalore": [
        "Whitefield", "Koramangala", "Indiranagar", "Electronic City", "Yelahanka",
        "Jayanagar", "HSR Layout", "Malleshwaram", "JP Nagar", "Marathahalli",
    ],
    "Mysuru": [
        "Vijayanagar", "Kuvempunagar", "Saraswathipuram", "Hebbal Industrial Area",
        "Jayalakshmipuram", "Gokulam", "Devaraja Market", "Siddhartha Layout",
        "Lakshmipuram", "Bogadi",
    ],
    "Mysore": [
        "Vijayanagar", "Kuvempunagar", "Saraswathipuram", "Hebbal", "Jayalakshmipuram", "Gokulam",
    ],
    "Mangaluru": [
        "Kankanady", "Bejai", "Kadri", "Surathkal", "Hampankatta", "Bendoorwell",
        "Lalbagh", "Falnir", "Kottara Chowki", "Derebail", "Urwa",
    ],
    "Mangalore": [
        "Kankanady", "Bejai", "Kadri", "Surathkal", "Hampankatta", "Bendoorwell",
    ],
    "Udupi": ["Manipal", "Service Bus Stand", "Kalsanka", "Santhekatte", "Adi Udupi", "Malpe Road"],
    "Manipal": ["Tiger Circle", "Eshwar Nagar", "Vidyarathna Nagar", "End Point Road"],
    "Hubballi": ["Vidyanagar", "Keshwapur", "Gokul Road", "Deshpande Nagar", "Navanagar", "Unkal"],
    "Dharwad": ["Saptapur", "Vidyagiri", "Malmaddi", "KCD Circle", "Jubilee Circle"],
    "Belagavi": ["Tilakwadi", "Hindwadi", "Shahapur", "Sadashiv Nagar", "Camp Area", "Udyambag"],
    "Davanagere": ["PJ Extension", "MCC B Block", "Vidyanagar", "Mandipet", "Hadadi Road"],
    "Tumakuru": ["SS Puram", "SIT Extension", "Ashok Nagar", "B.H. Road", "Kyathsandra"],
    "Ballari": ["Gandhi Nagar", "Parvathi Nagar", "Cowl Bazaar", "Royal Circle", "Cantonment"],
    "Hosapete": ["College Road", "Station Road", "Patel Nagar", "Hampi Road"],
    "Chikkamagaluru": ["MG Road", "IG Road", "Basavanahalli", "Vijayapura Extension", "Kalyana Nagara"],
    "Hassan": ["KR Puram", "Vidyanagar", "B.M. Road", "Salagame Road", " Kuvempu Nagar"],
    "Kalaburagi": ["Super Market", "Sedam Road", "Jewargi Colony", "Ram Mandir Circle", "MSK Mill Road"],

    # Maharashtra
    "Pune": [
        "Kothrud", "Hinjewadi", "Viman Nagar", "Baner", "Wakad", "Hadapsar",
        "Kharadi", "Shivajinagar", "Aundh", "Koregaon Park", "Magarpatta",
        "Sinhagad Road", "Deccan Gymkhana", "Swargate",
    ],
    "Pimpri-Chinchwad": ["Pimpri", "Chinchwad", "Akurdi", "Nigdi", "Bhosari", "Pimple Saudagar", "Ravet"],
    "Mumbai": [
        "Andheri West", "Bandra West", "Powai", "Dadar", "Borivali",
        "Lower Parel", "Worli", "Colaba", "Goregaon East", "Malad West",
        "Juhu", "Chembur", "Ghatkopar", "BKC",
    ],
    "Thane": ["Thane West", "Ghodbunder Road", "Majiwada", "Vartak Nagar", "Naupada", "Hiranandani Estate"],
    "Navi Mumbai": ["Vashi", "Nerul", "Belapur", "Kharghar", "Airoli", "Panvel", "Kopar Khairane"],
    "Nagpur": ["Dharampeth", "Sadar", "Sitabuldi", "Wardha Road", "Manish Nagar", "Ramdaspeth", "Trimurti Nagar"],
    "Nashik": ["College Road", "Gangapur Road", "Indira Nagar", "Panchavati", "Cidco", "Satpur"],
    "Chhatrapati Sambhajinagar (Aurangabad)": ["CIDCO", "Nirala Bazar", "Jalna Road", "Usmanpura", "Garkheda"],
    "Kolhapur": ["Rajarampuri", "Shahupuri", "Tarabai Park", "Mahadwar Road"],

    # Telangana
    "Hyderabad": [
        "Hitech City", "Gachibowli", "Madhapur", "Kondapur", "Kukatpally",
        "Banjara Hills", "Jubilee Hills", "Secunderabad", "Ameerpet",
        "Begumpet", "Dilsukhnagar", "Miyapur", "Manikonda", "Abids",
    ],
    "Secunderabad": ["SD Road", "Trimulgherry", "Sainikpuri", "Tarnaka", "Marredpally"],
    "Gachibowli": ["Financial District", "DLF Cyber City", "Nanakramguda", "Telecom Nagar", "Indira Nagar"],
    "Kukatpally": ["KPHB Colony", "JNTU Road", "Moosapet", "Pragathi Nagar", "Nizampet"],
    "Hanumakonda": ["Subedari", "Nakkalagutta", "Kazipet", "Hunter Road", "Naim Nagar"],
    "Warangal": ["Warangal Chowrasta", "Mandi Bazar", "Fort Road", "station Road"],

    # Tamil Nadu
    "Chennai": [
        "T Nagar", "Anna Nagar", "Velachery", "Adyar", "OMR (IT Corridor)",
        "Tambaram", "Guindy", "Nungambakkam", "Mylapore", "Porur",
        "Chromepet", "Besant Nagar", "Ambattur", "Vadapalani",
    ],
    "Coimbatore": ["RS Puram", "Gandhipuram", "Peelamedu", "Saravanampatti", "Saibaba Colony", "Race Course", "Singanallur"],
    "Madurai": ["Anna Nagar", "KK Nagar", "Goripalayam", "SS Colony", "Meenakshi Temple Bazaar", "Bypass Road"],
    "Tiruchirappalli": ["Thillai Nagar", "Srirangam", "Cantonment", "KK Nagar", "Woraiyur"],
    "Salem": ["Fairlands", "Alagapuram", "Junction Main Road", "Shevapet", "Hasthampatti"],
    "Tiruppur": ["Avinashi Road", "Kumaran Road", "PN Road", "Kangeyam Road"],

    # Andhra Pradesh
    "Visakhapatnam": ["MVP Colony", "Dwaraka Nagar", "Gajuwaka", "Madhurawada", "Siripuram", "Seethammadhara"],
    "Vijayawada": ["Benz Circle", "Governorpet", "MG Road", "Auto Nagar", "Patamata", "Bhavanipuram"],
    "Guntur": ["Brodipet", "Arundelpet", "Lakshmipuram", "Vidyanagar"],
    "Tirupati": ["AIR Bypass Road", "Tilak Road", "Alipiri Road", "Renigunta Road", "Balaji Colony"],

    # Kerala
    "Kochi": ["MG Road", "Edappally", "Kakkanad", "Panampilly Nagar", "Kaloor", "Fort Kochi", "Vyttila"],
    "Thiruvananthapuram": ["Technopark (Kazhakkoottam)", "Pattom", "Kowdiar", "Statue Junction", "Thampanoor", "Vazhuthacaud"],
    "Kozhikode": ["Mavoor Road", "SM Street", "Nadakkavu", "Thondayad", "Palayam"],
    "Thrissur": ["Swaraj Round", "East Fort", "Poonkunnam", "Ollur"],

    # Gujarat
    "Ahmedabad": ["Navrangpura", "Satellite", "Prahlad Nagar", "Maninagar", "Bopal", "SG Highway", "Vastrapur", "CG Road"],
    "Surat": ["Adajan", "Vesu", "Varachha", "Piplod", "Ring Road Textile Market", "Katargam"],
    "Vadodara": ["Alkapuri", "Gotri", "Fatehgunj", "Manjalpur", "Sayajigunj"],
    "Rajkot": ["Kalawad Road", "Yagnik Road", "150 Feet Ring Road", "Raiya Road"],
    "Gandhinagar": ["GIFT City", "Sector 16", "Sector 21", "Kudasan", "Sargasan"],

    # Delhi NCR, Haryana, Punjab, UP, Rajasthan, MP, WB
    "New Delhi": ["Connaught Place", "Lajpat Nagar", "Dwarka", "Rohini", "Saket", "Karol Bagh", "Hauz Khas", "Nehru Place"],
    "Noida": ["Sector 18", "Sector 62", "Sector 15", "Greater Noida West", "Sector 137", "Sector 50"],
    "Gurugram": ["Cyber City", "Sector 29", "Sohna Road", "Golf Course Road", "MG Road", "Udyog Vihar", "DLF Phase 4"],
    "Faridabad": ["NIT Faridabad", "Sector 15", "Neelam Chowk", "Ballabgarh"],
    "Chandigarh": ["Sector 17", "Sector 22", "Sector 35", "Industrial Area Phase 1", "Elante / Purv Marg"],
    "Jaipur": ["Malviya Nagar", "Vaishali Nagar", "MI Road", "Mansarovar", "C-Scheme", "Raja Park", "Sitapura"],
    "Lucknow": ["Gomti Nagar", "Hazratganj", "Aliganj", "Indira Nagar", "Alambagh", "Aminabad"],
    "Indore": ["Vijay Nagar", "Palasia", "Rajwada", "Bhawarkua", "Sapna Sangeeta Road", "Super Corridor"],
    "Bhopal": ["MP Nagar", "Arera Colony", "New Market", "Kolar Road", "Hoshangabad Road"],
    "Kolkata": ["Salt Lake (Sector V)", "New Town", "Park Street", "Ballygunge", "Gariahat", "Tollygunge", "Esplanade"],
    "Patna": ["Boring Road", "Kankarbagh", "Frazer Road", "Bailey Road", "Rajendra Nagar"],
    "Bhubaneswar": ["Saheed Nagar", "Patia", "Jayadev Vihar", "Nayapalli", "Rasulgarh"],
    "Guwahati": ["GS Road", "Paltan Bazaar", "Beltola", "Ganeshguri", "Six Mile"],
    "Ranchi": ["Main Road", "Lalpur", "Doranda", "Kanke Road"],
    "Raipur": ["Pandri", "Shankar Nagar", "Telibandha", "GE Road"],
    "Dehradun": ["Rajpur Road", "Clock Tower (Paltan Bazaar)", "Clement Town", "Prem Nagar"],
    "Panaji": ["MG Road Panaji", "Miramar", "Patto Plaza", "Fontainhas"],
}


def get_india_states_list() -> List[str]:
    """Returns all 36 Indian States and Union Territories in alphabetical order."""
    return sorted(INDIA_STATES_AND_DISTRICTS.keys())


def get_districts_for_india_state(state_name: str) -> List[str]:
    """Returns verified districts for the given Indian State or Union Territory."""
    if not state_name:
        return []
    clean = state_name.strip()
    if clean in INDIA_STATES_AND_DISTRICTS:
        return list(INDIA_STATES_AND_DISTRICTS[clean])
    # Case-insensitive lookup + legacy alias handling ('Delhi NCR' -> 'Delhi (NCT)')
    lower_q = clean.lower()
    if lower_q in ("delhi", "delhi ncr", "nct of delhi"):
        return list(INDIA_STATES_AND_DISTRICTS["Delhi (NCT)"])
    for st, dists in INDIA_STATES_AND_DISTRICTS.items():
        if st.lower() == lower_q:
            return list(dists)
    return []


def get_cities_for_india_district(state_name: str, district_name: str) -> List[str]:
    """
    Returns verified cities and municipal towns for the selected Indian district.
    If a district only has its headquarters town in the dataset, returns the district
    headquarters town cleanly without fabricating city names.
    """
    if not district_name:
        return []
    clean_dist = district_name.strip()
    if clean_dist in INDIA_DISTRICT_CITIES:
        return list(INDIA_DISTRICT_CITIES[clean_dist])
    for k, cities in INDIA_DISTRICT_CITIES.items():
        if k.lower() == clean_dist.lower():
            return list(cities)
    # Every Indian district has its eponymous district headquarters municipality/town
    base_hq = clean_dist.split("(")[0].strip()
    return [base_hq]


def get_localities_for_india_city(city_name: str, district_name: Optional[str] = None) -> Dict[str, Any]:
    """
    Returns verified localities/areas for an Indian city along with transparent coverage metadata.
    Never invents fake street names when a town is not in `INDIA_CITY_LOCALITIES`:
      - When `city_name` is in `INDIA_CITY_LOCALITIES`, returns those verified localities with
        `has_verified_micro_localities=True`.
      - Otherwise, returns standard municipal commercial zones for that town and sets
        `has_verified_micro_localities=False` with a clear coverage note so the user can also
        type their exact local area/street name.
    """
    clean_city = (city_name or district_name or "").strip()
    if clean_city in INDIA_CITY_LOCALITIES:
        return {
            "city": clean_city,
            "areas": list(INDIA_CITY_LOCALITIES[clean_city]),
            "has_verified_micro_localities": True,
            "coverage_note": f"Verified neighbourhood dataset for {clean_city}",
        }
    for k, areas in INDIA_CITY_LOCALITIES.items():
        if k.lower() == clean_city.lower():
            return {
                "city": clean_city,
                "areas": list(areas),
                "has_verified_micro_localities": True,
                "coverage_note": f"Verified neighbourhood dataset for {k}",
            }

    # Check if the parent district headquarters has verified localities
    if district_name and district_name.strip() in INDIA_CITY_LOCALITIES:
        d_clean = district_name.strip()
        if clean_city.lower() == d_clean.lower():
            return {
                "city": clean_city,
                "areas": list(INDIA_CITY_LOCALITIES[d_clean]),
                "has_verified_micro_localities": True,
                "coverage_note": f"Verified neighbourhood dataset for {d_clean}",
            }

    return {
        "city": clean_city,
        "areas": [
            f"{clean_city} Main Market & Commercial Bazaar",
            f"{clean_city} Civil Lines & Administrative Zone",
            f"{clean_city} Bus Stand & Transit Corridor",
            f"{clean_city} Residential Extension",
        ],
        "has_verified_micro_localities": False,
        "coverage_note": (
            f"Standard municipal zones shown for {clean_city}. "
            f"Use 'Custom Area / Locality' to enter a specific street or neighbourhood."
        ),
    }


def build_india_states_hierarchy_for_country_payload() -> Dict[str, Dict[str, List[str]]]:
    """
    Builds a backward-compatible `states -> { district_or_city: [areas] }` dictionary
    for India containing all 36 States & Union Territories so existing callers of
    `/api/countries` see all 36 Indian States/UTs immediately.
    """
    states_payload: Dict[str, Dict[str, List[str]]] = {}
    for state_name in get_india_states_list():
        districts = get_districts_for_india_state(state_name)
        dist_map: Dict[str, List[str]] = {}
        for dist in districts:
            cities = get_cities_for_india_district(state_name, dist)
            primary_city = cities[0] if cities else dist
            loc_info = get_localities_for_india_city(primary_city, dist)
            dist_map[dist] = loc_info["areas"]
        states_payload[state_name] = dist_map
    return states_payload
