export interface LocalizedProduct {
  id: string;
  name: string;
  description: string;
  categoryName: string;
  specifications: string[];
  materials: string[];
}

export const LOCALES = {
  am: {
    appTitle: "ጆይ ጂም",
    appSubtitle: "የኢንዱስትሪ ጥራት",
    premiumBadge: "★ የላቁ የስፖርት ዕቃዎችና የጥንካሬ መሣሪያዎች መደብር // ምርጥ ጥራት",
    cartLabel: "የእቃዎች ቅርጫት",
    
    // Hero
    heroBadge: "አዲስ የመጡ // የወደፊቱ የጥንካሬ ምህንድስና",
    heroTitlePart1: "የእርስዎን",
    heroTitlePart2: "ጉልበት",
    heroTitlePart3: "ያሳድጉ!",
    heroDesc: "ለላቀ ብቃት እና ወደር ለሌለው ጥንካሬ ተብለው የተነደፉ የፕሪሚየም ደረጃ የአካል ብቃት ማጠናከሪያ መሳሪያዎች። ቅርስዎን በጆይ ይገንቡ።",
    heroBtnExplore: "ቁሳቁሶችን ያስሱ",
    heroBtnSpecs: "ዝርዝር መግለጫዎች",
    
    // Main Section
    sectionIndicator: "የቀጥታ ባለ 3D መስተጋብራዊ ምስል ማሳያ",
    sectionTitle: "የጆይ ልዩ ካታሎግ",
    sectionDesc: "ከዘመናዊ እና እውነተኛ የአካል ብቃት መሳሪያዎቻችን ይምረጡ። 'Customize' የሚለውን በመጫን ቀለሞቹን፣ ክብደታቸውንና የብረት አይነትን ቀጥታ ያስተካክሉ።",
    
    // Filters
    filterAll: "အားሉ",
    filterStrength: "ጥንካሬ",
    filterCardio: "ካርዲዮ",
    filterAccessories: "ተጨማሪዎች",
    
    // Product Card
    cardCategoryLabel: "የዕቃዎች ምድብ",
    cardRating: "ደረጃ",
    cardClassification: "ደረጃ",
    cardEliteSpec: "ቪአይፒ መግለጫ",
    cardCustomize: "አብጅ / አስተካክል",
    cardAddToCart: "ወደ ቅርጫት አስገባ",
    
    // Cart Drawer
    cartTitle: "የእቃዎች ቅርጫት",
    cartClose: "✕ ዝጋ",
    cartEmptyTitle: "የእቃዎች ቅርጫት ባዶ ነው",
    cartEmptyDesc: "እባክዎን ከዋናው ካታሎግ ወይም ከባለ 3D ማሳያ ክፍል ዕቃዎችን ወደ ቅርጫት ያስገቡ።",
    cartItemFinish: "ሽፋን/ማጠናከሪያ",
    cartItemWeight: "የተመረጠ ክብደት",
    cartItemQty: "ብዛት",
    cartItemConfigured: "የተዘጋጀ",
    cartItemStandard: "መደበኛ",
    
    // Cart Invoice and Checkout
    checkoutSelectedProducts: "የተመረጡ ምርቶች",
    checkoutUnits: "ዩኒቶች",
    checkoutCoating: "ትክክለኛ ቅብ",
    checkoutCalibrated: "የተስተካከለ ደረጃ",
    checkoutFreight: "ማጓጓዣ እና ጭነት",
    checkoutComplimentary: "በነፃ የቀረበ $0",
    checkoutFreightNote: "$150 (እስከ $1000 በነጻ)",
    checkoutConfigSpec: "የስራ ቦታ ውቅር",
    checkoutApproved: "የጸደቀ // ልዩ",
    checkoutProceedBtn: "ደረጃ በደረጃ ወደ ማድረሻ እለፍ",
    checkoutLedgerTitle: "አስተማማኝ የጭነት ምዝገባ",
    checkoutReceiptTitle: "ጆይ የደንበኛ የክፍያ ደረሰኝ",
    checkoutConfirmed: "ክፍያው በተሳካ ሁኔታ ተጠናቋል",
    checkoutReceiptNote: "በትላልቅ የጭነት መኪናዎች በ48 ሰዓታት ውስጥ ወደ አድራሻዎ እናደርሳለን።",
    checkoutResetBtn: "ቅርጫቱን አጽዳና አዲስ ጀምር",
    
    // Checkout Form Placeholders
    formName: "የተቀባይ ሙሉ ስም",
    formEmail: "የማሳወቂያ ኢሜይል አድራሻ",
    formAddress: "የማቅረቢያ ህንጻ/ቤት አድራሻ-አዲስ አበባ",
    formCardToken: "ባለ 16 አሃዝ የክፍያ ካርድ ቁጥር",
    formCvv: "የደህንነት ኮድ (CVV)",
    formBtnBack: "ወደ ቅርጫት ተመለስ",
    formBtnSubmit: "ደረሰኝ ይፈርሙ",
    
    // Orbit Modal 3D Controls
    orbitTitle: "ጆይ CAD 3D መስተጋብራዊ ሞተር v4.8",
    orbitTilt: "አቀባዊ እይታ (YAW TILT)",
    orbitPitch: "አግድም እይታ (PITCH ANGLE)",
    orbitScale: "ማጉያ (SCALE scalar)",
    orbitAutoSpin: "የ360° አውቶማቲክ ዙር",
    orbitVelocity: "የማዞሪያ ፍጥነት",
    orbitSpecsTitle: "ቴክኒካዊ መረጃ",
    orbitCustomizeTitle: "የማጠናከሪያ ውቅር አማራጮች",
    orbitKnurlingTitle: "የእጀታ ሸካራነት (KNURLING DEPTH)",
    orbitMaterialTitle: "የቁሳቁስ ሽፋን አይነት (SELECT PREMIUM MATERIAL)",
    orbitWeightTitle: "የተጫነ ክብደት መጠን (SELECT INDIVIDUAL WEIGHT)",
    orbitSpecsSuccess: "ውቅሩ በተሳካ ሁኔታ ተጠናቋል!",
    orbitSpecsAddedAlert: "ወደ ቅርጫትዎ ተጨምሯል!",
    orbitSpecPointsIndicator: "ተጭነው ዝርዝሮችን ያስሱ",
    orbitClose: "አጥፋ ✕",
    
    // Features bottom row
    feat1Title: "01 // መረጋጋት",
    feat1Desc: "ንዝረትን ሙሉ ለሙሉ የሚከላከል እጅግ ጠንካራ የብረት ማዕቀፍ።",
    feat2Title: "02 // ምቹነት",
    feat2Desc: "ለአከርካሪ አጥንት ከፍተኛ ድጋፍ ለመስጠት በሰውነት ጥናት የተፈተኑ መደገፊያዎች።",
    feat3Title: "03 // ዘመናዊ ቴክኖሎጂ",
    feat3Desc: "እንቅስቃሴዎችን እና የተቃጠለ ሀይልን በCloudJOY አማካኝነት በቀጥታ መከታተያ።",
    feat4Title: "04 // ማቅረቢያ",
    feat4Desc: "ከነጻ መግጠምና የዕድሜ ልክ ዋስትና (ዋራንቲ) ጋር የሚቀርብ።",
    
    // Footer
    footerDesc: "የላቀ ደረጃ የአትሌቲክስ መሳሪያዎች ግንባታ። አስተማማኝ ጥንካሬን ለማረጋገጥ በትክክለኛ የብረት ቀረጻ ወርክሾፖች ተዘጋጅቶ የቀረበ።",
    footerAddr: "ሜክሲኮ፣ ፎርጅ ጎዳና፣ የብረታብረት ወረዳ፣ አዲስ አበባ",
    footerSyncTime: "የአካባቢው ሰዓት",
    footerCraftTitle: "የአካል ብቃት የበላይነትን መገንባት",
    footerEst: "ከተመሰረተበት 1998 ጀምሮ // የጆይ ምርቶች",
    footerLocations: "አዲስ አበባ • በርሊን • ቶኪዮ"
  },
  en: {
    appTitle: "Joy Gym",
    appSubtitle: "Industrial Spec",
    premiumBadge: "★ PROFESSIONAL ATHLETIC GEAR & HEAVY-DUTY GYM MACHINERY SHOP",
    cartLabel: "Workspace Cart",
    
    // Hero
    heroBadge: "New Arrival // Future of Strength Engineering",
    heroTitlePart1: "Level up",
    heroTitlePart2: "Your",
    heroTitlePart3: "Power",
    heroDesc: "Premium architectural-grade gym equipment designed for elite performance and unmatched durability. Forge your legacy with JOY.",
    heroBtnExplore: "Explore Gear",
    heroBtnSpecs: "View Specs",
    
    // Main Section
    sectionIndicator: "LIVE 3D INTERACTIVE GALLERY",
    sectionTitle: "Joy Premium Catalog",
    sectionDesc: "Select from our modern & realistic elite gym equipments. Adjust materials or weights live by clicking Customize, or add directly to your industrial spec layout.",
    
    // Filters
    filterAll: "All",
    filterStrength: "Strength",
    filterCardio: "Cardio",
    filterAccessories: "Accessories",
    
    // Product Card
    cardCategoryLabel: "Category Series",
    cardRating: "Rating",
    cardClassification: "Classification",
    cardEliteSpec: "Elite Spec",
    cardCustomize: "Customize",
    cardAddToCart: "Add directly",
    
    // Cart Drawer
    cartTitle: "Industrial Studio Cart",
    cartClose: "✕ CLOSE",
    cartEmptyTitle: "Cart Workspace Empty",
    cartEmptyDesc: "Add standard items from the Premium Workshop or customized specs inside the 3-D Studio planner.",
    cartItemFinish: "Finish",
    cartItemWeight: "Weight selected",
    cartItemQty: "Quantity",
    cartItemConfigured: "Configured",
    cartItemStandard: "Standard Nickel",
    
    // Cart Invoice and Checkout
    checkoutSelectedProducts: "Products Selected",
    checkoutUnits: "Units",
    checkoutCoating: "Precision Coating",
    checkoutCalibrated: "Calibrated Grade",
    checkoutFreight: "Freight Truck Transport",
    checkoutComplimentary: "COMPLIMENTARY",
    checkoutFreightNote: "$150 delivery limit",
    checkoutConfigSpec: "Configuration Spec",
    checkoutApproved: "APPROVED // EXCLUSIVE",
    checkoutProceedBtn: "Proceed to Delivery",
    checkoutLedgerTitle: "Secure Shipping Ledger",
    checkoutReceiptTitle: "JOY CUSTOMER RECEIPT",
    checkoutConfirmed: "TRANSACTION CONFIRMED",
    checkoutReceiptNote: "Delivering on Flatbed Freight Crane within 48 hours.",
    checkoutResetBtn: "Clear & Reset Workspace",
    
    // Checkout Form Placeholders
    formName: "Recipient Full Name",
    formEmail: "Notifications Email Address",
    formAddress: "Flatbed Delivery Floor Address",
    formCardToken: "Cart Token (16-digit)",
    formCvv: "CVV",
    formBtnBack: "Back to spec",
    formBtnSubmit: "Sign Receipt",
    
    // Orbit Modal 3D Controls
    orbitTitle: "JOY CAD 3D INTERACTIVE ENGINE v4.8",
    orbitTilt: "YAW TILT",
    orbitPitch: "PITCH ANGLE",
    orbitScale: "SCALE scalar",
    orbitAutoSpin: "Auto-Orbit 360°",
    orbitVelocity: "Orbit Velocity",
    orbitSpecsTitle: "Dynamic Tech Benchmarks",
    orbitCustomizeTitle: "Configuration & Materials",
    orbitKnurlingTitle: "Knurling Deep Texture",
    orbitMaterialTitle: "Select Premium Finish",
    orbitWeightTitle: "Select Individual Heavy Loading",
    orbitSpecsSuccess: "Configuration Confirmed!",
    orbitSpecsAddedAlert: "Added to Spec Order!",
    orbitSpecPointsIndicator: "Click / Hover nodes to read technical specs",
    orbitClose: "✕ CLOSE",
    
    // Features bottom row
    feat1Title: "01 // Stability",
    feat1Desc: "Reinforced steel frame for 100% vibration absorption.",
    feat2Title: "02 // Ergonomics",
    feat2Desc: "Biomechanically tested seats for maximum spine support.",
    feat3Title: "03 // Smart Tech",
    feat3Desc: "Real-time reps and power output tracking via CloudJOY.",
    feat4Title: "04 // Delivery",
    feat4Desc: "Global white-glove setup and lifetime warranty.",
    
    // Footer
    footerDesc: "Constructing elite grade athletic systems. Fabricated on request in deep-iron CNC workshops to guarantee structural resilience.",
    footerAddr: "100 Forge Avenue, Iron Works District",
    footerSyncTime: "Local Sync Time",
    footerCraftTitle: "Crafting Athletic Dominance",
    footerEst: "Est. 1998 // Joy Gym Equips",
    footerLocations: "Berlin • Tokyo • New York"
  }
};

