// ============================================================================
// SITE & SCORING CONFIGURATION (config.js)
// Safe to edit independently without touching index.html or questions.js
// ============================================================================

window.APP_CONFIG = {
  companyName: "Mathnasium of Okemos",
  contactPhone: "(517) 347-3200",
  appsScriptUrl: "https://script.google.com/macros/s/AKfycbwqsCNdgZR7RXpuJcRriV-QBj5BhiZJHFQwIXJMkacgNULn2UAqWV41ZJkd4jOGekrlcQ/exec",

  // Printable PDF filenames (uploaded to the same GitHub repository folder)
  printableTestPdfUrl: "practice-test.pdf",
  scoringGuidePdfUrl: "self-scoring-guide.pdf",

  // Scoring & Timing parameters
  passingScore: 70,
  pointsPerCorrectAnswer: 15,
  targetMinutes: 30,           // Screen 2 auto-calculates (targetMinutes * 1.5) rounded to nearest 5 mins
  timeBonusOrPenaltyPerMin: 0  // Points subtracted per minute over targetMinutes
};
