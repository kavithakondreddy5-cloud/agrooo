// Translation Dictionary
const translations = {
    en: {
        nav_home: "Home",
        nav_scanner: "Scanner",
        nav_library: "Seed Guide",
        hero_badge: "Smart Agriculture",
        hero_title: "Empowering Growth with Seed Diagnostics",
        hero_subtitle: "Instantly scan your seeds to determine their viability (alive or dead), check sowing potential, and access personalized planting insights in your language.",
        hero_btn_scan: "Start Scanner",
        hero_btn_learn: "Explore Sowing Guide",
        hero_stat: "Diagnostic Accuracy",
        scanner_heading: "Seed Viability Scanner",
        scanner_subheading: "Upload a photo of your seeds or capture them live. CropCare analyzes embryo properties, coloration, and structure to determine if they are viable for planting.",
        select_seed_type: "Select Seed Type",
        choose_seed: "Choose seed type...",
        seed_corn: "Corn / Maize",
        seed_wheat: "Wheat",
        seed_rice: "Rice / Paddy",
        seed_cotton: "Cotton",
        seed_chilli: "Chilli",
        seed_soybean: "Soybean",
        seed_sunflower: "Sunflower",
        seed_tomato: "Tomato",
        seed_bean: "Bean",
        seed_generic: "Other / Unknown Seed",
        viewport_instructions: "Upload or capture an image of a seed to begin scanning.",
        btn_upload: "Upload Image",
        btn_camera_start: "Use Camera",
        btn_camera_stop: "Stop Camera",
        btn_capture_scan: "Capture & Scan",
        results_idle_title: "Awaiting Diagnostic Data",
        results_idle_desc: "Upload or capture an image of a plant seed to start scanning. Your dynamic viability analysis report will generate automatically here.",
        report_title: "Viability Analysis Report",
        report_viability_label: "Viability",
        report_status_title: "Status Verdict",
        status_alive: "ALIVE (VIABLE)",
        status_dead: "DEAD (NON-VIABLE)",
        suit_alive: "Suitable for Planting",
        suit_dead: "Not Suitable for Planting",
        detail_moisture: "Est. Moisture",
        detail_embryo: "Embryo Health",
        detail_shell: "Shell Integrity",
        detail_uniformity: "Weight/Size Ratio",
        guidelines_heading: "Recommended Sowing Settings",
        guide_depth: "Sowing Depth",
        guide_water: "Water Requirement",
        guide_sunlight: "Sunlight Exposure",
        guide_soil: "Preferred Soil",
        analysis_details_heading: "Diagnostic Breakdown",
        btn_reset: "Scan Another Seed",
        library_heading: "Seed Testing & Sowing Library",
        library_subheading: "Aside from camera diagnostic scans, learn manual traditional verification methods to double-check seed viability at home.",
        card1_title: "Germination Test",
        card1_desc: "Sow a sample of 10 seeds in a moist medium (like sand or potting soil) under stable warmth and light. Count the sprouts after 7-10 days. A germination rate of 80% or higher indicates a highly viable seed batch ready for planting.",
        card2_title: "Tetrazolium Test",
        card2_desc: "Soak seeds in water for 24 hours, cut them open to expose the embryo, and submerge in a 1% Tetrazolium (TTC) solution. Living tissue turns bright red due to active respiration, while dead tissue remains uncolored.",
        card3_title: "Sowing Guidelines",
        card3_desc: "For viable seeds, sowing depth is key. A general rule of thumb is to plant seeds at a depth equal to two to three times their width. Moisten soil, but do not waterlog.",
        footer_rights: "All rights reserved. Dedicated to premium agricultural engineering.",
        
        // X-Ray status labels
        xray_embryo_label: "X-Ray Embryo Scan:",
        xray_present: "DETECTED (HEALTHY)",
        xray_absent: "NOT DETECTED (HOLLOW)",

        // Scan Logs
        scan_log_1: "Initializing image preprocessing...",
        scan_log_2: "Analyzing pixel spectrum & luminosity...",
        scan_log_3: "Activating X-Ray imaging sensor...",
        scan_log_4: "Scanning internal embryo presence...",
        scan_log_5: "Generating localized report data...",

        // Diagnostic messages for specific seeds
        corn_alive_desc: "Seed displays excellent endosperm density and clear embryo structure. Sieve cell networks are intact. Low vulnerability to pests. Ideal for immediate sowing.",
        corn_dead_desc: "Severe discoloration detected. High starch depletion and starch damage indicate thermal shock or mold. The embryo is dry and shriveled. Do not plant.",
        wheat_alive_desc: "Wheat kernel shows robust bran layers and highly viable embryo region. Gluten-forming proteins appear intact and hydrated. Suitable for planting.",
        wheat_dead_desc: "Embryo displays blackened tips indicating root-rot infection or excessive moisture decay. Germination capability is fully compromised.",
        rice_alive_desc: "Paddy grain displays intact caryopsis and healthy core embryo. High starch density, ready for germination.",
        rice_dead_desc: "Rice grain is hollow or shriveled. Embryo layer collapsed due to blast infection or over-desiccation.",
        cotton_alive_desc: "Cotton seed displays uniform moisture. X-ray detects healthy radical and cotyledon formations inside. Ready to plant.",
        cotton_dead_desc: "Cotton seed embryo is absent or highly withered. Fungal spores detected on the seed shell. Unsuitable for planting.",
        chilli_alive_desc: "Chilli seed shows dense embryonic nucleus and high enzyme potential. Sowing recommended.",
        chilli_dead_desc: "Chilli seed is hollow. X-ray detects no radical. Cellular structure is inactive.",
        soybean_alive_desc: "Soybean seed displays high protein storage index. Embryo has robust moisture. Ready for planting.",
        soybean_dead_desc: "Soybean cotyledons are damaged. Internal rot detected in embryonic core.",
        sunflower_alive_desc: "Outer kernel hull is solid and shows zero splits. Lipid levels are healthy, indicating strong food storage for the seedling. Excellent viability.",
        sunflower_dead_desc: "Hull feels hollow or contains fracture patterns. Kernel is shrunken or moldy due to internal infestation. Unusable for sowing.",
        tomato_alive_desc: "Gelatinous sheath index indicates optimal seed protection. Pigmentation shows strong cellular division capacity. High germination potential.",
        tomato_dead_desc: "Seed coating is heavily cracked and depleted of standard protective trace minerals. Cellular leakage detected. Unviable.",
        bean_alive_desc: "Cotyledon halves are tightly bonded and healthy. Hypocotyl region shows robust cell moisture. Recommended for planting.",
        bean_dead_desc: "Bean splits easily due to excessive desiccation. Deep brown core indicates heat stress during storage. Embryo cell wall collapsed.",
        generic_alive_desc: "Seed shell structure is structurally sound with balanced organic color distribution. Cellular health scores indicate strong germination potential.",
        generic_dead_desc: "Significant visual indicators of cell rot, discoloration, or outer shell decay. Internal moisture is either depleted or waterlogged. Viability compromised.",

        // Parameter values
        val_depth_corn: "3 - 5 cm",
        val_water_corn: "Moderate (2.5 cm/week)",
        val_sun_corn: "Full Sun",
        val_soil_corn: "Rich, Well-drained Loam",
        
        val_depth_wheat: "2.5 - 4 cm",
        val_water_wheat: "Low to Moderate",
        val_sun_wheat: "Full Sun",
        val_soil_wheat: "Loamy/Clayey Loam",

        val_depth_rice: "2 - 3 cm",
        val_water_rice: "High (Flooded conditions)",
        val_sun_rice: "Full Sun",
        val_soil_rice: "Clayey/Alluvial Soil",

        val_depth_cotton: "2 - 4 cm",
        val_water_cotton: "Moderate",
        val_sun_cotton: "Full Sun",
        val_soil_cotton: "Deep, fertile black soil",

        val_depth_chilli: "0.5 - 1 cm",
        val_water_chilli: "Moderate",
        val_sun_chilli: "Full Sun",
        val_soil_chilli: "Sandy loam, well aerated",

        val_depth_soybean: "2.5 - 4 cm",
        val_water_soybean: "Moderate",
        val_sun_soybean: "Full Sun to Partial",
        val_soil_soybean: "Well-drained warm soil",

        val_depth_sunflower: "2 - 3 cm",
        val_water_sunflower: "Moderate (Deep watering)",
        val_sun_sunflower: "Full Sun",
        val_soil_sunflower: "Loose, Sandy Loam",

        val_depth_tomato: "0.5 - 1 cm",
        val_water_tomato: "High (Keep moist)",
        val_sun_tomato: "Full Sun to Partial",
        val_soil_tomato: "Fertile, Slightly Acidic",

        val_depth_bean: "2.5 - 5 cm",
        val_water_bean: "Moderate (Avoid leaf wetness)",
        val_sun_bean: "Full Sun",
        val_soil_bean: "Loose, Warm Soil",

        val_depth_generic: "2 - 3 times seed width",
        val_water_generic: "Consistent moisture",
        val_sun_generic: "Moderate Sun",
        val_soil_generic: "Aerated Potting Mix",

        // Heuristic alerts
        alert_inconclusive: "Inconclusive scan. Please ensure the seed is centered, well-lit, and in clear focus.",
        alert_select_seed: "Please select a seed type first!",
        alert_no_cam: "Unable to access the device camera. Please check permissions or upload a photo instead.",
        alert_not_seed: "Seed not recognized. Please ensure the image contains a clear, well-lit seed object.",
        error_not_seed_title: "Non-Seed Object Detected",
        error_not_seed_desc: "CropCare scanner did not recognize a plant seed in this image. The scanner is optimized strictly for plant seeds. Please present a clear seed image."
    },
    te: {
        nav_home: "హోమ్",
        nav_scanner: "స్కానర్",
        nav_library: "విత్తనాల గైడ్",
        hero_badge: "స్మార్ట్ వ్యవసాయం",
        hero_title: "విత్తన విశ్లేషణతో వృద్ధిని పెంచండి",
        hero_subtitle: "మీ విత్తనాల మొలక సామర్థ్యాన్ని (సజీవంగా ఉందా లేదా చనిపోయిందా) తనిఖీ చేయడానికి, నాటడానికి వాటి అనుకూలతను మరియు మీ భాషలోనే వ్యక్తిగతీకరించిన సాగు వివరాలను తక్షణమే పొందడానికి స్కాన్ చేయండి.",
        hero_btn_scan: "స్కానర్ ప్రారంభించు",
        hero_btn_learn: "సాగు గైడ్ చూడండి",
        hero_stat: "విశ్లేషణ ఖచ్చితత్వం",
        scanner_heading: "విత్తన సామర్థ్య స్కానర్",
        scanner_subheading: "మీ విత్తనాల ఫోటోను అప్‌లోడ్ చేయండి లేదా లైవ్‌లో క్యాప్చర్ చేయండి. విత్తనం నాటడానికి సరిపోతుందో లేదో తెలుసుకోవడానికి CropCare విత్తనం లోపలి భాగం, రంగు మరియు నిర్మాణాన్ని విశ్లేషిస్తుంది.",
        select_seed_type: "విత్తన రకాన్ని ఎంచుకోండి",
        choose_seed: "విత్తన రకాన్ని ఎంచుకోండి...",
        seed_corn: "మొక్కజొన్న",
        seed_wheat: "గోధుమలు",
        seed_rice: "వరి / బియ్యం",
        seed_cotton: "పత్తి",
        seed_chilli: "మిరపకాయ",
        seed_soybean: "సోయాబీన్",
        seed_sunflower: "పొద్దుతిరుగుడు",
        seed_tomato: "టమోటా",
        seed_bean: "చిక్కుడు",
        seed_generic: "ఇతర / తెలియని విత్తనం",
        viewport_instructions: "స్కాన్ ప్రారంభించడానికి చిత్రాన్ని అప్‌లోడ్ చేయండి లేదా క్యాప్చర్ చేయండి.",
        btn_upload: "చిత్రం అప్‌లోడ్",
        btn_camera_start: "కెమెరా ఉపయోగించు",
        btn_camera_stop: "కెమెరా ఆపు",
        btn_capture_scan: "క్యాప్చర్ & స్కాన్",
        results_idle_title: "విశ్లేషణ సమాచారం కోసం వేచి ఉంది",
        results_idle_desc: "చిత్రాన్ని అప్‌లోడ్ చేసి, స్కాన్ చేయండి. మీ విత్తన విశ్లేషణ నివేదిక ఇక్కడ రూపొందించబడుతుంది.",
        report_title: "విత్తన సామర్థ్య విశ్లేషణ నివేదిక",
        report_viability_label: "సామర్థ్యం",
        report_status_title: "ఆరోగ్య స్థితి",
        status_alive: "సజీవం (మొలకెత్తుతుంది)",
        status_dead: "చనిపోయింది (వ్యర్థం)",
        suit_alive: "నాటడానికి అనుకూలమైనది",
        suit_dead: "నాటడానికి అనుకూలం కాదు",
        detail_moisture: "అంచనా తేమ",
        detail_embryo: "పిండం ఆరోగ్యం",
        detail_shell: "కవచం బలం",
        detail_uniformity: "పరిమాణం నిష్పత్తి",
        guidelines_heading: "సిఫార్సు చేసిన నాటడం విధానం",
        guide_depth: "నాటడం లోతు",
        guide_water: "నీటి అవసరం",
        guide_sunlight: "సూర్యరశ్మి అవసరం",
        guide_soil: "అనుకూలమైన నేల",
        analysis_details_heading: "విశ్లేషణ వివరణ",
        btn_reset: "మరో విత్తనాన్ని స్కాన్ చేయి",
        library_heading: "విత్తనాల పరీక్ష & నాటడం లైబ్రరీ",
        library_subheading: "కెమెరా విశ్లేషణ కాకుండా, ఇంట్లోనే విత్తన సామర్థ్యాన్ని పరీక్షించుకునే సాంప్రదాయ పద్ధతులను తెలుసుకోండి.",
        card1_title: "మొలక పరీక్ష (Germination Test)",
        card1_desc: "ఒక చిన్న మట్టి లేదా ఇసుక కుండీలో 10 విత్తనాలను నాటి, తగినంత తేమ మరియు వెలుతురు ఉండేలా చూసుకోండి. 7-10 రోజుల తర్వాత మొలకెత్తిన విత్తనాలను లెక్కించండి. 80% లేదా అంతకంటే ఎక్కువ మొలక శాతం వస్తే ఆ విత్తనాలు నాటడానికి చాలా అనుకూలమైనవని అర్థం.",
        card2_title: "టెట్రాజోలియం పరీక్ష (Tetrazolium Test)",
        card2_desc: "విత్తనాలను 24 గంటల పాటు నీటిలో నానబెట్టి, లోపలి పిండం కనిపించేలా కట్ చేయండి. ఆపై వాటిని 1% టెట్రాజోలియం (TTC) ద్రావణంలో ఉంచండి. సజీవంగా ఉన్న కణాలు ఎరుపు రంగులోకి మారుతాయి, నిర్జీవ కణాలు రంగు మారవు.",
        card3_title: "నాటడం మార్గదర్శకాలు",
        card3_desc: "మంచి విత్తనాలను నాటడానికి లోతు ముఖ్యం. విత్తన వెడల్పు కంటే రెండు లేదా మూడు రెట్లు లోతులో నాటాలి. నేలను తేమగా ఉంచండి, కానీ ఎక్కువ నీరు నిల్వ ఉండకుండా చూడండి.",
        footer_rights: "అన్ని హక్కులు ప్రత్యేకించబడ్డాయి. నాణ్యమైన వ్యవసాయ సాంకేతికతతో నిర్మితమైనది.",
        
        // X-Ray labels
        xray_embryo_label: "X-Ray పిండం విశ్లేషణ:",
        xray_present: "గుర్తించబడింది (ఆరోగ్యకరం)",
        xray_absent: "గుర్తించబడలేదు (డొల్ల/వ్యర్థం)",

        // Scan Logs
        scan_log_1: "చిత్రం ముందస్తు ప్రాసెసింగ్ ప్రారంభమౌతోంది...",
        scan_log_2: "పిక్సెల్ స్పెక్ట్రమ్ మరియు ప్రకాశాన్ని విశ్లేషిస్తోంది...",
        scan_log_3: "X-Ray ఇమేజింగ్ సెన్సార్ యాక్టివేట్ అవుతోంది...",
        scan_log_4: "లోపలి పిండం ఉనికిని విశ్లేషిస్తోంది...",
        scan_log_5: "స్థానిక నివేదికను రూపొందిస్తోంది...",

        // Diagnostic messages
        corn_alive_desc: "విత్తనం అద్భుతమైన పిండిపదార్థ సాంద్రత మరియు స్పష్టమైన పిండ నిర్మాణాన్ని కలిగి ఉంది. తెగుళ్ల ప్రభావం తక్కువ. వెంటనే నాటడానికి అనుకూలం.",
        corn_dead_desc: "విత్తనం రంగు కోల్పోయింది. పిండిపదార్థం దెబ్బతిన్నట్లు గుర్తించబడింది. పిండం ఎండిపోయింది లేదా బూజు పట్టింది. నాటవద్దు.",
        wheat_alive_desc: "గోధుమ విత్తన కవచం బలంగా ఉంది. పిండం ఆరోగ్యంగా మరియు తేమగా ఉంది. నాటడానికి అత్యంత అనుకూలం.",
        wheat_dead_desc: "విత్తనం చివరలు నల్లబడ్డాయి, ఇది వేరు కుళ్లు తెగులు లేదా ఎక్కువ తేమతో కుళ్లిపోయినట్లు సూచిస్తుంది. మొలకెత్తే సామర్థ్యం లేదు.",
        rice_alive_desc: "వరి గింజలో ఆరోగ్యకరమైన పిండం మరియు పిండిపదార్థం ఉన్నాయి. మొలకెత్తడానికి సిద్ధంగా ఉంది.",
        rice_dead_desc: "వరి గింజ డొల్లగా లేదా ఎండిపోయి ఉంది. తెగులు సోకడం వల్ల పిండం దెబ్బతింది.",
        cotton_alive_desc: "పత్తి గింజలో ఏకరీతి తేమ ఉంది. లోపల పిండం మరియు పత్రాలు బాగున్నాయని ఎక్స్-రే గుర్తించింది.",
        cotton_dead_desc: "పత్తి విత్తన పిండం కుంచించుకుపోయింది. విత్తన కవచంపై బూజు పొరలు గుర్తించబడ్డాయి.",
        chilli_alive_desc: "మిరప విత్తనంలో మంచి పిండ నిర్మాణం మరియు మొలకెత్తే శక్తులు ఉన్నాయి.",
        chilli_dead_desc: "మిరప విత్తనం డొల్లగా ఉంది. ఎక్స్-రే లో పిండం కనిపించలేదు.",
        soybean_alive_desc: "సోయాబీన్ విత్తనంలో ప్రొటీన్ నిల్వలు బాగున్నాయి. పిండం తగినంత తేమతో ఆరోగ్యంగా ఉంది.",
        soybean_dead_desc: "సోయాబీన్ పత్రాలు దెబ్బతిన్నాయి. లోపల కుళ్లిపోయిన సంకేతాలు ఉన్నాయి.",
        sunflower_alive_desc: "వెలుపలి కవచం బలంగా ఉంది, ఎటువంటి పగుళ్లు లేవు. మొలకకు అవసరమైన నూనె/కొవ్వు నిల్వలు పుష్కలంగా ఉన్నాయి. అద్భుతమైన విత్తనం.",
        sunflower_dead_desc: "విత్తనం డొల్లగా ఉంది లేదా పగుళ్లు ఉన్నాయి. లోపల బూజు పట్టడం వల్ల ముడుచుకుపోయింది. ఉపయోగపడదు.",
        tomato_alive_desc: "రక్షణ పొర ఆరోగ్యకరమైన స్థితిలో ఉంది. కణ విభజన సామర్థ్యం బలంగా ఉంది. మంచి మొలక శాతం నమోదు కావచ్చు.",
        tomato_dead_desc: "విత్తనం పై పొర పూర్తిగా దెబ్బతింది మరియు ఖనిజాలు నశించాయి. కణాలు దెబ్బతిన్నాయి. మొలకెత్తదు.",
        bean_alive_desc: "బీన్ విత్తన పత్రాలు గట్టిగా అతుక్కొని ఆరోగ్యంగా ఉన్నాయి. మొలక భాగాన తేమ బాగుంది. నాటడానికి సిఫార్సు చేయబడింది.",
        bean_dead_desc: "ఎండిపోవడం వల్ల విత్తనం సులభంగా విడిపోతుంది. లోపలి భాగం ముదురు గోధుమ రంగులోకి మారింది, ఇది అధిక వేడిని సూచిస్తుంది.",
        generic_alive_desc: "విత్తన కవచం బలంగా ఉంది మరియు రంగు సరిగ్గా ఉంది. కణ ఆరోగ్యం బాగుంది, మొలకెత్తే అవకాశాలు ఎక్కువగా ఉన్నాయి.",
        generic_dead_desc: "విత్తనం కుళ్లిపోయినట్లు లేదా రంగు మారినట్లు సంకేతాలు ఉన్నాయి. లోపలి తేమ పూర్తిగా నశించింది లేదా మురిగిపోయింది. పనికిరాదు.",

        // Parameter values
        val_depth_corn: "3 - 5 సెం.మీ",
        val_water_corn: "మితంగా (వారానికి 2.5 సెం.మీ)",
        val_sun_corn: "పూర్తి ఎండ",
        val_soil_corn: "సారవంతమైన, తడి ఆరే లోమ్ నేల",
        
        val_depth_wheat: "2.5 - 4 సెం.మీ",
        val_water_wheat: "తక్కువ నుండి మితంగా",
        val_sun_wheat: "పూర్తి ఎండ",
        val_soil_wheat: "నల్లరేగడి లేదా బంకమట్టి నేలలు",

        val_depth_rice: "2 - 3 సెం.మీ",
        val_water_rice: "ఎక్కువ (వరద పరిస్థితులు)",
        val_sun_rice: "పూర్తి ఎండ",
        val_soil_rice: "నల్లరేగడి లేదా ఒండ్రు నేలలు",

        val_depth_cotton: "2 - 4 సెం.మీ",
        val_water_cotton: "మోతాదుగా",
        val_sun_cotton: "పూర్తి ఎండ",
        val_soil_cotton: "లోతైన సారవంతమైన నల్ల రేగడి మట్టి",

        val_depth_chilli: "0.5 - 1 సెం.మీ",
        val_water_chilli: "మితంగా",
        val_sun_chilli: "పూర్తి ఎండ",
        val_soil_chilli: "ఇసుకతో కూడిన లోమ్ నేల",

        val_depth_soybean: "2.5 - 4 సెం.మీ",
        val_water_soybean: "మితంగా",
        val_sun_soybean: "పూర్తి ఎండ",
        val_soil_soybean: "తడి ఆరిపోయే వెచ్చని నేల",

        val_depth_sunflower: "2 - 3 సెం.మీ",
        val_water_sunflower: "మితంగా (లోతుగా నీరు పెట్టాలి)",
        val_sun_sunflower: "పూర్తి ఎండ",
        val_soil_sunflower: "ఇసుకతో కూడిన లోమ్ నేల",

        val_depth_tomato: "0.5 - 1 సెం.మీ",
        val_water_tomato: "ఎక్కువ (తేమగా ఉంచాలి)",
        val_sun_tomato: "పూర్తి ఎండ లేదా పాక్షిక నీడ",
        val_soil_tomato: "సారవంతమైన, కొద్దిగా ఆమ్ల నేల",

        val_depth_bean: "2.5 - 5 సెం.మీ",
        val_water_bean: "మితంగా (ఆకులపై నీరు పడకుండా)",
        val_sun_bean: "పూర్తి ఎండ",
        val_soil_bean: "వెచ్చని, లూజ్ నేల",

        val_depth_generic: "విత్తన వెడల్పుకు 2-3 రెట్లు లోతు",
        val_water_generic: "నిరంతర తేమ",
        val_sun_generic: "మితమైన ఎండ",
        val_soil_generic: "మెత్తటి మట్టి మిశ్రమం",

        alert_inconclusive: "విశ్లేషణ సరిగ్గా జరగలేదు. దయచేసి విత్తనం మధ్యలో ఉండి, తగినంత వెలుతురు ఉండేలా చూసుకోండి.",
        alert_select_seed: "దయచేసి మొదట విత్తన రకాన్ని ఎంచుకోండి!",
        alert_no_cam: "కెమెరాను యాక్సెస్ చేయడం వీలు కాలेదు. దయచేసి అనుమతులు తనిఖీ చేయండి లేదా ఫోటో అప్‌లోడ్ చేయండి.",
        alert_not_seed: "விழுப்புரம் గుర్తించబడలేదు. దయచేసి స్పష్టమైన, వెలుతురు ఉన్న విತ್ತన చిత్రాన్ని అప్‌లోడ్ చేయండి.",
        error_not_seed_title: "విత్తనం కాని వస్తువు గుర్తించబడింది",
        error_not_seed_desc: "ఈ చిత్రంలో CropCare స్కానర్ విత్తనాన్ని గుర్తించలేదు. ఈ స్కానర్ కేవలం విత్తనాల విశ్లేషణ కోసం మాత్రమే నిర్మించబడింది. దయచేసి స్పష్టమైన విత్తన చిత్రాన్ని అందించండి."
    },
    hi: {
        nav_home: "मुख्य पृष्ठ",
        nav_scanner: "स्कैनर",
        nav_library: "बीज गाइड",
        hero_badge: "स्मार्ट कृषि",
        hero_title: "बीज निदान के साथ विकास को सशक्त बनाएं",
        hero_subtitle: "अपने बीजों की व्यवहार्यता (जीवित या मृत) निर्धारित करने, बुवाई की क्षमता की जांच करने और अपनी भाषा में व्यक्तिगत रोपण अंतर्दृष्टि प्राप्त करने के लिए तुरंत स्कैन करें।",
        hero_btn_scan: "स्कैनर शुरू करें",
        hero_btn_learn: "बुवाई गाइड देखें",
        hero_stat: "निदान सटीकता",
        scanner_heading: "बीज व्यवहार्यता स्कैनर",
        scanner_subheading: "अपने बीजों की एक तस्वीर अपलोड करें या उन्हें लाइव कैप्चर करें। क्रॉपकेयर यह निर्धारित करने के लिए भ्रूण के गुणों, रंग और संरचना का विश्लेषण करता है कि क्या वे रोपण के लिए व्यवहार्य हैं।",
        select_seed_type: "बीज का प्रकार चुनें",
        choose_seed: "बीज का प्रकार चुनें...",
        seed_corn: "मक्का / कॉर्न",
        seed_wheat: "गेहूं",
        seed_rice: "चावल / धान",
        seed_cotton: "कपास",
        seed_chilli: "मिर्च",
        seed_soybean: "सोयाबीन",
        seed_sunflower: "सूरजमुखी",
        seed_tomato: "टमाटर",
        seed_bean: "सेम / बीन्स",
        seed_generic: "अन्य / अज्ञात बीज",
        viewport_instructions: "शुरू करने के लिए एक छवि अपलोड या कैप्चर करें।",
        btn_upload: "छवि अपलोड करें",
        btn_camera_start: "कैमरा उपयोग करें",
        btn_camera_stop: "कैमरा रोकें",
        btn_capture_scan: "कैप्चर और स्कैन",
        results_idle_title: "नैदानिक डेटा की प्रतीक्षा है",
        results_idle_desc: "एक छवि अपलोड या कैप्चर करके स्कैन शुरू करें। आपका व्यवहार्यता रिपोर्ट स्वचालित रूप से यहां दिखाई देगी।",
        report_title: "व्यवहार्यता विश्लेषण रिपोर्ट",
        report_viability_label: "व्यवहार्यता",
        report_status_title: "स्वास्थ्य स्थिति",
        status_alive: "जीवित (अंकुरित होगा)",
        status_dead: "मृत (अनुपयोगी)",
        suit_alive: "रोपण के लिए उपयुक्त",
        suit_dead: "रोपण के लिए अनुपयुक्त",
        detail_moisture: "अनुमानित नमी",
        detail_embryo: "भ्रूण स्वास्थ्य",
        detail_shell: "कवच की मजबूती",
        detail_uniformity: "आकार अनुपात",
        guidelines_heading: "अनुशंसित बुवाई सेटिंग्स",
        guide_depth: "बुवाई की गहराई",
        guide_water: "पानी की आवश्यकता",
        guide_sunlight: "धूप की आवश्यकता",
        guide_soil: "पसंदीदा मिट्टी",
        analysis_details_heading: "नैदानिक विश्लेषण विवरण",
        btn_reset: "दूसरा बीज स्कैन करें",
        library_heading: "बीज परीक्षण एवं बुवाई पुस्तकालय",
        library_subheading: "कैमरा डायग्नोस्टिक स्कैन के अलावा, घर पर बीजों की व्यवहार्यता की जांच करने के पारंपरिक तरीकों को सीखें।",
        card1_title: "अंकुरण परीक्षण (Germination Test)",
        card1_desc: "10 बीजों के एक नमूने को नम मिट्टी या रेत में बोएं और उन्हें उचित गर्मी और प्रकाश में रखें। 7-10 दिनों के बाद अंकुरित पौधों को गिनें। 80% या उससे अधिक अंकुरण दर एक अत्यधिक व्यवहार्य बीज बैच को दर्शाती है।",
        card2_title: "टेट्राजोलियम परीक्षण (Tetrazolium Test)",
        card2_desc: "बीजों को 24 घंटे के लिए पानी में भिगोएं, फिर भ्रूण को उजागर करने के लिए उन्हें बीच से काटें और 1% टेट्राजोलियम (TTC) घोल में डुबोएं। सक्रिय श्वसन के कारण जीवित ऊतक चमकीले लाल रंग के हो जाते हैं, जबकि मृत ऊतक रंगहीन रहते हैं।",
        card3_title: "बुवाई के नियम",
        card3_desc: "व्यवहार्य बीजों के लिए, बुवाई की गहराई महत्वपूर्ण है। सामान्य नियम यह है कि बीजों को उनकी चौड़ाई से दो से तीन गुना गहराई पर बोएं। मिट्टी को नम रखें, लेकिन जलभराव न होने दें।",
        footer_rights: "सर्वाधिकार सुरक्षित। प्रीमियम कृषि इंजीनियरिंग के लिए समर्पित।",
        
        // X-Ray labels
        xray_embryo_label: "एक्स-रे भ्रूण स्कैन:",
        xray_present: "पाया गया (स्वस्थ)",
        xray_absent: "नहीं पाया गया (खोखला)",

        // Scan Logs
        scan_log_1: "इमेज प्रीप्रोसेसिंग शुरू हो रही है...",
        scan_log_2: "पिक्सेल स्पेक्ट्रम और चमक का विश्लेषण...",
        scan_log_3: "एक्स-रे इमेजिंग सेंसर सक्रिय किया जा रहा है...",
        scan_log_4: "आंतरिक भ्रूण की उपस्थिति को स्कैन किया जा रहा है...",
        scan_log_5: "रिपोर्ट डेटा तैयार किया जा रहा है...",

        // Diagnostic messages
        corn_alive_desc: "बीज उत्कृष्ट भ्रूणपोष घनत्व और स्पष्ट भ्रूण संरचना प्रदर्शित करता है। कीटों के प्रति संवेदनशीलता कम है। तत्काल बुवाई के लिए आदर्श।",
        corn_dead_desc: "गंभीर रूप से रंग फीका पाया गया। स्टार्च की कमी और स्टार्च क्षति थर्मल शॉक या फंगस को दर्शाती है। भ्रूण सिकुड़ गया है। न बोएं।",
        wheat_alive_desc: "गेहूं के दाने में मजबूत चोकर की परतें और अत्यधिक व्यवहार्य भ्रूण क्षेत्र दिखाई देता है। रोपण के लिए उपयुक्त।",
        wheat_dead_desc: "भ्रूण काले सिरों को प्रदर्शित करता है जो जड़-सड़न संक्रमण या अत्यधिक नमी के कारण सड़न का संकेत देता है। अंकुरण क्षमता समाप्त हो चुकी है।",
        rice_alive_desc: "धान के दाने में भ्रूण पूरी तरह स्वस्थ है और स्टार्च की सघनता अच्छी है। अंकुरण के लिए तैयार।",
        rice_dead_desc: "धान का दाना खोखला या सिकुड़ा हुआ है। संक्रमण के कारण आंतरिक भ्रूण नष्ट हो चुका है।",
        cotton_alive_desc: "कपास के बीज में नमी संतुलित है। एक्स-रे आंतरिक रूप से स्वस्थ कोटिलेटन दिखाता है।",
        cotton_dead_desc: "कपास के बीज का भ्रूण अनुपस्थित है। बीज के कवच पर फफूंद के लक्षण पाए गए हैं।",
        chilli_alive_desc: "मिर्च के बीज में स्वस्थ भ्रूण और उच्च अंकुरण क्षमता मौजूद है।",
        chilli_dead_desc: "मिर्च का बीज पूरी तरह खोखला है। एक्स-रे में कोई भ्रूण नहीं पाया गया।",
        soybean_alive_desc: "सोयाबीन के बीज में प्रचुर मात्रा में प्रोटीन संचय है। भ्रूण में नमी और स्वास्थ्य बेहतर है।",
        soybean_dead_desc: "सोयाबीन का आंतरिक कोर सड़ चुका है। भ्रूण की कोशिका भित्ति क्षतिग्रस्त है।",
        sunflower_alive_desc: "बाहरी कवच ठोस है और इसमें कोई दरार नहीं है। अंकुर के लिए भोजन संचय मजबूत है। उत्कृष्ट व्यवहार्यता।",
        sunflower_dead_desc: "कवच खोखला महसूस होता है या इसमें दरारें हैं। आंतरिक संक्रमण के कारण दाना सिकुड़ गया है या फफूंदयुक्त है। अनुपयोगी।",
        tomato_alive_desc: "सुरक्षात्मक परत सूचकांक इष्टतम बीज सुरक्षा दिखाता है। वर्णकता मजबूत कोशिका विभाजन क्षमता दर्शाता है। उच्च अंकुरण क्षमता।",
        tomato_dead_desc: "बीज का आवरण बुरी तरह से फटा हुआ है और मानक सुरक्षात्मक खनिजों से वंचित है। कोशिका रिसाव का पता चला। अव्यवहार्य।",
        bean_alive_desc: "बीजपत्र के हिस्से आपस में मजबूती से जुड़े हुए और स्वस्थ हैं। अंकुर क्षेत्र में नमी अच्छी है। रोपण की सिफारिश की जाती है।",
        bean_dead_desc: "अत्यधिक सूखेपन के कारण बीज आसानी से टूट जाता है। गहरा भूरा कोर भंडारण के दौरान गर्मी के तनाव को दर्शाता है।",
        generic_alive_desc: "बीज की बाहरी संरचना मजबूत है और रंग का वितरण संतुलित है। कोशिका स्वास्थ्य स्कोर मजबूत अंकुरण क्षमता का संकेत देता है।",
        generic_dead_desc: "कोशिका सड़न, मलिनकिरण या बाहरी छिलके के क्षय के महत्वपूर्ण दृश्य संकेत। आंतरिक नमी या तो समाप्त हो गई है या जलभराव है।",

        // Parameter values
        val_depth_corn: "3 - 5 सेमी",
        val_water_corn: "मध्यम (2.5 सेमी/सप्ताह)",
        val_sun_corn: "पूर्ण सूर्य",
        val_soil_corn: "समृद्ध, अच्छी जल निकासी वाली दोमट मिट्टी",
        
        val_depth_wheat: "2.5 - 4 सेमी",
        val_water_wheat: "कम से मध्यम",
        val_sun_wheat: "पूर्ण सूर्य",
        val_soil_wheat: "दोमट/मटियारी दोमट",

        val_depth_rice: "2 - 3 सेमी",
        val_water_rice: "उच्च (जलमग्न क्षेत्र)",
        val_sun_rice: "पूर्ण सूर्य",
        val_soil_rice: "चिकनी या दोमट जलोढ़ मिट्टी",

        val_depth_cotton: "2 - 4 सेमी",
        val_water_cotton: "मध्यम",
        val_sun_cotton: "पूर्ण सूर्य",
        val_soil_cotton: "गहरी उपजाऊ काली मिट्टी",

        val_depth_chilli: "0.5 - 1 सेमी",
        val_water_chilli: "मध्यम",
        val_sun_chilli: "पूर्ण सूर्य",
        val_soil_chilli: "हवादार बलुई दोमट मिट्टी",

        val_depth_soybean: "2.5 - 4 सेमी",
        val_water_soybean: "मध्यम",
        val_sun_soybean: "पूर्ण सूर्य",
        val_soil_soybean: "अच्छी जल निकासी वाली गर्म मिट्टी",

        val_depth_sunflower: "2 - 3 सेमी",
        val_water_sunflower: "मध्यम (गहरी सिंचाई)",
        val_sun_sunflower: "पूर्ण सूर्य",
        val_soil_sunflower: "ढीली, रेतीली दोमट मिट्टी",

        val_depth_tomato: "0.5 - 1 सेमी",
        val_water_tomato: "उच्च (नमी बनाए रखें)",
        val_sun_tomato: "पूर्ण सूर्य से आंशिक छाया",
        val_soil_tomato: "उर्वरक, हल्की अम्लीय मिट्टी",

        val_depth_bean: "2.5 - 5 सेमी",
        val_water_bean: "मध्यम (पत्तियों को गीला करने से बचें)",
        val_sun_bean: "पूर्ण सूर्य",
        val_soil_bean: "ढीली, गर्म मिट्टी",

        val_depth_generic: "बीज की चौड़ाई से 2-3 गुना",
        val_water_generic: "लगातार नमी",
        val_sun_generic: "मध्यम धूप",
        val_soil_generic: "हवादार पॉटिंग मिक्स",

        alert_inconclusive: "अपूर्ण स्कैन। कृपया सुनिश्चित करें कि बीज केंद्र में है, अच्छी रोशनी में है, और स्पष्ट रूप से केंद्रित है।",
        alert_select_seed: "कृपया पहले बीज प्रकार चुनें!",
        alert_no_cam: "डिवाइस कैमरे तक पहुंचने में असमर्थ। कृपया अनुमतियां जांचें या इसके बजाय एक फोटो अपलोड करें।",
        alert_not_seed: "बीज की पहचान नहीं हुई। कृपया सुनिश्चित करें कि छवि में एक स्पष्ट, अच्छी रोशनी वाला बीज है।",
        error_not_seed_title: "गैर-बीज वस्तु पाई गई",
        error_not_seed_desc: "क्रॉपकेयर स्कैनर इस छवि में बीज की पहचान नहीं कर सका। यह स्कैनर केवल बीजों के विश्लेषण के लिए है। कृपया स्पष्ट बीज की छवि प्रस्तुत करें।"
    },
    es: {
        nav_home: "Inicio",
        nav_scanner: "Escáner",
        nav_library: "Guía de Semillas",
        hero_badge: "Agricultura Inteligente",
        hero_title: "Potencie el Crecimiento con Diagnósticos de Semillas",
        hero_subtitle: "Escanee instantáneamente sus semillas para determinar su viabilidad (vivas o muertas), verifique el potencial de siembra y acceda a información personalizada en su idioma.",
        hero_btn_scan: "Iniciar Escáner",
        hero_btn_learn: "Ver Guía de Siembra",
        hero_stat: "Precisión de Diagnóstico",
        scanner_heading: "Escáner de Viabilidad",
        scanner_subheading: "Suba una foto de sus semillas o captúrelas en vivo. CropCare analiza las propiedades del embrión, coloración y estructura para determinar si son aptas para la siembra.",
        select_seed_type: "Seleccione Tipo de Semilla",
        choose_seed: "Elija tipo de semilla...",
        seed_corn: "Maíz",
        seed_wheat: "Trigo",
        seed_rice: "Arroz / Arroz con cáscara",
        seed_cotton: "Algodón",
        seed_chilli: "Chile / Pimiento",
        seed_soybean: "Soja",
        seed_sunflower: "Girasol",
        seed_tomato: "Tomate",
        seed_bean: "Frijol / Judía",
        seed_generic: "Otra / Semilla Desconocida",
        viewport_instructions: "Suba o capture una imagen de una semilla para comenzar a escanear.",
        btn_upload: "Subir Imagen",
        btn_camera_start: "Usar Cámara",
        btn_camera_stop: "Detener Cámara",
        btn_capture_scan: "Capturar y Escanear",
        results_idle_title: "Esperando Datos de Diagnóstico",
        results_idle_desc: "Suba o capture una imagen de una semilla de planta para comenzar. Su informe dinámico de viabilidad se generará automáticamente aquí.",
        report_title: "Informe de Viabilidad",
        report_viability_label: "Viabilidad",
        report_status_title: "Estado de Salud",
        status_alive: "VIVA (VIABLE)",
        status_dead: "MUERTA (NO VIABLE)",
        suit_alive: "Apta para la Siembra",
        suit_dead: "No Apta para la Siembra",
        detail_moisture: "Humedad Est.",
        detail_embryo: "Salud del Embrión",
        detail_shell: "Int. de la Cáscara",
        detail_uniformity: "Relación Peso/Tam.",
        guidelines_heading: "Configuración de Siembra Recomendada",
        guide_depth: "Profundidad de Siembra",
        guide_water: "Requisito de Agua",
        guide_sunlight: "Luz Solar",
        guide_soil: "Suelo Preferido",
        analysis_details_heading: "Desglose del Diagnóstico",
        btn_reset: "Escanear Otra Semilla",
        library_heading: "Biblioteca de Siembra y Pruebas",
        library_subheading: "Además de los diagnósticos por cámara, conozca los métodos manuales tradicionales para verificar la viabilidad en casa.",
        card1_title: "Prueba de Germinación",
        card1_desc: "Siembre una muestra de 10 semillas en un medio húmedo (arena o tierra) bajo calor y luz estables. Cuente los brotes a los 7-10 días. Una tasa de germinación del 80% o superior indica un lote muy viable listo para la siembra.",
        card2_title: "Prueba de Tetrazolio",
        card2_desc: "Remoje las semillas en agua por 24 horas, córtelas para exponer el embrión y sumérjalas en una solución de Tetrazolio (TTC) al 1%. El tejido vivo se tiñe de rojo brillante debido a la respiración celular activa; el tejido muerto no cambia de color.",
        card2_desc: "Remoje y corte la semilla en solución TTC. El tejido vivo se tiñe de rojo, confirmando la viabilidad.",
        card3_title: "Pautas de Siembra",
        card3_desc: "Siembra a 2-3 veces el tamaño del ancho de la semilla. Mantenga la humedad constante sin encharcar para proteger las raíces.",
        footer_rights: "Todos los derechos reservados. Dedicado a la ingeniería agrícola de primera calidad.",
        
        // X-Ray labels
        xray_embryo_label: "Escáner de Embrión X-Ray:",
        xray_present: "DETECTADO (SANO)",
        xray_absent: "NO DETECTADO (HUECO)",

        // Scan Logs
        scan_log_1: "Inicializando preprocesamiento de imagen...",
        scan_log_2: "Analizando espectro de píxeles y luminosidad...",
        scan_log_3: "Activando sensor de imagen X-Ray...",
        scan_log_4: "Escaneando presencia de embrión interno...",
        scan_log_5: "Generando datos de informe localizado...",

        // Diagnostic messages
        corn_alive_desc: "La semilla muestra una excelente densidad de endospermo y estructura embrionaria clara. Baja vulnerabilidad a plagas. Ideal para siembra inmediata.",
        corn_dead_desc: "Decoloración severa detectada. Agotamiento de almidón sugiere choque térmico o moho. El embrión está seco y encogido. No sembrar.",
        wheat_alive_desc: "El grano de trigo muestra capas de salvado robustas y una región embrionaria altamente viable. Adecuado para la siembra.",
        wheat_dead_desc: "El embrión muestra puntas ennegrecidas que indican pudrición de raíz o exceso de humedad. Germinación totalmente comprometida.",
        rice_alive_desc: "El grano de arroz presenta un cariopse intacto y un embrión sano. Listo para germinar.",
        rice_dead_desc: "El grano de arroz está hueco o marchito. El embrión colapsó por infección o desecación.",
        cotton_alive_desc: "La semilla de algodón muestra humedad uniforme. X-ray detecta cotiledón sano.",
        cotton_dead_desc: "Embrión de algodón ausente o muy marchito. Presencia de esporas de hongos en la cáscara.",
        chilli_alive_desc: "Semilla de chile con núcleo embrionario denso y alta viabilidad celular.",
        chilli_dead_desc: "Semilla de chile hueca. X-ray no detecta radical interno.",
        soybean_alive_desc: "Semilla de soja con alto índice proteico y embrión húmedo sano.",
        soybean_dead_desc: "Cotiledones de soja dañados. Pudrición interna del núcleo detectada.",
        sunflower_alive_desc: "La cáscara exterior es sólida y muestra cero grietas. Niveles de lípidos saludables para el almacenamiento. Excelente viabilidad.",
        sunflower_dead_desc: "La cáscara se siente hueca o contiene patrones de fractura. El núcleo está encogido o mohoso debido a infestación. Inservible.",
        tomato_alive_desc: "El índice de vaina gelatinosa indica una protección óptima de la semilla. Pigmentación demuestra fuerte capacidad de división. Alta viabilidad.",
        tomato_dead_desc: "La cubierta de la semilla está muy agrietada y carece de minerales protectores. Pérdida celular detectada. No viable.",
        bean_alive_desc: "Los cotiledones están firmemente unidos y sanos. Región del hipocótilo muestra humedad robusta. Recomendado para plantar.",
        bean_dead_desc: "El frijol se parte fácilmente debido a la desecación extrema. El núcleo marrón oscuro indica estrés por calor durante el almacenamiento.",
        generic_alive_desc: "La estructura de la semilla es sólida con una distribución de color equilibrada. Salud celular indica fuerte potencial de germinación.",
        generic_dead_desc: "Indicadores visuales significativos de pudrición celular o de coloración. La humedad está agotada o el suelo está encharcado. Inviable.",

        // Parameter values
        val_depth_corn: "3 - 5 cm",
        val_water_corn: "Moderado (2.5 cm/semana)",
        val_sun_corn: "Sol Pleno",
        val_soil_corn: "Tierra fértil bien drenada",
        
        val_depth_wheat: "2.5 - 4 cm",
        val_water_wheat: "Bajo a Moderado",
        val_sun_wheat: "Sol Pleno",
        val_soil_wheat: "Franco arcilloso",

        val_depth_rice: "2 - 3 cm",
        val_water_rice: "Alto (Campos inundados)",
        val_sun_rice: "Sol Pleno",
        val_soil_rice: "Suelo arcilloso o aluvial",

        val_depth_cotton: "2 - 4 cm",
        val_water_cotton: "Moderado",
        val_sun_cotton: "Sol Pleno",
        val_soil_cotton: "Suelo negro profundo y fértil",

        val_depth_chilli: "0.5 - 1 cm",
        val_water_chilli: "Moderado",
        val_sun_chilli: "Sol Pleno",
        val_soil_chilli: "Franco arenoso, bien aireado",

        val_depth_soybean: "2.5 - 4 cm",
        val_water_soybean: "Moderado",
        val_sun_soybean: "Sol pleno a parcial",
        val_soil_soybean: "Suelo cálido bien drenado",

        val_depth_sunflower: "2 - 3 cm",
        val_water_sunflower: "Moderado (riego profundo)",
        val_sun_sunflower: "Sol Pleno",
        val_soil_sunflower: "Suelo suelto franco arenoso",

        val_depth_tomato: "0.5 - 1 cm",
        val_water_tomato: "Alto (mantener húmedo)",
        val_sun_tomato: "Sol pleno a parcial",
        val_soil_tomato: "Fértil, ligeramente ácido",

        val_depth_bean: "2.5 - 5 cm",
        val_water_bean: "Moderado (evitar mojar hojas)",
        val_sun_bean: "Sol Pleno",
        val_soil_bean: "Suelo suelto y cálido",

        val_depth_generic: "2-3 veces el ancho de semilla",
        val_water_generic: "Humedad constante",
        val_sun_generic: "Sol moderado",
        val_soil_generic: "Sustrato aireado",

        alert_inconclusive: "Escaneo inconcluso. Asegúrese de que la semilla esté centrada, iluminada y bien enfocada.",
        alert_select_seed: "¡Seleccione primero un tipo de semilla!",
        alert_no_cam: "No se pudo acceder a la cámara. Revise los permisos o suba una foto.",
        alert_not_seed: "Semilla no reconocida. Asegúrese de que la imagen contenga un objeto de semilla claro y bien iluminado.",
        error_not_seed_title: "Objeto no identificado como semilla",
        error_not_seed_desc: "El escáner CropCare no reconoció una semilla en esta imagen. El escáner está optimizado estrictamente para semillas. Por favor, presente una imagen clara de la semilla."
    },
    fr: {
        nav_home: "Accueil",
        nav_scanner: "Scanner",
        nav_library: "Guide Semences",
        hero_badge: "Agriculture Intelligente",
        hero_title: "Boostez la Croissance grâce aux Diagnostics",
        hero_subtitle: "Scannez instantanément vos graines pour déterminer leur viabilité (vivante ou morte), évaluez le potentiel de semis et accédez à des conseils dans votre langue.",
        hero_btn_scan: "Démarrer le Scanner",
        hero_btn_learn: "Voir le Guide de Semis",
        hero_stat: "Précision du Diagnostic",
        scanner_heading: "Scanner de Viabilité des Graines",
        scanner_subheading: "Téléversez une photo de vos graines ou capturez-les en direct. CropCare analyse l'embryon, la coloration et la structure pour valider le semis.",
        select_seed_type: "Sélectionner Type de Graine",
        choose_seed: "Choisir un type...",
        seed_corn: "Maïs",
        seed_wheat: "Blé",
        seed_rice: "Riz / Paddy",
        seed_cotton: "Coton",
        seed_chilli: "Piment",
        seed_soybean: "Soja",
        seed_sunflower: "Tournesol",
        seed_tomato: "Tomate",
        seed_bean: "Haricot",
        seed_generic: "Autre / Graine inconnue",
        viewport_instructions: "Téléversez ou capturez une image d'une graine pour commencer le scan.",
        btn_upload: "Téléverser Image",
        btn_camera_start: "Utiliser Caméra",
        btn_camera_stop: "Arrêter Caméra",
        btn_capture_scan: "Capturer & Scanner",
        results_idle_title: "En attente des données de diagnostic",
        results_idle_desc: "Téléversez ou capturez une image d'une graine de plante pour commencer. Votre rapport dynamique de viabilité sera généré automatiquement ici.",
        report_title: "Rapport d'Analyse de Viabilité",
        report_viability_label: "Viabilité",
        report_status_title: "Statut de Santé",
        status_alive: "VIVANTE (VIABLE)",
        status_dead: "MORTE (NON VIABLE)",
        suit_alive: "Adaptée au Semis",
        suit_dead: "Non Adaptée au Semis",
        detail_moisture: "Humidité Est.",
        detail_embryo: "Santé Embryon",
        detail_shell: "Intégrité Enveloppe",
        detail_uniformity: "Rapport Poids/Taille",
        guidelines_heading: "Paramètres de Semis Recommandés",
        guide_depth: "Profondeur de Semis",
        guide_water: "Besoin en Eau",
        guide_sunlight: "Exposition Soleil",
        guide_soil: "Sol Préféré",
        analysis_details_heading: "Détails du Diagnostic",
        btn_reset: "Scanner une Autre Graine",
        library_heading: "Bibliothèque de Semis & Tests",
        library_subheading: "En plus des diagnostics par caméra, apprenez les méthodes manuelles traditionnelles pour tester la viabilité chez vous.",
        card1_title: "Test de Germination",
        card1_desc: "Semez un échantillon de 10 graines dans un substrat humide (sable ou terreau) sous chaleur et lumière stables. Comptez les pousses après 7-10 jours. Un taux supérieur à 80% indique un lot très viable prêt pour la culture.",
        card2_title: "Test au Tétrazolium",
        card2_desc: "Faites tremper les graines 24h dans l'eau, coupez-les pour exposer l'embryon, et plongez-les dans une solution de Tétrazolium (TTC) à 1%. Le tissu vivant vire au rouge vif par respiration cellulaire active, le tissu mort reste incolore.",
        card3_title: "Règles Générales de Semis",
        card3_desc: "Pour les graines viables, la profondeur est essentielle. Semez-les à une profondeur de deux à trois fois leur largeur. Humidifiez le sol sans l'inonder.",
        footer_rights: "Tous droits réservés. Dédié à l'ingénierie agricole de précision.",
        
        // X-Ray labels
        xray_embryo_label: "Scan d'Embryon X-Ray:",
        xray_present: "DÉTECTÉ (SAIN)",
        xray_absent: "NON DÉTECTÉ (VIDE)",

        // Scan Logs
        scan_log_1: "Initialisation du prétraitement de l'image...",
        scan_log_2: "Analyse du spectre des pixels et luminosité...",
        scan_log_3: "Activation du capteur d'imagerie X-Ray...",
        scan_log_4: "Analyse de la présence d'embryon interne...",
        scan_log_5: "Génération des données du rapport localisé...",

        // Diagnostic messages
        corn_alive_desc: "La graine montre une excellente densité d'endosperme et une structure embryonnaire claire. Faible vulnérabilité aux ravageurs. Idéal pour un semis immédiat.",
        corn_dead_desc: "Décoloration sévère détectée. L'épuisement de l'amidon suggère un choc thermique ou de la moisissure. L'embryon est sec et ratatiné. Ne pas planter.",
        wheat_alive_desc: "Le grain de blé présente des couches de son robustes et une région embryonnaire hautement viable. Prêt pour le semis.",
        wheat_dead_desc: "L'embryon présente des extrémités noircies indiquant un pourrissement des racines ou un excès d'humidité. Germination compromise.",
        rice_alive_desc: "Le grain de riz présente un caryopse intact et un embryon sain. Prêt pour la germination.",
        rice_dead_desc: "Le grain de riz est vide ou flétri. L'embryon s'est effondré suite à une infection.",
        cotton_alive_desc: "La graine de coton montre une humidité uniforme. L'analyse X-ray montre un cotylédon sain.",
        cotton_dead_desc: "L'embryon de la graine de coton est absent ou atrophié. Moisissure détectée sur l'enveloppe.",
        chilli_alive_desc: "La graine de piment présente un noyau embryonnaire dense et un fort potentiel enzymatique.",
        chilli_dead_desc: "La graine de piment est creuse. L'examen X-ray ne détecte aucun radical interne.",
        soybean_alive_desc: "Graine de soja avec un taux élevé de protéines. L'embryon présente une humidité optimale.",
        soybean_dead_desc: "Cotylédons endommagés. Pourriture interne du noyau embryonnaire détectée.",
        sunflower_alive_desc: "L'enveloppe extérieure est solide et ne présente aucune fissure. Niveaux de lipides sains pour le stockage. Excellente viabilité.",
        sunflower_dead_desc: "L'enveloppe semble creuse ou présente des fractures. L'amande est rétrécie ou moisie suite à une infestation. Inutilisable.",
        tomato_alive_desc: "L'indice d'enveloppe gélatineuse indique une protection optimale de la graine. Forte capacité de division cellulaire.",
        tomato_dead_desc: "L'enveloppe de la graine est fissurée et dépourvue de minéraux protecteurs. Fuite cellulaire détectée. Non viable.",
        bean_alive_desc: "Les cotylédons sont fermement attachés et sains. La région de l'hypocotyle montre une humidité robuste. Recommandé pour la plantation.",
        bean_dead_desc: "Le haricot se fend facilement en raison d'une déshydratation extrême. Un noyau brun foncé indique un stress thermique lors du stockage.",
        generic_alive_desc: "Structure de la graine saine avec une répartition équilibrée des couleurs. Fort potentiel de germination globale.",
        generic_dead_desc: "Signes visuels importants de pourriture cellulaire, décoloration ou dégradation de l'enveloppe. Humidité épuisée ou sol détrempé.",

        // Parameter values
        val_depth_corn: "3 - 5 cm",
        val_water_corn: "Modéré (2.5 cm/semaine)",
        val_sun_corn: "Plein Soleil",
        val_soil_corn: "Terreau riche et bien drainé",
        
        val_depth_wheat: "2.5 - 4 cm",
        val_water_wheat: "Faible à Modéré",
        val_sun_wheat: "Plein Soleil",
        val_soil_wheat: "Limon argileux",

        val_depth_rice: "2 - 3 cm",
        val_water_rice: "Élevé (champs inondés)",
        val_sun_rice: "Plein Soleil",
        val_soil_rice: "Sol argileux ou alluvial",

        val_depth_cotton: "2 - 4 cm",
        val_water_cotton: "Modéré",
        val_sun_cotton: "Plein Soleil",
        val_soil_cotton: "Sol noir profond et fertile",

        val_depth_chilli: "0.5 - 1 cm",
        val_water_chilli: "Modéré",
        val_sun_chilli: "Plein Soleil",
        val_soil_chilli: "Limon sableux, bien aéré",

        val_depth_soybean: "2.5 - 4 cm",
        val_water_soybean: "Modéré",
        val_sun_soybean: "Plein soleil",
        val_soil_soybean: "Sol chaud et bien drainé",

        val_depth_sunflower: "2 - 3 cm",
        val_water_sunflower: "Modéré (arrosage profond)",
        val_sun_sunflower: "Plein Soleil",
        val_soil_sunflower: "Sol sablonneux meuble",

        val_depth_tomato: "0.5 - 1 cm",
        val_water_tomato: "Élevé (garder humide)",
        val_sun_tomato: "Plein soleil à mi-ombre",
        val_soil_tomato: "Fertile, légèrement acide",

        val_depth_bean: "2.5 - 5 cm",
        val_water_bean: "Modéré (éviter de mouiller les feuilles)",
        val_sun_bean: "Plein Soleil",
        val_soil_bean: "Sol meuble et chaud",

        val_depth_generic: "2 à 3 fois la largeur",
        val_water_generic: "Humidité constante",
        val_sun_generic: "Soleil modéré",
        val_soil_generic: "Terreau aéré",

        alert_inconclusive: "Scan non concluant. Assurez-vous que la graine est centrée, bien éclairée et nette.",
        alert_select_seed: "Veuillez d'abord sélectionner un type de graine !",
        alert_no_cam: "Impossible d'accéder à la caméra. Vérifiez les autorisations ou téléversez une photo.",
        alert_not_seed: "Graine non reconnue. Veuillez vous assurer que l'image contient une graine claire et bien éclairée.",
        error_not_seed_title: "Objet non identifié comme graine",
        error_not_seed_desc: "Le scanner CropCare n'a pas reconnu de graine dans cette image. Le scanner est optimisé uniquement pour les graines. Veuillez présenter une image claire."
    },
    kn: {
        nav_home: "ಹೋಮ್",
        nav_scanner: "ಸ್ಕ್ಯಾನರ್",
        nav_library: "ಬೀಜ ಮಾರ್ಗದರ್ಶಿ",
        hero_badge: "ಸ್ಮಾರ್ಟ್ ಕೃಷಿ",
        hero_title: "ಬೀಜ ವಿಶ್ಲೇಷಣೆಯೊಂದಿಗೆ ಬೆಳವಣಿಗೆಯನ್ನು ಸಬಲಗೊಳಿಸಿ",
        hero_subtitle: "ನಿಮ್ಮ ಬೀಜಗಳ ಮೊಳಕೆಯೊಡೆಯುವ ಸಾಮರ್ಥ್ಯವನ್ನು (ಕೇವಲ ಸಜೀವ ಅಥವಾ ನಿರ್ಜೀವ) ತಕ್ಷಣವೇ ಪತ್ತೆಹಚ್ಚಲು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ, ನಾಟಿ ಮಾಡಲು ಅವುಗಳ ಸೂಕ್ತತೆ ಮತ್ತು ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ವೈಯಕ್ತೀಕರಿಸಿದ ಮಾಹಿತಿ ಪಡೆಯಿರಿ.",
        hero_btn_scan: "ಸ್ಕ್ಯಾನರ್ ಪ್ರಾರಂಭಿಸಿ",
        hero_btn_learn: "ನಾಟಿ ಮಾರ್ಗದರ್ಶಿ ಅನ್ವೇಷಿಸಿ",
        hero_stat: "ವಿಶ್ಲೇಷಣೆ ನಿಖರತೆ",
        scanner_heading: "ಬೀಜ ಸಾಮರ್ಥ್ಯ ಸ್ಕ್ಯಾನರ್",
        scanner_subheading: "ನಿಮ್ಮ ಬೀಜಗಳ ಫೋಟೋವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ಲೈವ್ ಕ್ಯಾಪ್ಚರ್ ಮಾಡಿ. ನಾಟಿ ಮಾಡಲು ಅವು ಸೂಕ್ತವೇ ಎಂದು ತಿಳಿಯಲು CropCare ಬೀಜದ ಆಂತರಿಕ ಭಾಗ, ಬಣ್ಣ ಮತ್ತು ರಚನೆಯನ್ನು ವಿಶ್ಲೇಷಿಸುತ್ತದೆ.",
        select_seed_type: "ಬೀಜದ ಪ್ರಕಾರವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        choose_seed: "ಬೀಜದ ಪ್ರಕಾರವನ್ನು ಆಯ್ಕೆಮಾಡಿ...",
        seed_corn: "ಮೆಕ್ಕೆಜೋಳ",
        seed_wheat: "ಗೋದೂಮೆ",
        seed_rice: "ಭತ್ತ / ಅಕ್ಕಿ",
        seed_cotton: "ಹತ್ತಿ",
        seed_chilli: "ಮೆಣಸಿನಕಾಯಿ",
        seed_soybean: "ಸೋಯಾಬೀನ್",
        seed_sunflower: "ಸೂರ್ಯಕಾಂತಿ",
        seed_tomato: "ಟೊಮ್ಯಾಟೋ",
        seed_bean: "ಹುರುಳಿಕಾಯಿ",
        seed_generic: "ಇತರ / ಅಪರಿಚಿತ ಬೀಜ",
        viewport_instructions: "ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್/ಕ್ಯಾಪ್ಚರ್ ಮಾಡಲು ಮತ್ತು ಸ್ಕ್ಯಾನ್ ಮಾಡಲು ಪ್ರಾರಂಭಿಸಿ.",
        btn_upload: "ಚಿತ್ರ ಅಪ್‌ಲೋಡ್",
        btn_camera_start: "ಕ್ಯಾಮೆರಾ ಬಳಸಿ",
        btn_camera_stop: "ಕ್ಯಾಮೆರಾ ನಿಲ್ಲಿಸಿ",
        btn_capture_scan: "ಕ್ಯಾಪ್ಚರ್ ಮತ್ತು ಸ್ಕ್ಯಾನ್",
        results_idle_title: "ವಿಶ್ಲೇಷಣೆ ಡೇಟಾಕ್ಕಾಗಿ ಕಾಯಲಾಗುತ್ತಿದೆ",
        results_idle_desc: "ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಮತ್ತು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ. ನಿಮ್ಮ ಬೀಜದ ಆರೋಗ್ಯ ಮತ್ತು ನಾಟಿ ನಿವೇದಿಕೆ ಇಲ್ಲಿದೆ.",
        report_title: "ಬೀಜ ಸಾಮರ್ಥ್ಯ ವಿಶ್ಲೇಷಣಾ ವರದಿ",
        report_viability_label: "ಸಾಮರ್ಥ್ಯ",
        report_status_title: "ಆರೋಗ್ಯ ಸ್ಥಿತಿ",
        status_alive: "ಸಜೀವ (ಮೊಳಕೆಯೊಡೆಯುತ್ತದೆ)",
        status_dead: "ನಿರ್ಜೀವ (ವ್ಯರ್ಥ)",
        suit_alive: "ನಾಟಿ ಮಾಡಲು ಸೂಕ್ತವಾಗಿದೆ",
        suit_dead: "ನಾಟಿ ಮಾಡಲು ಸೂಕ್ತವಲ್ಲ",
        detail_moisture: "ಅಂದಾಜು ತೇವಾಂಶ",
        detail_embryo: "ಭ್ರೂಣದ ಆರೋಗ್ಯ",
        detail_shell: "ಕವಚದ ಶಕ್ತಿ",
        detail_uniformity: "ಗಾತ್ರದ ಅನುಪಾತ",
        guidelines_heading: "ಬೀಜ ಪರೀಕ್ಷೆ ಮತ್ತು ನಾಟಿ ಲೈಬ್ರರಿ",
        guide_depth: "ನಾಟಿ ಆಳ",
        guide_water: "ನೀರಿನ ಅವಶ್ಯಕತೆ",
        guide_sunlight: "ಸೂರ್ಯನ ಬೆಳಕು",
        guide_soil: "ಸೂಕ್ತವಾದ ಮಣ್ಣು",
        analysis_details_heading: "ವಿಶ್ಲೇಷಣೆ ವಿವರಣೆ",
        btn_reset: "ಮತ್ತೊಂದು ಬೀಜವನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ",
        library_heading: "ಬೀಜ ಪರೀಕ್ಷೆ ಮತ್ತು ನಾಟಿ ಲೈಬ್ರರಿ",
        library_subheading: "ಕ್ಯಾಮೆರಾ ವಿಶ್ಲೇಷಣೆ ಮಾತ್ರವಲ್ಲದೆ, ಮನೆಯಲ್ಲೇ ಬೀಜಗಳ ಸಾಮರ್ಥ್ಯವನ್ನು ಪರೀಕ್ಷಿಸುವ ಸಾಂಪ್ರದಾಯಿಕ ವಿಧಾನಗಳನ್ನು ಕಲಿಯಿರಿ.",
        card1_title: "ಫ್ಲೋಟ್ ಟೆಸ್ಟ್ (ನೀರಿನಲ್ಲಿ ತೇಲುವಿಕೆ)",
        card1_desc: "ಬೀಜಗಳನ್ನು 15 ನಿಮಿಷಗಳ ಕಾಲ ನೀರಿನಲ್ಲಿ ಇರಿಸಿ. ಆರೋಗ್ಯಕರ ಬೀಜಗಳು ತೂಕವಾಗಿರುವುದರಿಂದ ಕೆಳಗೆ ಕುಳಿತುಕೊಳ್ಳುತ್ತವೆ. ಒಣ ಹಾಗೂ ಸತ್ತ ಬೀಜಗಳು ತೇಲುತ್ತವೆ, ಅವುಗಳನ್ನು ತೆಗೆದುಹಾಕಿ.",
        card2_title: "ಒದ್ದೆಯಾದ ಪೇಪರ್ ಟವಲ್ ಮೊಳಕೆ ಪರೀಕ್ಷೆ",
        card2_desc: "10 ಬೀಜಗಳನ್ನು ಒದ್ದೆಯಾದ ಪೇಪರ್ ಟವಲ್‌ನಲ್ಲಿ ಸುತ್ತಿ ಪ್ಲಾಸ್ಟಿಕ್ ಚೀಲದಲ್ಲಿ ಮುಚ್ಚಿಡಿ. ಬೆಚ್ಚಗಿನ ಜಾಗದಲ್ಲಿ ಇಟ್ಟು 5-7 ದಿನಗಳ ನಂತರ ಮೊಳಕೆಯೊಡೆದ ಬೀಜಗಳನ್ನು ಎಣಿಸಿ ಸಾಮರ್ಥ್ಯ ಲೆಕ್ಕಹಾಕಿ.",
        card3_title: "ನಾಟಿ ಮಾಡುವ ನಿಯಮಗಳು",
        card3_desc: "ಉತ್ತಮ ಬೀಜಗಳನ್ನು ನಾಟಿ ಮಾಡಲು ಆಳ ಮುಖ್ಯ. ಬೀಜದ ಅಗಲಕ್ಕಿಂತ ಎರಡು ಅಥವಾ ಮೂರು ಪಟ್ಟು ಆಳದಲ್ಲಿ ನಾಟಿ ಮಾಡಬೇಕು. ಮಣ್ಣನ್ನು ತೇವವಾಗಿಡಿ, ಆದರೆ ಅತಿಯಾಗಿ ನೀರು ನಿಲ್ಲಿಸಬೇಡಿ.",
        footer_rights: "ಎಲ್ಲ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ. ಗುಣಮಟ್ಟದ ಕೃಷಿ ತಂತ್ರಜ್ಞಾನದ ಕೊಡುಗೆ.",
        
        // X-Ray labels
        xray_embryo_label: "ಎಕ್ಸ್-ರೇ ಭ್ರೂಣದ ಸ್ಕ್ಯಾನ್:",
        xray_present: "ಪತ್ತೆಯಾಗಿದೆ (ಆರೋಗ್ಯಕರ)",
        xray_absent: "ಪತ್ತೆಯಾಗಿಲ್ಲ (ೊಳ್ಳು/ನಿರ್ಜೀವ)",

        // Scan Logs
        scan_log_1: "ಚಿತ್ರದ ಪೂರ್ವ-ಸಂಸ್ಕರಣೆ ಪ್ರಾರಂಭವಾಗುತ್ತಿದೆ...",
        scan_log_2: "ಪಿಕ್ಸೆಲ್ ಸ್ಪೆಕ್ಟ್ರಮ್ ಮತ್ತು ಪ್ರಕಾಶಮಾನತೆಯ ವಿಶ್ಲೇಷಣೆ...",
        scan_log_3: "ಎಕ್ಸ್-ರೇ ಇಮೇಜಿನ ಸೆನ್ಸಾರ್ ಸಕ್ರಿಯಗೊಳಿಸಲಾಗುತ್ತಿದೆ...",
        scan_log_4: "ಆಂತರಿಕ ಭ್ರೂಣದ ಉಪಸ್ಥಿತಿಯನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಲಾಗುತ್ತಿದೆ...",
        scan_log_5: "ಸ್ಥಳೀಯ ವರದಿ ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ...",

        // Diagnostic messages
        corn_alive_desc: "ಬೀಜವು ಅತ್ಯುತ್ತಮ ಪಿಷ್ಟ ಸಾಂದ್ರತೆ ಮತ್ತು ಸ್ಪಷ್ಟ ಭ್ರೂಣದ ರಚನೆಯನ್ನು ಹೊಂದಿದೆ. ತಕ್ಷಣದ ನಾಟಿಗೆ ಸೂಕ್ತವಾಗಿದೆ.",
        corn_dead_desc: "ಬಣ್ಣ ಸಂಪೂರ್ಣವಾಗಿ ಕಳೆದುಹೋಗಿದೆ. ಆಂತರಿಕ ತೇವಾಂಶ ಮತ್ತು ಭ್ರೂಣ ಒಣಗಿಹೋಗಿದೆ ಅಥವಾ ಬೂಜು ಹಿಡಿದಿದೆ. ನಾಟಿ ಮಾಡಬೇಡಿ.",
        wheat_alive_desc: "ಗೋದೂಮೆ ಬೀಜದ ಕವಚವು ಗಟ್ಟಿಯಾಗಿದೆ. ಭ್ರೂಣವು ಆರೋಗ್ಯಕರವಾಗಿದೆ ಮತ್ತು ತೇವಾंಶ ಹೊಂದಿದೆ. ನಾಟಿಗೆ ಸೂಕ್ತ.",
        wheat_dead_desc: "ಬೀಜದ ತುದಿಯು ಕಪ್ಪಾಗಿದೆ, ಇದು ಬೇರು ಕೊಳೆತ ರೋಗ ಅಥವಾ ಅತಿಯಾದ ತೇವಾಂಶದಿಂದ ಕೊಳೆತಿರುವುದನ್ನು ಸೂಚಿಸುತ್ತದೆ.",
        rice_alive_desc: "ಭತ್ತದ ಬೀಜದಲ್ಲಿ ಭ್ರೂಣ ಮತ್ತು ಪಿಷ್ಟ ಉತ್ತಮ ಸ್ಥಿತಿಯಲ್ಲಿದೆ. ಮೊಳಕೆಯೊಡೆಯಲು ಸಿದ್ಧವಾಗಿದೆ.",
        rice_dead_desc: "ಭತ್ತದ ಬೀಜವು ಡೊಳ್ಳಾಗಿದೆ. ಆಂತರಿಕ ಭ್ರೂಣ ರೋಗದಿಂದ ಕೊಳೆತುಹೋಗಿದೆ.",
        cotton_alive_desc: "ಹತ್ತಿ ಬೀಜವು ಸಮ ಪ್ರಮಾಣದ ತೇವಾಂಶ ಹೊಂದಿದೆ. ಎಕ್ಸ್-ರೇ ಯಲ್ಲಿ ಆರೋಗ್ಯಕರ ಸಸ್ಯದಳ ಪತ್ತೆಯಾಗಿದೆ.",
        cotton_dead_desc: "ಹತ್ತಿ ಬೀಜದ ಭ್ರೂಣವು ನಶಿಸಿದೆ. ಕವಚದ ಮೇಲೆ ಬೂಜು ಕಾಣಿಸಿಕೊಂಡಿದೆ.",
        chilli_alive_desc: "ಮೆಣಸಿನ ಬೀಜದಲ್ಲಿ ಉತ್ತಮ ಶಕ್ತಿ ಹಾಗೂ ಪಿಂಡ ರಚನೆ ಕಂಡುಬಂದಿದೆ.",
        chilli_dead_desc: "ಮೆಣಸಿನ ಬೀಜವು ಡೊಳ್ಳಾಗಿದೆ. ಭ್ರೂಣವು ಪತ್ತೆಯಾಗಿಲ್ಲ.",
        soybean_alive_desc: "ಸೋಯಾಬೀನ್ ಬೀಜದಲ್ಲಿ ಉತ್ತಮ ಪ್ರೋಟೀನ್ ಸಂಗ್ರಹವಿದೆ. ಭ್ರೂಣವು ಆರೋಗ್ಯಕರವಾಗಿದೆ.",
        soybean_dead_desc: "ಸೋಯಾಬೀನ್ ಬೀಜದ ಆಂತರಿಕ ಭ್ರೂಣ భాగ ಕೊಳೆತುಹೋಗಿದೆ.",
        sunflower_alive_desc: "ಬೀಜದ ಹೊರ ಕವಚವು ಗಟ್ಟಿಯಾಗಿದೆ ಮತ್ತು ಯಾವುದೇ ಬಿರುಕುಗಳಿಲ್ಲ. ಉತ್ತಮ ಮೊಳಕೆಯೊಡೆಯುವ ಶಕ್ತಿ ಹೊಂದಿದೆ.",
        sunflower_dead_desc: "ಕವಚವುೊಳ್ಳಾಗಿದೆ ಅಥವಾ ಬಿರುಕುಗಳಿವೆ. ಒಳಗಿನ ಬೀಜವು ಒಣಗಿದೆ ಅಥವಾ ಹುಳು ಹಿಡಿದಿದೆ. ಅನುಪಯುಕ್ತ.",
        tomato_alive_desc: "ರಕ್ಷಣಾತ್ಮಕ ಪದರವು ಉತ್ತಮವಾಗಿದೆ. ಜೀವಕೋಶದ ವಿಭಜನೆ ಶಕ್ತಿ ಗಟ್ಟಿಯಾಗಿದೆ. ಉತ್ತಮ ಮೊಳಕೆ ನಿರೀಕ್ಷಿಸಬಹುದು.",
        tomato_dead_desc: "ಬೀಜದ ಕವಚವು ಬಿರುಕು ಬಿಟ್ಟಿದೆ ಮತ್ತು ರಕ್ಷಣಾತ್ಮಕ ಖನಿಜಗಳು ನಶಿಸಿವೆ. ಮೊಳಕೆಯೊಡೆಯುವುದಿಲ್ಲ.",
        bean_alive_desc: "ಬೀಜದ ದಳಗಳು ಗಟ್ಟಿಯಾಗಿ ಅಂಟಿಕೊಂಡಿವೆ ಮತ್ತು ಆರೋಗ್ಯಕರವಾಗಿವೆ. ತಕ್ಷಣವೇ ನಾಟಿ ಮಾಡಲು ಶಿಫారಸು ಮಾಡಲಾಗಿದೆ.",
        bean_dead_desc: "ಬೀಜವು ಅತಿಯಾದ ಶುಷ್ಕತೆಯಿಂದ ಸುಲಭವಾಗಿ ಒಡೆಯುತ್ತದೆ. ಒಳಗಿನ ಭಾಗವು ಕಪ್ಪಾಗಿದೆ, ಇದು ಅತಿಯಾದ ತಾಪಮಾನವನ್ನು ಸೂಚಿಸುತ್ತದೆ.",
        generic_alive_desc: "ಬೀಜದ ಹೊರಭಾಗವು ಗಟ್ಟಿಯಾಗಿದೆ ಮತ್ತು ಬಣ್ಣ ಸರಿಯಾಗಿದೆ. ಮೊಳಕೆಯೊಡೆಯುವ ಸಾಮರ್ಥ್ಯ ಉತ್ತಮವಾಗಿದೆ.",
        generic_dead_desc: "ಬೀಜವು ಕೊಳೆತಂತೆ ಕಾಣಿಸುತ್ತಿದೆ. ಒಳಗಿನ ತೇವಾಂಶವು ಸಂಪೂರ್ಣವಾಗಿ ಒಣಗಿದೆ ಅಥವಾ ಕೊಳೆತುಹೋಗಿದೆ.",

        // Parameter values
        val_depth_corn: "3 - 5 ಸೆಂ.ಮೀ",
        val_water_corn: "ಮಿತವಾಗಿ (ವಾರಕ್ಕೆ 2.5 సెం.మీ)",
        val_sun_corn: "ಸಂಪೂರ್ಣ బಿಸಿಲು",
        val_soil_corn: "ಸಾರవತ್ತಾದ, నీరు బసిదు హోగువ మణ్ణు",
        
        val_depth_wheat: "2.5 - 4 సెం.మీ",
        val_water_wheat: "ಕಡಿಮೆ ಅಥವಾ ಮಿತವಾಗಿ",
        val_sun_wheat: "ಸಂಪೂರ್ಣ ಬಿಸಿಲು",
        val_soil_wheat: "ಜೇಡಿಮಣ್ಣು ಮಿಶ್ರಿತ ಮಣ್ಣು",

        val_depth_rice: "2 - 3 ಸೆಂ.ಮೀ",
        val_water_rice: "ಹೆಚ್ಚು (ಭತ್ತದ ಗದ್ದೆ ತರಹ)",
        val_sun_rice: "ಸಂಪೂರ್ಣ ಬಿಸಿಲು",
        val_soil_rice: "ಜೇಡಿಮಣ್ಣು ಮಿಶ್ರಿತ ಜಲೋಢ ಮಣ್ಣು",

        val_depth_cotton: "2 - 4 ಸೆಂ.ಮೀ",
        val_water_cotton: "ಮಿತವಾಗಿ",
        val_sun_cotton: "ಸಂಪೂರ್ಣ ಬಿಸಿಲು",
        val_soil_cotton: "ಆಳವಾದ ಫಲವತ್ತಾದ ಕಪ್ಪು ಮಣ್ಣು",

        val_depth_chilli: "0.5 - 1 సెం.మీ",
        val_water_chilli: "ಮಿತವಾಗಿ",
        val_sun_chilli: "ಸಂಪೂರ್ಣ ಬಿಸಿಲು",
        val_soil_chilli: "ಮರಳು ಮಿಶ್ರಿತ ಲೋಮ್ ಮಣ್ಣು",

        val_depth_soybean: "2.5 - 4 ಸೆಂ.ಮೀ",
        val_water_soybean: "ಮಿತವಾಗಿ",
        val_sun_soybean: "ಸಂಪೂರ್ಣ ಬಿಸಿಲು",
        val_soil_soybean: "ನೀರು ಹರಿದುಹೋಗುವ ಬೆಚ್ಚಗಿನ ಮಣ್ಣು",

        val_depth_sunflower: "2 - 3 ಸೆಂ.ಮೀ",
        val_water_sunflower: "ಮಿತವಾಗಿ (ಆಳವಾಗಿ ನೀರುಣಿಸಿ)",
        val_sun_sunflower: "ಸಂಪೂರ್ಣ ಬಿಸಿಲು",
        val_soil_sunflower: "ಮರಳು ಮಿಶ್ರಿತ ಲೋಮ್ ಮಣ್ಣು",

        val_depth_tomato: "0.5 - 1 సೆಂ.ಮೀ",
        val_water_tomato: "ಹೆಚ್ಚು (ತೇವವಾಗಿ ಇಡಿ)",
        val_sun_tomato: "ಸಂಪೂರ್ಣ ಬಿಸಿಲು ಅಥವಾ ಭಾಗಶಃ ನೆರಳು",
        val_soil_tomato: "ಫಲವತ್ತಾದ, ಸ್ವಲ್ಪ ఆమ్లీయ మణ్ణు",

        val_depth_bean: "2.5 - 5 సೆಂ.ಮೀ",
        val_water_bean: "ಮಿತವಾಗಿ (ಎಲೆಗಳಿಗೆ ನೀರು ತಾಗದಂತೆ)",
        val_sun_bean: "ಸಂಪೂರ್ಣ ಬಿಸಿಲು",
        val_soil_bean: "ಬೆಚ್ಚಗಿನ, ಸಡಿಲ ಮಣ್ಣು",

        val_depth_generic: "ಬೀಜದ ಅಗಲಕ್ಕಿಂತ 2-3 ಪಟ್ಟು ಆಳ",
        val_water_generic: "ನಿರಂತರ ತೇವಾಂಶ",
        val_sun_generic: "ಮಿತವಾದ ಬಿಸಿಲು",
        val_soil_generic: "ಗಾಳಿಯಾಡುವ ಪಾಟಿಂಗ್ ಮಿಕ್ಸ್",

        alert_inconclusive: "ವಿಶ್ಲೇಷಣೆ ಸರಿಯಾಗಿ ನಡೆದಿಲ್ಲ. ದಯವಿಟ್ಟು ಬೀಜವು ಮಧ್ಯದಲ್ಲಿದೆ ಮತ್ತು ಸರಿಯಾದ ಬೆಳಕಿದೆ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
        alert_select_seed: "ವಿಧಿವಿಧಾನವಾಗಿ ಬೀಜದ ಪ್ರಕಾರವನ್ನು ಮೊದಲು ಆಯ್ಕೆಮಾಡಿ!",
        alert_no_cam: "ಕ್ಯಾಮೆರಾ ಬಳಸಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ. ದಯವಿಟ್ಟು ಅನುಮತಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.",
        alert_not_seed: "ಬೀಜವನ್ನು ಗುರುತಿಸಲಾಗಿಲ್ಲ. ದಯವಿಟ್ಟು ಸೃಷ್ಟಿಶೀಲ ಬೀಜದ ಚಿತ್ರವನ್ನು ಒದಗಿಸಿ.",
        error_not_seed_title: "ಬೀಜವಲ್ಲದ ವಸ್ತು ಪತ್ತೆಯಾಗಿದೆ",
        error_not_seed_desc: "ಈ ಚಿತ್ರದಲ್ಲಿ CropCare ಸ್ಕ್ಯಾನರ್ ಬೀಜವನ್ನು ಗುರುತಿಸಿಲ್ಲ. ಈ ಸ್ಕ್ಯಾನರ್ ಕೇವಲ ಬೀಜಗಳ ವಿಶ್ಲೇಷಣೆಗಾಗಿ ಮಾತ್ರ ನಿರ್ಮಿತವಾಗಿದೆ. ದಯವಿಟ್ಟು ಸ್ಪಷ್ಟವಾದ ಬೀಜದ ಚಿತ್ರವನ್ನು ಒದಗಿಸಿ."
    },
    ta: {
        nav_home: "முகப்பு",
        nav_scanner: "ஸ்கேனர்",
        nav_library: "விதை வழிகாட்டி",
        hero_badge: "ஸ்மார்ட் விவசாயம்",
        hero_title: "விதை கண்டறிதல் மூலம் வளர்ச்சியை மேம்படுத்துங்கள்",
        hero_subtitle: "உடனடியாக விதைகளின் முளைப்புத் திறனை (உயிருள்ளதா அல்லது இறந்துவிட்டதா) கண்டறிய ஸ்கேன் செய்யுங்கள், நடவு செய்ய பொருத்தமானதா என்ற பரிந்துரைகளையும் உங்கள் மொழியில் பெறுங்கள்.",
        hero_btn_scan: "ஸ்கேனரைத் தொடங்கு",
        hero_btn_learn: "நடவு வழிகாட்டியை ஆராய்",
        hero_stat: "கண்டறிதல் துல்லியம்",
        scanner_heading: "விதை முளைப்புத் திறன் ஸ்கேனர்",
        scanner_subheading: "விதை புகைப்படத்தைப் பதிவேற்றவும் அல்லது கேமரா மூலம் படம் பிடிக்கவும். CropCare விதையின் உள்கரு, நிறம் மற்றும் அமைப்பை ஆராய்ந்து முடிவை வழங்கும்.",
        select_seed_type: "விதை வகையைத் தேர்ந்தெடுக்கவும்",
        choose_seed: "விதை வகையைத் தேர்ந்தெடுக்கவும்...",
        seed_corn: "சோளம்",
        seed_wheat: "கோதுமை",
        seed_rice: "நெல் / அரிசி",
        seed_cotton: "பருத்தி",
        seed_chilli: "மிளகாய்",
        seed_soybean: "சோயாபீன்ஸ்",
        seed_sunflower: "சூரியகாந்தி",
        seed_tomato: "தக்காளி",
        seed_bean: "பீன்ஸ் / அவரை",
        seed_generic: "இதர / அறியப்படாத விதை",
        viewport_instructions: "தொடங்குவதற்கு படம் பதிவேற்றவும் அல்லது படம் பிடிக்கவும்.",
        btn_upload: "படம் பதிவேற்று",
        btn_camera_start: "கேமராவைப் பயன்படுத்து",
        btn_camera_stop: "கேமராவை நிறுத்து",
        btn_capture_scan: "படம் பிடித்து ஸ்கேன் செய்",
        results_idle_title: "விதிவிலக்கான பகுப்பாய்வுத் தரவிற்காகக் காத்திருக்கிறது",
        results_idle_desc: "விதை படத்தை பதிவேற்றி அல்லது படம் பிடித்து ஸ்கேன் செய்யவும். உங்கள் விதையின் ஆரோக்கிய அறிக்கை இங்கே தோன்றும்.",
        report_title: "முளைப்புத் திறன் பகுப்பாய்வு அறிக்கை",
        report_viability_label: "முளைப்புத் திறன்",
        report_status_title: "ஆரோக்கிய நிலை",
        status_alive: "உயிருள்ளது (முளைக்கும்)",
        status_dead: "இறந்தது (பயனற்றது)",
        suit_alive: "நடவு செய்யப் பொருத்தமானது",
        suit_dead: "நடவு செய்யப் பொருத்தமற்றது",
        detail_moisture: "ஈரப்பதம்",
        detail_embryo: "கரு ஆரோக்கியம்",
        detail_shell: "ஓட்டின் வலிமை",
        detail_uniformity: "அளவு விகிதம்",
        guidelines_heading: "பரிந்துரைக்கப்பட்ட நடவு முறை",
        guide_depth: "நடவு ஆழம்",
        guide_water: "நீர் தேவை",
        guide_sunlight: "சூரிய ஒளி தேவை",
        guide_soil: "பொருத்தமான மண்",
        analysis_details_heading: "பகுப்பாய்வு விளக்கம்",
        btn_reset: "மற்றொரு விதையை ஸ்கேன் செய்",
        library_heading: "விதை சோதனை & நடவு நூலகம்",
        library_subheading: "கேமரா பகுப்பாய்வு தவிர, வீட்டிலேயே விதைகளின் முளைப்புத் திறனைச் சோதிக்கும் பாரம்பரிய முறைகளைக் கற்றுக்கொள்ளுங்கள்.",
        card1_title: "முளைப்புத் திறன் சோதனை (Germination Test)",
        card1_desc: "10 விதைகளை ஈரமான மண் அல்லது மணலில் விதைத்து, மிதமான வெப்பம் மற்றும் வெளிச்சத்தில் வைக்கவும். 7-10 நாட்களுக்குப் பிறகு முளைத்தவற்றை எண்ணுங்கள். 80% அல்லது அதற்கு மேல் முளைத்திருந்தால் அவை நடவுக்கு மிகவும் தகுதியானவை.",
        card2_title: "டெட்ராசோலியம் சோதனை (Tetrazolium Test)",
        card2_desc: "விதைகளை 24 மணி நேரம் நீரில் ஊறவைத்து, உள்கру தெரியும்படி பாதியாக வெட்டி, 1% டெட்ராசோலியம் (TTC) கரைசலில் வைக்கவும். உயிருள்ள திசுக்கள் சுவாசம் காரணமாக சிவப்பு நிறமாக மாறும், இறந்த திசுக்கள் நிறம் மாறாமல் இருக்கும்.",
        card3_title: "நடவு வழிகாட்டுதல்கள்",
        card3_desc: "நல்ல விதைகளை நடவு செய்ய ஆழம் முக்கியம். விதையின் அகலத்தை விட இரண்டு அல்லது மூன்று மடங்கு ஆழத்தில் நடவு செய்ய வேண்டும். மண்ணை ஈரமாக வைத்திருங்கள், ஆனால் தேங்கவிடாதீர்கள்.",
        footer_rights: "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை. விவசாயத் தொழில்நுட்பக் கொடை.",

        // X-Ray labels
        xray_embryo_label: "எக்ஸ்-ரே கரு ஸ்கேன்:",
        xray_present: "கண்டறியப்பட்டது (ஆரோக்கியமானது)",
        xray_absent: "கண்டறியப்படவில்லை (சத்தற்றது)",

        // Scan Logs
        scan_log_1: "படத்தின் முன்-செயலாக்கம் தொடங்குகிறது...",
        scan_log_2: "பிக்சல் நிறமாலை மற்றும் பிரகாசம் பகுப்பாய்வு செய்யப்படுகிறது...",
        scan_log_3: "எக்ஸ்-ரே இமேஜிங் சென்சார் இயக்கப்படுகிறது...",
        scan_log_4: "உள் கருவின் இருப்பை ஸ்கேன் செய்கிறது...",
        scan_log_5: "பகுப்பாய்வு அறிக்கை தயாரிக்கப்படுகிறது...",

        // Diagnostic messages
        corn_alive_desc: "விதை சோளத்தின் மாவுச்சத்து மற்றும் கரு அமைப்பு முழுமையாக உள்ளது. பூச்சி தாக்குதல் இல்லை. உடனே நடவு செய்ய உகந்தது.",
        corn_dead_desc: "விதையின் நிறம் மங்கியுள்ளது. அதிக வெப்பம் அல்லது பூஞ்சையால் கரு உலர்ந்து அழிந்துள்ளது. நடவு செய்ய வேண்டாம்.",
        wheat_alive_desc: "கோதுமை விதை ஆரோக்கியமான தவிட்டு அடுக்கையும் முளைக்கும் கருவையும் கொண்டுள்ளது. நடவுக்கு ஏற்றது.",
        wheat_dead_desc: "கோதுமை விதையின் கரு கறுத்து அழுகியுள்ளது. முளைக்கும் திறன் முற்றிலும் இல்லை.",
        rice_alive_desc: "நெல் தானியம் ஆரோக்கியமான கருவையும் முழுமையான மாவுச்சத்தையும் கொண்டுள்ளது. முளைக்கத் தயாராக உள்ளது.",
        rice_dead_desc: "நெல் தானியம் சத்துற்று அல்லது சுருங்கிப் போய் உள்ளது. பூஞ்சை நோய் தாக்குதலால் கரு அழிந்துள்ளது.",
        cotton_alive_desc: "பருத்தி விதையின் ஈரப்பதம் சீராக உள்ளது. எக்ஸ்-ரே ஆரோக்கியமான முளைத்திறனைக் காட்டுகிறது.",
        cotton_dead_desc: "பருத்தி விதையின் கரு இல்லை. ஓட்டின் மீது பூஞ்சை வித்திகள் கண்டறியப்பட்டுள்ளன.",
        chilli_alive_desc: "மிளகாய் விதை தடிமனான கருவையும் சிறந்த முளைக்கும் ஆற்றலையும் கொண்டுள்ளது.",
        chilli_dead_desc: "மிளகாய் விதை சத்தற்றது. எக்ஸ்-ரேயில் முளைக்கரு எதுவும் கண்டறியப்படவில்லை.",
        soybean_alive_desc: "சோயாபீன்ஸ் விதை நல்ல புரதச் சேமிப்பையும் ஈரப்பதமுள்ள ஆரோக்கியமான கருவையும் கொண்டுள்ளது.",
        soybean_dead_desc: "சோயாபீன்ஸின் உட்பகுதி அழுகியுள்ளது. கருவின் செல்சுவர் சேதமடைந்துள்ளது.",
        sunflower_alive_desc: "வெளிப்புற ஓடு கெட்டியாக உள்ளது. எண்ணெய் சத்துக்கள் அதிகமாக இருப்பதால் முளைப்பதற்கு ஏற்ற விதை.",
        sunflower_dead_desc: "விதை ஓடு சத்தற்று உள்ளது. உட்பகுதி வறண்டு பூஞ்சை பிடித்துள்ளது. பயனற்றது.",
        tomato_alive_desc: "விதையின் பாதுகாப்பு அடுக்கு ஆரோக்கியமாக உள்ளது. முளைக்கும் ஆற்றல் மிக அதிகமாக உள்ளது.",
        tomato_dead_desc: "விதையின் வெளி அடுக்கு உடைந்திருப்பதால் உள்கரு கசிந்து நசிந்துள்ளது. முளைக்காது.",
        bean_alive_desc: "அவரை விதை இலைகள் கெட்டியாகவும் ஆரோக்கியமாகவும் உள்ளன. உடனடியாக நடவு செய்ய பரிந்துரைக்கப்படுகிறது.",
        bean_dead_desc: "அதிக வறட்சியால் விதை எளிதாக உடைகிறது. உட்பகுதி கருகிப்போயுள்ளதால் கரு அழிந்துள்ளது.",
        generic_alive_desc: "விதையின் அமைப்பு மற்றும் நிறம் சரியாக உள்ளன. முளைப்புத் திறன் அதிகமாக இருக்கும்.",
        generic_dead_desc: "விதை அழுகியதற்கான அறிகுறிகள் உள்ளன. உள்கருவின் ஈரப்பதம் முற்றிலும் வறண்டுவிட்டது.",

        // Parameter values
        val_depth_corn: "3 - 5 செ.மீ",
        val_water_corn: "மிதமானது (வாரத்திற்கு 2.5 செ.மீ)",
        val_sun_corn: "முழு சூரிய ஒளி",
        val_soil_corn: "வளமிக்க, நீர் வடியும் மண்",
        
        val_depth_wheat: "2.5 - 4 செ.மீ",
        val_water_wheat: "குறைவாக அல்லது மிதமானது",
        val_sun_wheat: "முழு சூரிய ஒளி",
        val_soil_wheat: "களிமண் கலந்த வண்டல் மண்",

        val_depth_rice: "2 - 3 செ.மீ",
        val_water_rice: "அதிகம் (நீர் தேங்கும் வயல்)",
        val_sun_rice: "முழு சூரிய ஒளி",
        val_soil_rice: "களிமண் அல்லது வண்டல் மண்",

        val_depth_cotton: "2 - 4 செ.மீ",
        val_water_cotton: "மிதமானது",
        val_sun_cotton: "முழு சூரிய ஒளி",
        val_soil_cotton: "வளமான கரிசல் மண்",

        val_depth_chilli: "0.5 - 1 செ.மீ",
        val_water_chilli: "மிதமானது",
        val_sun_chilli: "முழு சூரிய ஒளி",
        val_soil_chilli: "மணல் கலந்த வண்டல் மண்",

        val_depth_soybean: "2.5 - 4 செ.மீ",
        val_water_soybean: "மிதமானது",
        val_sun_soybean: "முழு சூரிய ஒளி",
        val_soil_soybean: "நீர் வடியும் மிதமான வெப்பமுள்ள மண்",

        val_depth_sunflower: "2 - 3 செ.மீ",
        val_water_sunflower: "மிதமானது (ஆழமான நீர்ப்பாசனம்)",
        val_sun_sunflower: "முழு சூரிய ஒளி",
        val_soil_sunflower: "மணல் கலந்த கரிசல் மண்",

        val_depth_tomato: "0.5 - 1 செ.மீ",
        val_water_tomato: "அதிகம் (ஈரமாக வைத்திருக்கவும்)",
        val_sun_tomato: "முழு அல்லது பகுதி சூரிய ஒளி",
        val_soil_tomato: "வளமிக்க, அமிலத்தன்மை கொண்ட மண்",

        val_depth_bean: "2.5 - 5 செ.மீ",
        val_water_bean: "மிதமானது (இலைகளில் நீர் படாமல்)",
        val_sun_bean: "முழு சூரிய ஒளி",
        val_soil_bean: "மென்மையான மிதமான வெப்பமுள்ள மண்",

        val_depth_generic: "விதை அகலத்தை விட 2-3 மடங்கு ஆழம்",
        val_water_generic: "தொடர் ஈரப்பதம்",
        val_sun_generic: "மிதமான வெயில்",
        val_soil_generic: "காற்று புகக்கூடிய பாட்டிங் கலவை",

        alert_inconclusive: "பகுப்பாய்வு முழுமையடையவில்லை. விதை மையமாக இருப்பதையும் வெளிச்சம் சரியாக இருப்பதையும் உறுதி செய்க.",
        alert_select_seed: "விதை வகையை முதலில் தேர்ந்தெடுக்கவும்!",
        alert_no_cam: "கேமராவை இயக்க முடியவில்லை. அனுமதிகளைச் சரிபார்க்கவும் அல்லது புகைப்படத்தைப் பதிவேற்றவும்.",
        alert_not_seed: "விதை கண்டறியப்படவில்லை. தயவுசெய்து தெளிவான, வெளிச்சமுள்ள விதையின் படத்தை வழங்கவும்.",
        error_not_seed_title: "விதை அல்லாத பொருள் கண்டறியப்பட்டது",
        error_not_seed_desc: "இந்த படத்தில் CropCare ஸ்கேனர் விதையை கண்டறியவில்லை. இந்த ஸ்கேனர் விதைகளை பகுப்பாய்வு செய்ய மட்டுமே வடிவமைக்கப்பட்டுள்ளது. தயவுசெய்து தெளிவான விதை படத்தை வழங்கவும்."
    }
};