export const LOCALIZED_PRODUCTS: Record<string, { am: LocalizedProduct; en: LocalizedProduct }> = {
  "dumbbell-set": {
    am: {
      id: "dumbbell-set",
      name: "የክሮም ተስተካካይ ደምቤል ስብስብ",
      description: "በቀላሉ ክብደቱን ማስተካከል የሚችል ወብ የክሮም ደምቤል ስብስብ። 10 የተለያዩ ክብደት ያላቸውን ደምቤሎች በአንድ ላይ የተካ።",
      categoryName: "የጥንካሬ",
      specifications: [
        "የክብደት መጠን፡ ከ5 እስከ 50 ፓውንድ በእያንዳንዱ እጀታ",
        "የእጀታ ዲዛይን፡ ጥልቅ የሌዘር ዳይመንድ ሸካራነት ያለው ለምቹ አሀዝ",
        "ክብደቶች፡ ከከፍተኛ ደረጃ CNC በተሰራ ፕሪሚየም ብረት የተዘጋጁ",
        "መጠን፡ 14.2 ኢንች x 7.1 ኢንች x 7.1 ኢንች"
      ],
      materials: ["ውብ ፖሊሽድ ክሮም", "ክላሲክ ጎልድ ኤሌክትሮፕሌት", "ሳቲን ብላክ ኒኬል"]
    },
    en: {
      id: "dumbbell-set",
      name: "Chrome Adjustable Dumbbell Set",
      description: "Laser-engraved solid chrome finish dumbbells built with an innovative quick-twist weight adjust selector. Replaces 10 individual sets of traditional dumbbells.",
      categoryName: "Strength",
      specifications: [
        "Adjust range: 5 to 50 lbs per handle",
        "Grip: Deep laser diamond textured knurling",
        "Plates: High-end CNC machined premium steel",
        "Dimensions: 14.2in x 7.1in x 7.1in"
      ],
      materials: ["Polished Chrome", "Classic Gold Electroplate", "Satin Black Nickel"]
    }
  },
  "smart-treadmill": {
    am: {
      id: "smart-treadmill",
      name: "የጆይ ስማርት የቀጥታ መስተጋብራዊ ትሬድሚል",
      description: "የላቀ የድንጋጤ መምጠጫ ቴክኖሎጂ፣ ከፍተኛ ጥራት ያለው የቪዲዮ ስክሪን፣ ድምፅ አልባ ሞተር እና አውቶማቲክ አቀበት መቆጣጠሪያ ያለው የወደፊት ትሬድሚል ግልቢያ መሳሪያ።",
      categoryName: "ካርዲዮ",
      specifications: [
        "ሞተር፡ 4.25 HP ተከታታይ የእንቅስቃሴ ሀይል (በጣም ጸጥተኛ)",
        "ስክሪን ኮንሶል፡ 21.5-ኢንች 120Hz IPS ንክኪ ማሳያ",
        "ፍጥነት፡ በሰዓት ከ0.5 እስከ 14.5 ማይል ከአውቶማቲክ አቀበት ጋር",
        "የመሸከም አቅም፡ እስከ 380 ፓውንድ የሰውነት ክብደት የተፈተነ"
      ],
      materials: ["የስፖርት ካርበን ሽፋን", "የተወለወለ አልሙኒየም", "ማት ኦብሲዲያን ጥቁር"]
    },
    en: {
      id: "smart-treadmill",
      name: "Joy Smart Interactive Treadmill",
      description: "Futuristic gym standard running gear featuring adaptive fluid shocks, high-end visual console, silent brushless motor, and automatic motorized recline control.",
      categoryName: "Cardio",
      specifications: [
        "Motor: 4.25 HP Continuous Whisper Power",
        "Console: 21.5-inch 120Hz IPS Touch Display",
        "Speed: 0.5 to 14.5 MPH with digital recline link",
        "Capacity: Tested up to 380 lbs body weight"
      ],
      materials: ["Sport Carbon Casing", "Polished Aluminum", "Stealth Matte Obsidian"]
    }
  },
  "squat-rack": {
    am: {
      id: "squat-rack",
      name: "የንግድ ደረጃ ስኳት መደርደሪያ እና የሃይል ካጅ",
      description: "እጅግ የተረጋጋ የንግድ ደረጃ የደህንነት ስርዓት። በጠንካራ የካርቦን ብረት የተሰራ ጠንካራ ማዕቀፍ።",
      categoryName: "የጥንካሬ",
      specifications: [
        "ብረት፡ 3x3 ኢንች 11-ጌጅ ከፍተኛ የመሳብ አቅም ያለው የካርቦን ብረት",
        "ተጨማሪዎች፡ የበርካታ ክብደት መሳቢያ ባር፣ ጄ-ካፕስ እና ሴፍቲዎች",
        "አጨራረስ፡ ባለ ሁለት ኤሌክትሮስታቲክ የወርቅ ገጽታ ዱቄት ሽፋን",
        "ቁመት፡ 84.5-ኢንች የታመቀ ከፍታ መስፈርት"
      ],
      materials: ["ኤሌክትሮስታቲክ ወርቅ ሽፋን", "የሩጫ ማት ቀይ", "ካርበን ግራጫ"]
    },
    en: {
      id: "squat-rack",
      name: "Commercial Squat Rack & Power Cage",
      description: "Ultra-stable structural commercial power safety system. Built with 11-gauge carbon steel framing on custom matte gold pillars.",
      categoryName: "Strength",
      specifications: [
        "Steel: 3in x 3in 11-gauge high torque carbon steel",
        "Attachments: Premium multi-weight pull-up bar, J-cups, safeties",
        "Finish: Double electrostatic gold-flecked powder coat",
        "Height: 84.5-inch compact overhead clearance"
      ],
      materials: ["electrostatic gold coat", "matte racing red", "carbon grey"]
    }
  },
  "olympic-barbell": {
    am: {
      id: "olympic-barbell",
      name: "የኦሎምፒክ 7 ጫማ ባርቤል ከክብደት ሰሌዳዎች ጋር",
      description: "የኦሎምፒክ ደረጃ የ7-ጫማ ማሰልጠኛ ባር ከ255 ፓውንድ ድምጽ ከሚቀንሱ የላስቲክ ክብደት ሰሌዳዎች ጋር የተዘጋጀ።",
      categoryName: "የጥንካሬ",
      specifications: [
        "ዘንግ፡ 190,000 PSI ከፍተኛ ጥንካሬ ያለው የብረት እምብርት",
        "እጀታዎች፡ ከናስ የተሰሩ ትክክለኛ የማሽን መቁረጫዎች",
        "ክብደቶች፡ 2x45፣ 2x35፣ 2x25፣ 2x10፣ 4x5፣ 2x2.5 ፓውንድ ሰሌዳዎች የተካተቱበት",
        "መቆለፊያ፡ የወርቅ ስፕሪንግ መቆለፊያዎች የተካተቱ"
      ],
      materials: ["ዚንክ የተቀባ ዘንግ", "የተወለወለ የክሮም እጀታ", "ሴራኮት ኢላይት ወርቅ"]
    },
    en: {
      id: "olympic-barbell",
      name: "Olympic 7ft Barbell with Plates Set",
      description: "Olympic standard 7-foot training bar accompanied by 255 lbs of vulcanized premium sound-absorbing rubber weight plates.",
      categoryName: "Strength",
      specifications: [
        "Shaft: 190,000 PSI high-tensile steel core",
        "Sleeves: Precision machine-cut bushings with brass inserts",
        "Inclusions: 2x45lb, 2x35lb, 2x25lb, 2x10lb, 4x5lb, 2x2.5lb plates",
        "Collars: Spring gold collar locks included"
      ],
      materials: ["Zinc Plated Shaft", "Polished Chrome Sleeves", "Cerakote Elite Gold"]
    }
  },
  "kinetic-bike": {
    am: {
      id: "kinetic-bike",
      name: "የጆይ ካይነቲክ የአየር ብስክሌት",
      description: "በአየር የመቋቋም አቅም የሚሰራ የማይንቀሳቀስ ብስክሌት። ጸጥተኛ ባለሁለት ቀበቶ የማስተላለፊያ ስርዓት እና ጠንካራ የአየር ማራገቢያ ያለው።",
      categoryName: "ካርዲዮ",
      specifications: [
        "ማራገቢያ፡ 27-ኢንች የብረት ውህድ ማራገቢያ ቢላዋ",
        "ማስተላለፊያ፡ ለጸጥታ እንቅስቃሴ ባለሁለት ደረጃ ፕሪሚየም ቀበቶ",
        "መለኪያዎች፡ የካሎሪ ማቃጠል፣ አርፒኤም እና የHIIT ስልጠና ፕሮግራሞች",
        "ዲዛይን፡ ምቹ የከፍታና ዝቅታ ማስተካከያ መቀመጫ"
      ],
      materials: ["የብረት ማራገቢያ ቢላዋ", "ቀላል አልሙኒየም ፕላቲነም", "ደማቅ ቢጫ ድምቀቶች"]
    },
    en: {
      id: "kinetic-bike",
      name: "Joy Kinetic Air Bike",
      description: "Wind-resistance stationary combat cycle. Leverages dual belt power transmissions and solid steel wind fan configurations.",
      categoryName: "Cardio",
      specifications: [
        "Fan: 27-inch super alloy steel resistance propeller",
        "Drive: Dual-stage premium belt drive for quiet cadence",
        "Metrics: Dynamic calorie burn, RPM, HIIT workout programs",
        "Ergonomics: Custom high-density density seat adjustments"
      ],
      materials: ["Steel Wind Propeller", "Light Brushed Platinum", "Racing Sleek Yellow Highlights"]
    }
  },
  "military-bench": {
    am: {
      id: "military-bench",
      name: "የከባድ ግዳጅ ባለብዙ ማዕዘን ጠፍጣፋ/ጋደል ያለ ቤንች",
      description: "በብረት የተጠናከረ የፒን ማስተካከያ ዘዴ ያለው ፕሮፌሽናል የአካል ብቃት ቤንች። በጂም ደረጃ በሚበረክት የካርበን ፋይበር የተሸፈነ።",
      categoryName: "ተጨማሪዎች",
      specifications: [
        "አቀማመጦች፡ 9 የጀርባ ማዕዘን ማስተካከያዎች እና 3 የመቀመጫ ማስተካከያዎች",
        "ሽፋን፡ ከላብ የሚከላከል፣ የማይቀደድ የቆዳ ቪኒል",
        "መንቀሳቀሻ፡ በቀላሉ ለማንቀሳቀስ ምቹ የሆኑ የላስቲክ ጎማዎች"
      ],
      materials: ["የካርበን ፋይበር ቆዳ", "ቮልካናይዝድ አልካንታራ", "ክላሲክ ጥቁር ቆዳ"]
    },
    en: {
      id: "military-bench",
      name: "Heavy-Duty Multi-Angle Flat/Incline Bench",
      description: "Professional utility bench featuring steel-reinforced multi-angle pin adjustment mechanisms. Upholstered in industrial gym grade carbon fiber wrap.",
      categoryName: "Accessories",
      specifications: [
        "Positions: 9 spine angle back adjustments, 3 seat angle adjustments",
        "Upholstery: Sweatproof textured tear-resistant leather vinyl",
        "Transit: Smooth rubber wheels for easy relocation on gym floor"
      ],
      materials: ["Carbon Textured Leather", "Vulcanized Alcantara", "Full-grain Classic Black"]
    }
  },
  "functional-cable-trainer": {
    am: {
      id: "functional-cable-trainer",
      name: "የንግድ ደረጃ ባለብዙ ተግባር ኬብል ማሰልጠኛ",
      description: "180 ዲግሪ የሚሽከረከሩ ጠንካራ የብረት ፑሊዎች እና የአቪዬሽን ደረጃ ባለሁለት ክብደት ገመዶች ያሉት ባለብዙ ፑሊ ማሰልጠኛ ታወር።",
      categoryName: "የጥንካሬ",
      specifications: [
        "ክብደቶች፡ ባለ ሁለት 200 ፓውንድ ጠንካራ የብረት ክብደት ክምችቶች",
        "ፑሊዎች፡ እጅግ በጣም ለስላሳ የሚንሸራተቱ በናይለን የተጠናከሩ ፑሊዎች",
        "ገመዶች፡ 2000 ፓውንድ የመሳብ አቅም ያለው የወታደራዊ ደረጃ ሽቦ"
      ],
      materials: ["ሳቲን ጥቁር ኒኬል", "የተወለወለ የማይዝገው ብረት", "ክላሲክ ወርቅ ዱቄት"]
    },
    en: {
      id: "functional-cable-trainer",
      name: "Commercial Functional Cable Crossover Tower",
      description: "Multi-pulley industrial crossover tower featuring 180-degree swiveling high-tensile steel pulleys and aviation grade dual weight cables.",
      categoryName: "Strength",
      specifications: [
        "Plates: Dual 200 lb solid steel weight stack layers",
        "Pulleys: Ultra-glide fiberglass reinforced nylon pulleys",
        "Cables: 2000 lbs military-spec tensile strength wire"
      ],
      materials: ["Deep Stealth Black Nickel", "Polished Stainless Steel", "Classic Gold-Fleck Powder"]
    }
  },
  "water-rower": {
    am: {
      id: "water-rower",
      name: "የፕሬስቲጅ ካርበን የውሃ ቀዘፋ ማሽን",
      description: "በቀጥታ የውሃ መቋቋም የሚሰራ መስተጋብራዊ የቀዘፋ ማሽን። እውነተኛ የቀዘፋ ስሜት እና ለስላሳ ባለሁለት ትራክ ተንሸራታች መቀመጫ ያለው።",
      categoryName: "ካርዲዮ",
      specifications: [
        "ታንክ፡ የውሃ መቋቋም የሚፈጥር የፖሊካርቦኔት ታንክ ከውስጥ ቢላዋዎች ጋር",
        "ተንሸራታች፡ አነስተኛ ሰበቃ ያለው የካርበን መቀመጫ ትራክ",
        "ስክሪን፡ በብሉቱዝ የሚገናኝ ዘመናዊ የስልጠና መቆጣጠሪያ ስክሪን"
      ],
      materials: ["የአውሮፕላን ማት ካርበን ፋይበር", "የተወለወለ የብር ጋሻ", "ኦብሲዲያን ጥቁር አልሙኒየም"]
    },
    en: {
      id: "water-rower",
      name: "Prestige Carbon Water Rowing Ergometer",
      description: "Interactive hydro-resistance fluid drive rower crafted with real-time paddle dynamics and smooth double-track seat sliders.",
      categoryName: "Cardio",
      specifications: [
        "Tank: Polycarbonate fluid water resistance tank with active rotor blades",
        "Sled: Micro-friction active carbon ball bearing double track seat",
        "Console: Smart workout telemetry system with bluetooth syncing"
      ],
      materials: ["Aircraft Matte Carbon Fiber", "Brushed Silver Shield", "Stealth Onyx Anodized"]
    }
  },
  "leg-press": {
    am: {
      id: "leg-press",
      name: "የንግድ ደረጃ 45-ዲግሪ ሌግ ፕሬስ ማሽን",
      description: "እጅግ በጣም ከባድ ክብደት መጫኛ ያለው ሌግ ፕሬስ ማሽን። አራት የደህንነት እጀታዎች እና ትልቅ የማያንሸራትት የብረት ማስረገጫ ሰሌዳ ያለው።",
      categoryName: "የጥንካሬ",
      specifications: [
        "ማዕዘን፡ የሰውነትን እንቅስቃሴ የተከተለ የተስተካከለ የ45-ዲግሪ አቅጣጫ",
        "መድረክ፡ 24x18 ኢንች የማያንሸራተት ሰፊ የብረት ማስረገጫ ሰሌዳ",
        "ክብደቶች፡ 4 ከባድ የክብደት መጫኛ ዘንጎች ከደህንነት መቆለፊያ ጋር"
      ],
      materials: ["ከባድ የብረት ኦክሳይድ ፍሬም", "ደማቅ ኤሌክትሮስታቲክ ወርቅ", "የተወለወለ አልሙኒየም"]
    },
    en: {
      id: "leg-press",
      name: "Commercial 45-Degree Rotary Leg Press Machine",
      description: "Ultra-heavy leverage plateloaded leg press built with quad safety stop handles and professional oversized metallic slip-proof footboard.",
      categoryName: "Strength",
      specifications: [
        "Angle: Perfect 45-degree biomechanical path with linear bearings",
        "Board: 24in x 18in texturized non-slip angled steel deck",
        "Plates: 4 heavy weight plate pins with safety spring guards"
      ],
      materials: ["Heavy Steel Oxide Frame", "Bright Electrostatic Gold", "Polished Aluminum Sleek"]
    }
  },
  "premium-flooring": {
    am: {
      id: "premium-flooring",
      name: "ፕሪሚየም የላስቲክ ጂም ወለል",
      description: "ከፍተኛ ጥንካሬ ያለው እና ድምጽ የሚቀንስ የላስቲክ ወለል። ለከባድ ክብደቶች እና ለመሳሪያዎች መረጋጋት ተስማሚ።",
      categoryName: "ወለል",
      specifications: [
        "ቁሳቁስ፡ 100% ሪሳይክል የተደረገ ከፍተኛ ጥንካሬ ያለው ላስቲክ",
        "መጠን፡ 24x24 ኢንች በእያንዳንዱ ንጣፍ (100 ካሬ ጫማ ስብስብ)",
        "ውፍረት፡ 8 ሚሜ የኢንዱስትሪ ድንጋጤ መከላከያ ደረጃ",
        "ገጽታ፡ የማያንሸራትት እና በቀላሉ የሚጸዳ"
      ],
      materials: ["መደበኛ ኦብሲዲያን ጥቁር", "ሰማያዊ ነቡላ", "የኢንዱስትሪ ግራጫ"]
    },
    en: {
      id: "premium-flooring",
      name: "Premium Vulcanized Rubber Gym Flooring",
      description: "High-density vulcanized rubber tile set designed for maximum sound absorption and floor protection. Perfect for heavy deadlifts and equipment stability.",
      categoryName: "Flooring",
      specifications: [
        "Material: 100% Recycled vulcanized high-density rubber",
        "Dimensions: 24in x 24in per tile (100 sq.ft pack)",
        "Thickness: 8mm industrial shock-absorption grade",
        "Surface: Non-slip textured easy-clean finish"
      ],
      materials: ["Standard Obsidian Black", "Speckled Blue Nebula", "Industrial Slate Grey"]
    }
  }
};

