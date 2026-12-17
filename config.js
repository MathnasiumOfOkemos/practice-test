// ============================================================================
// SITE & SCORING CONFIGURATION (config.js)
// Safe to edit independently without touching index.html or questions.js
// ============================================================================

window.APP_CONFIG = {
  companyName: "Mathnasium of Okemos",
  appsScriptUrl: "https://script.google.com/macros/s/AKfycbwqsCNdgZR7RXpuJcRriV-QBj5BhiZJHFQwIXJMkacgNULn2UAqWV41ZJkd4jOGekrlcQ/exec",
  applicationFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSe7AP5SZRREQKgOceTN9GZkq0tPEw7AEOT5wMi1KaqMVKmfmQ/viewform",
  indeedListingURL: "https://www.indeed.com/job/math-instructor-2340de88f50b7995",

  // Printable PDF filenames (uploaded to the same GitHub repository folder)
  printableTestPdfUrl: "practice-test.pdf",
  scoringGuidePdfUrl: "self-scoring-guide.pdf",

  // Timing & Time-Penalty parameters
  targetMinutes: 30,                // Cutoff time in minutes (Screen 2 also uses targetMinutes * 1.5 rounded to 5m)
  penaltyPerMinuteOverCutoff: 0.25, // Multiplied by minutes past targetMinutes, then rounded to nearest 0.25

  // Score interpretation percentage cutoffs (x% and y%)
  strongCutoffPercent: 85,          // x%: at or above this percentage -> strongly suitable
  borderlineCutoffPercent: 65       // y%: at or above this (and below x%) -> borderline / too close to call
};
