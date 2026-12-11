(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const escapeHtml = (str) =>
    String(str).replace(/[&<>"]/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;'
    }[ch]));

  /* ------------------------------------------------------------------------
     Complete Verified Klaritex Product Portfolio (klaritex.com/product/)
     ------------------------------------------------------------------------ */
  const PRODUCTS = [
    {
      id: '650-uhg',
      series: 'hybrid',
      featured: true,
      name: '650 Universal Hybrid Goggles',
      category: 'Universal Hybrid Series',
      standardBadge: 'ISO 16321 · Z87.1',
      image: 'assets/images/products/650-universal-hybrid.jpg',
      alt: 'Klaritex 650 Universal Hybrid cleanroom safety goggles with light-blue TPR frame and clear panoramic lens',
      shortDesc: 'Panoramic wrap-around Over-The-Glasses (OTG) cleanroom goggle featuring Universal Hybrid Ventilation (UHG) and bottom-ribbed anti-shedding geometry.',
      tags: ['UHG Ventilation', 'OTG Fit', 'BYOXENE®'],
      specs: {
        'Lens Material': 'BYOXENE® optical polymer (non-yellowing under radiation sterilization)',
        'Sterilization': 'Beta / Gamma sterilization compatible up to 25 kGy',
        'Ventilation': 'Indirect Universal Hybrid (UHG) internal airflow channel',
        'Frame & Strap': 'Thermoplastic Rubber (TPR) frame with anti-static silicone strap & built-in stopper',
        'Weight': 'Approx. 120 g',
        'Optical & Safety': 'Optical Class 1 · ANSI/ISEA Z87.1-2020 · ISO 16321 · D3 Liquid/Droplet Rating'
      },
      facets: {
        applications: ['Pharmaceutical Industry', 'Biotechnology', 'Medical Device Manufacturing', 'Semiconductor Manufacturing'],
        frameTech: ['Universal Hybrid (UHG)', 'Over-the-Glasses (OTG)', 'Soft Frame'],
        lensMaterial: ['BYOXENE®'],
        lensTech: ['BYOXENE®'],
        ventilation: ['Indirect ventilation'],
        standards: ['EN166', 'ANSI Z87.1 / ISO 16321'],
        optional: ['Protection against droplets and splashes of liquids (3)']
      }
    },
    {
      id: '650-af121',
      series: 'hybrid',
      featured: false,
      name: '650 Universal Hybrid AF 121',
      category: 'Universal Hybrid Series',
      standardBadge: 'Autoclave 121°C · Z87.1',
      image: 'assets/images/products/650-af121.jpg',
      alt: 'Klaritex 650 Universal Hybrid AF 121 autoclavable cleanroom goggles',
      shortDesc: 'Autoclavable Universal Hybrid OTG goggle equipped with Polycarbonate AF 121 anti-fog and anti-scratch optics for steam-sterilized cleanrooms.',
      tags: ['UHG Ventilation', 'OTG Fit', 'AF 121 Autoclave'],
      specs: {
        'Lens Material': 'Clear Polycarbonate with AF 121 Anti-Fog & Anti-Scratch coating',
        'Sterilization': 'Reusable up to 15 steam autoclave cycles at 121°C',
        'Ventilation': 'Indirect Universal Hybrid (UHG) airflow channel',
        'Frame & Strap': 'Hypoallergenic TPR frame with anti-static silicone strap',
        'Weight': 'Approx. 120 g',
        'Optical & Safety': 'Optical Class 1 · ANSI/ISEA Z87.1-2020 · ISO 16321 · D3 Droplet Rating'
      },
      facets: {
        applications: ['Pharmaceutical Industry', 'Biotechnology', 'Medical Device Manufacturing', 'Food and Beverage Industry'],
        frameTech: ['Universal Hybrid (UHG)', 'Over-the-Glasses (OTG)', 'Soft Frame'],
        lensMaterial: ['Polycarbonate'],
        lensTech: ['Anti-Fog 121 (AF 121)'],
        ventilation: ['Indirect ventilation'],
        standards: ['EN166', 'ANSI Z87.1 / ISO 16321'],
        optional: ['Protection against droplets and splashes of liquids (3)']
      }
    },
    {
      id: '611-byoxene-indirect',
      series: 'byoxene',
      featured: true,
      name: '611 Byoxene Clear Indirect',
      category: 'Chemical & Radiation Resistant',
      standardBadge: 'EN 166 · Class 1',
      image: 'assets/images/products/611-byoxene-indirect.jpg',
      alt: 'Klaritex 611 Byoxene Clear Indirect-vented cleanroom goggles with soft blue frame',
      shortDesc: 'Soft-frame cleanroom goggle with interchangeable chemical-resistant BYOXENE® lens and indirect ventilation for splash and particulate containment.',
      tags: ['BYOXENE® Lens', 'Indirect Vent', '25 kGy Gamma'],
      specs: {
        'Lens Material': 'BYOXENE® proprietary optical polymer (non-yellowing through repeated sterilization)',
        'Sterilization': 'Validated up to 20 Beta/Gamma sterilization cycles at 25 kGy',
        'Ventilation': 'Indirect liquid/splash protection ports (EN 166 Field 3 & 4)',
        'Frame & Strap': 'Sterilizable soft frame with wide, quick-adjust anti-static silicone strap',
        'Weight & Rating': 'Approx. 130 g · EN 166 Optical Class 1, Medium Energy Impact (B)'
      },
      facets: {
        applications: ['Pharmaceutical Industry', 'Biotechnology', 'Medical Device Manufacturing', 'Food and Beverage Industry'],
        frameTech: ['Interchangeable Lens', 'Soft Frame'],
        lensMaterial: ['BYOXENE®'],
        lensTech: ['BYOXENE®'],
        ventilation: ['Indirect ventilation'],
        standards: ['EN166', 'EN170'],
        optional: ['Protection against droplets and splashes of liquids (3)', 'Protection against large dust particles (4)', 'Protection against high speed particles at extreme temperatures -5°/+55° C (T)']
      }
    },
    {
      id: '611-byoxene-direct',
      series: 'byoxene',
      featured: true,
      name: '611 Byoxene Clear Direct',
      category: 'Soft Frame Series',
      standardBadge: 'EN 166 · Class 1',
      image: 'assets/images/products/611-byoxene-direct.jpg',
      alt: 'Klaritex 611 Byoxene Clear Direct-vented cleanroom goggles',
      shortDesc: 'Ergonomic soft-frame cleanroom goggle combining BYOXENE® optical durability with direct airflow channels for thermal comfort during extended shifts.',
      tags: ['BYOXENE® Lens', 'Direct Vent', 'Soft TPR Frame'],
      specs: {
        'Lens Material': 'BYOXENE® high-VLT clear interchangeable lens',
        'Sterilization': 'Validated up to 20 Beta/Gamma sterilization cycles at 25 kGy',
        'Ventilation': 'Direct ventilation slots for continuous air circulation',
        'Frame & Strap': 'Hypoallergenic soft frame with quick-adjust anti-static silicone strap',
        'Weight & Rating': 'Approx. 128 g · EN 166 Optical Class 1, Medium Energy Impact (B)'
      },
      facets: {
        applications: ['Food and Beverage Industry', 'Medical Device Manufacturing', 'Pharmaceutical Industry', 'Semiconductor Manufacturing'],
        frameTech: ['Interchangeable Lens', 'Soft Frame'],
        lensMaterial: ['BYOXENE®'],
        lensTech: ['BYOXENE®'],
        ventilation: ['Direct ventilation'],
        standards: ['EN166', 'EN170'],
        optional: ['Protection against high speed particles at extreme temperatures -5°/+55° C (T)']
      }
    },
    {
      id: '611-pc-af121-indirect',
      series: 'af121',
      featured: true,
      name: '611 Polycarbonate Clear AF 121 Indirect',
      category: 'Autoclavable Anti-Fog',
      standardBadge: 'EN 166 · EN 170',
      image: 'assets/images/products/611-pc-af121-indirect.jpg',
      alt: 'Klaritex 611 Polycarbonate Clear AF 121 Indirect-vented autoclavable cleanroom goggles',
      shortDesc: 'Steam-autoclavable cleanroom goggle featuring AF 121 anti-fog and anti-scratch coating with indirect vents for sterile and chemical environments.',
      tags: ['Polycarbonate', 'AF 121 Anti-Fog', '121°C Autoclave'],
      specs: {
        'Lens Material': 'Clear Polycarbonate with AF 121 Anti-Fog (N) & Anti-Scratch (K) treatment',
        'Sterilization': 'Steam autoclave at 121°C (1 atm, 30 min) — frame up to 40 cycles, AF lens up to 10 cycles',
        'Ventilation': 'Indirect droplet & large-dust barrier ventilation',
        'UV & Optics': 'EN 170 (2C-1.2) UV380 protection · Optical Class 1',
        'Compliance': 'EN 166 3 4 BT CE · Medium impact at extreme temperatures (-5°C / +55°C)'
      },
      facets: {
        applications: ['Pharmaceutical Industry', 'Biotechnology', 'Medical Device Manufacturing', 'Food and Beverage Industry'],
        frameTech: ['Interchangeable Lens', 'Soft Frame'],
        lensMaterial: ['Polycarbonate'],
        lensTech: ['Anti-Fog 121 (AF 121)'],
        ventilation: ['Indirect ventilation'],
        standards: ['EN166', 'EN170'],
        optional: ['Protection against droplets and splashes of liquids (3)', 'Protection against large dust particles (4)', 'Protection against high speed particles at extreme temperatures -5°/+55° C (T)']
      }
    },
    {
      id: '611-pc-af121-direct',
      series: 'af121',
      featured: true,
      name: '611 Polycarbonate Clear AF 121 Direct',
      category: 'Anti-Fog Cleanroom',
      standardBadge: 'EN 166 · EN 170',
      image: 'assets/images/products/611-pc-af121-direct.jpg',
      alt: 'Klaritex 611 Polycarbonate Clear AF 121 Direct-vented cleanroom goggles',
      shortDesc: 'High-clarity Polycarbonate goggle with dual-action AF 121 coating and direct ventilation for maximum breathability in controlled laboratories.',
      tags: ['Polycarbonate', 'AF 121 Coating', 'Direct Vent'],
      specs: {
        'Lens Material': 'Clear Polycarbonate with AF 121 Anti-Fog (N) & Anti-Scratch (K) treatment',
        'Sterilization': 'Steam autoclave at 121°C (1 atm, 30 min)',
        'Ventilation': 'Direct airflow ports engineered to minimize heat buildup',
        'UV & Optics': 'EN 170 (2C-1.2) UV380 protection · Optical Class 1',
        'Compliance': 'EN 166 BT CE · Rx insert compatible'
      },
      facets: {
        applications: ['Food and Beverage Industry', 'Medical Device Manufacturing', 'Pharmaceutical Industry', 'Semiconductor Manufacturing', 'Biotechnology'],
        frameTech: ['Interchangeable Lens', 'Soft Frame'],
        lensMaterial: ['Polycarbonate'],
        lensTech: ['Anti-Fog 121 (AF 121)'],
        ventilation: ['Direct ventilation'],
        standards: ['EN166', 'EN170'],
        optional: ['Protection against high speed particles at extreme temperatures -5°/+55° C (T)']
      }
    },
    {
      id: '611-pc-standard-indirect',
      series: 'standard',
      featured: false,
      name: '611 Polycarbonate Clear Indirect',
      category: 'Standard Polycarbonate Series',
      standardBadge: 'EN 166 · EN 170',
      image: 'assets/images/products/611-pc-standard.jpg',
      alt: 'Klaritex 611 Polycarbonate Clear Indirect cleanroom goggles',
      shortDesc: 'Core Series 611 cleanroom goggle with clear polycarbonate lens and indirect ventilation for liquid splash and dust protection.',
      tags: ['Polycarbonate', 'Indirect Vent', '40 Autoclave Cycles'],
      specs: {
        'Lens Material': 'Clear Polycarbonate UV380 optical lens',
        'Sterilization': 'Reusable up to 40 steam autoclave cycles at 121°C',
        'Ventilation': 'Indirect droplet and large-dust protection ports',
        'Frame & Strap': 'Soft cleanroom frame with anti-static silicone strap and Rx insert support',
        'Compliance': 'EN 166 3 4 BT CE · EN 170 (2C-1.2)'
      },
      facets: {
        applications: ['Pharmaceutical Industry', 'Food and Beverage Industry', 'Medical Device Manufacturing', 'Aerospace and Automotive Industries'],
        frameTech: ['Interchangeable Lens', 'Soft Frame'],
        lensMaterial: ['Polycarbonate'],
        lensTech: [],
        ventilation: ['Indirect ventilation'],
        standards: ['EN166', 'EN170'],
        optional: ['Protection against droplets and splashes of liquids (3)', 'Protection against large dust particles (4)', 'Protection against high speed particles at extreme temperatures -5°/+55° C (T)']
      }
    },
    {
      id: '611-pc-clear-lens',
      series: 'standard',
      featured: false,
      name: '611 Polycarbonate Clear Lens',
      category: 'Replacement Optics',
      standardBadge: 'EN 166 · EN 170',
      image: 'assets/images/products/611-pc-clear-lens.jpg',
      alt: 'Klaritex 611 Polycarbonate Clear Replacement Lens',
      shortDesc: 'Replacement Optical Class 1 clear polycarbonate lens engineered for Series 611 interchangeable-lens cleanroom goggles.',
      tags: ['Polycarbonate', 'Interchangeable', 'UV380 Optics'],
      specs: {
        'Lens Material': 'Optical Class 1 Clear Polycarbonate with UV380 filter',
        'Compatibility': 'Series 611 interchangeable cleanroom goggle frames',
        'Sterilization': 'Steam autoclave compatible at 121°C',
        'Compliance': 'EN 166 (BT) · EN 170 (2C-1.2) CE'
      },
      facets: {
        applications: ['Food and Beverage Industry', 'Medical Device Manufacturing', 'Pharmaceutical Industry', 'Semiconductor Manufacturing', 'Aerospace and Automotive Industries'],
        frameTech: ['Interchangeable Lens'],
        lensMaterial: ['Polycarbonate'],
        lensTech: [],
        ventilation: [],
        standards: ['EN166', 'EN170'],
        optional: ['Protection against high speed particles at extreme temperatures -5°/+55° C (T)']
      }
    },
    {
      id: '619-polycarbonate',
      series: 'overspec',
      featured: true,
      name: '619 Polycarbonate Clear Indirect',
      category: 'ESD & Overspec Series',
      standardBadge: 'EN 166 · ~84 g',
      image: 'assets/images/products/619-polycarbonate-overspec.jpg',
      alt: 'Klaritex 619 Polycarbonate Clear Indirect lightweight OTG overspec cleanroom goggles shown over prescription glasses',
      shortDesc: 'Featherweight (~84 g) compact spherical Overspec (OTG) cleanroom goggle engineered to fit seamlessly over prescription spectacles with indirect ventilation.',
      tags: ['Lightweight 84 g', 'OTG Overspec', 'Indirect Vent'],
      specs: {
        'Lens Material': 'High-grade Clear Polycarbonate with UV400 & Anti-Fog / Anti-Scratch options',
        'Sterilization': 'Reusable for up to 30 steam autoclave cycles at 121°C (1 atm, 30 min)',
        'Fit Architecture': 'Compact spherical Over-The-Glasses (OTG) cavity; fits over prescription frames',
        'Ventilation & Strap': 'Indirect splash/particulate ventilation · Wide adjustable anti-static headband',
        'Weight & Rating': 'Approx. 84 g · EN 166 / EN 170 Optical Class 1, Impact Rating B'
      },
      facets: {
        applications: ['Pharmaceutical Industry', 'Biotechnology', 'Medical Device Manufacturing', 'Aerospace and Automotive Industries', 'Food and Beverage Industry'],
        frameTech: ['Over-the-Glasses (OTG)', 'Soft Frame'],
        lensMaterial: ['Polycarbonate'],
        lensTech: ['ESD'],
        ventilation: ['Indirect ventilation'],
        standards: ['EN166', 'EN170'],
        optional: ['Protection against droplets and splashes of liquids (3)', 'Protection against large dust particles (4)']
      }
    },
    {
      id: '619-direct-esd',
      series: 'overspec',
      featured: false,
      name: '619 Polycarbonate Clear Lens (ESD / Direct)',
      category: 'ESD & Overspec Series',
      standardBadge: 'EN 166 · ESD',
      image: 'assets/images/products/619-direct-overspec.jpg',
      alt: 'Klaritex 619 Polycarbonate Clear Direct and ESD cleanroom overspec goggles',
      shortDesc: 'Direct-vented and ESD-aware compact Overspec goggle tailored for microelectronics, semiconductor bays, and cleanroom assembly lines.',
      tags: ['ESD Cleanroom', 'Direct Vent', 'OTG Overspec'],
      specs: {
        'Lens Material': 'Clear Polycarbonate with UV400 & Anti-Fog treatment',
        'Application': 'Electrostatic discharge (ESD) sensitive semiconductor and microelectronics cleanrooms',
        'Fit Architecture': 'Spherical Over-The-Glasses (OTG) compact seal',
        'Sterilization': 'Steam autoclave compatible at 121°C (up to 30 cycles)',
        'Weight & Rating': 'Approx. 84 g · EN 166 / EN 170 Optical Class 1'
      },
      facets: {
        applications: ['Semiconductor Manufacturing', 'Aerospace and Automotive Industries', 'Medical Device Manufacturing'],
        frameTech: ['Over-the-Glasses (OTG)', 'Soft Frame'],
        lensMaterial: ['Polycarbonate'],
        lensTech: ['ESD'],
        ventilation: ['Direct ventilation'],
        standards: ['EN166', 'EN170'],
        optional: []
      }
    }
  ];

  const INDUSTRIES = [
    {
      name: 'Pharmaceuticals',
      image: 'assets/images/industries/pharmaceuticals.jpg',
      alt: 'Modern pharmaceutical aseptic filling cleanroom with stainless steel isolators',
      desc: 'Aseptic filling lines and sterile compounding requiring sealed particulate containment.',
      challenge: 'Operators in Grade A/B aseptic filling suites require chemical splash defense, zero particle shedding from strap buckles, and reliable fog resistance under full sterile hoods.',
      recommendedId: '611-byoxene-indirect',
      recommendedName: '611 Byoxene Clear Indirect'
    },
    {
      name: 'Biotechnology',
      image: 'assets/images/industries/biotechnology.jpg',
      alt: 'Biotechnology cleanroom laboratory with biosafety cabinet and glassware',
      desc: 'Bioprocessing suites safeguarding sensitive biological workflows and operator vision.',
      challenge: 'Bioprocess technicians transition between temperature zones and biosafety cabinets, demanding Distortion-Free Class 1 optics and AF 121 autoclave durability.',
      recommendedId: '611-pc-af121-indirect',
      recommendedName: '611 Polycarbonate Clear AF 121 Indirect'
    },
    {
      name: 'Medical Devices',
      image: 'assets/images/industries/medical-devices.jpg',
      alt: 'Precision medical device cleanroom workstation with optical inspection microscope',
      desc: 'Sterile instrument assembly and high-magnification optical inspection lines.',
      challenge: 'Extended visual inspection shifts require lightweight, pressure-free facial seals and panoramic OTG comfort over corrective spectacles.',
      recommendedId: '650-uhg',
      recommendedName: '650 Universal Hybrid Goggles'
    },
    {
      name: 'Semiconductors',
      image: 'assets/images/industries/semiconductor.jpg',
      alt: 'ISO cleanroom semiconductor wafer fabrication bay with silicon wafers',
      desc: 'Wafer fabrication bays demanding low-shedding, ESD-aware protective optics.',
      challenge: 'Microelectronics fabs require electrostatic-discharge-safe straps and compact low-shedding polycarbonate frames compatible with cleanroom hoods.',
      recommendedId: '619-direct-esd',
      recommendedName: '619 Polycarbonate Clear Lens (ESD / Direct)'
    },
    {
      name: 'Food & Beverage',
      image: 'assets/images/industries/food-beverage.jpg',
      alt: 'Sterile aseptic food and beverage quality control laboratory',
      desc: 'Aseptic packaging lines and sanitation-intensive quality control laboratories.',
      challenge: 'Washdown sanitation chemicals and chilled packaging lines demand indirect splash seals paired with anti-fog clarity.',
      recommendedId: '611-pc-af121-direct',
      recommendedName: '611 Polycarbonate Clear AF 121 Direct'
    },
    {
      name: 'Aerospace & Automotive',
      image: 'assets/images/industries/aerospace-automotive.jpg',
      alt: 'Aerospace optical and composite clean assembly facility',
      desc: 'Clean optical assembly, precision composites, and controlled coating lines.',
      challenge: 'High-precision optical bonding and clean assembly require wide peripheral field-of-view and medium-energy impact protection.',
      recommendedId: '619-polycarbonate',
      recommendedName: '619 Polycarbonate Clear Indirect'
    }
  ];

  const VIDEOS = [
    {
      id: 'b30ROXt4bKo',
      title: 'ISO 14644 & Cleanroom Eyewear: What You Should Know',
      thumb: 'assets/images/general/yt-b30ROXt4bKo.jpg'
    },
    {
      id: 'nui8es4LC7U',
      title: 'Biotech vs. Pharma: Do They Need the Same Goggles?',
      thumb: 'assets/images/general/yt-nui8es4LC7U.jpg'
    },
    {
      id: 'ONF54aZA73Q',
      title: 'The Hidden Cost of Cleanroom Contamination',
      thumb: 'assets/images/general/yt-ONF54aZA73Q.jpg'
    },
    {
      id: 'LojopcY2nGA',
      title: 'Buying Safety Goggles? Ask These 6 Questions First',
      thumb: 'assets/images/general/yt-LojopcY2nGA.jpg'
    }
  ];

  const RESOURCES = [
    {
      type: 'doc',
      category: 'Product Brochures',
      title: 'Klaritex Cleanroom Eyewear Brochure',
      desc: 'Overview of Klaritex cleanroom goggle series, ventilation architectures, and facility applications.',
      btnLabel: 'Preview Brochure',
      thumb: 'assets/images/general/resource-brochure.jpg',
      alt: 'Klaritex technical product brochure beside sealed cleanroom goggles'
    },
    {
      type: 'datasheet',
      category: 'Technical Datasheets',
      title: '611 / 619 / 650 Technical Comparison',
      desc: 'Verified EN 166, EN 170, ANSI Z87.1, ISO 16321, and sterilization cycle matrix across models.',
      btnLabel: 'View Spec Matrix',
      thumb: 'assets/images/general/resource-datasheet.jpg',
      alt: 'Clear protective eyewear lens with precision caliper and optical engineering drawing'
    },
    {
      type: 'doc',
      category: 'Product Catalogues',
      title: 'Contamination Control Catalogue',
      desc: 'Structured portfolio reference prepared for procurement and cleanroom PPE standardization.',
      btnLabel: 'Preview Catalogue',
      thumb: 'assets/images/general/resource-catalogue.jpg',
      alt: 'Klaritex technical binder alongside polycarbonate cleanroom safety eyewear'
    },
    {
      type: 'video',
      category: 'Product Videos',
      title: 'Klaritex Cleanroom Vision Insights',
      desc: 'Watch official Klaritex short briefings on ISO 14644, pharma vs. biotech optics, and PPE selection.',
      btnLabel: 'Watch Videos',
      thumb: 'assets/images/general/yt-b30ROXt4bKo.jpg',
      alt: 'Klaritex video briefing on ISO 14644 and cleanroom eyewear'
    }
  ];

  const NEWS = [
    {
      category: 'Industry Insights',
      date: 'Klaritex Blog',
      image: 'assets/images/general/news-trends.jpg',
      alt: 'Symmetrical architectural view of a modern North American ISO cleanroom corridor',
      title: '10 Cleanroom Trends Reshaping North America (and What They Mean for Eye Protection)',
      excerpt: 'As regulatory frameworks tighten across pharmaceuticals and microelectronics, cleanroom goggles are evolving into validated contamination-control instruments.',
      body: [
        'Across North American pharmaceutical, biotechnology, and semiconductor manufacturing facilities, stricter alignment with EU GMP Annex 1 and ISO 14644-1 has elevated every element of cleanroom gowning.',
        'Rather than treating protective eyewear as interchangeable industrial gear, quality and EHS leaders now evaluate optical light transmittance (VLT) after repeated sterilization, low-shedding strap hardware, and anti-fog resilience across multi-hour aseptic shifts.',
        'This preview summarizes the published Klaritex editorial briefing prepared for the production Resources & News hub.'
      ]
    },
    {
      category: 'Cleanroom PPE Guide',
      date: 'Klaritex Blog',
      image: 'assets/images/general/news-ppe.jpg',
      alt: 'Sealed cleanroom protective eyewear, sterile hood, and nitrile gloves arranged on a stainless gowning bench',
      title: 'Suiting Up for Success: Your Guide to Cleanroom PPE in Biotech',
      excerpt: 'Balancing sterile hood integration, prescription overspec comfort, and particle containment during critical gowning and degowning protocols.',
      body: [
        'Biotechnology and aseptic fill-finish suites impose dual demands on personnel: protecting operators from chemical or biological splash hazards while shielding sensitive batches from human-borne particulates.',
        'Key selection criteria include indirect or hybrid ventilation geometry, soft thermoplastic rubber (TPR) facial seals that avoid pressure fatigue, and full compatibility with autoclave (121°C) or Beta/Gamma (25 kGy) sterilization cycles.',
        'Standard cleanroom entry sequences pair thorough hand washing and garment gowning with sterile masks, cleanroom goggles, and double-gloving prior to entering the airlock.'
      ]
    },
    {
      category: 'Corporate News',
      date: 'Jul 2026 · Burlington',
      image: 'assets/images/general/about-lab.jpg',
      alt: 'Optical quality testing laboratory verifying cleanroom safety eyewear performance',
      title: 'Klaritex Highlights Role of High-Performance Eye Protection in Cleanroom Compliance',
      excerpt: 'Led by President & CEO Atif Sarfraz, Klaritex emphasizes optical clarity, anti-fog reliability, and contamination control across regulated industries.',
      body: [
        'In a July 2026 corporate announcement issued from Burlington, Ontario, Klaritex underscored how purpose-engineered cleanroom eye protection supports both worker safety and facility compliance.',
        '“Cleanroom environments demand consistency, precision, and reliable personal protective equipment,” noted Atif Sarfraz, President & CEO of Klaritex. “The right cleanroom goggles not only protect workers but also support contamination control efforts that are essential for maintaining product integrity and regulatory compliance.”',
        'Klaritex continues to support pharmaceutical, biotech, medical device, semiconductor, and food processing teams across North America.'
      ]
    }
  ];

  const FAQS = [
    {
      q: 'What is the difference between Direct, Indirect, and Universal Hybrid (UHG) ventilation?',
      a: 'Direct-vented goggles (available in Series 611 and 619) maximize internal airflow for general cleanroom utility where splash exposure is low. Indirect-vented models incorporate baffled ports to guard against liquid droplets and chemical splashes (EN 166 Field 3). The 650 Universal Hybrid Goggle (UHG) uses optimized internal hybrid channels to balance fog-free circulation with restricted particle shedding.'
    },
    {
      q: 'Should our facility choose Polycarbonate AF 121 or BYOXENE® lenses?',
      a: 'Choose Polycarbonate AF 121 when your facility relies on steam autoclave sterilization at 121°C (engineered for repeated autoclave cycles with anti-fog and anti-scratch coatings). Choose BYOXENE® when using Beta or Gamma irradiation (up to 25 kGy) or aggressive chemical disinfectants, as BYOXENE® resists polymer yellowing and maintains visual light transmittance.'
    },
    {
      q: 'Can Klaritex cleanroom goggles be worn over prescription glasses (OTG)?',
      a: 'Yes. Both the 650 Universal Hybrid series and the lightweight (~84 g) 619 Polycarbonate series feature dedicated Over-The-Glasses (OTG) internal cavity geometry designed to fit comfortably over standard prescription spectacles without creating facial pressure points. Series 611 also supports dedicated Rx prescription inserts.'
    },
    {
      q: 'Which safety and cleanroom standards do Klaritex goggles support?',
      a: 'Depending on the selected model, Klaritex cleanroom eyewear is manufactured to support EN 166 (Optical Class 1, impact rating B/BT, liquid/dust ratings 3 & 4), EN 170 UV filtering, ANSI/ISEA Z87.1, CSA Z94.3, and ISO 16321 requirements, while using low-shedding materials aligned with ISO 14644-1 and EU GMP Annex 1 workflows.'
    },
    {
      q: 'How are cleanroom goggles properly donned in the gowning sequence?',
      a: 'In standard cleanroom entry protocols, operators complete hand hygiene and garment/hood gowning, apply sterile face masks, fit their cleanroom goggles securely over the hood edge without exposing skin, and complete sterile gloving before stepping through the airlock.'
    },
    {
      q: 'How can we request commercial quotations or product evaluation guidance?',
      a: 'Click "Get a Quote" in the top navigation bar or on any product page to submit your model selection, required volume, and destination country, or reach our Burlington, Ontario team directly via the Contact page for technical model consultation.'
    }
  ];

  const COUNTRIES = [
    'Canada',
    'United States',
    'United Kingdom',
    'Germany',
    'Switzerland',
    'Ireland',
    'France',
    'Italy',
    'Netherlands',
    'Singapore',
    'Japan',
    'Australia',
    'Other'
  ];

  /* ------------------------------------------------------------------------
     Product Card Renderer (Home Featured 6 vs Full Catalog 9)
     ------------------------------------------------------------------------ */
  const renderProductCard = (p) => `
    <article class="product-card reveal is-visible">
      <div class="product-media">
        <a href="product-details.html?id=${encodeURIComponent(p.id)}" aria-label="View ${escapeHtml(p.name)} details">
          <img src="${p.image}" alt="${escapeHtml(p.alt)}" loading="lazy" width="640" height="480">
        </a>
      </div>
      <div class="product-body">
        <span class="product-cat">${escapeHtml(p.category)}</span>
        <h3 class="product-title"><a href="product-details.html?id=${encodeURIComponent(p.id)}">${escapeHtml(p.name)}</a></h3>
        <p class="product-desc">${escapeHtml(p.shortDesc)}</p>
        <p class="product-spec-line">${escapeHtml(p.standardBadge)} · ${escapeHtml(p.tags.join(' · '))}</p>
        <div class="product-actions">
          <a href="product-details.html?id=${encodeURIComponent(p.id)}" class="btn btn-primary">View Details</a>
          <button type="button" class="btn btn-outline" data-modal-open="quote" data-product-name="${escapeHtml(p.name)}">Get a Quote</button>
        </div>
      </div>
    </article>
  `;

  const FILTER_GROUPS = [
    {
      key: 'applications',
      label: 'Fields of application',
      defaultOpen: true,
      options: [
        'Aerospace and Automotive Industries',
        'Biotechnology',
        'Food and Beverage Industry',
        'Medical Device Manufacturing',
        'Pharmaceutical Industry',
        'Semiconductor Manufacturing'
      ]
    },
    {
      key: 'frameTech',
      label: 'Frame technology',
      defaultOpen: true,
      options: [
        'Interchangeable Lens',
        'Soft Frame',
        'Universal Hybrid (UHG)',
        'Over-the-Glasses (OTG)'
      ]
    },
    {
      key: 'lensMaterial',
      label: 'Lens material',
      defaultOpen: true,
      options: [
        'Polycarbonate',
        'BYOXENE®'
      ]
    },
    {
      key: 'lensTech',
      label: 'Lens technology',
      defaultOpen: false,
      options: [
        'BYOXENE®',
        'Anti-Fog 121 (AF 121)',
        'ESD'
      ]
    },
    {
      key: 'ventilation',
      label: 'Type of ventilation',
      defaultOpen: false,
      options: [
        'Direct ventilation',
        'Indirect ventilation'
      ]
    },
    {
      key: 'standards',
      label: 'Standards',
      defaultOpen: false,
      options: [
        'EN166',
        'EN170',
        'ANSI Z87.1 / ISO 16321'
      ]
    },
    {
      key: 'optional',
      label: 'Optional requirements',
      defaultOpen: false,
      options: [
        'Protection against high speed particles at extreme temperatures -5°/+55° C (T)',
        'Protection against droplets and splashes of liquids (3)',
        'Protection against large dust particles (4)'
      ]
    }
  ];

  const productGrid = $('#productGrid');
  if (productGrid) {
    const isFullCatalog = productGrid.dataset.catalog === 'full';
    const filterAccordion = $('#filterAccordion');

    if (isFullCatalog && filterAccordion) {
      // Multi-faceted accordion sidebar filtering (products.html)
      const activeFilters = Object.fromEntries(FILTER_GROUPS.map((g) => [g.key, new Set()]));
      const catalogCount = $('#catalogCount');
      const chipsWrap = $('#activeFilterChips');
      const sidebar = $('#filterSidebar');

      filterAccordion.innerHTML = FILTER_GROUPS.map((g, gi) => `
        <div class="filter-acc-group">
          <button type="button" class="filter-acc-trigger" aria-expanded="${g.defaultOpen ? 'true' : 'false'}" aria-controls="acc-panel-${gi}">
            <span>${escapeHtml(g.label)}</span>
            <svg class="acc-chevron" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 12.5l5-5 5 5"/></svg>
          </button>
          <div class="filter-acc-panel" id="acc-panel-${gi}"${g.defaultOpen ? '' : ' hidden'}>
            ${g.options.map((opt) => `
              <label class="filter-check">
                <input type="checkbox" data-filter-key="${g.key}" value="${escapeHtml(opt)}">
                <span>${escapeHtml(opt)}</span>
              </label>
            `).join('')}
          </div>
        </div>
      `).join('');

      const applyFacetedFilters = () => {
        const matched = PRODUCTS.filter((p) =>
          FILTER_GROUPS.every((g) => {
            const selected = activeFilters[g.key];
            if (selected.size === 0) return true;
            const vals = (p.facets && p.facets[g.key]) || [];
            return Array.from(selected).some((s) => vals.includes(s));
          })
        );

        if (catalogCount) {
          catalogCount.textContent = `Showing ${matched.length} of ${PRODUCTS.length} models`;
        }

        const chips = [];
        FILTER_GROUPS.forEach((g) => {
          activeFilters[g.key].forEach((val) => {
            chips.push(`<button type="button" class="filter-chip" data-remove-key="${g.key}" data-remove-val="${escapeHtml(val)}">${escapeHtml(val)} <span aria-hidden="true">×</span></button>`);
          });
        });
        if (chipsWrap) chipsWrap.innerHTML = chips.join('');

        if (matched.length === 0) {
          productGrid.innerHTML = `
            <div class="catalog-empty">
              <h3>No cleanroom eyewear matches all selected filters.</h3>
              <p>Try clearing one or more specification filters to view matching Klaritex models.</p>
              <button type="button" class="btn btn-primary" id="emptyResetBtn">Reset All Filters</button>
            </div>
          `;
        } else {
          productGrid.innerHTML = matched.map(renderProductCard).join('');
        }
      };

      applyFacetedFilters();

      filterAccordion.addEventListener('click', (e) => {
        const trigger = e.target.closest('.filter-acc-trigger');
        if (!trigger) return;
        const expanded = trigger.getAttribute('aria-expanded') === 'true';
        trigger.setAttribute('aria-expanded', String(!expanded));
        const panel = document.getElementById(trigger.getAttribute('aria-controls'));
        if (panel) panel.hidden = expanded;
      });

      filterAccordion.addEventListener('change', (e) => {
        const cb = e.target.closest('input[type="checkbox"][data-filter-key]');
        if (!cb) return;
        const set = activeFilters[cb.dataset.filterKey];
        if (cb.checked) set.add(cb.value);
        else set.delete(cb.value);
        applyFacetedFilters();
      });

      const clearAllFilters = () => {
        FILTER_GROUPS.forEach((g) => activeFilters[g.key].clear());
        $$('input[type="checkbox"]', filterAccordion).forEach((cb) => { cb.checked = false; });
        applyFacetedFilters();
      };

      const resetBtn = $('#filterResetBtn');
      if (resetBtn) resetBtn.addEventListener('click', clearAllFilters);

      document.addEventListener('click', (e) => {
        const chip = e.target.closest('[data-remove-key]');
        if (chip) {
          const k = chip.dataset.removeKey;
          const v = chip.dataset.removeVal;
          activeFilters[k].delete(v);
          $$(`input[data-filter-key="${k}"]`, filterAccordion).forEach((cb) => {
            if (cb.value === v) cb.checked = false;
          });
          applyFacetedFilters();
          return;
        }
        if (e.target.id === 'emptyResetBtn') {
          clearAllFilters();
        }
      });

      const openMob = $('#filterOpenMobile');
      const closeMob = $('#filterCloseMobile');
      if (openMob && sidebar) {
        openMob.addEventListener('click', () => sidebar.classList.add('is-open'));
      }
      if (closeMob && sidebar) {
        closeMob.addEventListener('click', () => sidebar.classList.remove('is-open'));
      }
    } else {
      // Home Page Featured Products (6 cards + series tabs)
      const renderList = (filter = 'all') => {
        const base = isFullCatalog ? PRODUCTS : PRODUCTS.filter((p) => p.featured);
        const items = filter === 'all' ? base : base.filter((p) => p.series === filter);
        productGrid.innerHTML = items.map(renderProductCard).join('');
      };
      renderList('all');

      $$('.filter-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          $$('.filter-btn').forEach((b) => {
            b.classList.remove('is-active');
            b.setAttribute('aria-selected', 'false');
          });
          btn.classList.add('is-active');
          btn.setAttribute('aria-selected', 'true');
          renderList(btn.dataset.filter);
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     Dedicated Product Details Page Renderer (product-details.html)
     ------------------------------------------------------------------------ */
  const detailMount = $('#productDetailMount');
  if (detailMount) {
    const params = new URLSearchParams(window.location.search);
    const reqId = params.get('id');
    const product = PRODUCTS.find((p) => p.id === reqId) || PRODUCTS[0];
    document.title = `${product.name} | Klaritex Cleanroom Solutions`;

    const crumbEl = $('#detailBreadcrumbName');
    if (crumbEl) crumbEl.textContent = product.name;
    const heroTitleEl = $('#detailHeroTitle');
    if (heroTitleEl) heroTitleEl.textContent = product.name;
    const heroCatEl = $('#detailHeroCat');
    if (heroCatEl) heroCatEl.textContent = product.category;

    const sameSeries = PRODUCTS.filter((p) => p.series === product.series);

    detailMount.innerHTML = `
      <div class="product-detail-grid">
        <div class="detail-gallery">
          <img src="${product.image}" alt="${escapeHtml(product.alt)}" width="800" height="600">
        </div>
        <div class="detail-info">
          <p class="eyebrow">${escapeHtml(product.category)}</p>
          <h2>${escapeHtml(product.name)}</h2>
          <p class="lead-copy">${escapeHtml(product.shortDesc)}</p>

          ${sameSeries.length > 1 ? `
            <div style="margin-top: 20px;">
              <span class="contact-label" style="display:block;margin-bottom:8px;">Series Configurations</span>
              <div class="detail-variants">
                ${sameSeries.map((v) => `
                  <a href="product-details.html?id=${encodeURIComponent(v.id)}" class="variant-chip${v.id === product.id ? ' is-current' : ''}">${escapeHtml(v.name)}</a>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <table class="spec-table" aria-label="Technical specifications">
            <tbody>
              ${Object.entries(product.specs).map(([k, v]) => `
                <tr><th>${escapeHtml(k)}</th><td>${escapeHtml(v)}</td></tr>
              `).join('')}
            </tbody>
          </table>

          <div class="detail-actions">
            <button type="button" class="btn btn-primary" data-modal-open="quote" data-product-name="${escapeHtml(product.name)}">Get a Quote</button>
            <button type="button" class="btn btn-outline" data-res-index="1">View Datasheet Matrix</button>
          </div>
        </div>
      </div>
    `;

    const relatedGrid = $('#relatedProductGrid');
    if (relatedGrid) {
      const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);
      relatedGrid.innerHTML = related.map(renderProductCard).join('');
    }
  }

  /* ------------------------------------------------------------------------
     Industries, Resources, News & FAQs Renderers
     ------------------------------------------------------------------------ */
  const industriesGrid = $('#industriesGrid');
  if (industriesGrid) {
    industriesGrid.innerHTML = INDUSTRIES.map((ind) => `
      <a href="industries.html" class="industry-tile reveal">
        <img src="${ind.image}" alt="${escapeHtml(ind.alt)}" loading="lazy" width="800" height="600">
        <div class="industry-scrim" aria-hidden="true"></div>
        <div class="industry-content">
          <h3>${escapeHtml(ind.name)}</h3>
          <p>${escapeHtml(ind.desc)}</p>
          <span class="industry-cta">Explore Industry <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"/></svg></span>
        </div>
      </a>
    `).join('');
  }

  const industryDetailList = $('#industryDetailList');
  if (industryDetailList) {
    industryDetailList.innerHTML = INDUSTRIES.map((ind) => `
      <article class="industry-detail-row reveal">
        <div class="industry-detail-img">
          <img src="${ind.image}" alt="${escapeHtml(ind.alt)}" loading="lazy" width="800" height="500">
        </div>
        <div>
          <p class="eyebrow">Controlled Environment Sector</p>
          <h2>${escapeHtml(ind.name)}</h2>
          <p class="lead-copy">${escapeHtml(ind.desc)}</p>
          <p class="body-copy" style="margin-bottom:24px;">${escapeHtml(ind.challenge)}</p>
          <div class="hero-actions" style="margin-bottom:0;">
            <a href="product-details.html?id=${encodeURIComponent(ind.recommendedId)}" class="btn btn-primary">Recommended: ${escapeHtml(ind.recommendedName)}</a>
            <button type="button" class="btn btn-outline" data-modal-open="quote" data-product-name="${escapeHtml(ind.recommendedName)}">Get a Quote</button>
          </div>
        </div>
      </article>
    `).join('');
  }

  const resourcesGrid = $('#resourcesGrid');
  if (resourcesGrid) {
    resourcesGrid.innerHTML = RESOURCES.map((res, idx) => `
      <article class="resource-card reveal">
        <div class="resource-thumb">
          <img src="${res.thumb}" alt="${escapeHtml(res.alt)}" loading="lazy" width="640" height="400">
          ${res.type === 'video' ? `
            <span class="video-play-badge" aria-hidden="true">
              <svg class="icon" viewBox="0 0 24 24"><polygon points="8,5 19,12 8,19" fill="currentColor" stroke="none"/></svg>
            </span>
          ` : ''}
        </div>
        <div class="resource-body">
          <span class="resource-cat">${escapeHtml(res.category)}</span>
          <h3>${escapeHtml(res.title)}</h3>
          <p>${escapeHtml(res.desc)}</p>
          <button type="button" class="btn btn-outline" data-res-index="${idx}">${escapeHtml(res.btnLabel)}</button>
        </div>
      </article>
    `).join('');
  }

  const newsGrid = $('#newsGrid');
  if (newsGrid) {
    newsGrid.innerHTML = NEWS.map((item, idx) => `
      <article class="news-card reveal">
        <div class="news-media">
          <img src="${item.image}" alt="${escapeHtml(item.alt)}" loading="lazy" width="800" height="500">
        </div>
        <div class="news-body">
          <div class="news-meta">
            <span class="news-cat">${escapeHtml(item.category)}</span>
            <span class="news-date">${escapeHtml(item.date)}</span>
          </div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.excerpt)}</p>
          <button type="button" class="btn btn-outline" data-news-index="${idx}">Read More</button>
        </div>
      </article>
    `).join('');
  }

  // FAQs Accordion (Home Page)
  const faqList = $('#faqList');
  if (faqList) {
    faqList.innerHTML = FAQS.map((item, idx) => `
      <div class="faq-item">
        <button type="button" class="faq-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}" aria-controls="faq-panel-${idx}" id="faq-btn-${idx}">
          <span>${escapeHtml(item.q)}</span>
          <span class="faq-icon" aria-hidden="true">
            <svg viewBox="0 0 16 16"><path d="M8 2v12M2 8h12"/></svg>
          </span>
        </button>
        <div class="faq-panel" id="faq-panel-${idx}" role="region" aria-labelledby="faq-btn-${idx}"${idx === 0 ? '' : ' hidden'}>
          <p>${escapeHtml(item.a)}</p>
        </div>
      </div>
    `).join('');

    faqList.addEventListener('click', (e) => {
      const btn = e.target.closest('.faq-trigger');
      if (!btn) return;
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      $$('.faq-trigger', faqList).forEach((other) => {
        other.setAttribute('aria-expanded', 'false');
        const p = document.getElementById(other.getAttribute('aria-controls'));
        if (p) p.hidden = true;
      });
      if (!expanded) {
        btn.setAttribute('aria-expanded', 'true');
        const panel = document.getElementById(btn.getAttribute('aria-controls'));
        if (panel) panel.hidden = false;
      }
    });
  }

  /* ------------------------------------------------------------------------
     Interactive Technology Hotspots
     ------------------------------------------------------------------------ */
  const hotspots = $$('.hotspot');
  if (hotspots.length) {
    const setActiveTech = (idx) => {
      $$('.hotspot').forEach((h) => h.classList.toggle('is-active', h.dataset.tech === String(idx)));
      $$('.callout-card').forEach((c) => c.classList.toggle('is-active', c.dataset.tech === String(idx)));
    };
    $$('.hotspot, .callout-card').forEach((el) => {
      el.addEventListener('click', () => setActiveTech(el.dataset.tech));
    });
  }

  /* ------------------------------------------------------------------------
     Accessible Modal System (<dialog>)
     ------------------------------------------------------------------------ */
  const modal = $('#appModal');
  const modalBody = $('#modalBody');
  let lastFocusedEl = null;

  const openModal = (html) => {
    if (!modal || !modalBody) return;
    lastFocusedEl = document.activeElement;
    modalBody.innerHTML = html;
    if (!modal.open) modal.showModal();
    const closeBtn = $('[data-modal-close]', modal);
    if (closeBtn) closeBtn.focus();
  };

  const closeModal = () => {
    if (modal && modal.open) modal.close();
  };

  if (modal) {
    modal.addEventListener('close', () => {
      modalBody.innerHTML = '';
      if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
        lastFocusedEl.focus();
      }
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.closest('[data-modal-close]')) {
        closeModal();
      }
    });
  }

  const buildProductOptions = (selectedName = '') =>
    `<option value="">Select a cleanroom goggle model…</option>` +
    PRODUCTS.map((p) => `<option value="${escapeHtml(p.name)}"${p.name === selectedName ? ' selected' : ''}>${escapeHtml(p.name)}</option>`).join('') +
    `<option value="Multiple Models / Consultation Needed">Multiple Models / Consultation Needed</option>`;

  const buildCountryOptions = () =>
    `<option value="">Select country…</option>` +
    COUNTRIES.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');

  const renderQuoteForm = (preselectedProduct = '') => `
    <p class="eyebrow">Commercial Quotation</p>
    <h2 id="modalTitle">Get a Quote</h2>
    <p class="form-sub">Provide volume and specification requirements to receive tailored commercial pricing in production.</p>
    <form class="inquiry-form" data-demo-form="quote" novalidate>
      <div class="form-grid">
        <div class="field">
          <label for="q-person">Contact Person <span class="req">*</span></label>
          <input id="q-person" name="contactPerson" type="text" required autocomplete="name" placeholder="Alex Mercer">
        </div>
        <div class="field">
          <label for="q-company">Company Name <span class="req">*</span></label>
          <input id="q-company" name="companyName" type="text" required autocomplete="organization" placeholder="Precision Devices Corp.">
        </div>
        <div class="field">
          <label for="q-email">Email Address <span class="req">*</span></label>
          <input id="q-email" name="email" type="email" required autocomplete="email" placeholder="procurement@company.com">
        </div>
        <div class="field">
          <label for="q-phone">Phone Number <span class="req">*</span></label>
          <input id="q-phone" name="phoneNumber" type="tel" required autocomplete="tel" placeholder="+1 (555) 018-9940">
        </div>
        <div class="field">
          <label for="q-product">Product Selection <span class="req">*</span></label>
          <select id="q-product" name="product" required>${buildProductOptions(preselectedProduct)}</select>
        </div>
        <div class="field">
          <label for="q-qty">Required Quantity <span class="req">*</span></label>
          <input id="q-qty" name="quantity" type="text" required placeholder="e.g. 250 units / quarterly schedule">
        </div>
        <div class="field field-full">
          <label for="q-country">Destination Country <span class="req">*</span></label>
          <select id="q-country" name="destinationCountry" required>${buildCountryOptions()}</select>
        </div>
        <div class="field field-full">
          <label for="q-specs">Product Specifications <span class="req">*</span></label>
          <textarea id="q-specs" name="specifications" rows="3" required placeholder="Specify lens material, direct/indirect ventilation, autoclave or gamma sterilization requirements, or ESD needs..."></textarea>
        </div>
        <div class="field field-full">
          <label for="q-extra">Additional Requirements</label>
          <textarea id="q-extra" name="additionalRequirements" rows="2" placeholder="Delivery timeline, documentation, or multi-site distribution notes..."></textarea>
        </div>
      </div>
      <button type="submit" class="btn btn-primary btn-full">Submit Quote Request</button>
      <div class="form-status" role="status" aria-live="polite"></div>
    </form>
  `;

  const renderResourceModal = (idx) => {
    const res = RESOURCES[idx];
    if (res.type === 'datasheet') {
      return `
        <p class="eyebrow">Technical Specification Matrix</p>
        <h2 id="modalTitle">${escapeHtml(res.title)}</h2>
        <p class="body-copy">Verified technical summary across Klaritex 611, 619, and 650 cleanroom eyewear models. Downloadable PDF datasheets will be connected via WordPress CMS in production.</p>
        <table class="spec-table">
          <thead>
            <tr><th>Model</th><th>Lens &amp; Sterilization</th><th>Compliance</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>650 Universal Hybrid</strong></td><td>Byoxene® (25 kGy) or PC AF 121 (15 autoclave cycles)</td><td>ANSI Z87.1, ISO 16321, D3</td></tr>
            <tr><td><strong>611 Byoxene®</strong></td><td>Byoxene® (up to 20 Beta/Gamma cycles at 25 kGy)</td><td>EN 166 Class 1 (BT)</td></tr>
            <tr><td><strong>611 Polycarbonate AF 121</strong></td><td>PC AF 121 (Frame 40 / AF lens 10 autoclave cycles @ 121°C)</td><td>EN 166, EN 170 (2C-1.2)</td></tr>
            <tr><td><strong>619 Polycarbonate</strong></td><td>Clear PC (up to 30 autoclave cycles @ 121°C), ~84 g OTG</td><td>EN 166, EN 170 Class 1</td></tr>
          </tbody>
        </table>
        <div class="modal-actions">
          <button type="button" class="btn btn-primary" data-modal-open="quote">Get a Quote &amp; Datasheet</button>
          <button type="button" class="btn btn-outline" data-modal-close>Close</button>
        </div>
      `;
    }
    if (res.type === 'video') {
      return `
        <p class="eyebrow">Klaritex Video Center</p>
        <h2 id="modalTitle">${escapeHtml(res.title)}</h2>
        <p class="body-copy">Select any official Klaritex Cleanroom Solutions briefing below to play it inside this preview modal.</p>
        <div id="videoPlayerSlot"></div>
        <div class="video-modal-grid">
          ${VIDEOS.map((v) => `
            <article class="video-tile">
              <img src="${v.thumb}" alt="${escapeHtml(v.title)}">
              <div class="video-tile-body">
                <h3>${escapeHtml(v.title)}</h3>
                <button type="button" class="btn btn-primary btn-sm" data-play-video="${v.id}" data-video-title="${escapeHtml(v.title)}">Play Video</button>
              </div>
            </article>
          `).join('')}
        </div>
      `;
    }
    return `
      <p class="eyebrow">Demo Resource Preview</p>
      <h2 id="modalTitle">${escapeHtml(res.title)}</h2>
      <p class="body-copy" style="margin-bottom: 16px;">${escapeHtml(res.desc)}</p>
      <div class="form-status is-success" style="margin-bottom: 24px;">
        Frontend demo preview: No live PDF download file is hosted in this static prototype. The approved ${escapeHtml(res.category.toLowerCase())} PDF will be uploaded and managed via WordPress CMS during production deployment.
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-primary" data-modal-open="quote">Get a Quote</button>
        <button type="button" class="btn btn-outline" data-modal-close>Close Preview</button>
      </div>
    `;
  };

  const renderNewsModal = (idx) => {
    const item = NEWS[idx];
    return `
      <div class="modal-product-hero" style="padding: 0; overflow: hidden;">
        <img src="${item.image}" alt="${escapeHtml(item.alt)}" style="max-height: 300px; width: 100%; object-fit: cover;">
      </div>
      <p class="eyebrow">${escapeHtml(item.category)} · ${escapeHtml(item.date)}</p>
      <h2 id="modalTitle">${escapeHtml(item.title)}</h2>
      ${item.body.map((p) => `<p class="body-copy" style="margin-bottom: 14px;">${escapeHtml(p)}</p>`).join('')}
      <div class="modal-actions" style="margin-top: 24px;">
        <button type="button" class="btn btn-primary" data-modal-open="quote">Get a Quote</button>
        <button type="button" class="btn btn-outline" data-modal-close>Close Article</button>
      </div>
    `;
  };

  const renderLegalModal = () => `
    <p class="eyebrow">Design Approval Prototype</p>
    <h2 id="modalTitle">Privacy &amp; Demo Notice</h2>
    <p class="body-copy" style="margin-bottom: 14px;">This multi-page website is a static frontend design demonstration created for Klaritex Cleanroom Solutions Inc. client approval.</p>
    <p class="body-copy" style="margin-bottom: 20px;">No analytics scripts, cookies, database persistence, or live email submissions are active in this demo. Full WordPress CMS, Elementor Pro templates, downloadable PDFs, and lead routing will be enabled in the production build.</p>
    <button type="button" class="btn btn-primary" data-modal-close>Understood</button>
  `;

  /* ------------------------------------------------------------------------
     Mobile Nav & Global Event Delegation
     ------------------------------------------------------------------------ */
  const primaryNav = $('#primaryNav');
  const menuToggle = $('#menuToggle');

  const setMobileMenu = (open) => {
    if (!primaryNav || !menuToggle) return;
    primaryNav.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  };

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      setMobileMenu(!primaryNav.classList.contains('is-open'));
    });
  }

  $$('.nav-link').forEach((link) => {
    link.addEventListener('click', () => setMobileMenu(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && primaryNav && primaryNav.classList.contains('is-open')) {
      setMobileMenu(false);
      menuToggle.focus();
    }
  });

  document.addEventListener('click', (e) => {
    const openTrigger = e.target.closest('[data-modal-open]');
    if (openTrigger) {
      e.preventDefault();
      setMobileMenu(false);
      const productName = openTrigger.dataset.productName || '';
      openModal(renderQuoteForm(productName));
      return;
    }

    const resTrigger = e.target.closest('[data-res-index]');
    if (resTrigger) {
      const idx = Number(resTrigger.dataset.resIndex);
      if (!Number.isNaN(idx) && RESOURCES[idx]) openModal(renderResourceModal(idx));
      return;
    }

    const playVideoBtn = e.target.closest('[data-play-video]');
    if (playVideoBtn) {
      const vid = playVideoBtn.dataset.playVideo;
      const title = playVideoBtn.dataset.videoTitle || 'Klaritex Product Video';
      const slot = $('#videoPlayerSlot');
      if (slot) {
        slot.innerHTML = `<iframe class="video-embed-frame" src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(vid)}?autoplay=1" title="${escapeHtml(title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
        slot.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      return;
    }

    const newsTrigger = e.target.closest('[data-news-index]');
    if (newsTrigger) {
      const idx = Number(newsTrigger.dataset.newsIndex);
      if (!Number.isNaN(idx) && NEWS[idx]) openModal(renderNewsModal(idx));
      return;
    }

    if (e.target.closest('[data-legal]')) {
      openModal(renderLegalModal());
    }
  });

  /* ------------------------------------------------------------------------
     Frontend Form Validation (Demo Mode)
     ------------------------------------------------------------------------ */
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  document.addEventListener('submit', (e) => {
    const form = e.target.closest('[data-demo-form]');
    if (!form) return;
    e.preventDefault();

    let firstInvalid = null;
    const statusBox = $('.form-status', form);
    statusBox.classList.remove('is-success');
    statusBox.textContent = '';

    $$('input, select, textarea', form).forEach((field) => {
      const existingErr = field.parentElement.querySelector('.field-error');
      if (existingErr) existingErr.remove();

      const val = field.value.trim();
      let errMsg = '';

      if (field.required && !val) {
        errMsg = 'This field is required.';
      } else if (field.type === 'email' && val && !EMAIL_RE.test(val)) {
        errMsg = 'Please enter a valid business email address.';
      } else if (field.type === 'tel' && val && val.replace(/\D/g, '').length < 7) {
        errMsg = 'Please enter a valid contact number.';
      }

      field.setAttribute('aria-invalid', errMsg ? 'true' : 'false');
      if (errMsg) {
        if (!firstInvalid) firstInvalid = field;
        field.insertAdjacentHTML('afterend', `<span class="field-error">${errMsg}</span>`);
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    statusBox.classList.add('is-success');
    statusBox.textContent = 'Demo submission completed. Live inquiry processing will be enabled during production development.';
    form.reset();
  });

  document.addEventListener('input', (e) => {
    const field = e.target.closest('[data-demo-form] input, [data-demo-form] select, [data-demo-form] textarea');
    if (!field) return;
    if (field.getAttribute('aria-invalid') === 'true' && field.value.trim()) {
      field.setAttribute('aria-invalid', 'false');
      const err = field.parentElement.querySelector('.field-error');
      if (err) err.remove();
    }
  });

  /* ------------------------------------------------------------------------
     Sticky Header & Scroll Reveal
     ------------------------------------------------------------------------ */
  const siteHeader = $('#siteHeader');
  if (siteHeader) {
    const updateHeaderSticky = () => {
      siteHeader.classList.toggle('is-sticky', window.scrollY > 12);
    };
    updateHeaderSticky();
    window.addEventListener('scroll', updateHeaderSticky, { passive: true });
  }

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  $$('.reveal').forEach((el) => revealObserver.observe(el));
})();
