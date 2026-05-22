import React, { useState, useMemo } from "react";
import { Product } from "../types";
import { LOCALES, LOCALIZED_PRODUCTS, HOTSPOT_LOCALIZATION } from "../locales";
import {
  Settings,
  Sliders,
  Check,
  Compass,
  CheckCircle,
  Lightbulb,
  Bookmark,
  ShoppingCart,
  Sparkles,
  Info
} from "lucide-react";

interface ProductOrbit3DProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number, material: string, weight?: number) => void;
  onClose: () => void;
  lang: "am" | "en";
}

interface Hotspot {
  id: string;
  title: string;
  desc: string;
  metric?: string;
}

// Coordinate mapping of hotspot coordinates overlaying the physical product images
const REAL_IMAGE_HOTSPOT_POSITIONS: Record<string, Record<string, { top: string; left: string }>> = {
  "dumbbell-set": {
    grip: { top: "50%", left: "50%" },
    collars: { top: "45%", left: "70%" },
    plates: { top: "55%", left: "30%" }
  },
  "olympic-barbell": {
    shaft: { top: "50%", left: "50%" },
    sleeves: { top: "46%", left: "76%" },
    bumpers: { top: "54%", left: "24%" }
  },
  "smart-treadmill": {
    console: { top: "28%", left: "52%" },
    deck: { top: "66%", left: "48%" },
    motor: { top: "55%", left: "75%" }
  },
  "squat-rack": {
    chin: { top: "18%", left: "50%" },
    jcups: { top: "48%", left: "68%" },
    pillars: { top: "58%", left: "28%" }
  },
  "kinetic-bike": {
    fan: { top: "55%", left: "30%" },
    saddle: { top: "35%", left: "60%" },
    drive: { top: "70%", left: "56%" }
  },
  "military-bench": {
    wrap: { top: "42%", left: "50%" },
    teeth: { top: "60%", left: "45%" },
    transit: { top: "72%", left: "72%" }
  },
  "functional-cable-trainer": {
    cables: { top: "35%", left: "32%" },
    pulleys: { top: "18%", left: "50%" },
    frame: { top: "62%", left: "46%" }
  },
  "water-rower": {
    tank: { top: "38%", left: "33%" },
    track: { top: "58%", left: "62%" },
    seat: { top: "44%", left: "54%" }
  },
  "leg-press": {
    deck: { top: "35%", left: "54%" },
    sled: { top: "50%", left: "44%" },
    horns: { top: "66%", left: "66%" }
  }
};

