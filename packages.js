/**
 * ============================================================================
 * CHAMINDA DRIVING SCHOOL (චාමින්ද රියදුරු පාසල) – CENTRAL DATA & CONFIG
 * ============================================================================
 * Edit all business contact details, external form service endpoints, and
 * the 7 training packages right here in this single file.
 * ============================================================================
 */

window.SCHOOL_CONFIG = {
  businessName: {
    si: "චාමින්ද රියදුරු පාසල",
    en: "Chaminda Driving School",
    ta: "சாமிந்த சாரதிப் பாடசாலை"
  },
  location: {
    si: "පොළොන්නරුව, ශ්‍රී ලංකාව",
    en: "Polonnaruwa, Sri Lanka",
    ta: "பொலன்னறுவை, இலங்கை"
  },

  // Official Telephone & WhatsApp Number
  phone: "+94 76 896 4147",
  whatsappNumber: "94768964147",

  // Official Student Registration Google Form
  registrationFormUrl: "https://forms.gle/E9Xwk6su23GhfZMj8",

  // Free Form Backend Endpoints (e.g., Formspree https://formspree.io/f/YOUR_ID)
  // Leave as "" until configured; the site will transparently inform users
  // and provide direct WhatsApp enquiry fallback instead of pretending data was saved.
  formEndpoints: {
    contactEnquiry: "",
    // IMPORTANT: Must point to a secure, access-controlled external service
    // (never commit uploaded identity documents to GitHub).
    documentSubmission: ""
  }
};

/**
 * SEVEN OFFICIAL TRAINING PACKAGES
 * Structured from the official Chaminda Driving School package & rate card.
 */
