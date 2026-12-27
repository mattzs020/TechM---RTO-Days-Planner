/**
 * Holidays Database for TechM WFO Attendance & Compliance Calculator
 * Supports Regional Holiday Calendars across India (Bengaluru, Hyderabad, Pune/Mumbai, Chennai, NCR, General)
 * and International Locations (US, UK, Canada, Australia, Singapore, Germany) for 2026–2028.
 *
 * Distinct Holiday Classifications:
 * 1. "mandatory": Company/Regional official holiday (office closed, non-working, zero office hours needed, excludes from required RTO).
 * 2. "optional": Restricted / Floating Holiday (employee choice: can avail off or work normally to earn office credit).
 */

const HOLIDAY_DATABASE = {
  // 🇮🇳 Bengaluru / Bangalore (Karnataka) — TechM Location
  IN_BLR: {
    countryName: "India - Bengaluru",
    regionName: "Bengaluru (Karnataka)",
    currency: "INR",
    defaultWeekend: [0, 6],
    years: {
      2026: [
        { date: "2026-01-01", name: "New Year's Day", type: "Optional", category: "optional" },
        { date: "2026-01-15", name: "Makara Sankranti / Pongal", type: "Gazetted", category: "mandatory" },
        { date: "2026-01-26", name: "Republic Day", type: "National", category: "mandatory" },
        { date: "2026-02-15", name: "Maha Shivaratri", type: "Optional", category: "optional" },
        { date: "2026-03-03", name: "Holi", type: "Optional", category: "optional" },
        { date: "2026-03-20", name: "Chandramana Ugadi", type: "Gazetted (Karnataka)", category: "mandatory" },
        { date: "2026-03-21", name: "Id-ul-Fitr (Ramzan)", type: "Gazetted", category: "mandatory" },
        { date: "2026-04-03", name: "Good Friday", type: "Gazetted", category: "mandatory" },
        { date: "2026-04-14", name: "Dr. B.R. Ambedkar Jayanti", type: "Gazetted", category: "mandatory" },
        { date: "2026-05-01", name: "May Day / Labor Day", type: "Gazetted (Karnataka)", category: "mandatory" },
        { date: "2026-05-27", name: "Bakrid / Eid-ul-Adha", type: "Gazetted", category: "mandatory" },
        { date: "2026-06-26", name: "Muharram", type: "Optional", category: "optional" },
        { date: "2026-08-15", name: "Independence Day", type: "National", category: "mandatory" },
        { date: "2026-08-26", name: "Milad-un-Nabi", type: "Optional", category: "optional" },
        { date: "2026-08-28", name: "Varamahalakshmi Vrata", type: "Optional (Karnataka)", category: "optional" },
        { date: "2026-09-04", name: "Janmashtami", type: "Optional", category: "optional" },
        { date: "2026-09-14", name: "Ganesh Chaturthi / Samvatsari", type: "Gazetted", category: "mandatory" },
        // --- OCTOBER 2026 (User's Exact Specification) ---
        { date: "2026-10-02", name: "Mahatma Gandhi Jayanti", type: "National (Mandate)", category: "mandatory" },
        { date: "2026-10-19", name: "Maha Saptami / Durga Puja", type: "Optional Holiday", category: "optional" },
        { date: "2026-10-20", name: "Maha Ashtami / Ayudha Puja Eve", type: "Optional Holiday", category: "optional" },
        { date: "2026-10-21", name: "Vijayadashami / Ayudha Puja (Bengaluru)", type: "Mandate (Bangalore)", category: "mandatory" },
        { date: "2026-10-26", name: "Maharishi Valmiki Jayanti", type: "Optional Holiday", category: "optional" },
        { date: "2026-10-29", name: "Karwa Chauth", type: "Optional Holiday", category: "optional" },
        // --- NOVEMBER & DECEMBER 2026 ---
        { date: "2026-11-01", name: "Kannada Rajyotsava", type: "Gazetted (Karnataka)", category: "mandatory" },
        { date: "2026-11-08", name: "Naraka Chaturdashi / Deepavali", type: "Gazetted", category: "mandatory" },
        { date: "2026-11-10", name: "Balipadyami / Deepavali Holiday", type: "Gazetted (Karnataka)", category: "mandatory" },
        { date: "2026-11-24", name: "Guru Nanak Jayanti", type: "Optional", category: "optional" },
        { date: "2026-12-24", name: "Christmas Eve", type: "Optional", category: "optional" },
        { date: "2026-12-25", name: "Christmas Day", type: "Gazetted", category: "mandatory" }
      ],
      2027: [
        // --- Official 2027 Bengaluru Holiday Calendar ---
        { date: "2027-01-15", name: "Makar Sankranti", type: "Mandatory", category: "mandatory" },
        { date: "2027-01-26", name: "Republic Day", type: "Mandatory", category: "mandatory" },
        { date: "2027-03-26", name: "Good Friday", type: "Mandatory", category: "mandatory" },
        { date: "2027-04-07", name: "Ugadi", type: "Mandatory", category: "mandatory" },
        { date: "2027-05-17", name: "Bakri Id", type: "Mandatory", category: "mandatory" },
        { date: "2027-08-24", name: "Sri Krishna Janmastami", type: "Mandatory", category: "mandatory" },
        { date: "2027-09-03", name: "Swarna Gouri Vrata", type: "Mandatory", category: "mandatory" },
        { date: "2027-10-28", name: "Diwali", type: "Mandatory", category: "mandatory" },
        { date: "2027-11-01", name: "Kannada Rajyothsava", type: "Mandatory", category: "mandatory" }
      ],
      2028: [
        { date: "2028-01-01", name: "New Year's Day", type: "Optional", category: "optional" },
        { date: "2028-01-15", name: "Makara Sankranti", type: "Gazetted", category: "mandatory" },
        { date: "2028-01-26", name: "Republic Day", type: "National", category: "mandatory" },
        { date: "2028-02-28", name: "Eid-ul-Fitr", type: "Gazetted", category: "mandatory" },
        { date: "2028-03-11", name: "Holi", type: "Optional", category: "optional" },
        { date: "2028-03-27", name: "Ugadi", type: "Gazetted (Karnataka)", category: "mandatory" },
        { date: "2028-04-14", name: "Good Friday & Ambedkar Jayanti", type: "Gazetted", category: "mandatory" },
        { date: "2028-05-01", name: "May Day", type: "Gazetted (Karnataka)", category: "mandatory" },
        { date: "2028-05-05", name: "Bakrid / Eid al-Adha", type: "Gazetted", category: "mandatory" },
        { date: "2028-08-15", name: "Independence Day", type: "National", category: "mandatory" },
        { date: "2028-08-24", name: "Ganesh Chaturthi", type: "Gazetted", category: "mandatory" },
        { date: "2028-10-02", name: "Mahatma Gandhi Jayanti", type: "National", category: "mandatory" },
        { date: "2028-10-27", name: "Ayudha Puja", type: "Optional Holiday", category: "optional" },
        { date: "2028-10-28", name: "Vijayadashami (Bengaluru)", type: "Mandate (Bangalore)", category: "mandatory" },
        { date: "2028-11-01", name: "Kannada Rajyotsava", type: "Gazetted (Karnataka)", category: "mandatory" },
        { date: "2028-11-17", name: "Diwali (Deepavali)", type: "Gazetted", category: "mandatory" },
        { date: "2028-12-02", name: "Guru Nanak Jayanti", type: "Optional", category: "optional" },
        { date: "2028-12-25", name: "Christmas Day", type: "Gazetted", category: "mandatory" }
      ]
    }
  },

  // 🇮🇳 Hyderabad (Telangana / Andhra Pradesh)
  IN_HYD: {
    countryName: "India - Hyderabad",
    regionName: "Hyderabad (Telangana)",
    currency: "INR",
    defaultWeekend: [0, 6],
    years: {
      2026: [
        { date: "2026-01-01", name: "New Year's Day", type: "Optional", category: "optional" },
        { date: "2026-01-14", name: "Bhogi", type: "Gazetted", category: "mandatory" },
        { date: "2026-01-15", name: "Sankranti / Pongal", type: "Gazetted", category: "mandatory" },
        { date: "2026-01-26", name: "Republic Day", type: "National", category: "mandatory" },
        { date: "2026-03-03", name: "Holi", type: "Optional", category: "optional" },
        { date: "2026-03-20", name: "Ugadi", type: "Gazetted", category: "mandatory" },
        { date: "2026-03-21", name: "Id-ul-Fitr (Ramzan)", type: "Gazetted", category: "mandatory" },
        { date: "2026-04-03", name: "Good Friday", type: "Gazetted", category: "mandatory" },
        { date: "2026-04-14", name: "Dr. B.R. Ambedkar Jayanti", type: "Gazetted", category: "mandatory" },
        { date: "2026-05-27", name: "Bakrid", type: "Gazetted", category: "mandatory" },
        { date: "2026-06-02", name: "Telangana Formation Day", type: "State", category: "mandatory" },
        { date: "2026-08-15", name: "Independence Day", type: "National", category: "mandatory" },
        { date: "2026-09-14", name: "Vinayaka Chavithi (Ganesh)", type: "Gazetted", category: "mandatory" },
        { date: "2026-10-02", name: "Mahatma Gandhi Jayanti", type: "National", category: "mandatory" },
        { date: "2026-10-20", name: "Durgashtami", type: "Optional", category: "optional" },
        { date: "2026-10-21", name: "Vijaya Dashami (Dussehra)", type: "Gazetted", category: "mandatory" },
        { date: "2026-11-08", name: "Deepavali", type: "Gazetted", category: "mandatory" },
        { date: "2026-12-25", name: "Christmas Day", type: "Gazetted", category: "mandatory" }
      ],
      2027: [],
      2028: []
    }
  },

  // 🇮🇳 Pune / Mumbai (Maharashtra)
  IN_PUN: {
    countryName: "India - Pune / Mumbai",
    regionName: "Pune / Mumbai (Maharashtra)",
    currency: "INR",
    defaultWeekend: [0, 6],
    years: {
      2026: [
        { date: "2026-01-26", name: "Republic Day", type: "National", category: "mandatory" },
        { date: "2026-02-19", name: "Chhatrapati Shivaji Maharaj Jayanti", type: "State", category: "mandatory" },
        { date: "2026-03-03", name: "Holi (Dhulivandan)", type: "Gazetted", category: "mandatory" },
        { date: "2026-03-20", name: "Gudi Padwa", type: "Gazetted (Maharashtra)", category: "mandatory" },
        { date: "2026-03-21", name: "Ramzan Eid", type: "Gazetted", category: "mandatory" },
        { date: "2026-04-03", name: "Good Friday", type: "Gazetted", category: "mandatory" },
        { date: "2026-04-14", name: "Dr. B.R. Ambedkar Jayanti", type: "Gazetted", category: "mandatory" },
        { date: "2026-05-01", name: "Maharashtra Day", type: "State", category: "mandatory" },
        { date: "2026-05-27", name: "Bakrid", type: "Gazetted", category: "mandatory" },
        { date: "2026-08-15", name: "Independence Day", type: "National", category: "mandatory" },
        { date: "2026-09-14", name: "Ganesh Chaturthi", type: "Gazetted", category: "mandatory" },
        { date: "2026-10-02", name: "Mahatma Gandhi Jayanti", type: "National", category: "mandatory" },
        { date: "2026-10-20", name: "Dussehra (Vijayadashami)", type: "Gazetted", category: "mandatory" },
        { date: "2026-11-08", name: "Diwali (Laxmi Pujan)", type: "Gazetted", category: "mandatory" },
        { date: "2026-11-09", name: "Diwali (Balipratipada)", type: "Gazetted", category: "mandatory" },
        { date: "2026-12-25", name: "Christmas Day", type: "Gazetted", category: "mandatory" }
      ],
      2027: [],
      2028: []
    }
  },

  // 🇮🇳 Chennai (Tamil Nadu)
  IN_CHN: {
    countryName: "India - Chennai",
    regionName: "Chennai (Tamil Nadu)",
    currency: "INR",
    defaultWeekend: [0, 6],
    years: {
      2026: [
        { date: "2026-01-01", name: "New Year's Day", type: "Optional", category: "optional" },
        { date: "2026-01-14", name: "Pongal", type: "Gazetted", category: "mandatory" },
        { date: "2026-01-15", name: "Thiruvalluvar Day", type: "State", category: "mandatory" },
        { date: "2026-01-16", name: "Uzhavar Thirunal", type: "State", category: "mandatory" },
        { date: "2026-01-26", name: "Republic Day", type: "National", category: "mandatory" },
        { date: "2026-03-21", name: "Ramzan Eid", type: "Gazetted", category: "mandatory" },
        { date: "2026-04-03", name: "Good Friday", type: "Gazetted", category: "mandatory" },
        { date: "2026-04-14", name: "Tamil New Year & Ambedkar Jayanti", type: "Gazetted", category: "mandatory" },
        { date: "2026-05-01", name: "May Day", type: "Gazetted", category: "mandatory" },
        { date: "2026-08-15", name: "Independence Day", type: "National", category: "mandatory" },
        { date: "2026-09-14", name: "Vinayakar Chathurthi", type: "Gazetted", category: "mandatory" },
        { date: "2026-10-02", name: "Gandhi Jayanti", type: "National", category: "mandatory" },
        { date: "2026-10-20", name: "Ayutha Pooja", type: "Gazetted", category: "mandatory" },
        { date: "2026-10-21", name: "Vijaya Dasami", type: "Gazetted", category: "mandatory" },
        { date: "2026-11-08", name: "Deepavali", type: "Gazetted", category: "mandatory" },
        { date: "2026-12-25", name: "Christmas Day", type: "Gazetted", category: "mandatory" }
      ],
      2027: [
        // --- Official 2027 Chennai Holiday Calendar ---
        { date: "2027-01-01", name: "New Years Day", type: "Mandatory", category: "mandatory" },
        { date: "2027-01-15", name: "Pongal", type: "Mandatory", category: "mandatory" },
        { date: "2027-01-26", name: "Republic Day", type: "Mandatory", category: "mandatory" },
        { date: "2027-03-10", name: "Ramzan", type: "Mandatory", category: "mandatory" },
        { date: "2027-03-26", name: "Good Friday", type: "Mandatory", category: "mandatory" },
        { date: "2027-04-14", name: "Tamil New Year & Ambedkar Jayanti", type: "Mandatory", category: "mandatory" },
        { date: "2027-08-25", name: "Krishna Jayanthi", type: "Mandatory", category: "mandatory" },
        { date: "2027-10-08", name: "Ayutha Pooja", type: "Mandatory", category: "mandatory" },
        { date: "2027-10-28", name: "Deepavali", type: "Mandatory", category: "mandatory" }
      ],
      2028: []
    }
  },

  // 🇮🇳 Kolkata (West Bengal)
  IN_KOL: {
    countryName: "India - Kolkata",
    regionName: "Kolkata (West Bengal)",
    currency: "INR",
    defaultWeekend: [0, 6],
    years: {
      2026: [
        { date: "2026-01-01", name: "New Years Day", type: "Mandatory", category: "mandatory" },
        { date: "2026-01-26", name: "Republic Day", type: "National", category: "mandatory" },
        { date: "2026-03-03", name: "Doljatra / Holi", type: "Gazetted", category: "mandatory" },
        { date: "2026-03-21", name: "Ramzan", type: "Gazetted", category: "mandatory" },
        { date: "2026-04-03", name: "Good Friday", type: "Gazetted", category: "mandatory" },
        { date: "2026-04-15", name: "Bengali New Year (Nababarsha)", type: "State", category: "mandatory" },
        { date: "2026-08-15", name: "Independence Day", type: "National", category: "mandatory" },
        { date: "2026-10-02", name: "Mahatma Gandhi Jayanti", type: "National", category: "mandatory" },
        { date: "2026-10-19", name: "Maha Saptami", type: "State", category: "mandatory" },
        { date: "2026-10-20", name: "Maha Ashtami / Navami", type: "State", category: "mandatory" },
        { date: "2026-10-21", name: "Vijaya Dashami", type: "Gazetted", category: "mandatory" },
        { date: "2026-11-08", name: "Kali Puja / Deepavali", type: "Gazetted", category: "mandatory" },
        { date: "2026-12-25", name: "Christmas Day", type: "Gazetted", category: "mandatory" }
      ],
      2027: [
        // --- Official 2027 Kolkata Holiday Calendar ---
        { date: "2027-01-01", name: "New Years Day", type: "Mandatory", category: "mandatory" },
        { date: "2027-01-26", name: "Republic Day", type: "Mandatory", category: "mandatory" },
        { date: "2027-03-10", name: "Ramzan", type: "Mandatory", category: "mandatory" },
        { date: "2027-03-22", name: "Doljatra", type: "Mandatory", category: "mandatory" },
        { date: "2027-04-15", name: "Bengali New Year (Nababarsha)", type: "Mandatory", category: "mandatory" },
        { date: "2027-07-05", name: "Rath Yatra", type: "Mandatory", category: "mandatory" },
        { date: "2027-08-25", name: "Janmashtami", type: "Mandatory", category: "mandatory" },
        { date: "2027-10-08", name: "Maha Navami", type: "Mandatory", category: "mandatory" },
        { date: "2027-10-29", name: "Diwali / Deepavali", type: "Mandatory", category: "mandatory" }
      ],
      2028: []
    }
  },
  IN_NCR: {
    countryName: "India - Noida / Delhi NCR",
    regionName: "Noida / Delhi NCR",
    currency: "INR",
    defaultWeekend: [0, 6],
    years: {
      2026: [
        { date: "2026-01-26", name: "Republic Day", type: "National", category: "mandatory" },
        { date: "2026-03-03", name: "Holi", type: "Gazetted", category: "mandatory" },
        { date: "2026-03-21", name: "Id-ul-Fitr", type: "Gazetted", category: "mandatory" },
        { date: "2026-04-03", name: "Good Friday", type: "Gazetted", category: "mandatory" },
        { date: "2026-04-14", name: "Ambedkar Jayanti", type: "Gazetted", category: "mandatory" },
        { date: "2026-05-27", name: "Bakrid", type: "Gazetted", category: "mandatory" },
        { date: "2026-08-15", name: "Independence Day", type: "National", category: "mandatory" },
        { date: "2026-09-04", name: "Janmashtami", type: "Gazetted", category: "mandatory" },
        { date: "2026-10-02", name: "Mahatma Gandhi Jayanti", type: "National", category: "mandatory" },
        { date: "2026-10-20", name: "Dussehra", type: "Gazetted", category: "mandatory" },
        { date: "2026-11-08", name: "Diwali", type: "Gazetted", category: "mandatory" },
        { date: "2026-11-09", name: "Govardhan Puja", type: "Gazetted", category: "mandatory" },
        { date: "2026-11-24", name: "Guru Nanak Jayanti", type: "Gazetted", category: "mandatory" },
        { date: "2026-12-25", name: "Christmas Day", type: "Gazetted", category: "mandatory" }
      ],
      2027: [],
      2028: []
    }
  },

  // 🇮🇳 General All-India Holidays
  IN_GEN: {
    countryName: "India - All-India General",
    regionName: "India (All-India)",
    currency: "INR",
    defaultWeekend: [0, 6],
    years: {
      2026: [
        { date: "2026-01-26", name: "Republic Day", type: "National", category: "mandatory" },
        { date: "2026-03-03", name: "Holi", type: "Gazetted", category: "mandatory" },
        { date: "2026-03-21", name: "Id-ul-Fitr", type: "Gazetted", category: "mandatory" },
        { date: "2026-04-03", name: "Good Friday", type: "Gazetted", category: "mandatory" },
        { date: "2026-04-14", name: "Ambedkar Jayanti", type: "Gazetted", category: "mandatory" },
        { date: "2026-05-27", name: "Bakrid", type: "Gazetted", category: "mandatory" },
        { date: "2026-08-15", name: "Independence Day", type: "National", category: "mandatory" },
        { date: "2026-09-14", name: "Ganesh Chaturthi", type: "Gazetted", category: "mandatory" },
        { date: "2026-10-02", name: "Mahatma Gandhi Jayanti", type: "National", category: "mandatory" },
        { date: "2026-10-20", name: "Dussehra", type: "Gazetted", category: "mandatory" },
        { date: "2026-11-08", name: "Diwali", type: "Gazetted", category: "mandatory" },
        { date: "2026-11-24", name: "Guru Nanak Jayanti", type: "Gazetted", category: "mandatory" },
        { date: "2026-12-25", name: "Christmas Day", type: "Gazetted", category: "mandatory" }
      ],
      2027: [],
      2028: []
    }
  },

  // 🇺🇸 United States
  US: {
    countryName: "United States",
    regionName: "United States",
    defaultWeekend: [0, 6],
    years: {
      2026: [
        { date: "2026-01-01", name: "New Year's Day", type: "Federal", category: "mandatory" },
        { date: "2026-01-19", name: "Martin Luther King Jr. Day", type: "Federal", category: "mandatory" },
        { date: "2026-02-16", name: "Presidents' Day", type: "Federal", category: "mandatory" },
        { date: "2026-05-25", name: "Memorial Day", type: "Federal", category: "mandatory" },
        { date: "2026-06-19", name: "Juneteenth", type: "Federal", category: "mandatory" },
        { date: "2026-07-03", name: "Independence Day (Observed)", type: "Federal", category: "mandatory" },
        { date: "2026-09-07", name: "Labor Day", type: "Federal", category: "mandatory" },
        { date: "2026-10-12", name: "Columbus Day", type: "Federal", category: "optional" },
        { date: "2026-11-11", name: "Veterans Day", type: "Federal", category: "mandatory" },
        { date: "2026-11-26", name: "Thanksgiving Day", type: "Federal", category: "mandatory" },
        { date: "2026-11-27", name: "Day After Thanksgiving", type: "Corporate", category: "mandatory" },
        { date: "2026-12-25", name: "Christmas Day", type: "Federal", category: "mandatory" }
      ],
      2027: [
        // --- Official 2027 USA Holiday Calendar ---
        { date: "2027-01-01", name: "New Years Day", type: "Mandatory", category: "mandatory" },
        { date: "2027-05-31", name: "Memorial Day", type: "Mandatory", category: "mandatory" },
        { date: "2027-07-05", name: "Independence Day (observed)", type: "Mandatory", category: "mandatory" },
        { date: "2027-09-06", name: "Labor Day", type: "Mandatory", category: "mandatory" },
        { date: "2027-11-25", name: "Thanksgiving", type: "Mandatory", category: "mandatory" },
        { date: "2027-11-26", name: "Day After Thanksgiving", type: "Mandatory", category: "mandatory" },
        { date: "2027-12-24", name: "Christmas Day (observed)", type: "Mandatory", category: "mandatory" }
      ],
      2028: [
        { date: "2028-01-01", name: "New Year's Day", type: "Federal", category: "mandatory" },
        { date: "2028-05-29", name: "Memorial Day", type: "Federal", category: "mandatory" },
        { date: "2028-07-04", name: "Independence Day", type: "Federal", category: "mandatory" },
        { date: "2028-09-04", name: "Labor Day", type: "Federal", category: "mandatory" },
        { date: "2028-11-23", name: "Thanksgiving Day", type: "Federal", category: "mandatory" },
        { date: "2028-12-25", name: "Christmas Day", type: "Federal", category: "mandatory" }
      ]
    }
  },

  // 🇬🇧 United Kingdom
  UK: {
    countryName: "United Kingdom",
    regionName: "United Kingdom",
    defaultWeekend: [0, 6],
    years: {
      2026: [
        { date: "2026-01-01", name: "New Year's Day", type: "Bank Holiday", category: "mandatory" },
        { date: "2026-04-03", name: "Good Friday", type: "Bank Holiday", category: "mandatory" },
        { date: "2026-04-06", name: "Easter Monday", type: "Bank Holiday", category: "mandatory" },
        { date: "2026-05-04", name: "Early May Bank Holiday", type: "Bank Holiday", category: "mandatory" },
        { date: "2026-05-25", name: "Spring Bank Holiday", type: "Bank Holiday", category: "mandatory" },
        { date: "2026-08-31", name: "Summer Bank Holiday", type: "Bank Holiday", category: "mandatory" },
        { date: "2026-12-25", name: "Christmas Day", type: "Bank Holiday", category: "mandatory" },
        { date: "2026-12-28", name: "Boxing Day (Substitute)", type: "Bank Holiday", category: "mandatory" }
      ],
      2027: [],
      2028: []
    }
  },

  // 🇨🇦 Canada
  CA: {
    countryName: "Canada",
    regionName: "Canada",
    defaultWeekend: [0, 6],
    years: {
      2026: [
        { date: "2026-01-01", name: "New Year's Day", type: "Statutory", category: "mandatory" },
        { date: "2026-02-16", name: "Family Day", type: "Statutory", category: "mandatory" },
        { date: "2026-04-03", name: "Good Friday", type: "Statutory", category: "mandatory" },
        { date: "2026-05-18", name: "Victoria Day", type: "Statutory", category: "mandatory" },
        { date: "2026-07-01", name: "Canada Day", type: "Statutory", category: "mandatory" },
        { date: "2026-08-03", name: "Civic Holiday", type: "Statutory", category: "mandatory" },
        { date: "2026-09-07", name: "Labour Day", type: "Statutory", category: "mandatory" },
        { date: "2026-10-12", name: "Thanksgiving Day", type: "Statutory", category: "mandatory" },
        { date: "2026-11-11", name: "Remembrance Day", type: "Statutory", category: "mandatory" },
        { date: "2026-12-25", name: "Christmas Day", type: "Statutory", category: "mandatory" },
        { date: "2026-12-26", name: "Boxing Day", type: "Statutory", category: "mandatory" }
      ],
      2027: [],
      2028: []
    }
  },

  // 🇦🇺 Australia
  AU: {
    countryName: "Australia",
    regionName: "Australia",
    defaultWeekend: [0, 6],
    years: {
      2026: [
        { date: "2026-01-01", name: "New Year's Day", type: "Public", category: "mandatory" },
        { date: "2026-01-26", name: "Australia Day", type: "Public", category: "mandatory" },
        { date: "2026-04-03", name: "Good Friday", type: "Public", category: "mandatory" },
        { date: "2026-04-06", name: "Easter Monday", type: "Public", category: "mandatory" },
        { date: "2026-04-25", name: "Anzac Day", type: "Public", category: "mandatory" },
        { date: "2026-06-08", name: "King's Birthday", type: "Public", category: "mandatory" },
        { date: "2026-10-05", name: "Labour Day", type: "Public", category: "mandatory" },
        { date: "2026-12-25", name: "Christmas Day", type: "Public", category: "mandatory" },
        { date: "2026-12-28", name: "Boxing Day (Observed)", type: "Public", category: "mandatory" }
      ],
      2027: [],
      2028: []
    }
  },

  // 🇸🇬 Singapore
  SG: {
    countryName: "Singapore",
    regionName: "Singapore",
    defaultWeekend: [0, 6],
    years: {
      2026: [
        { date: "2026-01-01", name: "New Year's Day", type: "Public", category: "mandatory" },
        { date: "2026-02-17", name: "Chinese New Year Day 1", type: "Public", category: "mandatory" },
        { date: "2026-02-18", name: "Chinese New Year Day 2", type: "Public", category: "mandatory" },
        { date: "2026-03-21", name: "Hari Raya Puasa", type: "Public", category: "mandatory" },
        { date: "2026-04-03", name: "Good Friday", type: "Public", category: "mandatory" },
        { date: "2026-05-01", name: "Labour Day", type: "Public", category: "mandatory" },
        { date: "2026-05-27", name: "Hari Raya Haji", type: "Public", category: "mandatory" },
        { date: "2026-08-09", name: "National Day", type: "Public", category: "mandatory" },
        { date: "2026-11-08", name: "Deepavali", type: "Public", category: "mandatory" },
        { date: "2026-12-25", name: "Christmas Day", type: "Public", category: "mandatory" }
      ],
      2027: [],
      2028: []
    }
  },

  // 🇩🇪 Germany
  DE: {
    countryName: "Germany",
    regionName: "Germany",
    defaultWeekend: [0, 6],
    years: {
      2026: [
        { date: "2026-01-01", name: "Neujahr", type: "National", category: "mandatory" },
        { date: "2026-04-03", name: "Karfreitag", type: "National", category: "mandatory" },
        { date: "2026-04-06", name: "Ostermontag", type: "National", category: "mandatory" },
        { date: "2026-05-01", name: "Tag der Arbeit", type: "National", category: "mandatory" },
        { date: "2026-05-14", name: "Christi Himmelfahrt", type: "National", category: "mandatory" },
        { date: "2026-05-25", name: "Pfingstmontag", type: "National", category: "mandatory" },
        { date: "2026-10-03", name: "Tag der Deutschen Einheit", type: "National", category: "mandatory" },
        { date: "2026-12-25", name: "1. Weihnachtstag", type: "National", category: "mandatory" },
        { date: "2026-12-26", name: "2. Weihnachtstag", type: "National", category: "mandatory" }
      ],
      2027: [],
      2028: []
    }
  }
};

