// ============================================================================
// ASSESSMENT QUESTIONS (questions.js)
//
// Structure for each question:
// - prompt: Question text (wrap inline LaTeX in \( ... \) and block in \[ ... \])
// - options: Array of 8 objects (A through H):
//     {
//       text: "Answer text",
//       points: 1 (exact correct answer) OR 0 / 0.25 / 0.5 / 0.75 (partial/zero credit),
//       feedback: "Explanation shown in Scoring details if selected"
//     }
// ============================================================================

window.ASSESSMENT_QUESTIONS = [
  {
    prompt: "What percent of \\( 4\\frac{1}{6} \\) is equal to \\( 12\\frac{1}{2}\\% \\) of \\( 3\\frac{1}{3} \\)?",
    options: [
      {
        text: "\\( 41\\frac{2}{3}\\% \\)",
        points: 0.25,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( 0.1 \\)",
        points: 0.75,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( \\frac{5}{32} \\)",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( 10\\% \\)",
        points: 1,
        feedback: ""
      },
      {
        text: "\\( 12\\frac{1}{2}\\% \\)",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( \\frac{1}{10} \\)",
        points: 0.75,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( 1\\% \\)",
        points: 0.25,
        feedback: "Placeholder explanation."
      },
      {
        text: "None of these",
        points: 0,
        feedback: "Placeholder explanation."
      }
    ]
  },
  {
    prompt: "Find all real solutions for \\( x \\): \\[ 3x^4 - 32x^2 = 48 \\]",
    options: [
      {
        text: "\\( -\\frac{4}{3} \\text{ and } 12 \\)",
        points: 0.25,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( \\pm\\sqrt{12} \\)",
        points: 0.5,
        feedback: "Placeholder explanation."
      },
      {
        text: "No real solutions",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( \\pm\\frac{2i\\sqrt{3}}{3} \\text{ and } \\pm 2\\sqrt{3} \\)",
        points: 0.5,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( 0 \\text{ and } \\pm\\frac{4\\sqrt{6}}{3} \\)",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( \\pm 2\\sqrt{3} \\)",
        points: 1,
        feedback: ""
      },
      {
        text: "\\( \\pm\\sqrt{6} \\text{ and } \\pm\\frac{\\sqrt{66}}{3} \\)",
        points: 0.25,
        feedback: "Placeholder explanation."
      },
      {
        text: "None of these",
        points: 0,
        feedback: "Placeholder explanation."
      }
    ]
  },
  {
    prompt: "Find all real solutions for \\( x \\): \\[ \\frac{x}{x + 4} - \\frac{2}{1 - x} = \\frac{10}{x^2 + 3x - 4} \\]",
    options: [
      {
        text: "\\( -3 \\text{ and } 6 \\)",
        points: 0.25,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( 1 \\)",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( -3 \\text{ and } 2 \\)",
        points: 0.5,
        feedback: "Placeholder explanation."
      },
      {
        text: "No real solutions",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( -2 \\text{ and } 1 \\)",
        points: 0.75,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( -4 \\text{ and } 1 \\)",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( 6 \\)",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "None of these",
        points: 1,
        feedback: ""
      }
    ]
  },
  {
    prompt: "Line \\( L \\) passes through the points \\( (-4, 6) \\) and \\( (5, 0) \\). At what point \\( (x, y) \\) does Line \\( L \\) intersect the line \\( 3x + 4y = 16 \\)?",
    options: [
      {
        text: "\\( \\left(\\frac{14}{3}, \\frac{1}{2}\\right) \\)",
        points: 0.25,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( (8, -2) \\)",
        points: 1,
        feedback: ""
      },
      {
        text: "\\( (2, 8) \\)",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( \\left(\\frac{8}{17}, \\frac{62}{17}\\right) \\)",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( (88, -62) \\)",
        points: 0.25,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( (8, 10) \\)",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( \\left(\\frac{8}{3}, 2\\right) \\)",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "None of these",
        points: 0,
        feedback: "Placeholder explanation."
      }
    ]
  },
  {
    prompt: "An empty water tank can be filled by Pipe A alone in 6 hours, or by Pipe B alone in 9 hours. A drain at the bottom can empty a full tank in 18 hours. If the tank starts completely empty and both pipes are turned on while the drain is accidentally left open, how long will it take to fill the tank?",
    options: [
      {
        text: "3 hr.",
        points: 0.25,
        feedback: "Placeholder explanation."
      },
      {
        text: "13 min., 20 sec.",
        points: 0.25,
        feedback: "Placeholder explanation."
      },
      {
        text: "The tank will never fill",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "4 hr., 50 min.",
        points: 0.75,
        feedback: "Placeholder explanation."
      },
      {
        text: "4 hr., 30 min.",
        points: 1,
        feedback: ""
      },
      {
        text: "12 hr., 51 min., \\( 25\\frac{5}{7} \\) sec.",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "9 hr.",
        points: 0.25,
        feedback: "Placeholder explanation."
      },
      {
        text: "None of these",
        points: 0,
        feedback: "Placeholder explanation."
      }
    ]
  },
  {
    prompt: "A jar contains red and blue marbles only, in a ratio of \\( 3:5 \\). After 12 red marbles are added, the new ratio is \\( 9:10 \\). How many blue marbles were in the jar initially?",
    options: [
      {
        text: "20",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "36",
        points: 0.25,
        feedback: "Placeholder explanation."
      },
      {
        text: "40",
        points: 1,
        feedback: ""
      },
      {
        text: "8",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "64",
        points: 0.25,
        feedback: "Placeholder explanation."
      },
      {
        text: "24",
        points: 0.5,
        feedback: "Placeholder explanation."
      },
      {
        text: "25",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "None of these",
        points: 0,
        feedback: "Placeholder explanation."
      }
    ]
  }
];
All four partial-credit adjustments are applied, choices A–G are shuffled on every question (with "None of these" anchored at H, landing the full-credit answers on D, F, H, B, E, and C), and each distractor currently uses "Placeholder explanation." for its feedback text.