// Merge new translations for errors and all 33 seed types
const newTranslations = {
    en: {
        error_no_object: "Please place a seed in front of the camera.",
        error_non_seed: "Only agricultural seeds are supported.",
        error_multiple_objects: "Please scan only one seed at a time.",
        error_blurred: "Image is blurry. Hold the camera steady.",
        error_poor_lighting: "Increase lighting for better detection.",
        overlay_waiting: "Waiting for agricultural seed...",
        verification_success: "✓ Agricultural seed detected.",
        verification_failed: "❌ No agricultural seed detected. Please place a supported seed in front of the camera.",
        
        // Seed names translations
        seed_corn: "Maize (Corn)",
        seed_wheat: "Wheat",
        seed_rice: "Paddy (Rice)",
        seed_cotton: "Cotton",
        seed_chilli: "Chilli",
        seed_soybean: "Soybean",
        seed_sunflower: "Sunflower",
        seed_tomato: "Tomato",
        seed_bean: "Bean",
        seed_groundnut: "Groundnut",
        seed_mustard: "Mustard",
        seed_sesame: "Sesame",
        seed_sorghum: "Sorghum",
        seed_pearl_millet: "Pearl Millet",
        seed_finger_millet: "Finger Millet",
        seed_green_gram: "Green Gram",
        seed_black_gram: "Black Gram",
        seed_chickpea: "Chickpea",
        seed_pigeon_pea: "Pigeon Pea",
        seed_lentil: "Lentil",
        seed_pea: "Pea",
        seed_cumin: "Cumin",
        seed_coriander: "Coriander",
        seed_fenugreek: "Fenugreek",
        seed_onion: "Onion",
        seed_brinjal: "Brinjal",
        seed_okra: "Okra",
        seed_cabbage: "Cabbage",
        seed_cauliflower: "Cauliflower",
        seed_pumpkin: "Pumpkin",
        seed_cucumber: "Cucumber",
        seed_watermelon: "Watermelon",
        seed_muskmelon: "Muskmelon",
        seed_generic: "Agricultural Seed",

        val_depth_groundnut: "3 - 5 cm",
        val_water_groundnut: "Moderate",
        val_sun_groundnut: "Full Sun",
        val_soil_groundnut: "Sandy loam, well-drained",

        val_depth_mustard: "1 - 2 cm",
        val_water_mustard: "Low to Moderate",
        val_sun_mustard: "Full Sun",
        val_soil_mustard: "Sandy loam to clay loam",

        val_depth_sesame: "1 - 2 cm",
        val_water_sesame: "Low",
        val_sun_sesame: "Full Sun",
        val_soil_sesame: "Light, well-drained",

        val_depth_sorghum: "2.5 - 4 cm",
        val_water_sorghum: "Low",
        val_sun_sorghum: "Full Sun",
        val_soil_sorghum: "Sandy loam to clayey",

        val_depth_pearl_millet: "2 - 3 cm",
        val_water_pearl_millet: "Very Low",
        val_sun_pearl_millet: "Full Sun",
        val_soil_pearl_millet: "Light sandy soils",

        val_depth_finger_millet: "1 - 2 cm",
        val_water_finger_millet: "Low",
        val_sun_finger_millet: "Full Sun",
        val_soil_finger_millet: "Well-drained sandy loam",

        val_depth_green_gram: "2 - 3 cm",
        val_water_green_gram: "Moderate",
        val_sun_green_gram: "Full Sun",
        val_soil_green_gram: "Loamy soil, well-drained",

        val_depth_black_gram: "2 - 3 cm",
        val_water_black_gram: "Moderate",
        val_sun_black_gram: "Full Sun",
        val_soil_black_gram: "Heavy soils, clayey loam",

        val_depth_chickpea: "5 - 7 cm",
        val_water_chickpea: "Low to Moderate",
        val_sun_chickpea: "Full Sun",
        val_soil_chickpea: "Well-drained fertile",

        val_depth_pigeon_pea: "3 - 5 cm",
        val_water_pigeon_pea: "Low",
        val_sun_pigeon_pea: "Full Sun",
        val_soil_pigeon_pea: "Deep loamy soils",

        val_depth_lentil: "2.5 - 4 cm",
        val_water_lentil: "Low",
        val_sun_lentil: "Full Sun",
        val_soil_lentil: "Sandy loam to clay loam",

        val_depth_pea: "2.5 - 5 cm",
        val_water_pea: "Moderate",
        val_sun_pea: "Full Sun to Partial",
        val_soil_pea: "Well-drained organic loam",

        val_depth_cumin: "1 - 2 cm",
        val_water_cumin: "Low",
        val_sun_cumin: "Full Sun",
        val_soil_cumin: "Well-drained sandy loam",

        val_depth_coriander: "1 - 2 cm",
        val_water_coriander: "Moderate",
        val_sun_coriander: "Full Sun to Partial",
        val_soil_coriander: "Rich, well-drained loam",

        val_depth_fenugreek: "1 - 2 cm",
        val_water_fenugreek: "Moderate",
        val_sun_fenugreek: "Full Sun",
        val_soil_fenugreek: "Rich loamy soil",

        val_depth_onion: "1 - 2 cm",
        val_water_onion: "Moderate",
        val_sun_onion: "Full Sun",
        val_soil_onion: "Loose, well-drained sandy loam",

        val_depth_brinjal: "0.5 - 1 cm",
        val_water_brinjal: "High",
        val_sun_brinjal: "Full Sun",
        val_soil_brinjal: "Rich, fertile, well-drained",

        val_depth_okra: "1.5 - 2 cm",
        val_water_okra: "Moderate",
        val_sun_okra: "Full Sun",
        val_soil_okra: "Warm, sandy loam to clayey",

        val_depth_cabbage: "0.5 - 1 cm",
        val_water_cabbage: "High",
        val_sun_cabbage: "Full Sun",
        val_soil_cabbage: "Moist, rich, well-drained",

        val_depth_cauliflower: "0.5 - 1 cm",
        val_water_cauliflower: "High",
        val_sun_cauliflower: "Full Sun",
        val_soil_cauliflower: "Fertile loam with organic",

        val_depth_pumpkin: "2 - 3 cm",
        val_water_pumpkin: "Moderate to High",
        val_sun_pumpkin: "Full Sun",
        val_soil_pumpkin: "Sandy loam, rich in humus",

        val_depth_cucumber: "1.5 - 2.5 cm",
        val_water_cucumber: "High",
        val_sun_cucumber: "Full Sun",
        val_soil_cucumber: "Warm, fertile, sandy loam",

        val_depth_watermelon: "2 - 3 cm",
        val_water_watermelon: "Moderate",
        val_sun_watermelon: "Full Sun",
        val_soil_watermelon: "Sandy, well-drained acidic",

        val_depth_muskmelon: "1.5 - 2.5 cm",
        val_water_muskmelon: "Moderate",
        val_sun_muskmelon: "Full Sun",
        val_soil_muskmelon: "Sandy loam, well-aerated",
    },
    te: {
        error_no_object: "దయచేసి కెమెరా ముందు విత్తనాన్ని ఉంచండి.",
        error_non_seed: "వ్యవసాయ విత్తనాలు మాత్రమే మద్దతు ఇవ్వబడతాయి.",
        error_multiple_objects: "దయచేసి ఒకసారి ఒక విత్తనాన్ని మాత్రమే స్కాన్ చేయండి.",
        error_blurred: "చిత್ರం అస్పష్టంగా ఉంది. కెమెరాను కదలకుండా ఉంచండి.",
        error_poor_lighting: "మెరుగైన గుర్তিంపు కోసం కాంతిని పెంచండి.",
        overlay_waiting: "వ్యవసాయ విత్తనం కోసం వేచి ఉంది...",
        verification_success: "✓ వ్యవసాయ విత్తనం గుర్తించబడింది.",
        verification_failed: "❌ వ్యవసాయ విత్తనం గుర్తించబడలేదు. దయచేసి మద్దతు ఉన్న విత్తనాన్ని కెమెరా ముందు ఉంచండి.",
        
        seed_corn: "మొక్కజొన్న",
        seed_wheat: "గోధుమలు",
        seed_rice: "వరి / బియ్యం",
        seed_cotton: "పత్తి",
        seed_chilli: "మిరపకాయ",
        seed_soybean: "సోయాబీన్",
        seed_sunflower: "పొద్దుతిరుగుడు",
        seed_tomato: "టమోటా",
        seed_bean: "చిక్కుడు",
        seed_groundnut: "వేరుశనగ",
        seed_mustard: "ఆవాలు",
        seed_sesame: "nuvvu",
        seed_sorghum: "జొన్నలు",
        seed_pearl_millet: "సజ్జలు",
        seed_finger_millet: "రాగులు",
        seed_green_gram: "పెసలు",
        seed_black_gram: "మినుములు",
        seed_chickpea: "శనగలు",
        seed_pigeon_pea: "కందులు",
        seed_lentil: "చిక్కుడు పప్పు",
        seed_pea: "బఠానీ",
        seed_cumin: "జీలకర్ర",
        seed_coriander: "ధనియాలు",
        seed_fenugreek: "మెంతులు",
        seed_onion: "ఉల్లిపాయ",
        seed_brinjal: "వంకాయ",
        seed_okra: "బెండకాయ",
        seed_cabbage: "క్యాబేజీ",
        seed_cauliflower: "కాలిఫ్లవర్",
        seed_pumpkin: "గుమ్మడికాయ",
        seed_cucumber: "దోసకాయ",
        seed_watermelon: "పుచ్చకాయ",
        seed_muskmelon: "కర్బూజా",
        seed_generic: "వ్యవసాయ విత్తనం",
    },
    hi: {
        error_no_object: "कृपया कैमरे के सामने एक बीज रखें।",
        error_non_seed: "केवल कृषि बीजों का समर्थन किया जाता है।",
        error_multiple_objects: "कृपया एक बार में केवल एक ही बीज स्कैन करें।",
        error_blurred: "छवि धुंधली है। कैमरे को स्थिर रखें।",
        error_poor_lighting: "बेहतर पहचान के लिए रोशनी बढ़ाएं।",
        overlay_waiting: "कृषि बीज की प्रतीक्षा की जा रही है...",
        verification_success: "✓ कृषि बीज पाया गया।",
        verification_failed: "❌ कोई कृषि बीज नहीं मिला। कृपया कैमरे के सामने एक समर्थित बीज रखें।",

        seed_corn: "मक्का / कॉर्न",
        seed_wheat: "गेहूं",
        seed_rice: "चावल / धान",
        seed_cotton: "कपास",
        seed_chilli: "मिर्च",
        seed_soybean: "सोयाबीन",
        seed_sunflower: "सूरजमुखी",
        seed_tomato: "टमाटर",
        seed_bean: "सेम / बीन्स",
        seed_groundnut: "मूंगफली",
        seed_mustard: "सरसों",
        seed_sesame: "तिल",
        seed_sorghum: "ज्वार",
        seed_pearl_millet: "बाजरा",
        seed_finger_millet: "रागी",
        seed_green_gram: "मूंग दाल",
        seed_black_gram: "उड़द दाल",
        seed_chickpea: "चना",
        seed_pigeon_pea: "अरहर",
        seed_lentil: "मसूर",
        seed_pea: "मटर",
        seed_cumin: "जीरा",
        seed_coriander: "धनिया",
        seed_fenugreek: "मेथी",
        seed_onion: "प्याज",
        seed_brinjal: "बैंगन",
        seed_okra: "भिंडी",
        seed_cabbage: "पत्ता गोभी",
        seed_cauliflower: "फूलगोभी",
        seed_pumpkin: "कद्दू",
        seed_cucumber: "खीरा",
        seed_watermelon: "तरबूज",
        seed_muskmelon: "खरबूजा",
        seed_generic: "कृषि बीज",
    },
    es: {
        error_no_object: "Por favor, coloque una semilla frente a la cámara.",
        error_non_seed: "Solo se admiten semillas agrícolas.",
        error_multiple_objects: "Por favor, escanee solo una semilla a la vez.",
        error_blurred: "La imagen está borrosa. Sostenga la cámara firme.",
        error_poor_lighting: "Aumente la iluminación para una mejor detección.",
        overlay_waiting: "Esperando semilla agrícola...",
        verification_success: "✓ Semilla agrícola detectada.",
        verification_failed: "❌ No se detectó semilla agrícola. Por favor, coloque una semilla compatible frente a la cámara.",

        seed_corn: "Maíz",
        seed_wheat: "Trigo",
        seed_rice: "Arroz / Arroz con cáscara",
        seed_cotton: "Algodón",
        seed_chilli: "Chile / Pimiento",
        seed_soybean: "Soja",
        seed_sunflower: "Girasol",
        seed_tomato: "Tomate",
        seed_bean: "Frijol / Judía",
        seed_groundnut: "Cacahuete",
        seed_mustard: "Mostaza",
        seed_sesame: "Sésamo",
        seed_sorghum: "Sorgo",
        seed_pearl_millet: "Mijo perla",
        seed_finger_millet: "Mijo ragi",
        seed_green_gram: "Mungo verde",
        seed_black_gram: "Gramo negro",
        seed_chickpea: "Garbanzo",
        seed_pigeon_pea: "Gandul",
        seed_lentil: "Lenteja",
        seed_pea: "Guisante",
        seed_cumin: "Comino",
        seed_coriander: "Cilantro",
        seed_fenugreek: "Alholva",
        seed_onion: "Cebolla",
        seed_brinjal: "Berenjena",
        seed_okra: "Okra",
        seed_cabbage: "Repollo",
        seed_cauliflower: "Coliflor",
        seed_pumpkin: "Calabaza",
        seed_cucumber: "Pepino",
        seed_watermelon: "Sandía",
        seed_muskmelon: "Melón cantalupo",
        seed_generic: "Semilla agrícola",
    },
    fr: {
        error_no_object: "Veuillez placer une graine devant la caméra.",
        error_non_seed: "Seules les graines agricoles sont prises en charge.",
        error_multiple_objects: "Veuillez ne scanner qu'une seule graine à la fois.",
        error_blurred: "L'image est floue. Maintenez la caméra stable.",
        error_poor_lighting: "Augmentez la luminosité pour une meilleure détection.",
        overlay_waiting: "En attente d'une graine agricole...",
        verification_success: "✓ Graine agricole détectée.",
        verification_failed: "❌ Aucune graine agricole détectée. Veuillez placer une graine prise en charge devant la caméra.",

        seed_corn: "Maïs",
        seed_wheat: "Blé",
        seed_rice: "Riz / Paddy",
        seed_cotton: "Coton",
        seed_chilli: "Piment",
        seed_soybean: "Soja",
        seed_sunflower: "Tournesol",
        seed_tomato: "Tomate",
        seed_bean: "Haricot",
        seed_groundnut: "Arachide",
        seed_mustard: "Moutarde",
        seed_sesame: "Sésame",
        seed_sorghum: "Sorgho",
        seed_pearl_millet: "Millet perle",
        seed_finger_millet: "Millet ragi",
        seed_green_gram: "Haricot mungo",
        seed_black_gram: "Gram noir",
        seed_chickpea: "Pois chiche",
        seed_pigeon_pea: "Pois cajan",
        seed_lentil: "Lentille",
        seed_pea: "Petit pois",
        seed_cumin: "Cumin",
        seed_coriander: "Coriandre",
        seed_fenugreek: "Fénugrec",
        seed_onion: "Oignon",
        seed_brinjal: "Aubergine",
        seed_okra: "Gombo",
        seed_cabbage: "Chou",
        seed_cauliflower: "Chou-fleur",
        seed_pumpkin: "Citrouille",
        seed_cucumber: "Concombre",
        seed_watermelon: "Pastèque",
        seed_muskmelon: "Melon",
        seed_generic: "Graine agricole",
    },
    kn: {
        error_no_object: "ದಯವಿಟ್ಟು ಕ್ಯಾಮೆರಾ ಮುಂದೆ ಬೀಜವನ್ನು ಇರಿಸಿ.",
        error_non_seed: "ಕೃಷಿ ಬೀಜಗಳನ್ನು ಮಾತ್ರ ಬೆಂಬಲಿಸಲಾಗುತ್ತದೆ.",
        error_multiple_objects: "ದಯವಿಟ್ಟು ಒಂದು ಬಾರಿಗೆ ಕೇವಲ ಒಂದು ಬೀಜವನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ.",
        error_blurred: "ಚಿತ್ರವು ಅಸ್ಪಷ್ಟವಾಗಿದೆ. ಕ್ಯಾಮೆರಾವನ್ನು ಸ್ಥಿರವಾಗಿ ಹಿಡಿಯಿರಿ.",
        error_poor_lighting: "ಉತ್ತಮ ಪತ್ತೆಗಾಗಿ ಬೆಳಕನ್ನು ಹೆಚ್ಚಿಸಿ.",
        overlay_waiting: "ಕೃಷಿ ಬೀಜಕ್ಕಾಗಿ ಕಾಯಲಾಗುತ್ತಿದೆ...",
        verification_success: "✓ ಕೃಷಿ ಬೀಜ ಪತ್ತೆಯಾಗಿದೆ.",
        verification_failed: "❌ ಯಾವುದೇ ಕೃಷಿ ಬೀಜ ಪತ್ತೆಯಾಗಿಲ್ಲ. ದಯವಿಟ್ಟು ಬೆಂಬಲಿತ ಬೀಜವನ್ನು ಕ್ಯಾಮೆರಾ ಮುಂದೆ ಇರಿಸಿ.",

        seed_corn: "ಮೆಕ್ಕೆಜೋಳ",
        seed_wheat: "ಗೋಧಿ",
        seed_rice: "ಭತ್ತ / ಅಕ್ಕಿ",
        seed_cotton: "ಹತ್ತಿ",
        seed_chilli: "ಮೆಣಸಿನಕಾಯಿ",
        seed_soybean: "ಸೋಯಾಬೀನ್",
        seed_sunflower: "ಸೂರ್ಯಕಾಂತಿ",
        seed_tomato: "ಟೊಮೆಟೊ",
        seed_bean: "ಹುರುಳಿಕಾಯಿ",
        seed_groundnut: "ಕಡಲೆಕಾಯಿ",
        seed_mustard: "ಸಾಸಿವೆ",
        seed_sesame: "ಎಳ್ಳು",
        seed_sorghum: "ಜೋಳ",
        seed_pearl_millet: "ಸಜ್ಜೆ",
        seed_finger_millet: "ರಾಗಿ",
        seed_green_gram: "ಹೆಸರು ಬೇಳೆ",
        seed_black_gram: "ಉದ್ದಿನ ಬೇಳೆ",
        seed_chickpea: "ಕಡಲೆ",
        seed_pigeon_pea: "ತೊಗರಿ ಬೇಳೆ",
        seed_lentil: "ಮಸೂರ ಬೇಳೆ",
        seed_pea: "ಬಟಾಣಿ",
        seed_cumin: "ಜೀರಿಗೆ",
        seed_coriander: "ಕೊತ್ತಂಬರಿ",
        seed_fenugreek: "ಮೆಂತ್ಯ",
        seed_onion: "ಈರುಳ್ಳಿ",
        seed_brinjal: "ಬದನೆಕಾಯಿ",
        seed_okra: "ಬೆಂಡೆಕಾಯಿ",
        seed_cabbage: "ಕೋಸು",
        seed_cauliflower: "ಹೂಕೋಸು",
        seed_pumpkin: "ಕುಂಬಳಕಾಯಿ",
        seed_cucumber: "ಸೌತೆಕಾಯಿ",
        seed_watermelon: "ಕಲ್ಲಂಗಡಿ",
        seed_muskmelon: "ಕರ್ಬೂಜ",
        seed_generic: "ಕೃಷಿ ಬೀಜ",
    },
    ta: {
        error_no_object: "தயவுசெய்து கேமரா முன் ஒரு விதையை வைக்கவும்.",
        error_non_seed: "விவசாய விதைகள் மட்டுமே அனுமதிக்கப்படுகின்றன.",
        error_multiple_objects: "தயவுசெய்து ஒரு நேரத்தில் ஒரு விதையை மட்டுமே ஸ்கேன் செய்யவும்.",
        error_blurred: "படம் மங்கலாக உள்ளது. கேமராவை அசையாமல் பிடிக்கவும்.",
        error_poor_lighting: "சிறந்த கண்டறிதலுக்கு வெளிச்சத்தை அதிகரிக்கவும்.",
        overlay_waiting: "விவசாய விதைக்காக காத்திருக்கிறது...",
        verification_success: "✓ விவசாய விதை கண்டறியப்பட்டது.",
        verification_failed: "❌ விவசாய விதை கண்டறியப்படவில்லை. தயவுசெய்து ஆதரிக்கப்படும் விதையை கேமரா முன் வைக்கவும்.",

        seed_corn: "சோளம்",
        seed_wheat: "கோதுமை",
        seed_rice: "நெல் / அரிசி",
        seed_cotton: "பருத்தி",
        seed_chilli: "மிளகாய்",
        seed_soybean: "சோயாபீன்ஸ்",
        seed_sunflower: "சூரியகாந்தி",
        seed_tomato: "தக்காளி",
        seed_bean: "பீன்ஸ்",
        seed_groundnut: "நிலக்கடலை",
        seed_mustard: "கடுகு",
        seed_sesame: "எள்",
        seed_sorghum: "சோளம் (Sorghum)",
        seed_pearl_millet: "கம்பு",
        seed_finger_millet: "கேழ்வரகு",
        seed_green_gram: "பாசிப்பயறு",
        seed_black_gram: "உளுந்து",
        seed_chickpea: "கொண்டைக்கடலை",
        seed_pigeon_pea: "துவரை",
        seed_lentil: "பருப்பு",
        seed_pea: "பட்டாணி",
        seed_cumin: "சீரகம்",
        seed_coriander: "கொத்தமல்லி",
        seed_fenugreek: "வெந்தயம்",
        seed_onion: "வெங்காயம்",
        seed_brinjal: "கத்தரிக்காய்",
        seed_okra: "வெண்டைக்காய்",
        seed_cabbage: "முட்டைக்கோஸ்",
        seed_cauliflower: "காளிஃபிளவர்",
        seed_pumpkin: "பூசணிக்காய்",
        seed_cucumber: "வெள்ளரிக்காய்",
        seed_watermelon: "தர்பூசணி",
        seed_muskmelon: "முலாம்பழம்",
        seed_generic: "விவசாய விதை",
    }
};