window.TRAINING_PACKAGES = [
  {
    id: "pkg-01",
    featured: true,
    vehicleType: "combo-van-threewheeler-motorcycle",
    name: {
      si: "01. විශේෂ Combo පැකේජය",
      en: "01. Special Combo Package",
      ta: "01. சிறப்பு கூட்டுத் தொகுப்பு (Combo)"
    },
    category: {
      si: "වෑන් + ත්‍රිරෝද රථ + යතුරුපැදි",
      en: "Van + Three-Wheeler + Motorcycle",
      ta: "வேன் + முச்சக்கர வண்டி + மோட்டார் சைக்கிள்"
    },
    description: {
      si: "වෑන් රථ, ත්‍රිරෝද රථ සහ යතුරුපැදි යන වාහන කාණ්ඩ තුනම එකම පැකේජයකින් ආවරණය වන අපගේ විශේෂ සංයුක්ත පැකේජයයි. ඔබගේ අවශ්‍යතාවය අනුව පුහුණුව සහිතව හෝ රහිතව තෝරාගත හැක.",
      en: "Our complete three-category combo package covering Van, Three-Wheeler, and Motorcycle licences together. Available both with practical driving training or without training.",
      ta: "வேன், முச்சக்கர வண்டி மற்றும் மோட்டார் சைக்கிள் ஆகிய மூன்று வாகனப் பிரிவுகளையும் உள்ளடக்கிய சிறப்பு கூட்டுத் தொகுப்பு. பயிற்சியுடன் அல்லது பயிற்சியின்றித் தேர்ந்தெடுக்கலாம்."
    },
    prices: [
      {
        label: { si: "පුහුණුව සහිතව", en: "With Training", ta: "பயிற்சியுடன்" },
        amount: "Rs. 32,500/-"
      },
      {
        label: { si: "පුහුණුව රහිතව", en: "Without Training", ta: "பயிற்சியின்றி" },
        amount: "Rs. 22,000/-"
      }
    ],
    badge: {
      si: "විශේෂ Combo",
      en: "Special Combo",
      ta: "சிறப்பு கூட்டு"
    },
    services: {
      si: [
        "වෑන් + ත්‍රිරෝද රථ + යතුරුපැදි කාණ්ඩ තුනම ඇතුළත් වේ",
        "පුහුණුව සහිත හෝ පුහුණුව රහිත විකල්ප දෙකම ලබා ගත හැක",
        "රියදුරු බලපත්‍ර අයදුම්පත් ක්‍රියාවලිය සඳහා මඟපෙන්වීම"
      ],
      en: [
        "Includes all three vehicle classes: Van, Three-Wheeler & Motorcycle",
        "Available with training or without training options",
        "Driving licence application process guidance included"
      ],
      ta: [
        "வேன் + முச்சக்கர வண்டி + மோட்டார் சைக்கிள் மூன்று பிரிவுகளும் அடங்கும்",
        "பயிற்சியுடன் மற்றும் பயிற்சியின்றி என இரு விருப்பங்களும் உள்ளன",
        "சாரதி அனுமதிப்பத்திர விண்ணப்ப செயல்முறை வழிகாட்டல்"
      ]
    }
  },
  {
    id: "pkg-02",
    featured: false,
    vehicleType: "threewheeler-motorcycle",
    name: {
      si: "02. ත්‍රිරෝද රථ සහ යතුරුපැදි",
      en: "02. Three-Wheeler & Motorcycle",
      ta: "02. முச்சக்கர வண்டி & மோட்டார் சைக்கிள்"
    },
    category: {
      si: "ත්‍රිරෝද රථ + යතුරුපැදි",
      en: "Three-Wheeler + Motorcycle",
      ta: "முச்சக்கர வண்டி + மோட்டார் சைக்கிள்"
    },
    description: {
      si: "ත්‍රිරෝද රථ සහ යතුරුපැදි රියදුරු බලපත්‍ර කාණ්ඩ දෙක සඳහා පුහුණුව රහිතව ලබා දෙන විශේෂ පැකේජයයි.",
      en: "Dual-category package covering Three-Wheeler and Motorcycle licence categories, offered without practical training.",
      ta: "முச்சக்கர வண்டி மற்றும் மோட்டார் சைக்கிள் சாரதி அனுமதிப்பத்திரப் பிரிவுகளுக்காகப் பயிற்சியின்றி வழங்கப்படும் தொகுப்பு."
    },
    prices: [
      {
        label: { si: "පුහුණුව රහිතව", en: "Without Training", ta: "பயிற்சியின்றி" },
        amount: "Rs. 18,500/-"
      }
    ],
    badge: {
      si: "පුහුණුව රහිතව",
      en: "Without Training",
      ta: "பயிற்சியின்றி"
    },
    services: {
      si: [
        "ත්‍රිරෝද රථ සහ යතුරුපැදි බලපත්‍ර කාණ්ඩ දෙකම ඇතුළත් වේ",
        "පුහුණුව රහිත (Without Training) පැකේජයකි",
        "රියදුරු බලපත්‍ර අයදුම් කිරීමේදී අවශ්‍ය මඟපෙන්වීම"
      ],
      en: [
        "Covers both Three-Wheeler and Motorcycle licence classes",
        "Offered as a Without Training package",
        "Guidance for driving licence application procedures"
      ],
      ta: [
        "முச்சக்கர வண்டி மற்றும் மோட்டார் சைக்கிள் உரிமப் பிரிவுகள் அடங்கும்",
        "பயிற்சியின்றி (Without Training) வழங்கப்படும் தொகுப்பு",
        "சாரதி அனுமதிப்பத்திர விண்ணப்ப வழிகாட்டல்"
      ]
    }
  },
  {
    id: "pkg-03",
    featured: false,
    vehicleType: "threewheeler-van",
    name: {
      si: "03. ත්‍රිරෝද රථ සහ වෑන්",
      en: "03. Three-Wheeler & Van",
      ta: "03. முச்சக்கர வண்டி & வேன்"
    },
    category: {
      si: "ත්‍රිරෝද රථ + වෑන් රථ",
      en: "Three-Wheeler + Van",
      ta: "முச்சக்கர வண்டி + வேன்"
    },
    description: {
      si: "ත්‍රිරෝද රථ සහ වෑන් රථ කාණ්ඩ දෙක සඳහා පුහුණුව සහිතව හෝ පුහුණුව රහිතව තෝරාගත හැකි ඒකාබද්ධ පැකේජයයි.",
      en: "Combined Three-Wheeler and Van package available with practical driving training or without training based on your experience.",
      ta: "முச்சக்கர வண்டி மற்றும் வேன் ஆகிய இரு பிரிவுகளுக்கும் பயிற்சியுடன் அல்லது பயிற்சியின்றித் தேர்ந்தெடுக்கக்கூடிய இணைந்த தொகுப்பு."
    },
    prices: [
      {
        label: { si: "පුහුණුව සහිතව", en: "With Training", ta: "பயிற்சியுடன்" },
        amount: "Rs. 28,000/-"
      },
      {
        label: { si: "පුහුණුව රහිතව", en: "Without Training", ta: "பயிற்சியின்றி" },
        amount: "Rs. 17,500/-"
      }
    ],
    badge: {
      si: "පැකේජය 03",
      en: "Package 03",
      ta: "தொகுப்பு 03"
    },
    services: {
      si: [
        "ත්‍රිරෝද රථ සහ වෑන් රථ බලපත්‍ර කාණ්ඩ දෙකම ඇතුළත් වේ",
        "පුහුණුව සහිත (Rs. 28,000/-) හෝ රහිත (Rs. 17,500/-) තෝරාගත හැක",
        "බලපත්‍ර අයදුම්පත් සහ පරීක්ෂණ මඟපෙන්වීම"
      ],
      en: [
        "Includes both Three-Wheeler and Van licence categories",
        "Choice of With Training (Rs. 28,000/-) or Without Training (Rs. 17,500/-)",
        "Licence documentation and trial guidance"
      ],
      ta: [
        "முச்சக்கர வண்டி மற்றும் வேன் உரிமப் பிரிவுகள் அடங்கும்",
        "பயிற்சியுடன் (Rs. 28,000/-) அல்லது பயிற்சியின்றி (Rs. 17,500/-) தேர்வு செய்யலாம்",
        "உரிம ஆவண மற்றும் சோதனை வழிகாட்டல்"
      ]
    }
  },
  {
    id: "pkg-04",
    featured: false,
    vehicleType: "motorcycle-van",
    name: {
      si: "04. යතුරුපැදි සහ වෑන්",
      en: "04. Motorcycle & Van",
      ta: "04. மோட்டார் சைக்கிள் & வேன்"
    },
    category: {
      si: "යතුරුපැදි + වෑන් රථ",
      en: "Motorcycle + Van",
      ta: "மோட்டார் சைக்கிள் + வேன்"
    },
    description: {
      si: "යතුරුපැදි සහ වෑන් රථ යන කාණ්ඩ දෙකම එකට ලබාගැනීමට අපේක්ෂා කරන සිසුන් සඳහා පුහුණුව සහිතව හෝ රහිතව සකසා ඇති පැකේජයයි.",
      en: "Ideal for learners seeking both Motorcycle and Van categories together, offered with full practical training or without training.",
      ta: "மோட்டார் சைக்கிள் மற்றும் வேன் ஆகிய இரு பிரிவுகளையும் ஒன்றாகப் பெற விரும்புவோருக்குப் பயிற்சியுடன் அல்லது பயிற்சியின்றி வழங்கப்படும் தொகுப்பு."
    },
    prices: [
      {
        label: { si: "පුහුණුව සහිතව", en: "With Training", ta: "பயிற்சியுடன்" },
        amount: "Rs. 30,000/-"
      },
      {
        label: { si: "පුහුණුව රහිතව", en: "Without Training", ta: "பயிற்சியின்றி" },
        amount: "Rs. 18,500/-"
      }
    ],
    badge: {
      si: "පැකේජය 04",
      en: "Package 04",
      ta: "தொகுப்பு 04"
    },
    services: {
      si: [
        "යතුරුපැදි සහ වෑන් රථ බලපත්‍ර කාණ්ඩ දෙකම ඇතුළත් වේ",
        "පුහුණුව සහිත (Rs. 30,000/-) හෝ රහිත (Rs. 18,500/-) ලබා ගත හැක",
        "මාර්ග ආරක්ෂාව හා බලපත්‍ර ක්‍රියාවලි සහාය"
      ],
      en: [
        "Includes both Motorcycle and Van licence categories",
        "Available With Training (Rs. 30,000/-) or Without Training (Rs. 18,500/-)",
        "Road safety & licence application support"
      ],
      ta: [
        "மோட்டார் சைக்கிள் மற்றும் வேன் உரிமப் பிரிவுகள் அடங்கும்",
        "பயிற்சியுடன் (Rs. 30,000/-) அல்லது பயிற்சியின்றி (Rs. 18,500/-) பெறலாம்",
        "சாலை பாதுகாப்பு மற்றும் உரிம விண்ணப்ப உதவி"
      ]
    }
  },
  {
    id: "pkg-05",
    featured: false,
    vehicleType: "motorcycle",
    name: {
      si: "05. යතුරුපැදි පමණක්",
      en: "05. Motorcycle Only",
      ta: "05. மோட்டார் சைக்கிள் மட்டும்"
    },
    category: {
      si: "යතුරුපැදි කාණ්ඩය",
      en: "Motorcycle Category",
      ta: "மோட்டார் சைக்கிள் பிரிவு"
    },
    description: {
      si: "යතුරුපැදි රියදුරු බලපත්‍රය පමණක් ලබාගැනීමට අපේක්ෂා කරන අය සඳහා පුහුණුව රහිතව ලබා දෙන පැකේජයයි.",
      en: "Single-category Motorcycle licence package provided without practical training for riders applying only for a motorcycle licence.",
      ta: "மோட்டார் சைக்கிள் சாரதி அனுமதிப்பத்திரத்தை மட்டும் பெற விரும்புவோருக்காகப் பயிற்சியின்றி வழங்கப்படும் தொகுப்பு."
    },
    prices: [
      {
        label: { si: "පුහුණුව රහිතව", en: "Without Training", ta: "பயிற்சியின்றி" },
        amount: "Rs. 11,500/-"
      }
    ],
    badge: {
      si: "පුහුණුව රහිතව",
      en: "Without Training",
      ta: "பயிற்சியின்றி"
    },
    services: {
      si: [
        "යතුරුපැදි බලපත්‍ර කාණ්ඩය පමණක් ඇතුළත් වේ",
        "පුහුණුව රහිත (Without Training) පැකේජයකි",
        "බලපත්‍ර අයදුම්පත් හා ලේඛන මඟපෙන්වීම"
      ],
      en: [
        "Motorcycle driving licence category only",
        "Offered as a Without Training package",
        "Driving licence application & document guidance"
      ],
      ta: [
        "மோட்டார் சைக்கிள் சாரதி அனுமதிப்பத்திரப் பிரிவு மட்டும்",
        "பயிற்சியின்றி (Without Training) வழங்கப்படும் தொகுப்பு",
        "உரிம விண்ணப்பம் மற்றும் ஆவண வழிகாட்டல்"
      ]
    }
  },
  {
    id: "pkg-06",
    featured: false,
    vehicleType: "threewheeler",
    name: {
      si: "06. ත්‍රිරෝද රථ පමණක්",
      en: "06. Three-Wheeler Only",
      ta: "06. முச்சக்கர வண்டி மட்டும்"
    },
    category: {
      si: "ත්‍රිරෝද රථ කාණ්ඩය",
      en: "Three-Wheeler Category",
      ta: "முச்சக்கர வண்டி பிரிவு"
    },
    description: {
      si: "ත්‍රිරෝද රථ රියදුරු බලපත්‍රය පමණක් ලබාගැනීමට අපේක්ෂා කරන සිසුන් සඳහා පුහුණුව රහිතව ලබා දෙන පැකේජයයි.",
      en: "Single-category Three-Wheeler licence package provided without practical training for applicants seeking a three-wheeler licence only.",
      ta: "முச்சக்கர வண்டி சாரதி அனுமதிப்பத்திரத்தை மட்டும் பெற விரும்புவோருக்காகப் பயிற்சியின்றி வழங்கப்படும் தொகுப்பு."
    },
    prices: [
      {
        label: { si: "පුහුණුව රහිතව", en: "Without Training", ta: "பயிற்சியின்றி" },
        amount: "Rs. 15,000/-"
      }
    ],
    badge: {
      si: "පුහුණුව රහිතව",
      en: "Without Training",
      ta: "பயிற்சியின்றி"
    },
    services: {
      si: [
        "ත්‍රිරෝද රථ බලපත්‍ර කාණ්ඩය පමණක් ඇතුළත් වේ",
        "පුහුණුව රහිත (Without Training) පැකේජයකි",
        "බලපත්‍ර ක්‍රියාවලිය සඳහා අවශ්‍ය මඟපෙන්වීම"
      ],
      en: [
        "Three-Wheeler driving licence category only",
        "Offered as a Without Training package",
        "Guidance for the driving licence application process"
      ],
      ta: [
        "முச்சக்கர வண்டி சாரதி அனுமதிப்பத்திரப் பிரிவு மட்டும்",
        "பயிற்சியின்றி (Without Training) வழங்கப்படும் தொகுப்பு",
        "சாரதி அனுமதிப்பத்திர செயல்முறைக்கான வழிகாட்டல்"
      ]
    }
  },
  {
    id: "pkg-07",
    featured: false,
    vehicleType: "van",
    name: {
      si: "07. වෑන්ය පමණක්",
      en: "07. Van Only",
      ta: "07. வேன் மட்டும்"
    },
    category: {
      si: "වෑන් රථ කාණ්ඩය",
      en: "Van Category",
      ta: "வேன் பிரிவு"
    },
    description: {
      si: "වෑන් රථ (සැහැල්ලු වාහන) රියදුරු බලපත්‍රය පමණක් ලබාගැනීමට අපේක්ෂා කරන ඔබ වෙනුවෙන් පුහුණුව සහිතව හෝ රහිතව තෝරාගත හැකි පැකේජයයි.",
      en: "Dedicated Van-only licence package available either with practical driving training or without training, complete with licence guidance.",
      ta: "வேன் சாரதி அனுமதிப்பத்திரத்தை மட்டும் பெற விரும்புவோருக்குப் பயிற்சியுடன் அல்லது பயிற்சியின்றித் தேர்ந்தெடுக்கக்கூடிய பிரத்யேகத் தொகுப்பு."
    },
    prices: [
      {
        label: { si: "පුහුණුව සහිතව", en: "With Training", ta: "பயிற்சியுடன்" },
        amount: "Rs. 26,000/-"
      },
      {
        label: { si: "පුහුණුව රහිතව", en: "Without Training", ta: "பயிற்சியின்றி" },
        amount: "Rs. 15,500/-"
      }
    ],
    badge: {
      si: "පැකේජය 07",
      en: "Package 07",
      ta: "தொகுப்பு 07"
    },
    services: {
      si: [
        "වෑන් රථ බලපත්‍ර කාණ්ඩය පමණක් ඇතුළත් වේ",
        "පුහුණුව සහිත (Rs. 26,000/-) හෝ රහිත (Rs. 15,500/-) තෝරාගත හැක",
        "ප්‍රායෝගික පරීක්ෂණ සහ බලපත්‍ර ලේඛන සහාය"
      ],
      en: [
        "Van driving licence category only",
        "Choice of With Training (Rs. 26,000/-) or Without Training (Rs. 15,500/-)",
        "Practical test and licence documentation support"
      ],
      ta: [
        "வேன் சாரதி அனுமதிப்பத்திரப் பிரிவு மட்டும்",
        "பயிற்சியுடன் (Rs. 26,000/-) அல்லது பயிற்சியின்றி (Rs. 15,500/-) தேர்வு செய்யலாம்",
        "நடைமுறைச் சோதனை மற்றும் உரிம ஆவண உதவி"
      ]
    }
  }
];
