const SH_TREATMENTS = {
  'regenerative-laser': {
    id: 'regenerative-laser',
    cat: 'skin',
    badge: 'Regenerative Skin · FDA-Cleared',
    name: 'Moxi + BBL HEROic Cellular Laser',
    duration: '60 Minutes',
    downtime: '24–48 Hours Mild Glow',
    sessions: 'Series of 3 Recommended',
    price: '$650',
    image: 'images/spa-facial.webp',
    summary: 'Dual-wavelength non-ablative resurfacing paired with BroadBand Light to clear sun pigment, refine pores, and reactivate youthful collagen gene expression.',
    science: [
      'Clinically validated in Stanford dermatology studies, combining BBL HEROic pulsed phototherapy with 1927nm Moxi fractionated laser targets both superficial sun damage and deep dermal collagen simultaneously.',
      'Every session at Serene Haven concludes with chilled exosome-peptide recovery serum and 15 minutes of red LED photobiomodulation so you return to social commitments quickly.'
    ],
    steps: [
      '01 · VISIA 3D Spectral Skin Analysis mapping UV damage and dermal thickness',
      '02 · Medical-grade topical numbing & chilled cryo-air comfort system',
      '03 · Dual BBL HEROic + Moxi laser pass calibrated to your Fitzpatrick skin type',
      '04 · Post-laser botanical exosome infusion & 830nm LED calm therapy'
    ],
    care: [
      'Avoid direct sun exposure and retinoids for 5 days prior to appointment',
      'Apply mineral SPF 50+ daily and gentle barrier-repair ceramide balm',
      'Expect microscopic peppering (MENDs) that gently exfoliates within 4–5 days'
    ]
  },
  'precision-injectables': {
    id: 'precision-injectables',
    cat: 'injectables',
    badge: 'Precision Injectables · Natural Harmony',
    name: 'Micro-Dose Biostimulators & Facial Balancing',
    duration: '45 Minutes',
    downtime: 'Zero to Minimal',
    sessions: 'Annual Maintenance',
    price: '$890',
    image: 'images/spa-hero.webp',
    summary: 'Undetectable structural restoration using hyper-dilute collagen biostimulators and micro-droplet neuromodulators tailored to your natural bone structure.',
    science: [
      'Our aesthetic philosophy rejects overfilled trends. Using blunt micro-cannula techniques and real-time ultrasound vascular mapping, our board-certified injectors restore subtle cheek support, jawline definition, and dynamic expression.',
      'Biostimulatory protocols stimulate your own Type I and Type III collagen over 8–12 weeks for luminous, natural-looking longevity lasting up to 24 months.'
    ],
    steps: [
      '01 · Full-face dynamic motion & skeletal symmetry consultation',
      '02 · High-frequency ultrasound vascular safety mapping',
      '03 · Gentle micro-cannula placement with lidocaine comfort buffer',
      '04 · Arnica cryo-mask & 14-day complimentary refinement check'
    ],
    care: [
      'Pause fish oil, aspirin, and alcohol 48 hours prior to minimize bruising',
      'Remain upright for 4 hours and skip vigorous exercise for 24 hours',
      'Complimentary 2-week follow-up visit included with every injectable plan'
    ]
  },
  'nad-longevity-iv': {
    id: 'nad-longevity-iv',
    cat: 'longevity',
    badge: 'IV & Cellular Longevity · Physician-Formulated',
    name: 'NAD+ Cellular Restoration & Biomarker IV',
    duration: '90 Minutes',
    downtime: 'Zero Downtime',
    sessions: 'Monthly Protocol',
    price: '$480',
    image: 'images/spa-botanical.webp',
    summary: 'High-bioavailability intravenous NAD+, master antioxidant glutathione, and methylated B-complex engineered to elevate mitochondrial energy and cognitive clarity.',
    science: [
      'NAD+ (Nicotinamide Adenine Dinucleotide) is the essential coenzyme driving cellular ATP energy production and DNA repair, declining by up to 50% between ages 30 and 55.',
      'Administered in our serene zero-gravity lounge chairs overlooking botanical gardens, our slow-drip protocols are customized from your comprehensive 65-biomarker longevity blood panel.'
    ],
    steps: [
      '01 · Physician review of metabolic, hormone & oxidative stress biomarkers',
      '02 · Compounded sterile NAD+ 250mg–500mg + Glutathione push',
      '03 · Relaxing 90-minute infusion with Normatec lymphatic leg compression',
      '04 · Personalized peptide & micronutrient home protocol summary'
    ],
    care: [
      'Hydrate well and enjoy a light protein-rich meal 1 hour before arrival',
      'Drip rate is customized to your comfort for zero flushing sensation',
      'Pairs seamlessly with infrared sauna or red light therapy sessions'
    ]
  },
  'sculpt-contouring': {
    id: 'sculpt-contouring',
    cat: 'body',
    badge: 'Body Contouring · Non-Surgical',
    name: 'Sofwave Ultrasound Lift & RF Sculpting',
    duration: '60 Minutes',
    downtime: 'Zero Downtime',
    sessions: '1–2 Sessions Yearly',
    price: '$1,450',
    image: 'images/spa-hero.webp',
    summary: 'FDA-cleared synchronous ultrasound parallel beam therapy targeting mid-dermal elastin at 1.5mm to lift the brow, submental jawline, and neck without surgery.',
    science: [
      'Sofwave delivers precise thermal energy directly to the mid-dermis while integrated Sofcool epidermal cooling protects the skin surface—triggering immediate neocollagenesis without bruising or social downtime.',
      'Ideal for executives and travelers seeking crisp jawline refinement and neck tightening in a single lunchtime visit.'
    ],
    steps: [
      '01 · Anatomical vector mapping of brow, jawline, and neck zones',
      '02 · Topical anesthetic cream + cooling ultrasound gel application',
      '03 · Synchronous ultrasound pulse delivery with continuous skin cooling',
      '04 · Chilled peptide sheet mask & immediate return to normal schedule'
    ],
    care: [
      'Zero peeling or redness—makeup may be applied immediately afterward',
      'Progressive lifting unfolds between weeks 4 and 12 as new elastin matures',
      'Results last 12–18 months with annual single-session maintenance'
    ]
  }
};