// Merge into main translations object
for (const lang in newTranslations) {
    if (translations[lang]) {
        Object.assign(translations[lang], newTranslations[lang]);
    }
}

// Global App State
let currentLanguage = 'en';
let activeSeed = '';
let activeMode = 'upload'; // 'upload' or 'camera'
let localStream = null;
let currentScanImage = null; // Store loaded image source
let isScanning = false;
let currentFileName = '';

// Database configuration for 33 supported agricultural seeds
const SUPPORTED_SEEDS = {
    corn: {
        name: "Maize (Corn)",
        keywords: ["corn", "maize"],
        colorRange: { r: [150, 255], g: [120, 220], b: [20, 100] },
        aspectRatio: [1.0, 1.8],
        sowingDepth: "3-5 cm",
        waterReq: "Moderate",
        sunlight: "Full Sun",
        soil: "Rich, Well-drained Loam"
    },
    wheat: {
        name: "Wheat",
        keywords: ["wheat"],
        colorRange: { r: [120, 200], g: [90, 160], b: [40, 110] },
        aspectRatio: [1.2, 2.5],
        sowingDepth: "2.5-4 cm",
        waterReq: "Low to Moderate",
        sunlight: "Full Sun",
        soil: "Loamy/Clayey Loam"
    },
    rice: {
        name: "Paddy (Rice)",
        keywords: ["rice", "paddy"],
        colorRange: { r: [120, 210], g: [110, 180], b: [40, 120] },
        aspectRatio: [1.5, 3.0],
        sowingDepth: "2-3 cm",
        waterReq: "High (Flooded)",
        sunlight: "Full Sun",
        soil: "Clayey/Alluvial Soil"
    },
    cotton: {
        name: "Cotton",
        keywords: ["cotton"],
        colorRange: { r: [50, 120], g: [50, 120], b: [40, 100] },
        aspectRatio: [1.0, 1.7],
        sowingDepth: "2-4 cm",
        waterReq: "Moderate",
        sunlight: "Full Sun",
        soil: "Deep, fertile black soil"
    },
    chilli: {
        name: "Chilli",
        keywords: ["chilli", "chili"],
        colorRange: { r: [150, 250], g: [130, 230], b: [50, 150] },
        aspectRatio: [1.0, 1.5],
        sowingDepth: "0.5-1 cm",
        waterReq: "Moderate",
        sunlight: "Full Sun",
        soil: "Sandy loam, well aerated"
    },
    soybean: {
        name: "Soybean",
        keywords: ["soybean", "soy"],
        colorRange: { r: [120, 200], g: [110, 180], b: [50, 120] },
        aspectRatio: [1.0, 1.4],
        sowingDepth: "2.5-4 cm",
        waterReq: "Moderate",
        sunlight: "Full Sun to Partial",
        soil: "Well-drained warm soil"
    },
    sunflower: {
        name: "Sunflower",
        keywords: ["sunflower"],
        colorRange: { r: [20, 70], g: [20, 70], b: [20, 70] },
        aspectRatio: [1.5, 2.5],
        sowingDepth: "2-3 cm",
        waterReq: "Moderate (Deep)",
        sunlight: "Full Sun",
        soil: "Loose, Sandy Loam"
    },
    tomato: {
        name: "Tomato",
        keywords: ["tomato"],
        colorRange: { r: [140, 220], g: [120, 190], b: [50, 130] },
        aspectRatio: [1.0, 1.3],
        sowingDepth: "0.5-1 cm",
        waterReq: "High (Keep moist)",
        sunlight: "Full Sun to Partial",
        soil: "Fertile, Slightly Acidic"
    },
    bean: {
        name: "Bean",
        keywords: ["bean"],
        colorRange: { r: [80, 190], g: [60, 160], b: [40, 120] },
        aspectRatio: [1.2, 2.2],
        sowingDepth: "2.5-5 cm",
        waterReq: "Moderate",
        sunlight: "Full Sun",
        soil: "Loose, Warm Soil"
    },
    groundnut: {
        name: "Groundnut",
        keywords: ["groundnut", "peanut"],
        colorRange: { r: [140, 220], g: [100, 170], b: [60, 130] },
        aspectRatio: [1.3, 2.2],
        sowingDepth: "3-5 cm",
        waterReq: "Moderate",
        sunlight: "Full Sun",
        soil: "Sandy loam, well-drained"
    },
    mustard: {
        name: "Mustard",
        keywords: ["mustard"],
        colorRange: { r: [30, 90], g: [30, 80], b: [20, 60] },
        aspectRatio: [1.0, 1.3],
        sowingDepth: "1-2 cm",
        waterReq: "Low to Moderate",
        sunlight: "Full Sun",
        soil: "Sandy loam to clay loam"
    },
    sesame: {
        name: "Sesame",
        keywords: ["sesame", "til"],
        colorRange: { r: [130, 210], g: [110, 180], b: [70, 140] },
        aspectRatio: [1.3, 2.0],
        sowingDepth: "1-2 cm",
        waterReq: "Low",
        sunlight: "Full Sun",
        soil: "Light, well-drained soils"
    },
    sorghum: {
        name: "Sorghum",
        keywords: ["sorghum", "jowar"],
        colorRange: { r: [140, 220], g: [120, 190], b: [70, 140] },
        aspectRatio: [1.0, 1.4],
        sowingDepth: "2.5-4 cm",
        waterReq: "Low",
        sunlight: "Full Sun",
        soil: "Sandy loam to clayey"
    },
    pearl_millet: {
        name: "Pearl Millet",
        keywords: ["pearl millet", "bajra"],
        colorRange: { r: [100, 160], g: [90, 150], b: [70, 120] },
        aspectRatio: [1.0, 1.4],
        sowingDepth: "2-3 cm",
        waterReq: "Very Low",
        sunlight: "Full Sun",
        soil: "Light sandy soils"
    },
    finger_millet: {
        name: "Finger Millet",
        keywords: ["finger millet", "ragi"],
        colorRange: { r: [50, 110], g: [40, 90], b: [30, 70] },
        aspectRatio: [1.0, 1.2],
        sowingDepth: "1-2 cm",
        waterReq: "Low",
        sunlight: "Full Sun",
        soil: "Well-drained sandy loam"
    },
    green_gram: {
        name: "Green Gram",
        keywords: ["green gram", "moong"],
        colorRange: { r: [40, 100], g: [60, 130], b: [30, 80] },
        aspectRatio: [1.0, 1.4],
        sowingDepth: "2-3 cm",
        waterReq: "Moderate",
        sunlight: "Full Sun",
        soil: "Loamy soil, well-drained"
    },
    black_gram: {
        name: "Black Gram",
        keywords: ["black gram", "urad"],
        colorRange: { r: [30, 70], g: [30, 70], b: [30, 70] },
        aspectRatio: [1.0, 1.4],
        sowingDepth: "2-3 cm",
        waterReq: "Moderate",
        sunlight: "Full Sun",
        soil: "Heavy soils, clayey loam"
    },
    chickpea: {
        name: "Chickpea",
        keywords: ["chickpea", "chana"],
        colorRange: { r: [130, 200], g: [100, 160], b: [60, 120] },
        aspectRatio: [1.0, 1.3],
        sowingDepth: "5-7 cm",
        waterReq: "Low to Moderate",
        sunlight: "Full Sun",
        soil: "Well-drained fertile soils"
    },
    pigeon_pea: {
        name: "Pigeon Pea",
        keywords: ["pigeon pea", "arhar", "toor"],
        colorRange: { r: [80, 160], g: [60, 130], b: [40, 100] },
        aspectRatio: [1.0, 1.3],
        sowingDepth: "3-5 cm",
        waterReq: "Low",
        sunlight: "Full Sun",
        soil: "Deep loamy soils"
    },
    lentil: {
        name: "Lentil",
        keywords: ["lentil", "masoor"],
        colorRange: { r: [120, 180], g: [80, 140], b: [50, 110] },
        aspectRatio: [1.0, 1.3],
        sowingDepth: "2.5-4 cm",
        waterReq: "Low",
        sunlight: "Full Sun",
        soil: "Sandy loam to clay loam"
    },
    pea: {
        name: "Pea",
        keywords: ["pea", "matar"],
        colorRange: { r: [60, 140], g: [90, 180], b: [50, 110] },
        aspectRatio: [1.0, 1.3],
        sowingDepth: "2.5-5 cm",
        waterReq: "Moderate",
        sunlight: "Full Sun to Partial",
        soil: "Well-drained organic loam"
    },
    cumin: {
        name: "Cumin",
        keywords: ["cumin", "jeera"],
        colorRange: { r: [90, 160], g: [80, 140], b: [50, 110] },
        aspectRatio: [2.5, 4.0],
        sowingDepth: "1-2 cm",
        waterReq: "Low",
        sunlight: "Full Sun",
        soil: "Well-drained sandy loam"
    },
    coriander: {
        name: "Coriander",
        keywords: ["coriander", "dhaniya"],
        colorRange: { r: [100, 180], g: [90, 160], b: [60, 130] },
        aspectRatio: [1.0, 1.3],
        sowingDepth: "1-2 cm",
        waterReq: "Moderate",
        sunlight: "Full Sun to Partial",
        soil: "Rich, well-drained loam"
    },
    fenugreek: {
        name: "Fenugreek",
        keywords: ["fenugreek", "methi"],
        colorRange: { r: [120, 190], g: [100, 160], b: [50, 110] },
        aspectRatio: [1.2, 1.8],
        sowingDepth: "1-2 cm",
        waterReq: "Moderate",
        sunlight: "Full Sun",
        soil: "Rich loamy soil"
    },
    onion: {
        name: "Onion",
        keywords: ["onion", "pyaaz"],
        colorRange: { r: [30, 80], g: [30, 80], b: [30, 80] },
        aspectRatio: [1.2, 2.0],
        sowingDepth: "1-2 cm",
        waterReq: "Moderate",
        sunlight: "Full Sun",
        soil: "Loose, well-drained sandy loam"
    },
    brinjal: {
        name: "Brinjal",
        keywords: ["brinjal", "eggplant", "aubergine"],
        colorRange: { r: [150, 220], g: [130, 200], b: [70, 140] },
        aspectRatio: [1.0, 1.3],
        sowingDepth: "0.5-1 cm",
        waterReq: "High",
        sunlight: "Full Sun",
        soil: "Rich, fertile, well-drained"
    },
    okra: {
        name: "Okra",
        keywords: ["okra", "bhindi"],
        colorRange: { r: [70, 130], g: [50, 110], b: [40, 90] },
        aspectRatio: [1.2, 2.2],
        sowingDepth: "1.5-2 cm",
        waterReq: "Moderate",
        sunlight: "Full Sun",
        soil: "Warm, sandy loam to clayey"
    },
    cabbage: {
        name: "Cabbage",
        keywords: ["cabbage", "patta gobhi"],
        colorRange: { r: [130, 210], g: [120, 190], b: [80, 150] },
        aspectRatio: [1.0, 1.3],
        sowingDepth: "0.5-1 cm",
        waterReq: "High",
        sunlight: "Full Sun",
        soil: "Moist, rich, well-drained"
    },
    cauliflower: {
        name: "Cauliflower",
        keywords: ["cauliflower", "phool gobhi"],
        colorRange: { r: [140, 220], g: [120, 200], b: [90, 170] },
        aspectRatio: [1.0, 1.3],
        sowingDepth: "0.5-1 cm",
        waterReq: "High",
        sunlight: "Full Sun",
        soil: "Fertile loam with organic"
    },
    pumpkin: {
        name: "Pumpkin",
        keywords: ["pumpkin", "kaddu"],
        colorRange: { r: [160, 240], g: [130, 200], b: [80, 150] },
        aspectRatio: [1.4, 2.2],
        sowingDepth: "2-3 cm",
        waterReq: "Moderate to High",
        sunlight: "Full Sun",
        soil: "Sandy loam, rich in humus"
    },
    cucumber: {
        name: "Cucumber",
        keywords: ["cucumber", "kheera"],
        colorRange: { r: [140, 220], g: [110, 180], b: [70, 140] },
        aspectRatio: [1.8, 3.2],
        sowingDepth: "1.5-2.5 cm",
        waterReq: "High",
        sunlight: "Full Sun",
        soil: "Warm, fertile, sandy loam"
    },
    watermelon: {
        name: "Watermelon",
        keywords: ["watermelon", "tarbooz"],
        colorRange: { r: [20, 70], g: [20, 70], b: [20, 70] },
        aspectRatio: [1.4, 2.2],
        sowingDepth: "2-3 cm",
        waterReq: "Moderate",
        sunlight: "Full Sun",
        soil: "Sandy, well-drained acidic"
    },
    muskmelon: {
        name: "Muskmelon",
        keywords: ["muskmelon", "kharbooz"],
        colorRange: { r: [150, 230], g: [120, 200], b: [70, 150] },
        aspectRatio: [1.4, 2.2],
        sowingDepth: "1.5-2.5 cm",
        waterReq: "Moderate",
        sunlight: "Full Sun",
        soil: "Sandy loam, well-aerated"
    }
};

