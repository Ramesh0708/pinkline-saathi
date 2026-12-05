// Official station layout for the Pink Line (Line 3), exactly as listed on the operator's station pages
// at https://punerimetro.in/route/station/pmr-N (N = 1..23). As listed on punerimetro.in, checked 5 Dec 2026.
// Nothing here is invented or inferred: gate numbers, landmarks, platforms, lift/escalator levels,
// facility locations, and emergency/transport entries are copied from those pages. Bundled so it works offline.

export interface NearbyPlace {
  type: string;
  name: string;
  distance?: string;
  walking?: string;
  car?: string;
}

export interface StationLayout {
  code: string;
  name: string;
  url: string; // source page
  gates: { gate: string; landmark: string }[];
  platforms: { number: string; direction: string }[];
  lifts: { name: string; level: string }[]; // lifts and escalators as listed
  facilities: { name: string; location: string }[];
  emergency: NearbyPlace[];
  transport: NearbyPlace[];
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
    ],
    "emergency": [
      {
        "type": "Hospital",
        "name": "Farmazia Hospital",
        "distance": "2.4 km",
        "walking": "29 min",
        "car": "8 min"
      },
      {
        "type": "Police Station",
        "name": "Hinjawadi Police Station, Pimpri-Chinchwad Police Commissionerate",
        "distance": "3.1 km",
        "walking": "37 min",
        "car": "10 min"
      },
      {
        "type": "Fire Brigade",
        "name": "Hinjawadi Fire Station, PCMC Fire Brigade",
        "distance": "4.4 km",
        "walking": "54 min",
        "car": "12 min"
      }
    ],
    "transport": [
      {
        "type": "Airport",
        "name": "Pune International Airport",
        "distance": "27 km",
        "car": "50 min"
      },
      {
        "type": "Railway Station",
        "name": "Pune Junction Railway Station",
        "distance": "23 km",
        "car": "45 min"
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
    ],
    "emergency": [
      {
        "type": "Hospital",
        "name": "Ruby Hall Clinic, Hinjawadi",
        "distance": "1.1 km",
        "walking": "14 min",
        "car": "5 min"
      },
      {
        "type": "Police Station",
        "name": "Hinjawadi Police Station, PCMC",
        "distance": "1.4 km",
        "walking": "17 min",
        "car": "6 min"
      },
      {
        "type": "Fire Brigade",
        "name": "Hinjawadi Fire Station, PCMC",
        "distance": "3.7 km",
        "walking": "44 min",
        "car": "10 min"
      }
    ],
    "transport": [
      {
        "type": "Airport",
        "name": "-",
        "distance": "25 km",
        "car": "48 min"
      },
      {
        "type": "Railway Station",
        "name": "Pune Junction Railway Station",
        "distance": "21 km",
        "car": "42 min"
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
    ],
    "emergency": [
      {
        "type": "Hospital",
        "name": "LifeTree Hospital",
        "distance": "1.9 km",
        "walking": "23 min",
        "car": "6 min"
      },
      {
        "type": "Police Station",
        "name": "Hinjawadi Police Station, PCMC",
        "distance": "2.0 km",
        "walking": "24 min",
        "car": "7 min"
      },
      {
        "type": "Fire Brigade",
        "name": "Hinjawadi Fire Station, PCMC",
        "distance": "4.1 km",
        "walking": "49 min",
        "car": "11 min"
      }
    ],
    "transport": [
      {
        "type": "Airport",
        "name": "-",
        "distance": "26 km",
        "car": "49 min"
      },
      {
        "type": "Railway Station",
        "name": "Pune Junction Railway Station",
        "distance": "22 km",
        "car": "43 min"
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
    ],
    "emergency": [
      {
        "type": "Hospital",
        "name": "Hinjawadi Superspeciality Hospital",
        "distance": "950 m",
        "walking": "11 min",
        "car": "4 min"
      },
      {
        "type": "Police Station",
        "name": "Hinjawadi Police Station, PCMC",
        "distance": "1.2 km",
        "walking": "15 min",
        "car": "5 min"
      },
      {
        "type": "Fire Brigade",
        "name": "Hinjawadi Fire Station, PCMC",
        "distance": "3.4 km",
        "walking": "41 min",
        "car": "9 min"
      }
    ],
    "transport": [
      {
        "type": "Airport",
        "name": "-",
        "distance": "24 km",
        "car": "46 min"
      },
      {
        "type": "Railway Station",
        "name": "Pune Junction Railway Station",
        "distance": "20 km",
        "car": "40 min"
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
    ],
    "emergency": [
      {
        "type": "Hospital",
        "name": "Sanjeevani Hospital",
        "distance": "1.6 km",
        "walking": "19 min",
        "car": "6 min"
      },
      {
        "type": "Police Station",
        "name": "Hinjawadi Police Station, PCMC",
        "distance": "2.0 km",
        "walking": "24 min",
        "car": "7 min"
      },
      {
        "type": "Fire Brigade",
        "name": "Hinjawadi Fire Station, PCMC",
        "distance": "4.0 km",
        "walking": "48 min",
        "car": "11 min"
      }
    ],
    "transport": [
      {
        "type": "Airport",
        "name": "-",
        "distance": "23 km",
        "car": "44 min"
      },
      {
        "type": "Railway Station",
        "name": "Pune Junction Railway Station",
        "distance": "19 km",
        "car": "38 min"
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
    ],
    "emergency": [
      {
        "type": "Hospital",
        "name": "Hinjawadi Superspeciality Hospital",
        "distance": "2.7 km",
        "walking": "33 min",
        "car": "9 min"
      },
      {
        "type": "Police Station",
        "name": "Hinjawadi Police Station, PCMC",
        "distance": "2.4 km",
        "walking": "29 min",
        "car": "8 min"
      },
      {
        "type": "Fire Brigade",
        "name": "Hinjawadi Fire Station, PCMC",
        "distance": "4.8 km",
        "walking": "58 min",
        "car": "13 min"
      }
    ],
    "transport": [
      {
        "type": "Airport",
        "name": "-",
        "distance": "22 km",
        "car": "42 min"
      },
      {
        "type": "Railway Station",
        "name": "Shivajinagar Railway Station",
        "distance": "18 km",
        "car": "35 min"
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
    ],
    "emergency": [
      {
        "type": "Hospital",
        "name": "Ruby Hall Clinic, Hinjawadi",
        "distance": "1.3 km",
        "walking": "16 min",
        "car": "5 min"
      },
      {
        "type": "Police Station",
        "name": "Hinjawadi Police Station, PCMC",
        "distance": "1.7 km",
        "walking": "21 min",
        "car": "6 min"
      },
      {
        "type": "Fire Brigade",
        "name": "Hinjawadi Fire Station, PCMC",
        "distance": "4.2 km",
        "walking": "50 min",
        "car": "12 min"
      }
    ],
    "transport": [
      {
        "type": "Airport",
        "name": "-",
        "distance": "21 km",
        "car": "40 min"
      },
      {
        "type": "Railway Station",
        "name": "Shivajinagar Railway Station",
        "distance": "17 km",
        "car": "33 min"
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
    ],
    "emergency": [
      {
        "type": "Hospital",
        "name": "Sanjeevani Hospital",
        "distance": "1.0 km",
        "walking": "13 min",
        "car": "4 min"
      },
      {
        "type": "Police Station",
        "name": "Hinjawadi Police Station, PCMC",
        "distance": "1.4 km",
        "walking": "17 min",
        "car": "6 min"
      },
      {
        "type": "Fire Brigade",
        "name": "Hinjawadi Fire Station, PCMC",
        "distance": "3.9 km",
        "walking": "47 min",
        "car": "11 min"
      }
    ],
    "transport": [
      {
        "type": "Airport",
        "name": "-",
        "distance": "20 km",
        "car": "38 min"
      },
      {
        "type": "Railway Station",
        "name": "Shivajinagar Railway Station",
        "distance": "16 km",
        "car": "31 min"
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
    ],
    "emergency": [
      {
        "type": "Hospital",
        "name": "Surya Mother & Child Super Speciality Hospital",
        "distance": "850 m",
        "walking": "10 min",
        "car": "4 min"
      },
      {
        "type": "Police Station",
        "name": "Wakad Police Station, Pimpri-Chinchwad Police Commissionerate",
        "distance": "950 m",
        "walking": "11 min",
        "car": "5 min"
      },
      {
        "type": "Fire Brigade",
        "name": "Wakad Fire Station, PCMC Fire Brigade",
        "distance": "1.7 km",
        "walking": "21 min",
        "car": "6 min"
      }
    ],
    "transport": [
      {
        "type": "Airport",
        "name": "-",
        "distance": "19 km",
        "car": "36 min"
      },
      {
        "type": "Railway Station",
        "name": "Pimpri Railway Station",
        "distance": "11 km",
        "car": "24 min"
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
    ],
    "emergency": [
      {
        "type": "Hospital",
        "name": "Manipal Hospitals, Baner",
        "distance": "1.2 km",
        "walking": "15 min",
        "car": "5 min"
      },
      {
        "type": "Police Station",
        "name": "Baner Police Station, Pune City Police",
        "distance": "2.1 km",
        "walking": "26 min",
        "car": "7 min"
      },
      {
        "type": "Fire Brigade",
        "name": "Aundh Fire Station, Pune Municipal Corporation",
        "distance": "2.9 km",
        "walking": "35 min",
        "car": "9 min"
      }
    ],
    "transport": [
      {
        "type": "Airport",
        "name": "-",
        "distance": "18 km",
        "car": "34 min"
      },
      {
        "type": "Railway Station",
        "name": "Shivajinagar Railway Station",
        "distance": "14 km",
        "car": "28 min"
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
    ],
    "emergency": [
      {
        "type": "Hospital",
        "name": "Jupiter Hospital",
        "distance": "1.4 km",
        "walking": "17 min",
        "car": "5 min"
      },
      {
        "type": "Police Station",
        "name": "Baner Police Station, Pune City Police",
        "distance": "1.9 km",
        "walking": "23 min",
        "car": "7 min"
      },
      {
        "type": "Fire Brigade",
        "name": "Aundh Fire Station, Pune Municipal Corporation",
        "distance": "3.1 km",
        "walking": "37 min",
        "car": "9 min"
      }
    ],
    "transport": [
      {
        "type": "Airport",
        "name": "-",
        "distance": "17 km",
        "car": "32 min"
      },
      {
        "type": "Railway Station",
        "name": "Shivajinagar Railway Station",
        "distance": "13 km",
        "car": "26 min"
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
    ],
    "emergency": [
      {
        "type": "Hospital",
        "name": "Accord Multispeciality Hospital",
        "distance": "950 m",
        "walking": "12 min",
        "car": "4 min"
      },
      {
        "type": "Police Station",
        "name": "Baner Police Station, Pune City Police",
        "distance": "1.7 km",
        "walking": "21 min",
        "car": "6 min"
      },
      {
        "type": "Fire Brigade",
        "name": "Aundh Fire Station, Pune Municipal Corporation",
        "distance": "2.7 km",
        "walking": "33 min",
        "car": "8 min"
      }
    ],
    "transport": [
      {
        "type": "Airport",
        "name": "-",
        "distance": "16 km",
        "car": "30 min"
      },
      {
        "type": "Railway Station",
        "name": "Shivajinagar Railway Station",
        "distance": "12 km",
        "car": "24 min"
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
    ],
    "emergency": [
      {
        "type": "Hospital",
        "name": "Jupiter Hospital",
        "distance": "1.1 km",
        "walking": "15 min",
        "car": "4 min"
      },
      {
        "type": "Police Station",
        "name": "Baner Police Station",
        "distance": "1.4 km",
        "walking": "18 min",
        "car": "5 min"
      },
      {
        "type": "Fire Brigade",
        "name": "Baner Fire Station",
        "distance": "2.1 km",
        "walking": "28 min",
        "car": "7 min"
      }
    ],
    "transport": [
      {
        "type": "Airport",
        "name": "-",
        "distance": "18 km",
        "car": "40 min"
      },
      {
        "type": "Railway Station",
        "name": "Shivajinagar Railway Station",
        "distance": "9 km",
        "car": "20 min"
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
    ],
    "emergency": [
      {
        "type": "Hospital",
        "name": "Manipal Hospitals, Baner",
        "distance": "700 m",
        "walking": "10 min",
        "car": "3 min"
      },
      {
        "type": "Police Station",
        "name": "Baner Police Station",
        "distance": "1.0 km",
        "walking": "13 min",
        "car": "4 min"
      },
      {
        "type": "Fire Brigade",
        "name": "Baner Fire Station",
        "distance": "1.6 km",
        "walking": "21 min",
        "car": "5 min"
      }
    ],
    "transport": [
      {
        "type": "Airport",
        "name": "-",
        "distance": "17 km",
        "car": "35 min"
      },
      {
        "type": "Railway Station",
        "name": "Shivajinagar Railway Station",
        "distance": "8 km",
        "car": "18 min"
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
    ],
    "emergency": [
      {
        "type": "Hospital",
        "name": "Benecare Mother & Child Superspeciality Hospital",
        "distance": "1.2 km",
        "walking": "16 min",
        "car": "5 min"
      },
      {
        "type": "Police Station",
        "name": "Baner Police Station",
        "distance": "1.3 km",
        "walking": "17 min",
        "car": "5 min"
      },
      {
        "type": "Fire Brigade",
        "name": "Baner Fire Station",
        "distance": "1.9 km",
        "walking": "25 min",
        "car": "6 min"
      }
    ],
    "transport": [
      {
        "type": "Airport",
        "name": "-",
        "distance": "16 km",
        "car": "35 min"
      },
      {
        "type": "Railway Station",
        "name": "Shivajinagar Railway Station",
        "distance": "7 km",
        "car": "16 min"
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
    ],
    "emergency": [
      {
        "type": "Hospital",
        "name": "Cloudnine Hospital, Baner",
        "distance": "900 m",
        "walking": "12 min",
        "car": "4 min"
      },
      {
        "type": "Police Station",
        "name": "Chatushringi Police Station",
        "distance": "1.7 km",
        "walking": "22 min",
        "car": "6 min"
      },
      {
        "type": "Fire Brigade",
        "name": "Aundh Fire Station",
        "distance": "2.2 km",
        "walking": "29 min",
        "car": "7 min"
      }
    ],
    "transport": [
      {
        "type": "Airport",
        "name": "-",
        "distance": "15 km",
        "car": "32 min"
      },
      {
        "type": "Railway Station",
        "name": "Shivajinagar Railway Station",
        "distance": "6 km",
        "car": "15 min"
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
    ],
    "emergency": [
      {
        "type": "Hospital",
        "name": "Sanjivani Shashwat Hospital",
        "distance": "850 m",
        "walking": "11 min",
        "car": "4 min"
      },
      {
        "type": "Police Station",
        "name": "Aundh Police Station",
        "distance": "500 m",
        "walking": "7 min",
        "car": "2 min"
      },
      {
        "type": "Fire Brigade",
        "name": "Aundh Fire Station",
        "distance": "1.4 km",
        "walking": "18 min",
        "car": "5 min"
      }
    ],
    "transport": [
      {
        "type": "Airport",
        "name": "-",
        "distance": "14 km",
        "car": "30 min"
      },
      {
        "type": "Railway Station",
        "name": "Shivajinagar Railway Station",
        "distance": "5 km",
        "car": "12 min"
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
    ],
    "emergency": [
      {
        "type": "Hospital",
        "name": "MJM Hospital",
        "distance": "1.5 km",
        "walking": "20 min",
        "car": "6 min"
      },
      {
        "type": "Police Station",
        "name": "Chatushringi Police Station",
        "distance": "1.3 km",
        "walking": "17 min",
        "car": "5 min"
      },
      {
        "type": "Fire Brigade",
        "name": "Aundh Fire Station",
        "distance": "1.8 km",
        "walking": "23 min",
        "car": "6 min"
      }
    ],
    "transport": [
      {
        "type": "Airport",
        "name": "-",
        "distance": "13 km",
        "car": "28 min"
      },
      {
        "type": "Railway Station",
        "name": "Shivajinagar Railway Station",
        "distance": "4 km",
        "car": "10 min"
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
    ],
    "emergency": [
      {
        "type": "Hospital",
        "name": "Sanjivani Shashwat Hospital",
        "distance": "1.8 km",
        "walking": "24 min",
        "car": "7 min"
      },
      {
        "type": "Police Station",
        "name": "Chatushringi Police Station",
        "distance": "900 m",
        "walking": "12 min",
        "car": "4 min"
      },
      {
        "type": "Fire Brigade",
        "name": "Aundh Fire Station",
        "distance": "2.0 km",
        "walking": "26 min",
        "car": "6 min"
      }
    ],
    "transport": [
      {
        "type": "Airport",
        "name": "-",
        "distance": "12 km",
        "car": "27 min"
      },
      {
        "type": "Railway Station",
        "name": "Shivajinagar Railway Station",
        "distance": "3 km",
        "car": "8 min"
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
    ],
    "emergency": [
      {
        "type": "Hospital",
        "name": "MJM Hospital",
        "distance": "1.4 km",
        "walking": "18 min",
        "car": "5 min"
      },
      {
        "type": "Police Station",
        "name": "Chatushringi Police Station",
        "distance": "700 m",
        "walking": "10 min",
        "car": "3 min"
      },
      {
        "type": "Fire Brigade",
        "name": "Aundh Fire Station",
        "distance": "2.3 km",
        "walking": "30 min",
        "car": "7 min"
      }
    ],
    "transport": [
      {
        "type": "Airport",
        "name": "-",
        "distance": "11 km",
        "car": "25 min"
      },
      {
        "type": "Railway Station",
        "name": "Shivajinagar Railway Station",
        "distance": "2 km",
        "car": "6 min"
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
    ],
    "emergency": [
      {
        "type": "Hospital",
        "name": "Sancheti Hospital",
        "distance": "800 m",
        "walking": "11 min",
        "car": "4 min"
      },
      {
        "type": "Police Station",
        "name": "Shivajinagar Police Station",
        "distance": "600 m",
        "walking": "8 min",
        "car": "3 min"
      },
      {
        "type": "Fire Brigade",
        "name": "Shivajinagar Fire Station",
        "distance": "900 m",
        "walking": "12 min",
        "car": "4 min"
      }
    ],
    "transport": [
      {
        "type": "Airport",
        "name": "-",
        "distance": "10 km",
        "car": "24 min"
      },
      {
        "type": "Railway Station",
        "name": "Shivajinagar Railway Station",
        "distance": "1.2 km",
        "car": "4 min"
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
    ],
    "emergency": [
      {
        "type": "Hospital",
        "name": "Sancheti Hospital",
        "distance": "750 m",
        "walking": "10 min",
        "car": "3 min"
      },
      {
        "type": "Police Station",
        "name": "Shivajinagar Police Station",
        "distance": "400 m",
        "walking": "5 min",
        "car": "2 min"
      },
      {
        "type": "Fire Brigade",
        "name": "Shivajinagar Fire Station",
        "distance": "700 m",
        "walking": "10 min",
        "car": "3 min"
      }
    ],
    "transport": [
      {
        "type": "Airport",
        "name": "-",
        "distance": "10 km",
        "car": "23 min"
      },
      {
        "type": "Railway Station",
        "name": "Shivajinagar Railway Station",
        "distance": "300 m",
        "car": "2 min"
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
    ],
    "emergency": [
      {
        "type": "Hospital",
        "name": "Ruby Hall Clinic, Sassoon Road",
        "distance": "2.3 km",
        "walking": "30 min",
        "car": "8 min"
      },
      {
        "type": "Police Station",
        "name": "Bund Garden Police Station",
        "distance": "900 m",
        "walking": "12 min",
        "car": "4 min"
      },
      {
        "type": "Fire Brigade",
        "name": "Pune Fire Brigade Headquarters, Bhavani Peth",
        "distance": "3.5 km",
        "walking": "45 min",
        "car": "10 min"
      }
    ],
    "transport": [
      {
        "type": "Airport",
        "name": "-",
        "distance": "9 km",
        "car": "22 min"
      },
      {
        "type": "Railway Station",
        "name": "Pune Junction Railway Station",
        "distance": "2 km",
        "car": "8 min"
      }
    ]
  }
};

export const layoutFor = (id: string): StationLayout | undefined => LAYOUT[id];