// Backward-compatible alias for "IN" pointing to "IN_BLR"
HOLIDAY_DATABASE["IN"] = HOLIDAY_DATABASE["IN_BLR"];

/**
 * Fetch holidays for a location & year, merged with any custom user holidays.
 * Ensures every holiday object has normalized:
 * - date (YYYY-MM-DD)
 * - name (String)
 * - type (String)
 * - category ("mandatory" | "optional")
 * - isMandatory (boolean)
 * - isOptional (boolean)
 */
function getHolidaysForYear(locationCode, year) {
  const code = locationCode || "IN_BLR";
  const yr = parseInt(year, 10);
  
  // Resolve location object
  const locObj = HOLIDAY_DATABASE[code] || HOLIDAY_DATABASE["IN_BLR"];
  let base = (locObj && locObj.years && locObj.years[yr]) || [];
  
  // Fallback to IN_BLR if target year in sub-region is empty
  if (base.length === 0 && HOLIDAY_DATABASE["IN_BLR"].years[yr]) {
    base = HOLIDAY_DATABASE["IN_BLR"].years[yr];
  }

  // Load custom holidays added by user
  const customStorageKey = `wfo_custom_holidays_v3_${code}_${yr}`;
  let custom = [];
  try {
    const raw = localStorage.getItem(customStorageKey);
    if (raw) custom = JSON.parse(raw);
  } catch (e) {
    console.warn("Could not load custom holidays from storage", e);
  }

  // Combine and de-duplicate by date
  const map = new Map();

  base.forEach(h => {
    const cat = h.category || (h.type && h.type.toLowerCase().includes("optional") ? "optional" : "mandatory");
    map.set(h.date, {
      ...h,
      category: cat,
      isMandatory: cat === "mandatory",
      isOptional: cat === "optional"
    });
  });

  custom.forEach(h => {
    const cat = h.category || "mandatory";
    map.set(h.date, {
      ...h,
      category: cat,
      isMandatory: cat === "mandatory",
      isOptional: cat === "optional",
      isCustom: true
    });
  });

  return Array.from(map.values()).sort((a, b) => a.date.localeCompare(b.date));
}