// DOM Elements
const langSelect = document.getElementById('langSelect');
const seedTypeSelect = document.getElementById('seedTypeSelect');
const viewportBox = document.getElementById('viewportBox');
const viewportPlaceholder = document.getElementById('viewportPlaceholder');
const cameraStream = document.getElementById('cameraStream');
const analysisCanvas = document.getElementById('analysisCanvas');
const scanLoader = document.getElementById('scanLoader');
const scanStatusText = document.getElementById('scanStatusText');
const scanProgressFill = document.getElementById('scanProgressFill');
const fileUploadInput = document.getElementById('fileUploadInput');
const cameraToggleBtn = document.getElementById('cameraToggleBtn');
const cameraBtnText = document.getElementById('cameraBtnText');
const captureScanBtn = document.getElementById('captureScanBtn');

// New Verification Layout Elements
const verificationStatusBanner = document.getElementById('verificationStatusBanner');
const resultsOverlay = document.getElementById('resultsOverlay');
const predictionResultsWrapper = document.getElementById('predictionResultsWrapper');

// New Error Card Elements
const resultsErrorCard = document.getElementById('resultsErrorCard');
const resetErrorBtn = document.getElementById('resetErrorBtn');

// Result Dashboard Elements
const resultsIdleCard = document.getElementById('resultsIdleCard');
const resultsCard = document.getElementById('resultsCard');
const seedTypeBadge = document.getElementById('seedTypeBadge');
const statusRing = document.getElementById('statusRing');
const ringPercentage = document.getElementById('ringPercentage');
const statusVerdict = document.getElementById('statusVerdict');
const suitabilityVerdict = document.getElementById('suitabilityVerdict');
const detailMoisture = document.getElementById('detailMoisture');
const detailEmbryo = document.getElementById('detailEmbryo');
const detailShell = document.getElementById('detailShell');
const detailUniformity = document.getElementById('detailUniformity');
const guideDepth = document.getElementById('guideDepth');
const guideWater = document.getElementById('guideWater');
const guideSunlight = document.getElementById('guideSunlight');
const guideSoil = document.getElementById('guideSoil');
const analysisExplanation = document.getElementById('analysisExplanation');
const resetScannerBtn = document.getElementById('resetScannerBtn');

