export interface CampusLocation {
  id: string;
  letter: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
}

export interface StateLocations {
  state: string;
  abbr: string;
  campuses: CampusLocation[];
}

export const STATE_LOCATIONS: StateLocations[] = [
  {
    state: "Arkansas",
    abbr: "AR",
    campuses: [
      {
        id: "ar-fort-smith",
        letter: "A",
        name: "Fort Smith",
        address: "4201 Massard Rd, Fort Smith, AR",
        lat: 35.3492,
        lng: -94.3748,
      },
      {
        id: "ar-rogers",
        letter: "B",
        name: "Rogers",
        address: "3900 W New Hope Rd, Rogers, AR",
        lat: 36.3048,
        lng: -94.1674,
      },
    ],
  },
  {
    state: "Colorado",
    abbr: "CO",
    campuses: [
      {
        id: "co-colorado-springs",
        letter: "A",
        name: "Colorado Springs",
        address: "6715 N Academy Blvd, Colorado Springs, CO",
        lat: 38.9284,
        lng: -104.7939,
      },
      {
        id: "co-north-denver",
        letter: "B",
        name: "North Denver",
        address: "11051 Grant St, Northglenn, CO",
        lat: 39.8975,
        lng: -104.9833,
      },
      {
        id: "co-parker",
        letter: "C",
        name: "Parker",
        address: "17899 Cottonwood Dr, Parker, CO",
        lat: 39.5554,
        lng: -104.7774,
      },
    ],
  },
  {
    state: "Florida",
    abbr: "FL",
    campuses: [
      {
        id: "fl-wellington",
        letter: "A",
        name: "Wellington",
        address: "3061 State Road 7, Wellington, FL",
        lat: 26.6458,
        lng: -80.2054,
      },
      {
        id: "fl-west-palm-beach",
        letter: "B",
        name: "West Palm Beach",
        address: "1801 N Military Trail, West Palm Beach, FL",
        lat: 26.7056,
        lng: -80.1128,
      },
    ],
  },
  {
    state: "Iowa",
    abbr: "IA",
    campuses: [
      {
        id: "ia-des-moines",
        letter: "A",
        name: "Des Moines",
        address: "1001 31st St, Des Moines, IA",
        lat: 41.5966,
        lng: -93.6584,
      },
    ],
  },
  {
    state: "Kansas",
    abbr: "KS",
    campuses: [
      {
        id: "ks-derby",
        letter: "A",
        name: "Derby",
        address: "1200 N Rock Rd, Derby, KS",
        lat: 37.5588,
        lng: -97.2458,
      },
      {
        id: "ks-east-wichita",
        letter: "B",
        name: "East Wichita",
        address: "3811 N Webb Rd, Wichita, KS",
        lat: 37.7524,
        lng: -97.2076,
      },
      {
        id: "ks-lenexa",
        letter: "C",
        name: "Lenexa",
        address: "12201 W 87th St Pkwy, Lenexa, KS",
        lat: 38.9708,
        lng: -94.7279,
      },
      {
        id: "ks-overland-park",
        letter: "D",
        name: "Overland Park",
        address: "11700 W 135th St, Overland Park, KS",
        lat: 38.8841,
        lng: -94.7224,
      },
      {
        id: "ks-west-wichita",
        letter: "E",
        name: "West Wichita",
        address: "3210 N Maize Rd, Wichita, KS",
        lat: 37.7418,
        lng: -97.4619,
      },
    ],
  },
  {
    state: "Missouri",
    abbr: "MO",
    campuses: [
      {
        id: "mo-east-kansas-city",
        letter: "A",
        name: "East Kansas City",
        address: "18400 E 40 Hwy, Independence, MO",
        lat: 39.0352,
        lng: -94.3651,
      },
      {
        id: "mo-northland",
        letter: "B",
        name: "Northland",
        address: "9550 N Oak Trafficway, Kansas City, MO",
        lat: 39.2665,
        lng: -94.5764,
      },
      {
        id: "mo-springfield",
        letter: "C",
        name: "Springfield",
        address: "3050 S National Ave, Springfield, MO",
        lat: 37.1583,
        lng: -93.2777,
      },
    ],
  },
  {
    state: "Nebraska",
    abbr: "NE",
    campuses: [
      {
        id: "ne-omaha",
        letter: "A",
        name: "Omaha",
        address: "14555 W Dodge Rd, Omaha, NE",
        lat: 41.2624,
        lng: -96.1422,
      },
      {
        id: "ne-papillion",
        letter: "B",
        name: "Papillion",
        address: "11051 S 84th St, Papillion, NE",
        lat: 41.1489,
        lng: -96.0434,
      },
    ],
  },
  {
    state: "New Mexico",
    abbr: "NM",
    campuses: [
      {
        id: "nm-rio-rancho",
        letter: "A",
        name: "Rio Rancho",
        address: "4200 Meadowlark Ln SE, Rio Rancho, NM",
        lat: 35.2266,
        lng: -106.6634,
      },
    ],
  },
  {
    state: "New York",
    abbr: "NY",
    campuses: [
      {
        id: "ny-albany",
        letter: "A",
        name: "Albany",
        address: "1425 Central Ave, Albany, NY",
        lat: 42.7073,
        lng: -73.8165,
      },
    ],
  },
  {
    state: "Oklahoma",
    abbr: "OK",
    campuses: [
      {
        id: "ok-broadway-britton",
        letter: "A",
        name: "Broadway and Britton",
        address: "9420 N Broadway Ext, Oklahoma City, OK",
        lat: 35.5656,
        lng: -97.5152,
      },
      {
        id: "ok-broken-arrow",
        letter: "B",
        name: "Broken Arrow",
        address: "2420 E Kenosha St, Broken Arrow, OK",
        lat: 36.0609,
        lng: -95.7569,
      },
      {
        id: "ok-catoosa",
        letter: "C",
        name: "Catoosa",
        address: "2020 N Highway 66, Catoosa, OK",
        lat: 36.1973,
        lng: -95.7441,
      },
      {
        id: "ok-edmond",
        letter: "D",
        name: "Edmond",
        address: "4600 E 2nd St, Edmond, OK",
        lat: 35.6528,
        lng: -97.4192,
      },
      {
        id: "ok-jenks",
        letter: "E",
        name: "Jenks",
        address: "1001 S Elm St, Jenks, OK",
        lat: 36.0086,
        lng: -95.9781,
      },
      {
        id: "ok-midtown-tulsa",
        letter: "F",
        name: "Midtown Tulsa",
        address: "7015 E 41st St, Tulsa, OK",
        lat: 36.1041,
        lng: -95.8992,
      },
      {
        id: "ok-midwest-city",
        letter: "G",
        name: "Midwest City",
        address: "6801 SE 29th St, Midwest City, OK",
        lat: 35.4351,
        lng: -97.4041,
      },
      {
        id: "ok-moore",
        letter: "H",
        name: "Moore",
        address: "2916 S Telephone Rd, Moore, OK",
        lat: 35.3095,
        lng: -97.4951,
      },
      {
        id: "ok-mustang",
        letter: "I",
        name: "Mustang",
        address: "1052 E State Highway 152, Mustang, OK",
        lat: 35.3897,
        lng: -97.7072,
      },
      {
        id: "ok-norman",
        letter: "J",
        name: "Norman",
        address: "1600 E Main St, Norman, OK",
        lat: 35.2189,
        lng: -97.4197,
      },
      {
        id: "ok-nw-okc",
        letter: "K",
        name: "Northwest Oklahoma City",
        address: "5561 NW Expressway, Oklahoma City, OK",
        lat: 35.5453,
        lng: -97.6148,
      },
      {
        id: "ok-okc",
        letter: "L",
        name: "Oklahoma City",
        address: "2001 NW 178th St, Edmond, OK",
        lat: 35.6524,
        lng: -97.5477,
      },
      {
        id: "ok-owasso",
        letter: "M",
        name: "Owasso",
        address: "10001 N Garnett Rd, Owasso, OK",
        lat: 36.2925,
        lng: -95.8331,
      },
      {
        id: "ok-shawnee",
        letter: "N",
        name: "Shawnee",
        address: "4400 N Kickapoo Ave, Shawnee, OK",
        lat: 35.3748,
        lng: -96.9292,
      },
      {
        id: "ok-south-okc",
        letter: "O",
        name: "South Oklahoma City",
        address: "7800 S Walker Ave, Oklahoma City, OK",
        lat: 35.3887,
        lng: -97.5215,
      },
      {
        id: "ok-south-tulsa",
        letter: "P",
        name: "South Tulsa",
        address: "11111 S Memorial Dr, Bixby, OK",
        lat: 36.0021,
        lng: -95.8868,
      },
      {
        id: "ok-stillwater",
        letter: "Q",
        name: "Stillwater",
        address: "1919 N Perkins Rd, Stillwater, OK",
        lat: 36.1434,
        lng: -97.0511,
      },
      {
        id: "ok-yukon",
        letter: "R",
        name: "Yukon",
        address: "1101 E Vandament Ave, Yukon, OK",
        lat: 35.4981,
        lng: -97.7278,
      },
      {
        id: "ok-piedmont",
        letter: "S",
        name: "Piedmont",
        address: "11500 NW 164th St, Piedmont, OK",
        lat: 35.6388,
        lng: -97.7341,
      },
    ],
  },
  {
    state: "Tennessee",
    abbr: "TN",
    campuses: [
      {
        id: "tn-hendersonville",
        letter: "A",
        name: "Hendersonville",
        address: "615 W Main St, Hendersonville, TN",
        lat: 36.3029,
        lng: -86.6285,
      },
      {
        id: "tn-knoxville",
        letter: "B",
        name: "Knoxville",
        address: "2815 Knoxville Center Dr, Knoxville, TN",
        lat: 36.0185,
        lng: -83.9114,
      },
      {
        id: "tn-memphis",
        letter: "C",
        name: "Memphis",
        address: "1600 N Germantown Pkwy, Cordova, TN",
        lat: 35.1642,
        lng: -89.7945,
      },
    ],
  },
  {
    state: "Texas",
    abbr: "TX",
    campuses: [
      {
        id: "tx-amarillo",
        letter: "A",
        name: "Amarillo",
        address: "6001 W 45th Ave, Amarillo, TX",
        lat: 35.1611,
        lng: -101.9038,
      },
      {
        id: "tx-fort-worth",
        letter: "B",
        name: "Fort Worth",
        address: "4900 Bryant Irvin Rd, Fort Worth, TX",
        lat: 32.6754,
        lng: -97.4163,
      },
      {
        id: "tx-keller",
        letter: "C",
        name: "Keller",
        address: "1001 Keller Pkwy, Keller, TX",
        lat: 32.9344,
        lng: -97.2435,
      },
      {
        id: "tx-lubbock",
        letter: "D",
        name: "Lubbock",
        address: "4501 66th St, Lubbock, TX",
        lat: 33.5335,
        lng: -101.9082,
      },
      {
        id: "tx-mid-cities",
        letter: "E",
        name: "Mid-Cities",
        address: "2425 N Central Expy, Bedford, TX",
        lat: 32.8492,
        lng: -97.1318,
      },
    ],
  },
];

const CAMPUS_PASTORS = [
  "Brian Atkins",
  "Sam Roberts",
  "Jordan Miller",
  "Taylor Brooks",
  "Caleb Hayes",
  "Marcus Reed",
  "Hannah Foster",
  "Nathan Cole",
];

export interface CampusDetailInfo {
  campus: CampusLocation;
  state: string;
  abbr: string;
  pastor: string;
  phone: string;
}

export function getAllCampusDetails(): CampusDetailInfo[] {
  const list: CampusDetailInfo[] = [];
  let idx = 0;
  for (const s of STATE_LOCATIONS) {
    for (const c of s.campuses) {
      const num = 200 + ((idx * 37) % 700);
      const last = 1000 + ((idx * 419) % 8900);
      list.push({
        campus: c,
        state: s.state,
        abbr: s.abbr,
        pastor: CAMPUS_PASTORS[idx % CAMPUS_PASTORS.length],
        phone: `555-${num}-${last}`,
      });
      idx += 1;
    }
  }
  return list;
}

export function getCampusBySlug(slug: string): CampusDetailInfo {
  const all = getAllCampusDetails();
  return all.find((item) => item.campus.id === slug) ?? all[0];
}