You can upload the file above directly to GitHub, or copy and paste the contents of questions.js below:

JavaScript
// ============================================================================
// ASSESSMENT QUESTIONS (questions.js)
//
// Structure for each question:
// - prompt: Question text (wrap inline LaTeX in \( ... \) and block in \[ ... \])
// - options: Array of 8 objects (A through H):
//     {
//       text: "Answer text",
//       points: 1 (exact correct answer) OR 0 / 0.25 / 0.5 / 0.75 (partial/zero credit),
//       feedback: "Explanation shown in Scoring details if selected"
//     }
// ============================================================================

window.ASSESSMENT_QUESTIONS = [
  {
    prompt: "What percent of \\( 4\\frac{1}{6} \\) is equal to \\( 12\\frac{1}{2}\\% \\) of \\( 3\\frac{1}{3} \\)?",
    options: [
      {
        text: "\\( 41\\frac{2}{3}\\% \\)",
        points: 0.25,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( 0.1 \\)",
        points: 0.75,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( \\frac{5}{32} \\)",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( 10\\% \\)",
        points: 1,
        feedback: ""
      },
      {
        text: "\\( 12\\frac{1}{2}\\% \\)",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( \\frac{1}{10} \\)",
        points: 0.75,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( 1\\% \\)",
        points: 0.25,
        feedback: "Placeholder explanation."
      },
      {
        text: "None of these",
        points: 0,
        feedback: "Placeholder explanation."
      }
    ]
  },
  {
    prompt: "Find all real solutions for \\( x \\): \\[ 3x^4 - 32x^2 = 48 \\]",
    options: [
      {
        text: "\\( -\\frac{4}{3} \\text{ and } 12 \\)",
        points: 0.25,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( \\pm\\sqrt{12} \\)",
        points: 0.5,
        feedback: "Placeholder explanation."
      },
      {
        text: "No real solutions",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( \\pm\\frac{2i\\sqrt{3}}{3} \\text{ and } \\pm 2\\sqrt{3} \\)",
        points: 0.5,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( 0 \\text{ and } \\pm\\frac{4\\sqrt{6}}{3} \\)",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( \\pm 2\\sqrt{3} \\)",
        points: 1,
        feedback: ""
      },
      {
        text: "\\( \\pm\\sqrt{6} \\text{ and } \\pm\\frac{\\sqrt{66}}{3} \\)",
        points: 0.25,
        feedback: "Placeholder explanation."
      },
      {
        text: "None of these",
        points: 0,
        feedback: "Placeholder explanation."
      }
    ]
  },
  {
    prompt: "Find all real solutions for \\( x \\): \\[ \\frac{x}{x + 4} - \\frac{2}{1 - x} = \\frac{10}{x^2 + 3x - 4} \\]",
    options: [
      {
        text: "\\( -3 \\text{ and } 6 \\)",
        points: 0.25,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( 1 \\)",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( -3 \\text{ and } 2 \\)",
        points: 0.5,
        feedback: "Placeholder explanation."
      },
      {
        text: "No real solutions",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( -2 \\text{ and } 1 \\)",
        points: 0.75,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( -4 \\text{ and } 1 \\)",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( 6 \\)",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "None of these",
        points: 1,
        feedback: ""
      }
    ]
  },
  {
    prompt: "Line \\( L \\) passes through the points \\( (-4, 6) \\) and \\( (5, 0) \\). At what point \\( (x, y) \\) does Line \\( L \\) intersect the line \\( 3x + 4y = 16 \\)?",
    options: [
      {
        text: "\\( \\left(\\frac{14}{3}, \\frac{1}{2}\\right) \\)",
        points: 0.25,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( (8, -2) \\)",
        points: 1,
        feedback: ""
      },
      {
        text: "\\( (2, 8) \\)",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( \\left(\\frac{8}{17}, \\frac{62}{17}\\right) \\)",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( (88, -62) \\)",
        points: 0.25,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( (8, 10) \\)",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "\\( \\left(\\frac{8}{3}, 2\\right) \\)",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "None of these",
        points: 0,
        feedback: "Placeholder explanation."
      }
    ]
  },
  {
    prompt: "An empty water tank can be filled by Pipe A alone in 6 hours, or by Pipe B alone in 9 hours. A drain at the bottom can empty a full tank in 18 hours. If the tank starts completely empty and both pipes are turned on while the drain is accidentally left open, how long will it take to fill the tank?",
    options: [
      {
        text: "3 hr.",
        points: 0.25,
        feedback: "Placeholder explanation."
      },
      {
        text: "13 min., 20 sec.",
        points: 0.25,
        feedback: "Placeholder explanation."
      },
      {
        text: "The tank will never fill",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "4 hr., 50 min.",
        points: 0.75,
        feedback: "Placeholder explanation."
      },
      {
        text: "4 hr., 30 min.",
        points: 1,
        feedback: ""
      },
      {
        text: "12 hr., 51 min., \\( 25\\frac{5}{7} \\) sec.",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "9 hr.",
        points: 0.25,
        feedback: "Placeholder explanation."
      },
      {
        text: "None of these",
        points: 0,
        feedback: "Placeholder explanation."
      }
    ]
  },
  {
    prompt: "A jar contains red and blue marbles only, in a ratio of \\( 3:5 \\). After 12 red marbles are added, the new ratio is \\( 9:10 \\). How many blue marbles were in the jar initially?",
    options: [
      {
        text: "20",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "36",
        points: 0.25,
        feedback: "Placeholder explanation."
      },
      {
        text: "40",
        points: 1,
        feedback: ""
      },
      {
        text: "8",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "64",
        points: 0.25,
        feedback: "Placeholder explanation."
      },
      {
        text: "24",
        points: 0.5,
        feedback: "Placeholder explanation."
      },
      {
        text: "25",
        points: 0,
        feedback: "Placeholder explanation."
      },
      {
        text: "None of these",
        points: 0,
        feedback: "Placeholder explanation."
      }
    ]
  }
];