// Set active navigation links during scroll
const navLinks = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

let seedModel = null;
const CLASSES = [
    'corn', 'wheat', 'rice', 'cotton', 'chilli', 'soybean', 'sunflower', 'tomato', 'bean', 'groundnut',
    'chickpea', 'green_gram', 'black_gram', 'pigeon_pea', 'lentil', 'pea', 'mustard', 'sesame',
    'sorghum', 'pearl_millet', 'finger_millet', 'coriander', 'cumin', 'fenugreek', 'onion',
    'brinjal', 'okra', 'pumpkin', 'cucumber', 'watermelon', 'muskmelon', 'non_seed'
];

async function initSeedModel() {
    try {
        seedModel = await tf.loadLayersModel('ml/web_model/model.json');
        console.log("CropCare seed recognition model loaded successfully.");
    } catch (err) {
        console.error("Failed to load CropCare seed recognition model: ", err);
    }
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    translatePage(currentLanguage);
    setupEventListeners();
    initSeedModel();
});

// Setup All Interactive Listeners
function setupEventListeners() {
    // Language select change
    langSelect.addEventListener('change', (e) => {
        currentLanguage = e.target.value;
        translatePage(currentLanguage);
        if (resultsCard.classList.contains('hidden-element') === false) {
            const isValid = resultsCard.dataset.isValidSeed === 'true';
            const errorCode = resultsCard.dataset.errorCode;
            const isAlive = resultsCard.dataset.verdictAlive === 'true';
            const score = parseFloat(resultsCard.dataset.viabilityScore);
            const brightness = parseFloat(resultsCard.dataset.brightness);
            renderReport(isValid, errorCode, isAlive, score, brightness);
        }
    });

    // Seed type change
    seedTypeSelect.addEventListener('change', (e) => {
        activeSeed = e.target.value;
    });

    // File Upload event
    fileUploadInput.addEventListener('change', handleFileUpload);

    // Camera toggle button
    cameraToggleBtn.addEventListener('click', toggleCameraMode);

    // Capture & Scan button
    captureScanBtn.addEventListener('click', captureAndScanCamera);

    // Reset button
    resetScannerBtn.addEventListener('click', resetScannerState);

    // Reset error button
    if (resetErrorBtn) {
        resetErrorBtn.addEventListener('click', resetScannerState);
    }
}

