// People for looking around (npm run db:test-account). They are invented, and the
// surname shows it. Addresses ending in .test can never belong to a real person.

/** The login to look around with. Both tests are done. */
export const TEST_ACCOUNT = {
  id: "7e57acc0a11e", first: "Test", last: "Account", gender: "woman", dob: "1997-05-20", height: 165, denomination: "CSI", church: "CSI Christ Church", city: "Kochi", state: "Kerala", motherTongue: "Malayalam", education: "Master’s degree", profession: "Teacher", employer: "Public school", about: "This is a test account. It was made to look around the matrimony pages.", family: "", interests: "Reading, Hiking, Music", type: "INFP", points: "4334334334334334334334334", verification: "unverified", startedBy: "individual", daysAgo: 1,
  answers: {
    personality: [2, 4, 5, 8, 10, 11, 14, 16, 18, 20, 21, 24],
    compatibility: [1, 6, 10, 13, 18, 22, 25, 30, 34, 37, 42, 46, 49, 54, 58, 61, 66, 70, 73, 78, 82, 85, 90, 94, 97],
  },
  // Rohan gave this answer, so the test account and Rohan never see each other.
  dealbreakers: [[15, 60]],
};

/** The test account's parent, to see what parents can and cannot do. */
export const TEST_PARENT = { name: "Test Parent", relation: "Mother", email: "parent@sample.test" };

/** Members the test account is matched with. */
export const SAMPLE_MEMBERS = [
  { id: "ee6df357d8a5", first: "Joel", last: "Sample", gender: "man", dob: "1996-04-18", height: 178, denomination: "Mar Thoma", church: "St. Thomas Mar Thoma Church", city: "Kochi", state: "Kerala", motherTongue: "Malayalam", education: "Master’s degree", profession: "Structural engineer", employer: "Private firm", about: "I design bridges during the week and lead the youth choir on Sundays. I am looking for someone who laughs easily and wants a home where friends drop in.", family: "Parents in Kottayam, one younger sister studying medicine.", interests: "Choir, Cycling, Cooking", type: "ENFJ", points: "4443332343333344433343333", verification: "verified", startedBy: "parent", daysAgo: 12 },
  { id: "dd1493b9a80e", first: "Daniel", last: "Sample", gender: "man", dob: "1994-11-02", height: 182, denomination: "CSI", church: "St. Mark’s Cathedral", city: "Bengaluru", state: "Karnataka", motherTongue: "Tamil", education: "Bachelor’s degree", profession: "Product designer", employer: "Software company", about: "Quiet at first, talkative over coffee. I sketch, run and help with the Saturday food programme at church.", family: "Mother is a retired teacher. Elder brother is married and lives in Chennai.", interests: "Drawing, Running, Volunteering", type: "INFJ", points: "4433223332333343432343343", verification: "unverified", startedBy: "individual", daysAgo: 3 },
  { id: "86b6e06a5692", first: "Ashwin", last: "Sample", gender: "man", dob: "1995-07-27", height: 175, denomination: "Syro-Malabar Catholic", church: "St. George Forane Church", city: "Thrissur", state: "Kerala", motherTongue: "Malayalam", education: "Medical degree", profession: "Paediatrician", employer: "Mission hospital", about: "I work with children and never run out of stories. Family dinners matter to me more than big plans.", family: "Joint family with grandparents. Father runs a small press.", interests: "Gardening, Old films, Football", type: "INFP", points: "4443342323433344334343343", verification: "verified", startedBy: "parent", daysAgo: 28 },
  { id: "d24d3222506e", first: "Samuel", last: "Sample", gender: "man", dob: "1993-02-09", height: 180, denomination: "Latin Catholic", church: "Our Lady of the Rosary Church", city: "Panaji", state: "Goa", motherTongue: "Konkani", education: "Bachelor’s degree", profession: "Hotel manager", employer: "Family business", about: "I grew up around guests and music. I like early swims, long lunches and people who say what they think.", family: "Parents and two sisters, all in Goa.", interests: "Guitar, Swimming, Baking", type: "ESFP", points: "3324433434243333434332334", verification: "verified", startedBy: "parent", daysAgo: 40 },
  { id: "fe71e0edde3d", first: "Nithin", last: "Sample", gender: "man", dob: "1997-09-14", height: 172, denomination: "Orthodox", church: "St. Mary’s Orthodox Church", city: "Pune", state: "Maharashtra", motherTongue: "Malayalam", education: "Master’s degree", profession: "Data analyst", employer: "Bank", about: "I like solving things, from spreadsheets to leaking taps. Looking for a steady partnership built on honesty.", family: "Only son. Parents live in Pathanamthitta.", interests: "Chess, Trekking, Reading", type: "INTJ", points: "4343221232333344334233343", verification: "unverified", startedBy: "individual", daysAgo: 5 },
  { id: "976954795c9c", first: "Kevin", last: "Sample", gender: "man", dob: "1992-12-21", height: 185, denomination: "Pentecostal", church: "Grace Assembly", city: "Hyderabad", state: "Telangana", motherTongue: "Telugu", education: "Doctorate", profession: "Research scientist", employer: "National laboratory", about: "I ask a lot of questions and I pray before the big ones. I would move for the right work and the right person.", family: "Father is a pastor. One elder sister in Canada.", interests: "Astronomy, Worship team, Travel", type: "ENTP", points: "4433324343433433433343444", verification: "verified", startedBy: "parent", daysAgo: 17 },
  { id: "15beb817e9a3", first: "Rohan", last: "Sample", gender: "man", dob: "1995-05-30", height: 176, denomination: "CSI", church: "CSI Christ Church", city: "Thiruvananthapuram", state: "Kerala", motherTongue: "Malayalam", education: "Bachelor’s degree", profession: "Pilot", employer: "Airline", about: "Home is wherever I land, but I want one address that stays the same. Independent, tidy and good at goodbyes and hellos.", family: "Parents and one brother in the navy.", interests: "Photography, Surfing, Languages", type: "ISTP", points: "3322224344244212122423223", verification: "unverified", startedBy: "parent", daysAgo: 9 },
  { id: "896dad737b6a", first: "Vivek", last: "Sample", gender: "man", dob: "1996-08-08", height: 170, denomination: "Syro-Malankara Catholic", church: "St. Joseph’s Church", city: "Chennai", state: "Tamil Nadu", motherTongue: "Malayalam", education: "Master’s degree", profession: "School teacher", employer: "Higher secondary school", about: "I teach history and coach the quiz team. I am patient, I cook on weekends and I keep every letter I get.", family: "Parents and a married sister in Tirunelveli.", interests: "History, Cooking, Badminton", type: "ISFJ", points: "4443332222343343443333332", verification: "verified", startedBy: "individual", daysAgo: 21 },
];

/** What is waiting in the test account's requests and messages. */
export const WAITING_REQUEST = { from: "Daniel", note: "Hello! I also teach, on Saturdays at our church. I would like to get to know you." };
export const CHAT = {
  with: "Joel", note: "Hi, I liked what you wrote about music.",
  messages: [["Joel", "Hi! Thank you for accepting my request."], ["Test", "Hello Joel. How long have you led the choir?"], ["Joel", "Almost four years now. Do you sing too?"]],
};
export const SHORTLISTED = "Kevin";
