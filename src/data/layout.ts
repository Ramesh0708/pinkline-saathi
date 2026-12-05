// Official station layout for the Pink Line (Line 3), exactly as listed on the operator's station pages
// at https://punerimetro.in/route/station/pmr-N (N = 1..23). As listed on punerimetro.in, checked 5 Dec 2026.
// Nothing here is invented or inferred: gate numbers, landmarks, platforms, lift/escalator levels and
// facility locations are copied from those pages. Bundled with the app so it works offline.

export interface StationLayout {
  code: string;
  name: string;
  url: string; // source page
  gates: { gate: string; landmark: string }[];
  platforms: { number: string; direction: string }[];
  lifts: { name: string; level: string }[]; // lifts and escalators as listed
  facilities: { name: string; location: string }[];
}

export const LAYOUT_CHECKED = '5 Dec 2026';
export const LAYOUT_SOURCE_NOTE = 'As listed on punerimetro.in, checked 5 Dec 2026';

export const LAYOUT: Record<string, StationLayout> = {
  "PMR1": {
    "code": "PMR 1",
    "name": "Maan",
    "url": "https://punerimetro.in/route/station/pmr-1",
    "gates": [
      {
        "gate": "Gate 01",
        "landmark": "TCS, Megapolis"
      },
      {
        "gate": "Gate 02",
        "landmark": "Eon Homes, Tech Mahindra"
      },
      {
        "gate": "Gate 03",
        "landmark": "Coming Soon"
      }
    ],
    "platforms": [
      {
        "number": "Platform 1",
        "direction": "Civil Court (Down Line)"
      },
      {
        "number": "Platform 2",
        "direction": "Maan Depot (Up Line)"
      }
    ],
    "lifts": [
      {
        "name": "Lift 1",
        "level": "Unpaid - Ground to Platform"
      },
      {
        "name": "Lift 4",
        "level": "Unpaid - Ground to Platform"
      },
      {
        "name": "Lift 8",
        "level": "Paid - Mezzanine to Platform"
      },
      {
        "name": "Lift 9",
        "level": "Paid - Mezzanine to Platform"
      },
      {
        "name": "Escalator 1",
        "level": "Unpaid - Ground to Mezzanine"
      },
      {
        "name": "Escalator 2",
        "level": "Unpaid - Ground to Mezzanine"
      },
      {
        "name": "Escalator 3",
        "level": "Mezzanine to Platform"
      },
      {
        "name": "Escalator 4",
        "level": "Mezzanine to Platform"
      }
    ],
    "facilities": [
      {
        "name": "First Aid",
        "location": "Paid area beside Station Control Room"
      },
      {
        "name": "Wheelchair",
        "location": "First Aid Room"
      },
      {
        "name": "Parking",
        "location": "Available - Paid area beside Station Control Room"
      },
      {
        "name": "Drinking Water",
        "location": "Paid area beside Station Control Room"
      }
    ]
  },
  "PMR2": {
    "code": "PMR 2",
    "name": "Maan - MIDC Circle, Phase II",
    "url": "https://punerimetro.in/route/station/pmr-2",
    "gates": [
      {
        "gate": "Gate 01",
        "landmark": "Embassy Quadron"
      },
      {
        "gate": "Gate 02",
        "landmark": "Maan Depot"
      }
    ],
    "platforms": [
      {
        "number": "Platform 1",
        "direction": "Civil Court (Down Line)"
      },
      {
        "number": "Platform 2",
        "direction": "Maan Depot (Up Line)"
      }
    ],
    "lifts": [
      {
        "name": "Lift 1",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 2",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Lift 4",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 1",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 2",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 4",
        "level": "Paid - Concourse to Platform"
      }
    ],
    "facilities": [
      {
        "name": "First Aid",
        "location": "Paid area beside Station Control Room"
      },
      {
        "name": "Wheelchair",
        "location": "First Aid Room"
      },
      {
        "name": "Parking",
        "location": "Available - Paid area beside Station Control Room"
      },
      {
        "name": "Drinking Water",
        "location": "Paid area beside Station Control Room"
      }
    ]
  },
  "PMR3": {
    "code": "PMR 3",
    "name": "Maan Bus Depot",
    "url": "https://punerimetro.in/route/station/pmr-3",
    "gates": [
      {
        "gate": "Gate 01",
        "landmark": "Dohler"
      },
      {
        "gate": "Gate 02",
        "landmark": "Abhay Bio CNG Pvt Ltd, SWM Plant"
      }
    ],
    "platforms": [
      {
        "number": "Platform 1",
        "direction": "Civil Court (Down Line)"
      },
      {
        "number": "Platform 2",
        "direction": "Maan Depot (Up Line)"
      }
    ],
    "lifts": [
      {
        "name": "Lift 1",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 2",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Lift 4",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 1",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 2",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 4",
        "level": "Paid - Concourse to Platform"
      }
    ],
    "facilities": [
      {
        "name": "First Aid",
        "location": "Paid area beside Station Control Room"
      },
      {
        "name": "Wheelchair",
        "location": "First Aid Room"
      },
      {
        "name": "Parking",
        "location": "Not Available"
      },
      {
        "name": "Drinking Water",
        "location": "Paid area beside Station Control Room"
      }
    ]
  },
  "PMR4": {
    "code": "PMR 4",
    "name": "Hinjawadi Phase II - Circle II",
    "url": "https://punerimetro.in/route/station/pmr-4",
    "gates": [
      {
        "gate": "Gate 01",
        "landmark": "Infosys"
      },
      {
        "gate": "Gate 02",
        "landmark": "TCG International Biotech Park"
      }
    ],
    "platforms": [
      {
        "number": "Platform 1",
        "direction": "Civil Court (Down Line)"
      },
      {
        "number": "Platform 2",
        "direction": "Maan Depot (Up Line)"
      }
    ],
    "lifts": [
      {
        "name": "Lift 1",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 2",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Lift 4",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 1",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 2",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 4",
        "level": "Paid - Concourse to Platform"
      }
    ],
    "facilities": [
      {
        "name": "First Aid",
        "location": "Paid area beside Station Control Room"
      },
      {
        "name": "Wheelchair",
        "location": "First Aid Room"
      },
      {
        "name": "Parking",
        "location": "Not Available"
      },
      {
        "name": "Drinking Water",
        "location": "Paid area beside Station Control Room"
      }
    ]
  },
  "PMR5": {
    "code": "PMR 5",
    "name": "Hinjawadi Phase II - Circle I",
    "url": "https://punerimetro.in/route/station/pmr-5",
    "gates": [
      {
        "gate": "Gate 01",
        "landmark": "Wipro, Infosys"
      },
      {
        "gate": "Gate 02",
        "landmark": "Ibys Hotel"
      }
    ],
    "platforms": [
      {
        "number": "Platform 1",
        "direction": "Civil Court (Down Line)"
      },
      {
        "number": "Platform 2",
        "direction": "Maan Depot (Up Line)"
      }
    ],
    "lifts": [
      {
        "name": "Lift 1",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 2",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Lift 4",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 1",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 2",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 4",
        "level": "Paid - Concourse to Platform"
      }
    ],
    "facilities": [
      {
        "name": "First Aid",
        "location": "Paid area beside Station Control Room"
      },
      {
        "name": "Wheelchair",
        "location": "First Aid Room"
      },
      {
        "name": "Parking",
        "location": "Not Available"
      },
      {
        "name": "Drinking Water",
        "location": "Paid area beside Station Control Room"
      }
    ]
  },
  "PMR6": {
    "code": "PMR 6",
    "name": "Padmabhushan Chowk",
    "url": "https://punerimetro.in/route/station/pmr-6",
    "gates": [
      {
        "gate": "Gate 01",
        "landmark": "Chroma / Terminal 1"
      },
      {
        "gate": "Gate 02",
        "landmark": "Atlas Copco"
      }
    ],
    "platforms": [
      {
        "number": "Platform 1",
        "direction": "Civil Court (Down Line)"
      },
      {
        "number": "Platform 2",
        "direction": "Maan Depot (Up Line)"
      }
    ],
    "lifts": [
      {
        "name": "Lift 1",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 2",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Lift 4",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 1",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 2",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 4",
        "level": "Paid - Concourse to Platform"
      }
    ],
    "facilities": [
      {
        "name": "First Aid",
        "location": "Paid area beside Station Control Room"
      },
      {
        "name": "Wheelchair",
        "location": "First Aid Room"
      },
      {
        "name": "Parking",
        "location": "Not Available"
      },
      {
        "name": "Drinking Water",
        "location": "Paid area beside Station Control Room"
      }
    ]
  },
  "PMR7": {
    "code": "PMR 7",
    "name": "Shree Shiv Chhatrapati Shivaji Maharaj Chowk, Hinjawadi",
    "url": "https://punerimetro.in/route/station/pmr-7",
    "gates": [
      {
        "gate": "Gate 01",
        "landmark": "Shivaji Chowk"
      },
      {
        "gate": "Gate 02",
        "landmark": "Mandi Shivaji Chowk, Birla Soft"
      }
    ],
    "platforms": [
      {
        "number": "Platform 1",
        "direction": "Civil Court (Down Line)"
      },
      {
        "number": "Platform 2",
        "direction": "Maan Depot (Up Line)"
      }
    ],
    "lifts": [
      {
        "name": "Lift 1",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 2",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Lift 4",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 1",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 2",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 4",
        "level": "Paid - Concourse to Platform"
      }
    ],
    "facilities": [
      {
        "name": "First Aid",
        "location": "Paid area beside Station Control Room"
      },
      {
        "name": "Wheelchair",
        "location": "First Aid Room"
      },
      {
        "name": "Parking",
        "location": "Not Available"
      },
      {
        "name": "Drinking Water",
        "location": "Paid area beside Station Control Room"
      }
    ]
  },
  "PMR8": {
    "code": "PMR 8",
    "name": "Hinjawadi Phase I",
    "url": "https://punerimetro.in/route/station/pmr-8",
    "gates": [
      {
        "gate": "Gate 01",
        "landmark": "Hotel Vevanta"
      },
      {
        "gate": "Gate 02",
        "landmark": "Truww Hinjawadi"
      }
    ],
    "platforms": [
      {
        "number": "Platform 1",
        "direction": "Civil Court (Down Line)"
      },
      {
        "number": "Platform 2",
        "direction": "Maan Depot (Up Line)"
      }
    ],
    "lifts": [
      {
        "name": "Lift 1",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 2",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Lift 4",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 1",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 2",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 4",
        "level": "Paid - Concourse to Platform"
      }
    ],
    "facilities": [
      {
        "name": "First Aid",
        "location": "Paid area beside Station Control Room"
      },
      {
        "name": "Wheelchair",
        "location": "First Aid Room"
      },
      {
        "name": "Parking",
        "location": "Not Available"
      },
      {
        "name": "Drinking Water",
        "location": "Paid area beside Station Control Room"
      }
    ]
  },
  "PMR9": {
    "code": "PMR 9",
    "name": "Wakad Chowk",
    "url": "https://punerimetro.in/route/station/pmr-9",
    "gates": [
      {
        "gate": "Gate 01",
        "landmark": "Wakad Chowk"
      },
      {
        "gate": "Gate 02",
        "landmark": "Surya Hospital"
      }
    ],
    "platforms": [
      {
        "number": "Platform 1",
        "direction": "Civil Court (Down Line)"
      },
      {
        "number": "Platform 2",
        "direction": "Maan Depot (Up Line)"
      }
    ],
    "lifts": [
      {
        "name": "Lift 1",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 2",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Lift 4",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 1",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 2",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 4",
        "level": "Paid - Concourse to Platform"
      }
    ],
    "facilities": [
      {
        "name": "First Aid",
        "location": "Paid area beside Station Control Room"
      },
      {
        "name": "Wheelchair",
        "location": "First Aid Room"
      },
      {
        "name": "Parking",
        "location": "Available - Paid area beside Station Control Room"
      },
      {
        "name": "Drinking Water",
        "location": "Paid area beside Station Control Room"
      }
    ]
  },
  "PMR10": {
    "code": "PMR 10",
    "name": "Shree Shiv Chhatrapati Sports Complex, Mahalunge",
    "url": "https://punerimetro.in/route/station/pmr-10",
    "gates": [
      {
        "gate": "Gate 01",
        "landmark": "7 Avenues"
      },
      {
        "gate": "Gate 02",
        "landmark": "Balewadi Stadium"
      }
    ],
    "platforms": [
      {
        "number": "Platform 1",
        "direction": "Civil Court (Down Line)"
      },
      {
        "number": "Platform 2",
        "direction": "Maan Depot (Up Line)"
      }
    ],
    "lifts": [
      {
        "name": "Lift 1",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 2",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Lift 4",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 1",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 2",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 4",
        "level": "Paid - Concourse to Platform"
      }
    ],
    "facilities": [
      {
        "name": "First Aid",
        "location": "Paid area beside Station Control Room"
      },
      {
        "name": "Wheelchair",
        "location": "First Aid Room"
      },
      {
        "name": "Parking",
        "location": "Available - Paid area beside Station Control Room"
      },
      {
        "name": "Drinking Water",
        "location": "Paid area beside Station Control Room"
      }
    ]
  },
  "PMR11": {
    "code": "PMR 11",
    "name": "Mitcon Balewadi",
    "url": "https://punerimetro.in/route/station/pmr-11",
    "gates": [
      {
        "gate": "Gate 01",
        "landmark": "Amartech Park, MIS School"
      },
      {
        "gate": "Gate 02",
        "landmark": "Nic Mar"
      }
    ],
    "platforms": [
      {
        "number": "Platform 1",
        "direction": "Civil Court (Down Line)"
      },
      {
        "number": "Platform 2",
        "direction": "Maan Depot (Up Line)"
      }
    ],
    "lifts": [
      {
        "name": "Lift 1",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 2",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Lift 4",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 1",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 2",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 4",
        "level": "Paid - Concourse to Platform"
      }
    ],
    "facilities": [
      {
        "name": "First Aid",
        "location": "Paid area beside Station Control Room"
      },
      {
        "name": "Wheelchair",
        "location": "First Aid Room"
      },
      {
        "name": "Parking",
        "location": "Not Available"
      },
      {
        "name": "Drinking Water",
        "location": "Paid area beside Station Control Room"
      }
    ]
  },
  "PMR12": {
    "code": "PMR 12",
    "name": "R K Laxman Museum Balewadi",
    "url": "https://punerimetro.in/route/station/pmr-12",
    "gates": [
      {
        "gate": "Gate 01",
        "landmark": "Ridhi Sidhi Society, Smart Works"
      },
      {
        "gate": "Gate 02",
        "landmark": "RK Laxman Museum"
      }
    ],
    "platforms": [
      {
        "number": "Platform 1",
        "direction": "Civil Court (Down Line)"
      },
      {
        "number": "Platform 2",
        "direction": "Maan Depot (Up Line)"
      }
    ],
    "lifts": [
      {
        "name": "Lift 1",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 2",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Lift 4",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 1",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 2",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 4",
        "level": "Paid - Concourse to Platform"
      }
    ],
    "facilities": [
      {
        "name": "First Aid",
        "location": "Paid area beside Station Control Room"
      },
      {
        "name": "Wheelchair",
        "location": "First Aid Room"
      },
      {
        "name": "Parking",
        "location": "Not Available"
      },
      {
        "name": "Drinking Water",
        "location": "Paid area beside Station Control Room"
      }
    ]
  },
  "PMR13": {
    "code": "PMR 13",
    "name": "Balewadi High Street",
    "url": "https://punerimetro.in/route/station/pmr-13",
    "gates": [
      {
        "gate": "Gate 01",
        "landmark": "CRIF High Mark Information Services"
      },
      {
        "gate": "Gate 02",
        "landmark": "Rabindranath Tagore School of Excellence"
      }
    ],
    "platforms": [
      {
        "number": "Platform 1",
        "direction": "Civil Court (Down Line)"
      },
      {
        "number": "Platform 2",
        "direction": "Maan Depot (Up Line)"
      }
    ],
    "lifts": [
      {
        "name": "Lift 1",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 2",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Lift 4",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 1",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 2",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 4",
        "level": "Paid - Concourse to Platform"
      }
    ],
    "facilities": [
      {
        "name": "First Aid",
        "location": "Paid area beside Station Control Room"
      },
      {
        "name": "Wheelchair",
        "location": "First Aid Room"
      },
      {
        "name": "Parking",
        "location": "Not Available"
      },
      {
        "name": "Drinking Water",
        "location": "Paid area beside Station Control Room"
      }
    ]
  },
  "PMR14": {
    "code": "PMR 14",
    "name": "Balewadi Phata",
    "url": "https://punerimetro.in/route/station/pmr-14",
    "gates": [
      {
        "gate": "Gate 01",
        "landmark": "Global Manpower Consultancy Services"
      },
      {
        "gate": "Gate 02",
        "landmark": "Panchshil Business Park"
      }
    ],
    "platforms": [
      {
        "number": "Platform 1",
        "direction": "Civil Court (Down Line)"
      },
      {
        "number": "Platform 2",
        "direction": "Maan Depot (Up Line)"
      }
    ],
    "lifts": [
      {
        "name": "Lift 1",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 2",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Lift 4",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 1",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 2",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 4",
        "level": "Paid - Concourse to Platform"
      }
    ],
    "facilities": [
      {
        "name": "First Aid",
        "location": "Paid area beside Station Control Room"
      },
      {
        "name": "Wheelchair",
        "location": "First Aid Room"
      },
      {
        "name": "Parking",
        "location": "Not Available"
      },
      {
        "name": "Drinking Water",
        "location": "Paid area beside Station Control Room"
      }
    ]
  },
  "PMR15": {
    "code": "PMR 15",
    "name": "Baner Gaon",
    "url": "https://punerimetro.in/route/station/pmr-15",
    "gates": [
      {
        "gate": "Gate 01",
        "landmark": "Central Bank of India"
      },
      {
        "gate": "Gate 02",
        "landmark": "ALLEN Career Institute, Aundh Campus"
      }
    ],
    "platforms": [
      {
        "number": "Platform 1",
        "direction": "Civil Court (Down Line)"
      },
      {
        "number": "Platform 2",
        "direction": "Maan Depot (Up Line)"
      }
    ],
    "lifts": [
      {
        "name": "Lift 1",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 2",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Lift 4",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 1",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 2",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 4",
        "level": "Paid - Concourse to Platform"
      }
    ],
    "facilities": [
      {
        "name": "First Aid",
        "location": "Paid area beside Station Control Room"
      },
      {
        "name": "Wheelchair",
        "location": "First Aid Room"
      },
      {
        "name": "Parking",
        "location": "Not Available"
      },
      {
        "name": "Drinking Water",
        "location": "Paid area beside Station Control Room"
      }
    ]
  },
  "PMR16": {
    "code": "PMR 16",
    "name": "Baner Pashan Link Road",
    "url": "https://punerimetro.in/route/station/pmr-16",
    "gates": [
      {
        "gate": "Gate 01",
        "landmark": "Canara Bank, General Branch"
      },
      {
        "gate": "Gate 02",
        "landmark": "Dhanwantari Hospital"
      }
    ],
    "platforms": [
      {
        "number": "Platform 1",
        "direction": "Civil Court (Down Line)"
      },
      {
        "number": "Platform 2",
        "direction": "Maan Depot (Up Line)"
      }
    ],
    "lifts": [
      {
        "name": "Lift 1",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 2",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Lift 4",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 1",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 2",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 4",
        "level": "Paid - Concourse to Platform"
      }
    ],
    "facilities": [
      {
        "name": "First Aid",
        "location": "Paid area beside Station Control Room"
      },
      {
        "name": "Wheelchair",
        "location": "First Aid Room"
      },
      {
        "name": "Parking",
        "location": "Not Available"
      },
      {
        "name": "Drinking Water",
        "location": "Paid area beside Station Control Room"
      }
    ]
  },
  "PMR17": {
    "code": "PMR 17",
    "name": "Aundh",
    "url": "https://punerimetro.in/route/station/pmr-17",
    "gates": [
      {
        "gate": "Gate 01",
        "landmark": "eleRide Mobility Solutions Pvt"
      },
      {
        "gate": "Gate 02",
        "landmark": "Accenture PDC7"
      }
    ],
    "platforms": [
      {
        "number": "Platform 1",
        "direction": "Civil Court (Down Line)"
      },
      {
        "number": "Platform 2",
        "direction": "Maan Depot (Up Line)"
      }
    ],
    "lifts": [
      {
        "name": "Lift 1",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 2",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Lift 4",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 1",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 2",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 4",
        "level": "Paid - Concourse to Platform"
      }
    ],
    "facilities": [
      {
        "name": "First Aid",
        "location": "Paid area beside Station Control Room"
      },
      {
        "name": "Wheelchair",
        "location": "First Aid Room"
      },
      {
        "name": "Parking",
        "location": "Not Available"
      },
      {
        "name": "Drinking Water",
        "location": "Paid area beside Station Control Room"
      }
    ]
  },
  "PMR18": {
    "code": "PMR 18",
    "name": "Sakal Nagar",
    "url": "https://punerimetro.in/route/station/pmr-18",
    "gates": [
      {
        "gate": "Gate 01",
        "landmark": "Indian Agriculture Research Institute"
      },
      {
        "gate": "Gate 02",
        "landmark": "IISER Chemistry Department"
      }
    ],
    "platforms": [
      {
        "number": "Platform 1",
        "direction": "Civil Court (Down Line)"
      },
      {
        "number": "Platform 2",
        "direction": "Maan Depot (Up Line)"
      }
    ],
    "lifts": [
      {
        "name": "Lift 1",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 2",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Lift 4",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 1",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 2",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 4",
        "level": "Paid - Concourse to Platform"
      }
    ],
    "facilities": [
      {
        "name": "First Aid",
        "location": "Paid area beside Station Control Room"
      },
      {
        "name": "Wheelchair",
        "location": "First Aid Room"
      },
      {
        "name": "Parking",
        "location": "Not Available"
      },
      {
        "name": "Drinking Water",
        "location": "Paid area beside Station Control Room"
      }
    ]
  },
  "PMR19": {
    "code": "PMR 19",
    "name": "Savitribai Phule Pune University",
    "url": "https://punerimetro.in/route/station/pmr-19",
    "gates": [
      {
        "gate": "Gate 01",
        "landmark": "The Children's Clinic and Vaccination Centre"
      },
      {
        "gate": "Gate 02",
        "landmark": "Police Headquarters"
      }
    ],
    "platforms": [
      {
        "number": "Platform 1",
        "direction": "Civil Court (Down Line)"
      },
      {
        "number": "Platform 2",
        "direction": "Maan Depot (Up Line)"
      }
    ],
    "lifts": [
      {
        "name": "Lift 1",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 2",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Lift 4",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 1",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 2",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 4",
        "level": "Paid - Concourse to Platform"
      }
    ],
    "facilities": [
      {
        "name": "First Aid",
        "location": "Paid area beside Station Control Room"
      },
      {
        "name": "Wheelchair",
        "location": "First Aid Room"
      },
      {
        "name": "Parking",
        "location": "Not Available"
      },
      {
        "name": "Drinking Water",
        "location": "Paid area beside Station Control Room"
      }
    ]
  },
  "PMR20": {
    "code": "PMR 20",
    "name": "Bhosale Nagar",
    "url": "https://punerimetro.in/route/station/pmr-20",
    "gates": [
      {
        "gate": "Gate 01",
        "landmark": "Regional Forensic Science Laboratory"
      },
      {
        "gate": "Gate 02",
        "landmark": "Modern College of Arts, Science and Commerce"
      }
    ],
    "platforms": [
      {
        "number": "Platform 1",
        "direction": "Civil Court (Down Line)"
      },
      {
        "number": "Platform 2",
        "direction": "Maan Depot (Up Line)"
      }
    ],
    "lifts": [
      {
        "name": "Lift 3",
        "level": "Unpaid - Ground to Platform"
      },
      {
        "name": "Lift 4",
        "level": "Unpaid - Ground to Platform"
      },
      {
        "name": "Lift 7",
        "level": "Paid - Mezzanine to Platform"
      },
      {
        "name": "Lift 8",
        "level": "Paid - Mezzanine to Platform"
      },
      {
        "name": "Escalator 1",
        "level": "Unpaid - Ground to Mezzanine"
      },
      {
        "name": "Escalator 2",
        "level": "Unpaid - Ground to Mezzanine"
      },
      {
        "name": "Escalator 3",
        "level": "Mezzanine to Platform"
      },
      {
        "name": "Escalator 4",
        "level": "Mezzanine to Platform"
      }
    ],
    "facilities": [
      {
        "name": "First Aid",
        "location": "Paid area beside Station Control Room"
      },
      {
        "name": "Wheelchair",
        "location": "First Aid Room"
      },
      {
        "name": "Parking",
        "location": "Not Available"
      },
      {
        "name": "Drinking Water",
        "location": "Paid area beside Station Control Room"
      }
    ]
  },
  "PMR21": {
    "code": "PMR 21",
    "name": "Agriculture College",
    "url": "https://punerimetro.in/route/station/pmr-21",
    "gates": [
      {
        "gate": "Gate 01",
        "landmark": "Reserve Bank of India College of Agricultural Banking"
      },
      {
        "gate": "Gate 02",
        "landmark": "Symbiosis Centre for Distance Learning (SCDL)"
      }
    ],
    "platforms": [
      {
        "number": "Platform 1",
        "direction": "Civil Court (Down Line)"
      },
      {
        "number": "Platform 2",
        "direction": "Maan Depot (Up Line)"
      }
    ],
    "lifts": [
      {
        "name": "Lift 1",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 2",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Lift 4",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 1",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 2",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 4",
        "level": "Paid - Concourse to Platform"
      }
    ],
    "facilities": [
      {
        "name": "First Aid",
        "location": "Paid area beside Station Control Room"
      },
      {
        "name": "Wheelchair",
        "location": "First Aid Room"
      },
      {
        "name": "Parking",
        "location": "Not Available"
      },
      {
        "name": "Drinking Water",
        "location": "Paid area beside Station Control Room"
      }
    ]
  },
  "PMR22": {
    "code": "PMR 22",
    "name": "Shivaji Nagar",
    "url": "https://punerimetro.in/route/station/pmr-22",
    "gates": [
      {
        "gate": "Gate 01",
        "landmark": "All India Radio, Pune"
      },
      {
        "gate": "Gate 02",
        "landmark": "Shivajinagar Police Chowky"
      }
    ],
    "platforms": [
      {
        "number": "Platform 1",
        "direction": "Civil Court (Down Line)"
      },
      {
        "number": "Platform 2",
        "direction": "Maan Depot (Up Line)"
      }
    ],
    "lifts": [
      {
        "name": "Lift 1",
        "level": "Unpaid - Ground to Platform"
      },
      {
        "name": "Lift 4",
        "level": "Unpaid - Ground to Platform"
      },
      {
        "name": "Lift 7",
        "level": "Paid - Mezzanine to Platform"
      },
      {
        "name": "Lift 8",
        "level": "Paid - Mezzanine to Platform"
      },
      {
        "name": "Escalator 1",
        "level": "Unpaid - Ground to Mezzanine"
      },
      {
        "name": "Escalator 2",
        "level": "Unpaid - Ground to Mezzanine"
      },
      {
        "name": "Escalator 3",
        "level": "Mezzanine to Platform"
      },
      {
        "name": "Escalator 4",
        "level": "Mezzanine to Platform"
      }
    ],
    "facilities": [
      {
        "name": "First Aid",
        "location": "Paid area beside Station Control Room"
      },
      {
        "name": "Wheelchair",
        "location": "First Aid Room"
      },
      {
        "name": "Parking",
        "location": "Not Available"
      },
      {
        "name": "Drinking Water",
        "location": "Paid area beside Station Control Room"
      }
    ]
  },
  "PMR23": {
    "code": "PMR 23",
    "name": "District Court, Pune",
    "url": "https://punerimetro.in/route/station/pmr-23",
    "gates": [
      {
        "gate": "Gate 01",
        "landmark": "District Court"
      },
      {
        "gate": "Gate 02",
        "landmark": "MahaMetro Head Office"
      }
    ],
    "platforms": [
      {
        "number": "Platform 1",
        "direction": "Civil Court (Down Line)"
      },
      {
        "number": "Platform 2",
        "direction": "Maan Depot (Up Line)"
      }
    ],
    "lifts": [
      {
        "name": "Lift 1",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 2",
        "level": "Unpaid - Ground to Concourse"
      },
      {
        "name": "Lift 3",
        "level": "Mezzanine to Platform"
      },
      {
        "name": "Lift 4",
        "level": "Mezzanine to Platform"
      },
      {
        "name": "Escalator 1",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 2",
        "level": "Ground to Unpaid Concourse"
      },
      {
        "name": "Escalator 3",
        "level": "Paid - Concourse to Platform"
      },
      {
        "name": "Escalator 4",
        "level": "Paid - Concourse to Platform"
      }
    ],
    "facilities": [
      {
        "name": "First Aid",
        "location": "Paid area beside Station Control Room"
      },
      {
        "name": "Wheelchair",
        "location": "First Aid Room"
      },
      {
        "name": "Parking",
        "location": "Not Available"
      },
      {
        "name": "Drinking Water",
        "location": "Paid area beside Station Control Room"
      }
    ]
  }
};

export const layoutFor = (id: string): StationLayout | undefined => LAYOUT[id];