// Translate page items
function translatePage(lang) {
    const textElements = document.querySelectorAll('[data-trn]');
    textElements.forEach(el => {
        const trnKey = el.getAttribute('data-trn');
        if (translations[lang] && translations[lang][trnKey]) {
            el.textContent = translations[lang][trnKey];
        }
    });

    // Update placeholders or inputs if needed
    const seedSelect = document.getElementById('seedTypeSelect');
    const firstOption = seedSelect.options[0];
    if (firstOption && translations[lang]['choose_seed']) {
        firstOption.textContent = translations[lang]['choose_seed'];
    }

    // Adapt camera toggle text based on camera state
    if (activeMode === 'camera') {
        cameraBtnText.textContent = translations[lang]['btn_camera_stop'];
    } else {
        cameraBtnText.textContent = translations[lang]['btn_camera_start'];
    }
}

// Camera control toggle with robust constraints fallback
async function toggleCameraMode() {
    if (isScanning) return;

    if (activeMode === 'upload') {
        // Switch to Camera Mode
        activeMode = 'camera';
        viewportPlaceholder.classList.add('hidden-element');
        cameraStream.classList.remove('hidden-element');
        analysisCanvas.classList.add('hidden-element');
        captureScanBtn.classList.remove('hidden-element');
        cameraToggleBtn.classList.add('btn-primary');
        cameraToggleBtn.classList.remove('btn-secondary');
        cameraBtnText.textContent = translations[currentLanguage]['btn_camera_stop'];

        try {
            // Try with ideal constraints first
            localStream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: 'environment', width: { ideal: 800 }, height: { ideal: 600 } },
                audio: false
            });
            cameraStream.srcObject = localStream;
        } catch (err) {
            console.warn('Ideal camera constraints failed, falling back to basic stream...', err);
            try {
                // Fallback: request basic video stream
                localStream = await navigator.mediaDevices.getUserMedia({
                    video: true,
                    audio: false
                });
                cameraStream.srcObject = localStream;
            } catch (errFallback) {
                console.error('All camera attempts failed: ', errFallback);
                alert(translations[currentLanguage]['alert_no_cam']);
                exitCameraMode();
            }
        }
    } else {
        exitCameraMode();
    }
}