/**
 * Save a custom or modified holiday for a specific date
 */
function saveCustomHoliday(locationCode, year, dateStr, name, category = "mandatory") {
  const code = locationCode || "IN_BLR";
  const yr = parseInt(year, 10);
  const customStorageKey = `wfo_custom_holidays_v3_${code}_${yr}`;
  let custom = [];
  try {
    const raw = localStorage.getItem(customStorageKey);
    if (raw) custom = JSON.parse(raw);
  } catch (e) {}

  // Remove existing entry for date
  custom = custom.filter(h => h.date !== dateStr);
  if (name && name.trim()) {
    custom.push({
      date: dateStr,
      name: name.trim(),
      type: category === "mandatory" ? "Mandatory Holiday" : "Optional Holiday",
      category: category,
      isCustom: true
    });
  }
  localStorage.setItem(customStorageKey, JSON.stringify(custom));
}

/**
 * Remove a custom holiday override
 */
function removeCustomHoliday(locationCode, year, dateStr) {
  const code = locationCode || "IN_BLR";
  const yr = parseInt(year, 10);
  const customStorageKey = `wfo_custom_holidays_v3_${code}_${yr}`;
  let custom = [];
  try {
    const raw = localStorage.getItem(customStorageKey);
    if (raw) custom = JSON.parse(raw);
  } catch (e) {}
  custom = custom.filter(h => h.date !== dateStr);
  localStorage.setItem(customStorageKey, JSON.stringify(custom));
}

/**
 * Get human-readable location name
 */
function getLocationDisplayName(code) {
  if (HOLIDAY_DATABASE[code]) {
    return HOLIDAY_DATABASE[code].regionName || HOLIDAY_DATABASE[code].countryName;
  }
  return code;
}