export const HOTSPOT_LOCALIZATION: Record<string, Record<string, { am: { title: string; desc: string; metric: string }; en: { title: string; desc: string; metric: string } }>> = {
  "dumbbell-set": {
    "grip": {
      am: { title: "የሌዘር ሸካራነት ያለው እጀታ", desc: "ማንኛውንም ላብ የሚቋቋም እና በስልጠና ወቅት እጅ አስደናቂ ቁጥጥር የሚሰጥ በCNC የተሰራ ዘመናዊ እጀታ።", metric: "የተመረጠ ማጠናከሪያ" },
      en: { title: "Laser-Knurled Grip Core", desc: "Aggressive diamond knurling precision cut resists moisture and slip fatigue during high weight reps.", metric: "Medium knurl depth" }
    },
    "collars": {
      am: { title: "የደህንነት መቆለፊያ", desc: "የተጫኑትን ክብደቶች በሴኮንድ ውስጥ አጥብቆ የሚይዝ አስተማማኝ የአየር ምህንድስና መቆለፊያ።", metric: "የጸደቀ የደህንነት መቆለፊያ" },
      en: { title: "Twist-Lock Dial", desc: "Aerospace security mechanism locks customized steel plates together instantly for seamless training.", metric: "Secure safety lock" }
    },
    "plates": {
      am: { title: "የብረት ክብደት ሰሌዳዎች", desc: "ለትክክለኛ ሚዛን የተዘጋጁ እና ከከፍተኛ ጥራት ብረት የተሰሩ ዘመናዊ የክብደት ሰሌዳዎች።", metric: "ተስተካካይ ክብደት" },
      en: { title: "CNC Machined Steel Weight", desc: "Perfect solid plate weight distribution calibrated to ±0.5% industrial weight variance limits.", metric: "Adjustable weight" }
    }
  },
  "smart-treadmill": {
    "console": {
      am: { title: "ዘመናዊ የቀጥታ መቆጣጠሪያ ኮንሶል", desc: "የስልጠና ሂደትዎን፣ ፍጥነትዎን እና የተቃጠሉ ካሎሪዎችን በከፍተኛ ጥራት የሚያሳይ የቪዲዮ ስክሪን።", metric: "21.5 ኢንች ንክኪ ኮንሶል" },
      en: { title: "Smart UHD Telemetry Console", desc: "21.5-inch anti-glare touch dashboard delivers 120Hz live coaching telemetry and structural sync.", metric: "21.5\" 120Hz display" }
    },
    "deck": {
      am: { title: "የድንጋጤ መምጠጫ መድረክ", desc: "በጉልበት መገጣጠሚያዎች ላይ የሚደርሰውን ጫና ሙሉ ለሙሉ የሚቀንስ ፈሳሽ ሃይድሮሊክ ስርዓት።", metric: "45% ጫና መቀነሻ" },
      en: { title: "Adaptive Hydraulic Shock Deck", desc: "Multi-point responsive fluid shock system protects knee ligaments under weight loads up to 380 lbs.", metric: "45% impact reduction" }
    },
    "motor": {
      am: { title: "ጸጥተኛ እና ኃይለኛ ሞተር", desc: "በከፍተኛ ፍጥነት እንኳን በጣም ረጋ ያለ እና ኃይለኛ የረድኤት እንቅስቃሴ የሚሰጥ 4.25 HP ሞተር።", metric: "4.25 HP ኃይለኛ ሞተር" },
      en: { title: "WhisperDrive Brushless Direct Motor", desc: "Heavy-duty 4.25 HP whisper motor maintains high-torque silent velocity with automated cooling.", metric: "4.25 HP continuous" }
    }
  },
  "squat-rack": {
    "chin": {
      am: { title: "ባለብዙ አቅጣጫ መሳቢያ ባር", desc: "ለሰውነት ማንጠልጠያ ስልጠናዎች እና ለተለያዩ የእጅ አቀማመጦች የሚሆን ምቹ እጀታ።", metric: "እስከ 650 ፓውንድ መሸከም የሚችል" },
      en: { title: "Wide Ergonomic Multi-Grip Bar", desc: "Provides high-traction knurling angles, custom chin-up setups and heavy suspension setups.", metric: "Max load 650 lbs" }
    },
    "jcups": {
      am: { title: "ማግኔቲክ የብረት መደገፊያ", desc: "ይህ በጠንካራ የጎማ መደገፊያ የተሸፈነ በመሆኑ የብረት ባርቤሉን ከጭረት እና ከከፍተኛ ድምጽ ይከላከላል።", metric: "መከላከያ የጎማ ሽፋን" },
      en: { title: "Magnetic Lock Poly J-Cups", desc: "Rubber-lined heavy protection brackets shield paint coat finishes and absorb metal bar clangs.", metric: "Heavy urethane inserts" }
    },
    "pillars": {
      am: { title: "የብረት ቋሚ ምሰሶዎች", desc: "ከፍተኛ ጥንካሬ ካለው ወፍራም የካርቦን ብረት የተሰሩ እና እምነት የሚጥሉባቸው ምሰሶዎች።", metric: "11-ጌጅ ጠንካራ ብረት" },
      en: { title: "11-Gauge Structural Pillars", desc: "3\" x 3\" heavy carbon steel tubes provide rigid heavy structural capacity during heavy loading.", metric: "11-gauge 3x3 framing" }
    }
  },
  "kinetic-bike": {
    "fan": {
      am: { title: "የአሉሚኒየም የአየር ማራገቢያ", desc: "ብስክሌቱን በሚያሽከረክሩበት ጊዜ ለስላሳ እና ተከታታይ የአየር መቋቋም የሚሰጥ ታላቅ ማራገቢያ።", metric: "27 ኢንች የአየር ማራገቢያ" },
      en: { title: "Alloy Wind Propeller Fan", desc: "27-inch super alloy fan rotor generates exponential air resistance matching your leg speed input.", metric: "27\" Super alloy fan" }
    },
    "saddle": {
      am: { title: "የቆዳ ምቹ መቀመጫ", desc: "ለቀጣይ ስልጠናዎች መረጋገጫ የሚሆን እና በፈለጉት አቅጣጫ የሚስተካከል መቀመጫ።", metric: "እጅግ ፕሪሚየም መቀመጫ" },
      en: { title: "Ergonomic Alcantara Saddle", desc: "Comfort molded memory seat equipped with 4-way steel micro-adjustment pins and rail sliders.", metric: "Ergogrip Alcantara" }
    },
    "drive": {
      am: { title: "ጸጥተኛ የማስተላለፊያ ቀበቶ", desc: "ከተለመደው ሰንሰለት ይልቅ ዘይት መቀባት የማይፈልግ እና ፍፁም ጸጥተኛ የሆነ ቀበቶ።", metric: "ዘመናዊ የጸጥታ ቀበቶ" },
      en: { title: "Gate Carbon Silent Belt", desc: "Dual stage silent belt transmission eliminates maintenance cleaning and grease stains completely.", metric: "Silent CAD belt drive" }
    }
  },
  "military-bench": {
    "wrap": {
      am: { title: "ከላብ የሚከላከል ሽፋን", desc: "ንፅህናው የተጠበቀ እና የስፖርት ጫማዎችን ሰበቃ በጥሩ ሁኔታ የሚቋቋም ውብ ሽፋን።", metric: "የማይቀደድ ሽፋን" },
      en: { title: "Carbon-Shield Sweatproof Upholstery", desc: "Heavy friction stitched vinyl wrap resists corrosive sweat and features advanced grip textures.", metric: "Sweatproof composite" }
    },
    "teeth": {
      am: { title: "የማዕዘን ማስተካከያ ጥርሶች", desc: "በፍጥነት እና በቀላሉ ቤንቹን ወደ ተለያየ ማዕዘን ለማስተካከል የሚረዱ አስተማማኝ ጥርሶች።", metric: "9 ማዕዘን አማራጮች" },
      en: { title: "Hardened Incline Angle Sliders", desc: "9 spine angles and 3 ergonomic seat lifts secure quickly with absolute confidence locking pins.", metric: "9-Back incline teeth" }
    },
    "transit": {
      am: { title: "የማንቀሳቀሻ ጎማዎች", desc: "ቤንቹን በክፍሉ ውስጥ ወደፈለጉት ቦታ በቀላሉ ለማንቀሳቀስ የሚረዱ የላስቲክ ጎማዎች።", metric: "ባለሁለት ጎማ ስርዓት" },
      en: { title: "Precision Polyurethanes Wheels", desc: "Mounted heavy-duty roller wheels enable quick roll rearrangement of the gym space.", metric: "Rolling caster set" }
    }
  },
  "olympic-barbell": {
    "shaft": {
      am: { title: "የ 190K PSI ብረት ዘንግ", desc: "ከፍተኛ ጥንካሬ ያለው ብረት ለከባድ ክብደቶች እና ለተለዋዋጭ እንቅስቃሴዎች ተስማሚ ነው።", metric: "190,000 PSI ደረጃ" },
      en: { title: "190K PSI Vault Shaft", desc: "Proprietary alloy core provides immense kinetic spring action while preserving structural integrity.", metric: "190,000 PSI rating" }
    },
    "sleeves": {
      am: { title: "ፀረ-ሰበቃ የናስ ቡሽንግ", desc: "የክብደት ሰሌዳዎች ያለ ምንም ችግር እንዲሽከረከሩ የሚያደርግ የናስ ማሰሪያ።", metric: "ሰበቃ አልባ እጀታዎች" },
      en: { title: "Anti-Friction Brass Bushings", desc: "Machine-cut bearing inserts enable smooth bumper rotation, fully dampening wrist rotation torque.", metric: "Frictionless sleeves" }
    },
    "bumpers": {
      am: { title: "ድምጽ የሚቀንሱ የላስቲክ ክብደቶች", desc: "ከፍተኛ ጥንካሬ ያላቸው የላስቲክ ክብደቶች ወለሉን ከጉዳት ይከላከላሉ።", metric: "Shore A88 ጥንካሬ" },
      en: { title: "Acoustic Impact Rubber Bumpers", desc: "High-density vulcanized rubber safeguards standard gym floors and reduces drop noise pollution.", metric: "Shore A88 Hardness" }
    }
  },
  "functional-cable-trainer": {
    "cables": {
      am: { title: "የአቪዬሽን ጥራት ድርብ ኬብሎች", desc: "እስከ 2000 ፓውንድ የሚቋቋሙ ገመዶች ለረጅም ጊዜ አገልግሎት የተሰሩ ናቸው።", metric: "2000 ፓውንድ ከፍተኛ ገደብ" },
      en: { title: "Aviation Dual Cables", desc: "Military-grade dual tension steel cables tested up to 2000 lbs resistance thresholds.", metric: "2000 lbs Max limit" }
    },
    "pulleys": {
      am: { title: "የሚሽከረከሩ ፑሊዎች", desc: "በእጅግ ጥራት የተሰሩ ፊበርግላስ የፑሊ ጎማዎች።", metric: "ፊበርግላስ ለስላሳ ጎማ" },
      en: { title: "180° Swivel High Pulleys", desc: "Ultra-glide fiber-reinforced pulleys with seamless precision radial movement.", metric: "Fiberglass glide wheel" }
    },
    "frame": {
      am: { title: "የጠንካራ ብረት ግንብ", desc: "ከባድ የካርቦን ብረት ማዕቀፎች የዳበረ ጥንካሬ ይሰጣሉ።", metric: "ባለ ሁለት ዱቄት ሽፋን" },
      en: { title: "Thick-Gauge Steel Tower", desc: "Industrial carbon steel frame structures built securely to eliminate wobbles under heavy weights.", metric: "Double Powder Coat" }
    }
  },
  "water-rower": {
    "tank": {
      am: { title: "ስማርት የውሃ መያዣ ታንክ", desc: "በውሃ እገዛ የተፈጥሮ የቀዘፋ ልምምድ የሚሰጥ ስማርት ታንክ።", metric: "የውሃ መቋቋም" },
      en: { title: "Fluid Hydro resistance Tank", desc: "Triple-bladed polycarbonate active water rotor chamber supplying beautiful water sounds.", metric: "Rotor-Blade Drive" }
    },
    "track": {
      am: { title: "ድርብ የመንሸራተቻ ባቡር", desc: "ፀጥታ የሰፈነበት ከፍተኛ የመቀመጫ እንቅስቃሴን የሚሰጥ ቴክኖሎጂ።", metric: "የማይቋረጥ እንቅስቃሴ" },
      en: { title: "Quiet Double Track Sled", desc: "Smooth-guided double rail structure supporting up to 350 lbs with no sliding noise.", metric: "Continuous micro-rollers" }
    },
    "seat": {
      am: { title: "መካከለኛ የእርጥበት መቀመጫ", desc: "ለተሻለ ወገብ ምቾት የታሰበ የአልካንታራ መቀመጫ።", metric: "የአልካንታራ መቀመጫ" },
      en: { title: "Contoured Active Saddle", desc: "Ergonomically engineered padded saddle with clean sweatproof carbon outer trim wrapping.", metric: "Sweat-Resistant Alcantara" }
    }
  },
  "leg-press": {
    "deck": {
      am: { title: "ሉዓላዊ ፔዳል ሰሌዳ", desc: "በጣም ሰፊ እና ምቹ የሆነ የብረት መርገጫ ሰሌዳ።", metric: "24\" x 18\" ስፋት" },
      en: { title: "Oversized Slip-Proof Deck", desc: "Stitch-framed steel diamond plate surface supporting multi-stance foot placements.", metric: "24\" x 18\" Deck Width" }
    },
    "sled": {
      am: { title: "የመስመር ተሸካሚዎች", desc: "በ 45 ዲግሪ ምቹ አንግል ያለ ምንም ግጭት የሚንቀሳቀስ ማሽን።", metric: "45-ዲግሪ አንግል" },
      en: { title: "Rotary Bearings Sliders", desc: "Linear guide-rod sliding blocks reducing sliding friction under intense plates load.", metric: "45-Degree Angle Frame" }
    },
    "horns": {
      am: { title: "የክብደት ሰሌዳዎች ቀንድ", desc: "ከባድ ክብደቶችን በቀላሉ ለመሸከም የታሰቡ ጠንካራ ፒኖች።", metric: "800 ፓውንድ ከፍተኛ ክብደት" },
      en: { title: "Weight Loading Horns", desc: "Quad-placed solid stainless plate tubes with dual safety lock spring clips included.", metric: "800 lbs Max Load" }
    }
  }
};