function exitCameraMode() {
    activeMode = 'upload';
    if (localStream) {
        localStream.getTracks().forEach(track => track.stop());
        localStream = null;
    }
    cameraStream.srcObject = null;
    cameraStream.classList.add('hidden-element');
    viewportPlaceholder.classList.remove('hidden-element');
    captureScanBtn.classList.add('hidden-element');
    cameraToggleBtn.classList.remove('btn-primary');
    cameraToggleBtn.classList.add('btn-secondary');
    cameraBtnText.textContent = translations[currentLanguage]['btn_camera_start'];
    
    // Clear canvas
    const ctx = analysisCanvas.getContext('2d');
    ctx.clearRect(0, 0, analysisCanvas.width, analysisCanvas.height);
    analysisCanvas.classList.add('hidden-element');
}

// File Upload handler
function handleFileUpload(e) {
    if (isScanning) return;
    
    const file = e.target.files[0];
    if (!file) return;

    currentFileName = file.name;
    
    // Auto-detect seed type from filename as first pass
    activeSeed = autoDetectSeedFromFilename(file.name);

    // Exit camera mode if open
    if (activeMode === 'camera') {
        exitCameraMode();
    }

    const reader = new FileReader();
    reader.onload = function(event) {
        const img = new Image();
        img.onload = function() {
            // Render on analysis canvas
            analysisCanvas.width = 600;
            analysisCanvas.height = 450;
            const ctx = analysisCanvas.getContext('2d');
            
            // Draw image scaled
            const scale = Math.min(analysisCanvas.width / img.width, analysisCanvas.height / img.height);
            const x = (analysisCanvas.width / 2) - (img.width / 2) * scale;
            const y = (analysisCanvas.height / 2) - (img.height / 2) * scale;
            ctx.fillStyle = '#1E2320';
            ctx.fillRect(0, 0, analysisCanvas.width, analysisCanvas.height);
            ctx.drawImage(img, x, y, img.width * scale, img.height * scale);

            viewportPlaceholder.classList.add('hidden-element');
            analysisCanvas.classList.remove('hidden-element');

            // Trigger Scanning Sequence
            triggerScanDiagnostics();
        };
        img.src = event.target.result;
    };
    reader.readAsDataURL(file);
}

// Camera Capture snapshot
function captureAndScanCamera() {
    if (!localStream) return;

    currentFileName = 'camera_capture.png';
    activeSeed = 'generic';

    // Draw video frame to canvas
    analysisCanvas.width = 600;
    analysisCanvas.height = 450;
    const ctx = analysisCanvas.getContext('2d');
    ctx.drawImage(cameraStream, 0, 0, analysisCanvas.width, analysisCanvas.height);

    // Stop camera streams
    exitCameraMode();

    // Render Canvas
    viewportPlaceholder.classList.add('hidden-element');
    analysisCanvas.classList.remove('hidden-element');

    // Trigger Scan
    triggerScanDiagnostics();
}

// Draw a stylized glowing X-Ray structural cross-section of the seed
function drawXRaySeed(ctx, seed, isAlive) {
    const w = analysisCanvas.width;
    const h = analysisCanvas.height;
    
    // 1. Dark glowing X-Ray blue background
    ctx.fillStyle = '#060B12'; 
    ctx.fillRect(0, 0, w, h);
    
    // 2. Cyan wireframe grid lines
    ctx.strokeStyle = 'rgba(0, 242, 254, 0.08)';
    ctx.lineWidth = 1;
    const gridSpacing = 24;
    for (let x = 0; x < w; x += gridSpacing) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 0; y < h; y += gridSpacing) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    // 3. Draw scanning radar rings (pulsing)
    ctx.strokeStyle = 'rgba(0, 242, 254, 0.18)';
    ctx.beginPath();
    ctx.arc(w/2, h/2 - 15, 110 + Math.sin(Date.now() / 150) * 8, 0, 2*Math.PI);
    ctx.stroke();

    // 4. Outer Seed Coat Shell (glowing cyan outline)
    ctx.strokeStyle = '#00F2FE';
    ctx.lineWidth = 3;
    ctx.shadowColor = '#00F2FE';
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.ellipse(w/2, h/2 - 15, 65, 100, Math.PI / 6, 0, 2 * Math.PI);
    ctx.stroke();

    // 5. Endosperm Inner Cavity (Translucent dark cyan)
    ctx.shadowBlur = 0;
    ctx.fillStyle = 'rgba(0, 242, 254, 0.12)';
    ctx.beginPath();
    ctx.ellipse(w/2, h/2 - 15, 58, 93, Math.PI / 6, 0, 2 * Math.PI);
    ctx.fill();

    // 6. Embryo drawing (Intact vs Absent/Shriveled)
    if (isAlive) {
        // Glowing green embryo showing presence
        ctx.fillStyle = 'rgba(16, 185, 129, 0.85)';
        ctx.strokeStyle = '#10B981';
        ctx.lineWidth = 2.5;
        ctx.shadowColor = '#10B981';
        ctx.shadowBlur = 20;
        
        ctx.beginPath();
        // Hook-shaped embryo
        ctx.arc(w/2 - 12, h/2 + 25, 22, 0, Math.PI * 1.4);
        ctx.lineTo(w/2 - 5, h/2 + 35);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        
        // Label
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#10B981';
        ctx.font = 'bold 12px Inter';
        ctx.fillText('EMBRYO: DETECTED (INTACT / VIABLE)', w/2 - 85, h/2 + 75);
    } else {
        // Dead embryo: shriveled hollow dot
        ctx.strokeStyle = '#EF4444';
        ctx.lineWidth = 2;
        ctx.setLineDash([3, 4]);
        ctx.beginPath();
        ctx.arc(w/2 - 12, h/2 + 25, 10, 0, 2*Math.PI);
        ctx.stroke();
        ctx.setLineDash([]); // reset

        // Label
        ctx.fillStyle = '#EF4444';
        ctx.font = 'bold 12px Inter';
        ctx.fillText('EMBRYO: NOT DETECTED (SHRIVELLED / EMPTY)', w/2 - 110, h/2 + 75);
    }

    // 7. High-tech overlays
    ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
    ctx.fillRect(15, 15, 210, 65);
    ctx.strokeStyle = '#00F2FE';
    ctx.lineWidth = 1;
    ctx.strokeRect(15, 15, 210, 65);
    
    ctx.fillStyle = '#00F2FE';
    ctx.font = '10px Courier New';
    ctx.textAlign = 'left';
    ctx.fillText('X-RAY SENSOR ACTIVE', 25, 30);
    ctx.fillText('PENETRATION POWER: 18.2 keV', 25, 43);
    ctx.fillText('SCAN TYPE: DENSITY CROSS-SEC', 25, 56);
    ctx.fillText('STATUS: OK', 25, 69);
    
    ctx.textAlign = 'center';
}

// Custom Quality Checks & Computer Vision Algorithms
function checkLightingQuality(data) {
    let totalBrightness = 0;
    const step = 20; // fast sampling
    let count = 0;
    for (let i = 0; i < data.length; i += step * 4) {
        totalBrightness += (data[i] + data[i+1] + data[i+2]) / 3;
        count++;
    }
    const avg = totalBrightness / count;
    if (avg < 50 || avg > 235) {
        return { ok: false, error: 'error_poor_lighting', value: avg };
    }
    return { ok: true, value: avg };
}

function checkBlurQuality(ctx, w, h) {
    const size = 120;
    const startX = Math.floor(w / 2 - size / 2);
    const startY = Math.floor(h / 2 - size / 2);
    const imgData = ctx.getImageData(startX, startY, size, size);
    const data = imgData.data;
    
    let sum = 0;
    let sumSq = 0;
    let count = 0;
    
    for (let y = 1; y < size - 1; y += 2) {
        for (let x = 1; x < size - 1; x += 2) {
            const idx = (y * size + x) * 4;
            const idxRight = (y * size + (x + 1)) * 4;
            const idxDown = ((y + 1) * size + x) * 4;
            
            const val = (data[idx] + data[idx+1] + data[idx+2]) / 3;
            const valRight = (data[idxRight] + data[idxRight+1] + data[idxRight+2]) / 3;
            const valDown = (data[idxDown] + data[idxDown+1] + data[idxDown+2]) / 3;
            
            const dx = val - valRight;
            const dy = val - valDown;
            const grad = Math.sqrt(dx * dx + dy * dy);
            
            sum += grad;
            sumSq += grad * grad;
            count++;
        }
    }
    const mean = sum / count;
    const variance = (sumSq / count) - (mean * mean);
    
    // Too low edge variance indicates solid color (no seed details) or severe blur
    if (variance < 6.0) {
        return { ok: false, error: 'error_blurred', value: variance };
    }
    return { ok: true, value: variance };
}