const SH_SPECIALISTS = {
  'dr-lindholm': {
    id: 'dr-lindholm',
    name: 'Dr. Henrik Lindholm, MD',
    role: 'Medical Director · Longevity & Preventive Medicine',
    creds: 'Board-Certified Internal & Longevity Medicine',
    exp: '19 Years Clinical Experience',
    edu: 'Johns Hopkins University School of Medicine, MD',
    image: 'images/md-director.webp',
    quote: 'True aesthetic vitality radiates from cellular health—when metabolic balance, sleep, and skin biology align, results look effortlessly natural.',
    bio: [
      'Dr. Henrik Lindholm founded Serene Haven’s Medical Longevity division after 19 years in academic internal medicine and preventive cardiology. He oversees all diagnostic biomarker panels, NAD+ cellular therapies, and hormone optimization protocols.',
      'Known for unhurried 60-minute consultations, Dr. Lindholm bridges rigorous evidence-based diagnostics with restorative spa hospitality.'
    ],
    training: [
      'M.D., Johns Hopkins University School of Medicine',
      'Residency in Internal Medicine, Massachusetts General Hospital',
      'Fellowship, American Academy of Anti-Aging & Regenerative Medicine (A4M)',
      'Published author on NAD+ metabolism and vascular longevity'
    ],
    specialties: [
      '65-Biomarker Executive Longevity Panels',
      'Physician-Guided NAD+ & Peptide Therapy',
      'Bioidentical Hormone & Metabolic Optimization',
      'Ultrasound-Guided Regenerative Protocols'
    ]
  },
  'dr-sterling': {
    id: 'dr-sterling',
    name: 'Dr. Nadia Sterling, MD, FAAD',
    role: 'Chief Cosmetic Dermatologist & Laser Director',
    creds: 'Board-Certified Dermatologist (FAAD)',
    exp: '14 Years Clinical Experience',
    edu: 'Stanford University School of Medicine, MD',
    image: 'images/doc-female.webp',
    quote: 'Great dermatology never announces itself—people simply ask where you vacationed and why your skin looks so rested.',
    bio: [
      'Dr. Nadia Sterling is a board-certified dermatologist and national laser trainer specializing in combination Moxi/BBL phototherapy, non-surgical ultrasound lifting, and scar/pigment revision across all Fitzpatrick skin tones.',
      'She leads Serene Haven’s clinical safety board and personally designs every custom laser and exosome recovery protocol.'
    ],
    training: [
      'M.D., Stanford University School of Medicine',
      'Dermatology Residency, UCSF Medical Center',
      'ASDS Cosmetic Dermatologic Surgery Fellowship',
      'Fellow, American Academy of Dermatology (FAAD)'
    ],
    specialties: [
      'Moxi + BBL HEROic Cellular Laser Resurfacing',
      'Sofwave Non-Surgical Brow & Jawline Lifting',
      'Melasma & Complex Pigment Protocols',
      'Exosome & Biostimulatory Skin Banking'
    ]
  },
  'elena-vance': {
    id: 'elena-vance',
    name: 'Elena Vance, MSN, NP-C',
    role: 'Master Aesthetic Injector & Facial Balancing Lead',
    creds: 'Board-Certified Nurse Practitioner',
    exp: '11 Years Aesthetic Experience',
    edu: 'Columbia University School of Nursing, MSN',
    image: 'images/np-female.webp',
    quote: 'Precision facial balancing honors the unique expressions that make you unmistakably yourself.',
    bio: [
      'Elena Vance is celebrated for her light-handed micro-cannula artistry and deep anatomical mastery. Over 11 years and 9,000+ injectable treatments, she has refined conservative, structural techniques that restore youthful light reflection without stiffness.',
      'Patients travel nationally for her signature Full-Face Biostimulator Harmony plans and gentle lip hydration treatments.'
    ],
    training: [
      'M.S.N., Columbia University School of Nursing',
      'Certified Aesthetic Nurse Specialist (CANS)',
      'Advanced Facial Ultrasound Vascular Mapping Certification',
      'Master Trainer in Collagen Biostimulators'
    ],
    specialties: [
      'Micro-Dose Neuromodulators & Expression Preservation',
      'Hyper-Dilute Collagen Biostimulators',
      'Undetectable Lip & Perioral Hydration',
      'Full-Face Structural Balancing'
    ]
  }
};