export default function ProductOrbit3D({ product, onAddToCart, onClose, lang }: ProductOrbit3DProps) {
  const t = useMemo(() => LOCALES[lang], [lang]);
  const localizedProduct = useMemo(() => LOCALIZED_PRODUCTS[product.id]?.[lang] || product, [product, lang]);

  // Calibration States
  const [selectedMaterial, setSelectedMaterial] = useState<string>(product.customizationOptions.materials[0]);
  const [selectedWeight, setSelectedWeight] = useState<number | undefined>(
    product.customizationOptions.weightSteps ? product.customizationOptions.weightSteps[4] : undefined
  );
  const [knurling, setKnurling] = useState<"Fine" | "Medium" | "Pro">("Medium");
  const [orderAdded, setOrderAdded] = useState<boolean>(false);

  // Active highlighted hotspot spec state
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null);
  const [hoveredHotspotId, setHoveredHotspotId] = useState<string | null>(null);

  // Determine ambient background backlight highlight color based on materials choices
  const materialColorHex = useMemo(() => {
    const idx = product.customizationOptions.materials.indexOf(selectedMaterial);
    return product.customizationOptions.colors[idx] || "#dcfc2d";
  }, [selectedMaterial, product]);

  // Setup hotspots specifications data for current product
  const hotspots = useMemo<Hotspot[]>(() => {
    const defaultList: Record<string, Hotspot[]> = {
      "dumbbell-set": [
        {
          id: "grip",
          title: HOTSPOT_LOCALIZATION["dumbbell-set"]?.["grip"]?.[lang]?.title || "Laser-Knurled Grip Core",
          desc: HOTSPOT_LOCALIZATION["dumbbell-set"]?.["grip"]?.[lang]?.desc || "Aggressive diamond knurling precision cut resists moisture and slip fatigue during high weight reps.",
          metric: lang === "am" ? `${knurling === 'Fine' ? 'ቀጭን' : knurling === 'Medium' ? 'መካከለኛ' : 'ሙያዊ'} የሸካራነት ጥልቀት` : `${knurling} knurl depth`
        },
        {
          id: "collars",
          title: HOTSPOT_LOCALIZATION["dumbbell-set"]?.["collars"]?.[lang]?.title || "Twist-Lock Dial",
          desc: HOTSPOT_LOCALIZATION["dumbbell-set"]?.["collars"]?.[lang]?.desc || "Aerospace security mechanism locks customized steel plates together instantly for seamless training.",
          metric: HOTSPOT_LOCALIZATION["dumbbell-set"]?.["collars"]?.[lang]?.metric || "Secure safety lock"
        },
        {
          id: "plates",
          title: HOTSPOT_LOCALIZATION["dumbbell-set"]?.["plates"]?.[lang]?.title || "CNC Machined Steel Weight",
          desc: HOTSPOT_LOCALIZATION["dumbbell-set"]?.["plates"]?.[lang]?.desc || "Perfect solid plate weight distribution calibrated to ±0.5% industrial weight variance limits.",
          metric: lang === "am" ? `የተጫነ ክብደት፡ ${selectedWeight || 25} ፓውንድ` : `${selectedWeight || 25} lbs configuration`
        }
      ],
      "olympic-barbell": [
        {
          id: "shaft",
          title: HOTSPOT_LOCALIZATION["olympic-barbell"]?.["shaft"]?.[lang]?.title || "190K PSI Vault Shaft",
          desc: HOTSPOT_LOCALIZATION["olympic-barbell"]?.["shaft"]?.[lang]?.desc || "Proprietary alloy core provides immense kinetic spring action while preserving structural integrity.",
          metric: HOTSPOT_LOCALIZATION["olympic-barbell"]?.["shaft"]?.[lang]?.metric || "190,000 PSI rating"
        },
        {
          id: "sleeves",
          title: HOTSPOT_LOCALIZATION["olympic-barbell"]?.["sleeves"]?.[lang]?.title || "Anti-Friction Brass Bushings",
          desc: HOTSPOT_LOCALIZATION["olympic-barbell"]?.["sleeves"]?.[lang]?.desc || "Machine-cut bearing inserts enable smooth bumper rotation, fully dampening wrist rotation torque.",
          metric: HOTSPOT_LOCALIZATION["olympic-barbell"]?.["sleeves"]?.[lang]?.metric || "Frictionless sleeves"
        },
        {
          id: "bumpers",
          title: HOTSPOT_LOCALIZATION["olympic-barbell"]?.["bumpers"]?.[lang]?.title || "Acoustic Impact Rubber Bumpers",
          desc: HOTSPOT_LOCALIZATION["olympic-barbell"]?.["bumpers"]?.[lang]?.desc || "High-density vulcanized rubber safeguards standard gym floors and reduces drop noise pollution.",
          metric: HOTSPOT_LOCALIZATION["olympic-barbell"]?.["bumpers"]?.[lang]?.metric || "Shore A88 Hardness"
        }
      ],
      "smart-treadmill": [
        {
          id: "console",
          title: HOTSPOT_LOCALIZATION["smart-treadmill"]?.["console"]?.[lang]?.title || "Smart UHD Telemetry Console",
          desc: HOTSPOT_LOCALIZATION["smart-treadmill"]?.["console"]?.[lang]?.desc || "21.5-inch anti-glare touch dashboard delivers 120Hz live coaching telemetry and structural sync.",
          metric: HOTSPOT_LOCALIZATION["smart-treadmill"]?.["console"]?.[lang]?.metric || "21.5\" 120Hz display"
        },
        {
          id: "deck",
          title: HOTSPOT_LOCALIZATION["smart-treadmill"]?.["deck"]?.[lang]?.title || "Adaptive Hydraulic Shock Deck",
          desc: HOTSPOT_LOCALIZATION["smart-treadmill"]?.["deck"]?.[lang]?.desc || "Multi-point responsive fluid shock system protects knee ligaments under weight loads up to 380 lbs.",
          metric: HOTSPOT_LOCALIZATION["smart-treadmill"]?.["deck"]?.[lang]?.metric || "45% impact reduction"
        },
        {
          id: "motor",
          title: HOTSPOT_LOCALIZATION["smart-treadmill"]?.["motor"]?.[lang]?.title || "WhisperDrive Brushless Direct Motor",
          desc: HOTSPOT_LOCALIZATION["smart-treadmill"]?.["motor"]?.[lang]?.desc || "Heavy-duty 4.25 HP whisper motor maintains high-torque silent velocity with automated cooling.",
          metric: HOTSPOT_LOCALIZATION["smart-treadmill"]?.["motor"]?.[lang]?.metric || "4.25 HP continuous"
        }
      ],
      "squat-rack": [
        {
          id: "chin",
          title: HOTSPOT_LOCALIZATION["squat-rack"]?.["chin"]?.[lang]?.title || "Wide Ergonomic Multi-Grip Bar",
          desc: HOTSPOT_LOCALIZATION["squat-rack"]?.["chin"]?.[lang]?.desc || "Provides high-traction knurling angles, custom chin-up setups and heavy suspension setups.",
          metric: HOTSPOT_LOCALIZATION["squat-rack"]?.["chin"]?.[lang]?.metric || "Max load 650 lbs"
        },
        {
          id: "jcups",
          title: HOTSPOT_LOCALIZATION["squat-rack"]?.["jcups"]?.[lang]?.title || "Magnetic Lock Poly J-Cups",
          desc: HOTSPOT_LOCALIZATION["squat-rack"]?.["jcups"]?.[lang]?.desc || "Rubber-lined heavy protection brackets shield paint coat finishes and absorb metal bar clangs.",
          metric: HOTSPOT_LOCALIZATION["squat-rack"]?.["jcups"]?.[lang]?.metric || "Heavy urethane inserts"
        },
        {
          id: "pillars",
          title: HOTSPOT_LOCALIZATION["squat-rack"]?.["pillars"]?.[lang]?.title || "11-Gauge Structural Pillars",
          desc: HOTSPOT_LOCALIZATION["squat-rack"]?.["pillars"]?.[lang]?.desc || "3\" x 3\" heavy carbon steel tubes provide rigid heavy structural capacity during heavy loading.",
          metric: HOTSPOT_LOCALIZATION["squat-rack"]?.["pillars"]?.[lang]?.metric || "11-gauge 3x3 framing"
        }
      ],
      "kinetic-bike": [
        {
          id: "fan",
          title: HOTSPOT_LOCALIZATION["kinetic-bike"]?.["fan"]?.[lang]?.title || "Alloy Wind Propeller Fan",
          desc: HOTSPOT_LOCALIZATION["kinetic-bike"]?.["fan"]?.[lang]?.desc || "27-inch super alloy fan rotor generates exponential air resistance matching your leg speed input.",
          metric: HOTSPOT_LOCALIZATION["kinetic-bike"]?.["fan"]?.[lang]?.metric || "27\" Super alloy fan"
        },
        {
          id: "saddle",
          title: HOTSPOT_LOCALIZATION["kinetic-bike"]?.["saddle"]?.[lang]?.title || "Ergonomic Alcantara Saddle",
          desc: HOTSPOT_LOCALIZATION["kinetic-bike"]?.["saddle"]?.[lang]?.desc || "Comfort molded memory seat equipped with 4-way steel micro-adjustment pins and rail sliders.",
          metric: HOTSPOT_LOCALIZATION["kinetic-bike"]?.["saddle"]?.[lang]?.metric || "Ergogrip Alcantara"
        },
        {
          id: "drive",
          title: HOTSPOT_LOCALIZATION["kinetic-bike"]?.["drive"]?.[lang]?.title || "Gate Carbon Silent Belt",
          desc: HOTSPOT_LOCALIZATION["kinetic-bike"]?.["drive"]?.[lang]?.desc || "Dual stage silent belt transmission eliminates maintenance cleaning and grease stains completely.",
          metric: HOTSPOT_LOCALIZATION["kinetic-bike"]?.["drive"]?.[lang]?.metric || "Silent CAD belt drive"
        }
      ],
      "military-bench": [
        {
          id: "wrap",
          title: HOTSPOT_LOCALIZATION["military-bench"]?.["wrap"]?.[lang]?.title || "Carbon-Shield Sweatproof Upholstery",
          desc: HOTSPOT_LOCALIZATION["military-bench"]?.["wrap"]?.[lang]?.desc || "Heavy friction stitched vinyl wrap resists corrosive sweat and features advanced grip textures.",
          metric: HOTSPOT_LOCALIZATION["military-bench"]?.["wrap"]?.[lang]?.metric || "Sweatproof composite"
        },
        {
          id: "teeth",
          title: HOTSPOT_LOCALIZATION["military-bench"]?.["teeth"]?.[lang]?.title || "Hardened Incline Angle Sliders",
          desc: HOTSPOT_LOCALIZATION["military-bench"]?.["teeth"]?.[lang]?.desc || "9 spine angles and 3 ergonomic seat lifts secure quickly with absolute confidence locking pins.",
          metric: HOTSPOT_LOCALIZATION["military-bench"]?.["teeth"]?.[lang]?.metric || "9-Back incline teeth"
        },
        {
          id: "transit",
          title: HOTSPOT_LOCALIZATION["military-bench"]?.["transit"]?.[lang]?.title || "Precision Polyurethanes Wheels",
          desc: HOTSPOT_LOCALIZATION["military-bench"]?.["transit"]?.[lang]?.desc || "Mounted heavy-duty roller wheels enable quick roll rearrangement of the gym space.",
          metric: HOTSPOT_LOCALIZATION["military-bench"]?.["transit"]?.[lang]?.metric || "Rolling caster set"
        }
      ],
      "functional-cable-trainer": [
        {
          id: "cables",
          title: lang === "am" ? "የአቪዬሽን ጥራት ድርብ ኬብሎች" : "Aviation Dual Cables",
          desc: lang === "am" ? "እስከ 2000 ፓውንድ የሚቋቋሙ ገመዶች ለረጅም ጊዜ አገልግሎት የተሰሩ ናቸው።" : "Military-grade dual tension steel cables tested up to 2000 lbs resistance thresholds.",
          metric: "2000 lbs Max limit"
        },
        {
          id: "pulleys",
          title: lang === "am" ? "የሚሽከረከሩ ፑሊዎች" : "180° Swivel High Pulleys",
          desc: lang === "am" ? "በእጅግ ጥራት የተሰሩ ፊበርግላስ የፑሊ ጎማዎች።" : "Ultra-glide fiber-reinforced pulleys with seamless precision radial movement.",
          metric: "Fiberglass glide wheel"
        },
        {
          id: "frame",
          title: lang === "am" ? "የጠንካራ ብረት ግንብ" : "Thick-Gauge Steel Tower",
          desc: lang === "am" ? "ከባድ የካርቦን ብረት ማዕቀፎች የዳበረ ጥንካሬ ይሰጣሉ።" : "Industrial carbon steel frame structures built securely to eliminate wobbles under heavy weights.",
          metric: "Double Powder Coat"
        }
      ],
      "water-rower": [
        {
          id: "tank",
          title: lang === "am" ? "ስማርት የውሃ መያዣ ታንክ" : "Fluid Hydro resistance Tank",
          desc: lang === "am" ? "በውሃ እገዛ የተፈጥሮ የቀዘፋ ልምምድ የሚሰጥ ስማርት ታንክ።" : "Triple-bladed polycarbonate active water rotor chamber supplying beautiful water sounds.",
          metric: "Rotor-Blade Drive"
        },
        {
          id: "track",
          title: lang === "am" ? "ድርብ የመንሸራተቻ ባቡር" : "Quiet Double Track Sled",
          desc: lang === "am" ? "ፀጥታ የሰፈነበት ከፍተኛ የመቀመጫ እንቅስቃሴን የሚሰጥ ቴክኖሎጂ።" : "Smooth-guided double rail structure supporting up to 350 lbs with no sliding noise.",
          metric: "Continuous micro-rollers"
        },
        {
          id: "seat",
          title: lang === "am" ? "መካከለኛ የእርጥበት መቀመጫ" : "Contoured Active Saddle",
          desc: lang === "am" ? "ለተሻለ ወገብ ምቾት የታሰበ የአልካንታራ መቀመጫ።" : "Ergonomically engineered padded saddle with clean sweatproof carbon outer trim wrapping.",
          metric: "Sweat-Resistant Alcantara"
        }
      ],
      "leg-press": [
        {
          id: "deck",
          title: lang === "am" ? "ሉዓላዊ ፔዳል ሰሌዳ" : "Oversized Slip-Proof Deck",
          desc: lang === "am" ? "በጣም ሰፊ እና ምቹ የሆነ የብረት መርገጫ ሰሌዳ።" : "Stitch-framed steel diamond plate surface supporting multi-stance foot placements.",
          metric: "24\" x 18\" Deck Width"
        },
        {
          id: "sled",
          title: lang === "am" ? "የመስመር ተሸካሚዎች" : "Rotary Bearings Sliders",
          desc: lang === "am" ? "በ 45 ዲግሪ ምቹ አንግል ያለ ምንም ግጭት የሚንቀሳቀስ ማሽን።" : "Linear guide-rod sliding blocks reducing sliding friction under intense plates load.",
          metric: "45-Degree Angle Frame"
        },
        {
          id: "horns",
          title: lang === "am" ? "የክብደት ሰሌዳዎች ቀንድ" : "Weight Loading Horns",
          desc: lang === "am" ? "ከባድ ክብደቶችን በቀላሉ ለመሸከም የታሰቡ ጠንካራ ፒኖች።" : "Quad-placed solid stainless plate tubes with dual safety lock spring clips included.",
          metric: "800 lbs Max Load"
        }
      ]
    };
    return defaultList[product.id] || [];
  }, [product.id, knurling, selectedWeight, lang]);

  const activeHotspot = useMemo(() => {
    return hotspots.find((h) => h.id === activeHotspotId);
  }, [hotspots, activeHotspotId]);

  const handleHotspotClick = (hs: Hotspot) => {
    setActiveHotspotId(hs.id);
  };

  const handleAddToCartClick = () => {
    onAddToCart(product, 1, selectedMaterial, selectedWeight);
    setOrderAdded(true);
    setTimeout(() => setOrderAdded(false), 2000);
  };

  return (
    <div id="product_orbit_modal" className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 backdrop-blur-md p-4 animate-fade-in select-none">
      <div className="bg-neutral-950 border border-white/10 max-w-5xl w-full overflow-hidden shadow-2xl relative grid grid-cols-1 lg:grid-cols-12 min-h-[580px] lg:h-[660px]">
        
        {/* Render High contrast Product picture & schematics HUD (7 Cols) */}
        <div className="lg:col-span-7 relative h-[380px] lg:h-full bg-black/60 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10">
          
          {/* HUD Top panel indicators */}
          <div className="absolute top-4 left-4 right-4 z-10 flex justify-between items-center pointer-events-none">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-2 w-2 rounded-full bg-[#dcfc2d] animate-pulse" />
              <span className="px-2.5 py-1 bg-black/95 text-[9px] font-mono font-bold text-white tracking-[0.15em] uppercase border border-white/10">
                {lang === "am" ? "የስቱዲዮ እይታ" : "STUDIO CALIBRATION"}
              </span>
            </div>

            {/* Config metrics */}
            <div className="hidden sm:flex flex-col text-right font-mono text-[8.5px] text-white/50 tracking-wide">
              <span>COATING Finish: {selectedMaterial}</span>
              {selectedWeight && <span>SELECT WEIGHT: {selectedWeight} LBS</span>}
              <span>CALIBRATION: {lang === "am" ? "የጸደቀ" : "APPROVED"}</span>
            </div>
          </div>

          {/* Clean Real Physical Image backdrop studio with dynamic backlight */}
          <div className="w-full flex-grow relative flex items-center justify-center bg-[#07080a] p-8 overflow-hidden">
            {/* Dynamic Radial highlight representing paint/coating selection */}
            <div 
              className="absolute inset-x-0 inset-y-0 opacity-[0.16] transition-all duration-700 pointer-events-none filter blur-3xl rounded-full"
              style={{
                background: `radial-gradient(circle, ${materialColorHex} 0%, transparent 68%)`
              }}
            />
            
            {/* Grid aesthetic */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:16px_16px]" />
            
            {/* Real Product Picture */}
            <img
              src={product.imageUrl}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="max-h-[82%] max-w-[82%] object-contain relative z-10 transition-transform duration-500 filter drop-shadow-[0_18px_40px_rgba(0,0,0,0.92)]"
              style={{
                transform: hoveredHotspotId || activeHotspotId ? "scale(1.04)" : "scale(1)"
              }}
            />

            {/* Absolute positioning of physical interactive Spot-markers */}
            {hotspots.map((hs) => {
              const pos = REAL_IMAGE_HOTSPOT_POSITIONS[product.id]?.[hs.id] || { top: "50%", left: "55%" };
              const isActive = activeHotspotId === hs.id;
              const isHovered = hoveredHotspotId === hs.id;

              return (
                <button
                  id={`hotspot_marker_${hs.id}`}
                  key={hs.id}
                  onClick={() => handleHotspotClick(hs)}
                  onMouseEnter={() => setHoveredHotspotId(hs.id)}
                  onMouseLeave={() => setHoveredHotspotId(null)}
                  className="absolute z-20 transition-transform duration-300 active:scale-95 cursor-pointer"
                  style={{
                    top: pos.top,
                    left: pos.left,
                    transform: "translate(-50%, -50%)"
                  }}
                >
                  {/* Outer animated halo indicator */}
                  <span 
                    className={`absolute rounded-full border transition-all duration-300 ${
                      isActive || isHovered
                        ? "h-9 w-9 -top-3 -left-3 border-[#dcfc2d] bg-[#dcfc2d]/10 animate-ping"
                        : "h-7 w-7 -top-2 -left-2 border-[#dcfc2d]/20 scale-100"
                    }`}
                  />
                  
                  {/* Outer thin ring */}
                  <span className={`absolute h-5 w-5 -top-1 -left-1 rounded-full border border-dashed transition-all duration-300 ${
                    isActive || isHovered ? "border-[#dcfc2d] rotate-45" : "border-white/10"
                  }`} />

                  {/* Core solid hotspot dot handle */}
                  <span className={`h-3 w-3 rounded-full border block relative z-10 transition-all duration-300 ${
                    isActive || isHovered
                      ? "bg-white border-[#dcfc2d] scale-125 shadow-[0_0_12px_#dcfc2d]"
                      : "bg-[#dcfc2d] border-neutral-900 scale-100"
                  }`} />

                  {/* Hover tooltip label */}
                  <span className={`absolute top-5 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-black border border-white/20 text-[8px] font-mono tracking-wider text-[#dcfc2d] whitespace-nowrap transition-opacity pointer-events-none select-none duration-300 ${
                    isHovered ? "opacity-100" : "opacity-0"
                  }`}>
                    {hs.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Blueprint instructions HUD toolbar base */}
          <div className="p-4 bg-neutral-950 border-t border-white/10 flex items-center justify-between text-white/50 z-10">
            <div className="flex items-center gap-1.5 text-[9px] font-mono tracking-wider uppercase">
              <Sparkles size={11} className="text-[#dcfc2d]" />
              {lang === "am" ? "መስተጋብራዊ የስዕል ነጥቦች በምስሉ ላይ" : "Interactive Spot-Markers Overlaid"}
            </div>
            
            <div className="flex gap-2.5">
              {hotspots.map((hs) => (
                <button
                  id={`hs_tab_${hs.id}`}
                  key={hs.id}
                  onClick={() => handleHotspotClick(hs)}
                  className={`px-2 py-1 font-mono text-[8.5px] border uppercase transition ${
                    activeHotspotId === hs.id
                      ? "bg-[#dcfc2d] text-black border-[#dcfc2d] font-bold"
                      : "bg-neutral-900 text-white/60 border-white/5 hover:bg-neutral-800"
                  }`}
                >
                  {hs.id}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic configurations specs sidebar (5 Cols) */}
        <div className="lg:col-span-5 p-5 md:p-8 flex flex-col justify-between bg-[#0a0a0a] overflow-y-auto">
          <div>
            
            {/* Header Product description */}
            <div className="flex justify-between items-start mb-4 border-b border-white/5 pb-4">
              <div>
                <span className="font-mono text-[9px] text-[#dcfc2d] font-bold uppercase tracking-[0.2em] bg-[#dcfc2d]/10 px-2 py-0.5 border border-[#dcfc2d]/20">
                  {localizedProduct.categoryName} {lang === "am" ? "ምድብ" : "Series"}
                </span>
                <h3 className="font-display font-black tracking-tighter italic uppercase text-white text-xl md:text-2xl mt-3">
                  {localizedProduct.name}
                </h3>
              </div>
              
              <button
                id="close_orbit_modal"
                onClick={onClose}
                className="h-10 w-10 bg-neutral-900 border border-white/10 text-white/50 hover:text-white hover:bg-neutral-800 transition flex items-center justify-center font-bold text-xs cursor-pointer"
                title={lang === "am" ? "ዝጋ" : "Close Studio"}
              >
                ✕
              </button>
            </div>

            <p className="font-sans text-xs text-white/60 leading-relaxed mb-6 font-light">
              {localizedProduct.description}
            </p>

            {/* KEY TECHNICAL SPECS BLOCK TARGET OVERVIEW */}
            <div className="mb-6">
              <span className="block text-[10px] text-white/45 tracking-widest uppercase font-mono mb-2.5 flex items-center gap-1">
                <Compass size={12} className="text-[#dcfc2d]" /> {t.orbitSpecsTitle}
              </span>
              <div className="grid grid-cols-2 gap-2">
                {localizedProduct.specifications.slice(0, 4).map((spec, i) => (
                  <div key={i} className="bg-neutral-950 p-2.5 border border-white/5 flex items-start gap-1.5">
                    <CheckCircle size={11} className="text-[#dcfc2d] shrink-0 mt-0.5" />
                    <span className="font-mono text-[10px] text-white/80 leading-tight">{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* DYNAMIC SHOWN CONTENT ACCORDING TO USER'S INTERACTION SELECTION */}
            {activeHotspot ? (
              <div className="mb-6 p-4 bg-[#dcfc2d]/5 border border-[#dcfc2d]/20 animate-fade-in relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-[#dcfc2d]/5 rounded-full blur-xl pointer-events-none" />
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-mono text-[8px] tracking-[0.2em] font-black text-[#dcfc2d] uppercase">
                    {lang === "am" ? "ንቁ እይታ ፈትሽ" : "ACTIVE INSPECT VIEW"}
                  </span>
                  <button
                    id="clear_active_hotspot"
                    onClick={() => {
                      setActiveHotspotId(null);
                    }}
                    className="font-mono text-[9px] text-[#dcfc2d] hover:underline cursor-pointer"
                  >
                    {lang === "am" ? "እይታን መልስ" : "RESET INSPECTOR"}
                  </button>
                </div>
                <h4 className="font-sans font-bold text-white text-xs uppercase flex items-center gap-1">
                  <Lightbulb size={12} className="text-[#dcfc2d]" /> {activeHotspot.title}
                </h4>
                <p className="font-sans text-[11px] text-white/70 leading-relaxed mt-1.5">
                  {activeHotspot.desc}
                </p>
                <div className="mt-3 pt-2.5 border-t border-white/5 flex justify-between items-center text-[10px] font-mono">
                  <span className="text-white/40">{lang === "am" ? "የተስተካከለ ዋጋ" : "Calibrated value:"}</span>
                  <span className="text-[#dcfc2d] font-bold">{activeHotspot.metric}</span>
                </div>
              </div>
            ) : (
              <div className="mb-6 p-4 bg-neutral-950 border border-white/5 text-center text-white/40 font-sans text-[11px] leading-relaxed flex flex-col items-center py-7">
                <Bookmark size={15} className="text-white/30 mb-2" />
                <span className="block font-medium mb-1 text-white/60">{lang === "am" ? "መስተጋብራዊ የንድፍ ነጥቦች (Hotspots)" : "Interactive CAD Hotspots"}</span>
                {t.orbitSpecPointsIndicator}
              </div>
            )}

            {/* WORKSPACE PRODUCT CONFIGURATION MATRICES */}
            <div className="space-y-4 border-t border-white/5 pt-5">
              
              {/* Materials customization finish */}
              <div>
                <span className="block text-[9px] text-white/45 tracking-widest uppercase font-mono mb-2 flex items-center gap-1">
                  <Settings size={12} className="text-[#dcfc2d]" /> {t.orbitMaterialTitle}
                </span>
                <div className="grid grid-cols-1 gap-1">
                  {product.customizationOptions.materials.map((mat, idx) => {
                    const colorVal = product.customizationOptions.colors[idx] || "#A4B0BE";
                    const isSelected = selectedMaterial === mat;
                    const displayMatName = localizedProduct.materials?.[idx] || mat;

                    return (
                      <button
                        id={`material_btn_${idx}`}
                        key={mat}
                        onClick={() => setSelectedMaterial(mat)}
                        className={`p-2.5 border text-left flex items-center justify-between transition-all duration-300 cursor-pointer ${
                          isSelected
                            ? "bg-[#dcfc2d]/5 border-[#dcfc2d] text-[#dcfc2d]"
                            : "bg-neutral-900 border-white/5 hover:bg-neutral-800 text-white/70"
                        }`}
                      >
                        <span className="flex items-center gap-2 font-sans text-xs">
                          <span
                            style={{ backgroundColor: colorVal }}
                            className="h-2.5 w-2.5 rounded-full"
                          />
                          {displayMatName}
                        </span>
                        {isSelected && <span className="text-[10px] font-mono font-bold text-[#dcfc2d]">{lang === "am" ? "የተመረጠ" : "SELECTED"}</span>}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Weight selection factors if included */}
              {product.customizationOptions.weightSteps && (
                <div>
                  <span className="block text-[9px] text-white/45 tracking-widest uppercase font-mono mb-2 flex items-center gap-1">
                    <Sliders size={12} className="text-[#dcfc2d]" /> {t.orbitWeightTitle}
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {product.customizationOptions.weightSteps.map((w) => {
                      const isWeightSelected = selectedWeight === w;
                      return (
                        <button
                          id={`weight_btn_${w}`}
                          key={w}
                          onClick={() => setSelectedWeight(w)}
                          className={`h-7 w-12 text-center font-mono text-[10px] font-bold border transition-all cursor-pointer ${
                            isWeightSelected
                              ? "bg-white text-black border-white"
                              : "bg-neutral-900 text-white/60 border-white/5 hover:bg-neutral-800"
                          }`}
                        >
                          {w}{lang === "am" ? "ፓውንድ" : "LB"}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Grip laser adjustments only for core strength sets */}
              {(product.id === "dumbbell-set" || product.id === "olympic-barbell") && (
                <div>
                  <span className="block text-[9px] text-white/45 tracking-widest uppercase font-mono mb-2">
                    {t.orbitKnurlingTitle}
                  </span>
                  <div className="grid grid-cols-3 gap-1">
                    {(["Fine", "Medium", "Pro"] as const).map((knurlItem) => {
                      const displayKnurl = lang === "am" ? knurlItem === "Fine" ? "ረጋ ያለ" : knurlItem === "Medium" ? "መካከለኛ" : "ፕሮፌሽናል" : knurlItem;
                      return (
                        <button
                          id={`knurl_btn_${knurlItem}`}
                          key={knurlItem}
                          onClick={() => setKnurling(knurlItem)}
                          className={`py-1.5 text-center font-mono text-[10px] border cursor-pointer ${
                            knurling === knurlItem
                              ? "bg-[#dcfc2d]/10 border-[#dcfc2d] text-[#dcfc2d] font-bold"
                              : "bg-neutral-900 text-white/40 border-white/5 hover:bg-neutral-800"
                          }`}
                        >
                          {displayKnurl} {lang === "am" ? "ጥልቀት" : "Depth"}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Action configurations checkout area footer */}
          <div className="border-t border-white/10 pt-5 mt-6">
            <div className="flex justify-between items-baseline mb-4 flex-col gap-1">
              <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest">
                {lang === "am" ? "የውቅር/መስተካከያ አጠቃላይ ሁኔታ" : "Configuration Status:"}
              </span>
              <span className="font-mono font-black text-[#dcfc2d] text-xs uppercase tracking-wider">
                {lang === "am" ? "የላቀ የንድፍ ዝርዝር // ለመገጣጠም የተረጋገጠ" : "Elite Architectural Spec // Approved for Assembly"}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2">
              <button
                id="orbit_add_to_cart_btn"
                onClick={handleAddToCartClick}
                className={`w-full py-3.5 font-sans text-xs font-black uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                  orderAdded
                    ? "bg-emerald-500 text-white"
                    : "bg-[#dcfc2d] text-black hover:bg-[#dcfc2d]/90 shadow-[0_4px_15px_rgba(220,252,45,0.25)] active:scale-95"
                }`}
              >
                {orderAdded ? (
                  <>
                    <Check className="stroke-[2.5]" size={15} /> {t.orbitSpecsAddedAlert}
                  </>
                ) : (
                  <>
                    <ShoppingCart size={15} /> {lang === "am" ? "የተስተካከለውን ውቅር ወደ ፉርጎ አስገባ" : "Add Configured Spec to Workspace Cart"}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