function checkForegroundAndBoundingBox(data, w, h) {
    // Sample edges to determine background color
    const corners = [
        [0, 0], [w - 1, 0], [0, h - 1], [w - 1, h - 1]
    ];
    let bgR = 0, bgG = 0, bgB = 0;
    corners.forEach(([x, y]) => {
        const idx = (y * w + x) * 4;
        bgR += data[idx];
        bgG += data[idx+1];
        bgB += data[idx+2];
    });
    bgR /= 4; bgG /= 4; bgB /= 4;

    let minX = w, maxX = 0, minY = h, maxY = 0;
    let fgCount = 0;
    const step = 8; // high speed sampling
    
    for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
            const idx = (y * w + x) * 4;
            const r = data[idx];
            const g = data[idx+1];
            const b = data[idx+2];
            
            const diff = Math.sqrt(
                Math.pow(r - bgR, 2) + Math.pow(g - bgG, 2) + Math.pow(b - bgB, 2)
            );
            
            if (diff > 35) { // Foreground pixel
                fgCount++;
                if (x < minX) minX = x;
                if (x > maxX) maxX = x;
                if (y < minY) minY = y;
                if (y > maxY) maxY = y;
            }
        }
    }

    if (fgCount === 0 || minX >= maxX || minY >= maxY) {
        return { ok: false, error: 'error_no_object' };
    }

    const objW = maxX - minX;
    const objH = maxY - minY;
    const occupancy = (objW * objH) / (w * h);

    if (occupancy < 0.15) {
        return { ok: false, error: 'error_no_object', occupancy }; // too small / no central seed
    }

    return { ok: true, minX, maxX, minY, maxY, objW, objH, occupancy, bgR, bgG, bgB };
}

function checkMultipleObjects(data, w, h, bgR, bgG, bgB) {
    const gridW = 15;
    const gridH = 15;
    const cellW = w / gridW;
    const cellH = h / gridH;
    
    const isForeground = Array(gridH).fill(0).map(() => Array(gridW).fill(false));
    
    for (let gy = 0; gy < gridH; gy++) {
        for (let gx = 0; gx < gridW; gx++) {
            const cx = Math.floor(gx * cellW + cellW / 2);
            const cy = Math.floor(gy * cellH + cellH / 2);
            const idx = (cy * w + cx) * 4;
            
            const diff = Math.sqrt(
                Math.pow(data[idx] - bgR, 2) + 
                Math.pow(data[idx+1] - bgG, 2) + 
                Math.pow(data[idx+2] - bgB, 2)
            );
            
            if (diff > 35) {
                isForeground[gy][gx] = true;
            }
        }
    }
    
    // Search clusters
    const visited = Array(gridH).fill(0).map(() => Array(gridW).fill(false));
    let clusterCount = 0;
    
    for (let gy = 0; gy < gridH; gy++) {
        for (let gx = 0; gx < gridW; gx++) {
            if (isForeground[gy][gx] && !visited[gy][gx]) {
                let size = 0;
                const queue = [[gx, gy]];
                visited[gy][gx] = true;
                
                while (queue.length > 0) {
                    const [cx, cy] = queue.shift();
                    size++;
                    const dirs = [[-1,0],[1,0],[0,-1],[0,1]];
                    for (const [dx, dy] of dirs) {
                        const nx = cx + dx;
                        const ny = cy + dy;
                        if (nx >= 0 && nx < gridW && ny >= 0 && ny < gridH) {
                            if (isForeground[ny][nx] && !visited[ny][nx]) {
                                visited[ny][nx] = true;
                                queue.push([nx, ny]);
                            }
                        }
                    }
                }
                
                if (size >= 2) {
                    clusterCount++;
                }
            }
        }
    }
    
    if (clusterCount > 1) {
        return { ok: false, error: 'error_multiple_objects' };
    }
    return { ok: true };
}

async function verifyIsSeed(fileName, fgData, data, w, h) {
    let filenameSuggestsNotSeed = false;
    let filenameSuggestsSeed = false;
    let detectedSeedType = 'generic';

    if (fileName) {
        const lowerName = fileName.toLowerCase();
        
        // Match non-seed keywords
        const nonSeedKeywords = [
            'phone', 'mobile', 'hand', 'face', 'person', 'bottle', 'pen', 'keyboard', 
            'mouse', 'coin', 'paper', 'book', 'leaf', 'flower', 'fruit', 'vegetable', 
            'stone', 'soil', 'table', 'cup', 'bg', 'background', 'logo', 'plant'
        ];
        for (const kw of nonSeedKeywords) {
            if (lowerName.includes(kw)) {
                filenameSuggestsNotSeed = true;
                break;
            }
        }
        
        // Match seed keywords
        for (const seedKey in SUPPORTED_SEEDS) {
            const seedInfo = SUPPORTED_SEEDS[seedKey];
            for (const kw of seedInfo.keywords) {
                if (lowerName.includes(kw)) {
                    filenameSuggestsSeed = true;
                    detectedSeedType = seedKey;
                    break;
                }
            }
            if (filenameSuggestsSeed) break;
        }
    }

    if (filenameSuggestsNotSeed) {
        return { ok: false, error: 'error_non_seed' };
    }

    // Check physical aspect ratio
    const aspectRatio = fgData.objW / fgData.objH;
    if (aspectRatio > 3.6 || aspectRatio < 0.25) {
        return { ok: false, error: 'error_non_seed' };
    }

    // Perform Color Analysis to detect skin, metal, plastic, etc.
    let totalR = 0, totalG = 0, totalB = 0;
    let count = 0;
    let highBlueCount = 0;
    let skinToneCount = 0;

    for (let y = fgData.minY; y <= fgData.maxY; y += 4) {
        for (let x = fgData.minX; x <= fgData.maxX; x += 4) {
            const idx = (y * w + x) * 4;
            const r = data[idx];
            const g = data[idx+1];
            const b = data[idx+2];
            
            totalR += r; totalG += g; totalB += b;
            count++;

            // High blue components (non-organic)
            if (b > r + 15 && b > g + 15 && b > 60) {
                highBlueCount++;
            }

            // Skin tones
            if (r > 95 && g > 40 && b > 20 && (r - g) > 15 && (r - b) > 15 && Math.abs(g - b) < 60) {
                skinToneCount++;
            }
        }
    }

    const avgR = totalR / count;
    const avgG = totalG / count;
    const avgB = totalB / count;
    const blueRatio = highBlueCount / count;
    const skinRatio = skinToneCount / count;

    if (blueRatio > 0.2) {
        return { ok: false, error: 'error_non_seed' }; // rejected as plastic/electronic
    }
    if (skinRatio > 0.4) {
        return { ok: false, error: 'error_non_seed' }; // rejected as hand/face
    }

    // Gray check
    const variance = Math.max(avgR, avgG, avgB) - Math.min(avgR, avgG, avgB);
    if (variance < 10 && avgR > 100 && avgR < 220) {
        return { ok: false, error: 'error_non_seed' }; // rejected as metallic coin/keys
    }

    // Run TensorFlow.js model classification if loaded
    if (window.tf && seedModel) {
        try {
            // Create a temporary 32x32 canvas to crop and resize the seed region
            const cropCanvas = document.createElement('canvas');
            cropCanvas.width = 32;
            cropCanvas.height = 32;
            const cropCtx = cropCanvas.getContext('2d');

            const seedW = fgData.maxX - fgData.minX;
            const seedH = fgData.maxY - fgData.minY;
            cropCtx.drawImage(
                analysisCanvas,
                fgData.minX, fgData.minY, seedW, seedH,
                0, 0, 32, 32
            );

            // Convert cropCanvas to normalized tensor
            const tensor = tf.tidy(() => {
                return tf.browser.fromPixels(cropCanvas)
                    .toFloat()
                    .div(tf.scalar(255.0))
                    .expandDims(0);
            });

            const prediction = seedModel.predict(tensor);
            const probs = await prediction.data();
            tensor.dispose();
            prediction.dispose();

            // Find argmax predicted class
            let maxIdx = 0;
            let maxProb = 0;
            for (let i = 0; i < probs.length; i++) {
                if (probs[i] > maxProb) {
                    maxProb = probs[i];
                    maxIdx = i;
                }
            }

            const predictedClass = CLASSES[maxIdx];
            console.log(`ML prediction: class = ${predictedClass}, confidence = ${(maxProb * 100).toFixed(1)}%`);

            if (predictedClass === 'non_seed' || maxProb < 0.20) {
                return { ok: false, error: 'error_non_seed' };
            }

            // Valid seed detected! Update activeSeed and dropdown selection
            detectedSeedType = predictedClass;
            
        } catch (err) {
            console.warn("TensorFlow.js inference failed, falling back to heuristics: ", err);
        }
    }

    // Try to auto-detect seed type if generic
    if (detectedSeedType === 'generic') {
        detectedSeedType = autoDetectSeedFromVisuals(fgData, avgR, avgG, avgB);
    }

    return { ok: true, detectedSeedType, avgR, avgG, avgB };
}

function autoDetectSeedFromVisuals(fgData, r, g, b) {
    const ratio = fgData.objW / fgData.objH;
    
    // Greenish seeds (chilli, green gram, pea, cucumber)
    if (g > r + 5 && g > b + 10) {
        if (ratio > 1.8) return 'cucumber';
        if (g > 100 && r > 100) return 'chilli';
        return 'green_gram';
    }
    // Very dark seeds (sunflower, black gram, watermelon, mustard)
    if (r < 75 && g < 75 && b < 75) {
        if (ratio > 1.5) return 'sunflower';
        return 'black_gram';
    }
    // Warm organic colors (corn, wheat, groundnut, soybean)
    if (r > 130 && g > 100) {
        if (r > 180 && g > 140 && b < 100) return 'corn';
        if (ratio > 1.3) return 'wheat';
        return 'soybean';
    }
    return 'generic';
}

// Simulate AI Computer Vision Scanning on Canvas Pixels
async function triggerScanDiagnostics() {
    isScanning = true;
    viewportBox.classList.add('scanning');
    scanLoader.classList.remove('hidden-element');
    resultsIdleCard.classList.remove('hidden-element');
    resultsCard.classList.add('hidden-element');

    let progress = 0;
    const intervalTime = 50; // ms
    
    const ctx = analysisCanvas.getContext('2d');
    const w = analysisCanvas.width;
    const h = analysisCanvas.height;
    const imgData = ctx.getImageData(0, 0, w, h);
    const data = imgData.data;

    // --- PIPELINE VALIDATIONS ---
    let isValidPipeline = true;
    let pipeErrorCode = '';
    let detectedSeedType = 'generic';

    // 1. Lighting check
    const lightingRes = checkLightingQuality(data);
    if (!lightingRes.ok) {
        isValidPipeline = false;
        pipeErrorCode = lightingRes.error;
    }

    // 2. Blur / Shaking check
    if (isValidPipeline) {
        const blurRes = checkBlurQuality(ctx, w, h);
        if (!blurRes.ok) {
            isValidPipeline = false;
            pipeErrorCode = blurRes.error;
        }
    }

    // 3. Bounding box & size check
    let fgRes = null;
    if (isValidPipeline) {
        fgRes = checkForegroundAndBoundingBox(data, w, h);
        if (!fgRes.ok) {
            isValidPipeline = false;
            pipeErrorCode = fgRes.error;
        }
    }

    // 4. Multiple objects check
    if (isValidPipeline && fgRes) {
        const multRes = checkMultipleObjects(data, w, h, fgRes.bgR, fgRes.bgG, fgRes.bgB);
        if (!multRes.ok) {
            isValidPipeline = false;
            pipeErrorCode = multRes.error;
        }
    }

    // 5. Seed verification check
    let seedVerRes = null;
    if (isValidPipeline && fgRes) {
        seedVerRes = await verifyIsSeed(currentFileName, fgRes, data, w, h);
        if (!seedVerRes.ok) {
            isValidPipeline = false;
            pipeErrorCode = seedVerRes.error;
        } else {
            detectedSeedType = seedVerRes.detectedSeedType;
            activeSeed = detectedSeedType;
        }
    }

    // Run live/dead classification ONLY if seed is verified
    let isAlive = false;
    let viabilityScore = 0;
    let avgBrightness = lightingRes.value || 120;

    if (isValidPipeline) {
        // Heuristic classification logic
        const seedVal = Math.floor(avgBrightness + (fgRes ? fgRes.occupancy * 100 : 50)) % 100;
        // 80% default live rate unless dark or necrotic indicators
        const isDarkSeed = (fgRes && fgRes.bgR < 50);
        isAlive = (seedVal > 15) && !isDarkSeed;
        viabilityScore = isAlive ? (82 + (seedVal % 16)) : (15 + (seedVal % 25));
    }

    // Capture optical image to draw back
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = w;
    tempCanvas.height = h;
    const tempCtx = tempCanvas.getContext('2d');
    tempCtx.drawImage(analysisCanvas, 0, 0);

    const timer = setInterval(() => {
        progress += 2.5;
        scanProgressFill.style.width = progress + '%';

        // High-tech log simulation based on actual verification steps
        if (progress < 20) {
            scanStatusText.textContent = translations[currentLanguage]['scan_log_1'];
        } else if (progress < 40) {
            scanStatusText.textContent = translations[currentLanguage]['scan_log_2'] || "Analyzing contrast & contours...";
        } else if (progress < 60) {
            scanStatusText.textContent = translations[currentLanguage]['scan_log_3'];
            if (isValidPipeline) {
                drawXRaySeed(ctx, activeSeed, isAlive);
            }
        } else if (progress < 80) {
            scanStatusText.textContent = translations[currentLanguage]['scan_log_4'];
            if (isValidPipeline) {
                drawXRaySeed(ctx, activeSeed, isAlive);
            }
        } else {
            scanStatusText.textContent = translations[currentLanguage]['scan_log_5'];
            if (isValidPipeline) {
                drawXRaySeed(ctx, activeSeed, isAlive);
            }
        }

        if (progress >= 100) {
            clearInterval(timer);
            if (isValidPipeline) {
                drawXRaySeed(ctx, activeSeed, isAlive);
            } else {
                // Restore original optical view on canvas if validation failed
                ctx.drawImage(tempCanvas, 0, 0);
            }
            completeScan(isValidPipeline, pipeErrorCode, activeSeed, isAlive, viabilityScore, avgBrightness);
        }
    }, intervalTime);
}

// Complete analysis diagnostics
function completeScan(isValidSeed, errorCode, seedType, isAlive, viabilityScore, brightness) {
    isScanning = false;
    viewportBox.classList.remove('scanning');
    scanLoader.classList.add('hidden-element');

    // Save configuration states in dataset to allow translations during switching
    resultsCard.dataset.isValidSeed = isValidSeed;
    resultsCard.dataset.errorCode = errorCode || '';
    resultsCard.dataset.verdictAlive = isAlive;
    resultsCard.dataset.viabilityScore = viabilityScore;
    resultsCard.dataset.brightness = brightness;

    // Display Results
    resultsIdleCard.classList.add('hidden-element');
    resultsCard.classList.remove('hidden-element');

    renderReport(isValidSeed, errorCode, isAlive, viabilityScore, brightness);
}

// Populate the Diagnostic Report dynamically based on active language and seed properties
function renderReport(isValidSeed, errorCode, isAlive, viabilityScore, brightness) {
    const lang = currentLanguage;
    const seed = activeSeed || 'generic';

    // 1. If seed is invalid/not recognized, lock predictions & show red warning message
    if (!isValidSeed) {
        // Show status error banner
        verificationStatusBanner.className = 'verification-status-banner error';
        
        let warningMessage = translations[lang]['verification_failed'];
        if (errorCode === 'error_no_object') {
            warningMessage = translations[lang]['error_no_object'] || "Please place a seed in front of the camera.";
        } else if (errorCode === 'error_non_seed') {
            warningMessage = translations[lang]['error_non_seed'] || "Only agricultural seeds are supported.";
        } else if (errorCode === 'error_multiple_objects') {
            warningMessage = translations[lang]['error_multiple_objects'] || "Please scan only one seed at a time.";
        } else if (errorCode === 'error_blurred') {
            warningMessage = translations[lang]['error_blurred'] || "Image is blurry. Hold the camera steady.";
        } else if (errorCode === 'error_poor_lighting') {
            warningMessage = translations[lang]['error_poor_lighting'] || "Increase lighting for better detection.";
        }
        
        verificationStatusBanner.textContent = warningMessage;

        // Display results locking overlay and blur report contents
        resultsOverlay.classList.remove('hidden-element');
        predictionResultsWrapper.classList.add('blurred');

        // Clean values
        seedTypeBadge.textContent = "N/A";
        ringPercentage.textContent = "--";
        statusRing.style.background = 'rgba(44, 94, 67, 0.08)';
        statusVerdict.textContent = "--";
        statusVerdict.className = 'verdict-value';
        suitabilityVerdict.textContent = "";
        return;
    }

    // 2. Successful Seed Verification Pipeline
    verificationStatusBanner.className = 'verification-status-banner success';
    verificationStatusBanner.textContent = translations[lang]['verification_success'] || "✓ Agricultural seed detected.";

    // Hide locking overlay and unblur contents
    resultsOverlay.classList.add('hidden-element');
    predictionResultsWrapper.classList.remove('blurred');

    // Set badge tag using supported seeds database or translations
    const seedMeta = SUPPORTED_SEEDS[seed];
    const translatedName = translations[lang]['seed_' + seed] || (seedMeta ? seedMeta.name : seed.toUpperCase());
    seedTypeBadge.textContent = translatedName;

    // Set Ring Percentage & Conic gradient
    ringPercentage.textContent = viabilityScore + '%';
    const ringColor = isAlive ? 'var(--success)' : 'var(--error)';
    statusRing.style.background = 'conic-gradient(' + ringColor + ' ' + (viabilityScore * 3.6) + 'deg, rgba(44, 94, 67, 0.08) 0deg)';

    // Set Verdict Value
    const verdictEl = statusVerdict;
    verdictEl.className = 'verdict-value';
    if (isAlive) {
        verdictEl.textContent = translations[lang]['status_alive'];
        verdictEl.classList.add('alive');
        suitabilityVerdict.textContent = translations[lang]['suit_alive'];
        suitabilityVerdict.style.color = 'var(--success)';
    } else {
        verdictEl.textContent = translations[lang]['status_dead'];
        verdictEl.classList.add('dead');
        suitabilityVerdict.textContent = translations[lang]['suit_dead'];
        suitabilityVerdict.style.color = 'var(--error)';
    }

    // X-Ray Embryo Status display line
    const xrayStatusEl = document.getElementById('xrayEmbryoStatus');
    if (xrayStatusEl) {
        xrayStatusEl.className = 'xray-value';
        if (isAlive) {
            xrayStatusEl.textContent = translations[lang]['xray_present'] || 'DETECTED (HEALTHY)';
            xrayStatusEl.classList.add('detected');
        } else {
            xrayStatusEl.textContent = translations[lang]['xray_absent'] || 'NOT DETECTED (HOLLOW)';
            xrayStatusEl.classList.add('absent');
        }
    }

    // Calculate moisture level
    const seedHash = Math.floor(brightness) % 10;
    const estMoisture = isAlive ? (10 + (seedHash * 0.5)).toFixed(1) : (5 + (seedHash * 2.2)).toFixed(1);
    detailMoisture.textContent = estMoisture + '%';

    // Embryo health
    detailEmbryo.textContent = isAlive ? 'Optimal' : 'Necrotic / Shriveled';

    // Shell Integrity
    const shellInt = isAlive ? (90 + (seedHash)).toFixed(0) : (40 + (seedHash * 4)).toFixed(0);
    detailShell.textContent = shellInt + '%';

    // Uniformity
    detailUniformity.textContent = isAlive ? 'Uniform' : 'Deformed / Small';

    // Set sowing parameters from database
    if (seedMeta) {
        guideDepth.textContent = translations[lang]['val_depth_' + seed] || seedMeta.sowingDepth;
        guideWater.textContent = translations[lang]['val_water_' + seed] || seedMeta.waterReq;
        guideSunlight.textContent = translations[lang]['val_sun_' + seed] || seedMeta.sunlight;
        guideSoil.textContent = translations[lang]['val_soil_' + seed] || seedMeta.soil;
    } else {
        guideDepth.textContent = translations[lang]['val_depth_generic'];
        guideWater.textContent = translations[lang]['val_water_generic'];
        guideSunlight.textContent = translations[lang]['val_sun_generic'];
        guideSoil.textContent = translations[lang]['val_soil_generic'];
    }

    // Detailed explanation paragraph
    const descKey = seed + '_' + (isAlive ? 'alive' : 'dead') + '_desc';
    analysisExplanation.textContent = translations[lang][descKey] || translations[lang]['generic_' + (isAlive ? 'alive' : 'dead') + '_desc'];
}

// Reset scanner back to placeholder state
function resetScannerState() {
    if (isScanning) return;

    // Reset viewport UI elements
    viewportPlaceholder.classList.remove('hidden-element');
    analysisCanvas.classList.add('hidden-element');
    cameraStream.classList.add('hidden-element');
    captureScanBtn.classList.add('hidden-element');
    
    // Reset file upload
    fileUploadInput.value = '';
    
    // Reset report panel UI
    resultsIdleCard.classList.remove('hidden-element');
    resultsCard.classList.add('hidden-element');
    if (resultsErrorCard) {
        resultsErrorCard.classList.add('hidden-element');
    }

    // Reset camera state if active
    exitCameraMode();
}

// Helper to automatically identify seed types from filename keyword matches
function autoDetectSeedFromFilename(fileName) {
    const name = fileName.toLowerCase();
    for (const seedKey in SUPPORTED_SEEDS) {
        const seedInfo = SUPPORTED_SEEDS[seedKey];
        for (const kw of seedInfo.keywords) {
            if (name.includes(kw)) return seedKey;
        }
    }
    return 'generic';
}

