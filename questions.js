// ============================================================================
// ASSESSMENT QUESTIONS (questions.js)
//
// Structure for each question:
// - prompt: Question text (wrap inline LaTeX in \( ... \) and block in \[ ... \])
// - optional correctDisplay: Extra note appended to "Full-credit answer:" in Scoring details
// - options: Array of 8 objects (A through H):
//     {
//       text: "Answer text",
//       points: 1 (exact correct answer) OR 0 / 0.25 / 0.5 / 0.75 (partial/zero credit),
//       feedback: "Brief phrase shown after 'Most likely mistake:' if selected"
//     }
// ============================================================================

window.ASSESSMENT_QUESTIONS = [
  {
    prompt: "What percent of \\( 4\\frac{1}{6} \\) is equal to \\( 12\\frac{1}{2}\\% \\) of \\( 3\\frac{1}{3} \\)?",
    options: [
      {
        text: "\\( 41\\frac{2}{3}\\% \\)",
        points: 0.25,
        feedback: "Found \\( 12\\frac{1}{2}\\% \\) of \\( 3\\frac{1}{3} \\) without dividing by \\( 4\\frac{1}{6} \\)"
      },
      {
        text: "\\( 0.1 \\)",
        points: 0.75,
        feedback: "Left final answer as a decimal instead of converting to a percent"
      },
      {
        text: "\\( \\frac{5}{32} \\)",
        points: 0,
        feedback: "Took \\( 12\\frac{1}{2}\\% \\) of \\( 4\\frac{1}{6} \\) divided by \\( 3\\frac{1}{3} \\), and left as a fraction"
      },
      {
        text: "\\( 10\\% \\)",
        points: 1,
        feedback: ""
      },
      {
        text: "\\( 12\\frac{1}{2}\\% \\)",
        points: 0,
        feedback: "Repeated the percent from the prompt without comparing the two quantities"
      },
      {
        text: "\\( \\frac{1}{10} \\)",
        points: 0.75,
        feedback: "Left final answer as a fraction instead of converting to a percent"
      },
      {
        text: "\\( 1\\% \\)",
        points: 0.25,
        feedback: "Multiplied \\( 0.1 \\) (or \\( \\frac{1}{10} \\)) by \\( 10 \\) instead of \\( 100 \\) when converting to a percent"
      },
      {
        text: "None of these",
        points: 0,
        feedback: "Arithmetic or improper-fraction conversion error"
      }
    ]
  },
  {
    prompt: "Find all real solutions for \\( x \\): \\[ 3x^4 - 32x^2 = 48 \\]",
    options: [
      {
        text: "\\( -\\frac{4}{3} \\text{ and } 12 \\)",
        points: 0.25,
        feedback: "Solved for \\( x^2 \\) without taking square roots to solve for \\( x \\)"
      },
      {
        text: "\\( \\pm\\sqrt{12} \\)",
        points: 0.5,
        feedback: "Did not simplify \\( \\sqrt{12} \\) to \\( 2\\sqrt{3} \\)"
      },
      {
        text: "No real solutions",
        points: 0,
        feedback: "Factoring or sign error eliminated the positive \\( x^2 = 12 \\) root"
      },
      {
        text: "\\( \\pm\\frac{2i\\sqrt{3}}{3} \\text{ and } \\pm 2\\sqrt{3} \\)",
        points: 0.5,
        feedback: "Included imaginary roots when asked for real solutions only"
      },
      {
        text: "\\( 0 \\text{ and } \\pm\\frac{4\\sqrt{6}}{3} \\)",
        points: 0,
        feedback: "Treated right-hand side as \\( 0 \\) instead of \\( 48 \\)"
      },
      {
        text: "\\( \\pm 2\\sqrt{3} \\)",
        points: 1,
        feedback: ""
      },
      {
        text: "\\( \\pm\\sqrt{6} \\text{ and } \\pm\\frac{\\sqrt{66}}{3} \\)",
        points: 0.25,
        feedback: "Added \\( 48 \\) instead of subtracting when moving it to the left-hand side"
      },
      {
        text: "None of these",
        points: 0,
        feedback: "Factoring or radical-simplification error"
      }
    ]
  },
  {
    prompt: "Find all real solutions for \\( x \\): \\[ \\frac{x}{x + 4} - \\frac{2}{1 - x} = \\frac{10}{x^2 + 3x - 4} \\]",
    correctDisplay: "\\( (x = -2) \\)",
    options: [
      {
        text: "\\( -3 \\text{ and } 6 \\)",
        points: 0.25,
        feedback: "Treated \\( 1 - x \\) as \\( x - 1 \\) without flipping the subtraction sign (sole valid solution is \\( x = -2 \\))"
      },
      {
        text: "\\( 1 \\)",
        points: 0,
        feedback: "Kept only the extraneous root \\( x = 1 \\) and missed \\( x = -2 \\)"
      },
      {
        text: "\\( -3 \\text{ and } 2 \\)",
        points: 0.5,
        feedback: "Did not distribute \\( 2 \\) to \\( +4 \\) in \\( 2(x + 4) \\) when clearing denominators (sole valid solution is \\( x = -2 \\))"
      },
      {
        text: "No real solutions",
        points: 0,
        feedback: "Rejected valid root \\( x = -2 \\), or made a sign error yielding a negative discriminant"
      },
      {
        text: "\\( -2 \\text{ and } 1 \\)",
        points: 0.75,
        feedback: "Did not exclude extraneous solution \\( x = 1 \\) (sole valid solution is \\( x = -2 \\))"
      },
      {
        text: "\\( -4 \\text{ and } 1 \\)",
        points: 0,
        feedback: "Found domain restrictions (zeros of denominator) instead of solving the equation (sole valid solution is \\( x = -2 \\))"
      },
      {
        text: "\\( 6 \\)",
        points: 0,
        feedback: "Missed sign reversal on \\( 1 - x \\) and dropped one root of the resulting quadratic (sole valid solution is \\( x = -2 \\))"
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
        feedback: "Inverted slope formula (\\( \\frac{\\Delta x}{\\Delta y} \\) instead of \\( \\frac{\\Delta y}{\\Delta x} \\))"
      },
      {
        text: "\\( (8, -2) \\)",
        points: 1,
        feedback: ""
      },
      {
        text: "\\( (2, 8) \\)",
        points: 0,
        feedback: "Swapped \\( x \\) and \\( y \\) coordinates and dropped negative sign on \\( -2 \\)"
      },
      {
        text: "\\( \\left(\\frac{8}{17}, \\frac{62}{17}\\right) \\)",
        points: 0,
        feedback: "Used positive slope \\( +\\frac{2}{3} \\) instead of \\( -\\frac{2}{3} \\) with a point-slope sign error"
      },
      {
        text: "\\( (88, -62) \\)",
        points: 0.25,
        feedback: "Reversed signs in point-slope form (got \\( 2x + 3y = -10 \\) instead of \\( 2x + 3y = 10 \\))"
      },
      {
        text: "\\( (8, 10) \\)",
        points: 0,
        feedback: "Sign or arithmetic error when substituting \\( x = 8 \\) back in to find \\( y \\)"
      },
      {
        text: "\\( \\left(\\frac{8}{3}, 2\\right) \\)",
        points: 0,
        feedback: "Sign error produced \\( y = 2 \\) instead of \\( y = -2 \\) before solving \\( 3x + 4y = 16 \\) for \\( x \\)"
      },
      {
        text: "None of these",
        points: 0,
        feedback: "Slope calculation or system-elimination arithmetic error"
      }
    ]
  },
  {
    prompt: "An empty water tank can be filled by Pipe A alone in 6 hours, or by Pipe B alone in 9 hours. A drain at the bottom can empty a full tank in 18 hours. If the tank starts completely empty and both pipes are turned on while the drain is accidentally left open, how long will it take to fill the tank?",
    options: [
      {
        text: "3 hr.",
        points: 0.25,
        feedback: "Added the drain's rate instead of subtracting (or computed \\( 18 - 6 - 9 \\))"
      },
      {
        text: "13 min., 20 sec.",
        points: 0.25,
        feedback: "Converted hourly rate \\( \\frac{2}{9} \\) directly to time without taking its reciprocal"
      },
      {
        text: "The tank will never fill",
        points: 0,
        feedback: "Combined raw hours (\\( 6 + 9 - 18 \\)) instead of hourly unit rates"
      },
      {
        text: "4 hr., 50 min.",
        points: 0.75,
        feedback: "Treated \\( 0.5 \\) hours as \\( 50 \\) minutes instead of \\( 30 \\) minutes"
      },
      {
        text: "4 hr., 30 min.",
        points: 1,
        feedback: ""
      },
      {
        text: "12 hr., 51 min., \\( 25\\frac{5}{7} \\) sec.",
        points: 0,
        feedback: "Added denominators directly when combining rates (\\( \\frac{1}{6} + \\frac{1}{9} = \\frac{2}{15} \\))"
      },
      {
        text: "9 hr.",
        points: 0.25,
        feedback: "Subtracted Pipe B's rate instead of the drain's rate"
      },
      {
        text: "None of these",
        points: 0,
        feedback: "Common-denominator or reciprocal-conversion error"
      }
    ]
  },
  {
    prompt: "A jar contains red and blue marbles only, in a ratio of \\( 3:5 \\). After 12 red marbles are added, the new ratio is \\( 9:10 \\). How many blue marbles were in the jar initially?",
    options: [
      {
        text: "20",
        points: 0,
        feedback: "Compared \\( 3 \\to 9 \\) without scaling \\( 3:5 \\) to \\( 6:10 \\) first (or multiplied \\( 4 \\times 5 \\) instead of \\( 4 \\times 10 \\))"
      },
      {
        text: "36",
        points: 0.25,
        feedback: "Found final red marbles instead of initial blue marbles"
      },
      {
        text: "40",
        points: 1,
        feedback: ""
      },
      {
        text: "8",
        points: 0,
        feedback: "Solved \\( \\frac{3x + 12}{5x} = \\frac{9}{10} \\) for \\( x = 8 \\) without multiplying by \\( 5 \\)"
      },
      {
        text: "64",
        points: 0.25,
        feedback: "Found total initial marbles (\\( 24 + 40 \\)) instead of blue marbles only"
      },
      {
        text: "24",
        points: 0.5,
        feedback: "Found initial red marbles (\\( 3x \\)) instead of initial blue marbles (\\( 5x \\))"
      },
      {
        text: "25",
        points: 0,
        feedback: "Multiplied initial blue ratio term (\\( 5 \\)) by an inaccurate scale factor (\\( 5 \\) instead of \\( 8 \\))"
      },
      {
        text: "None of these",
        points: 0,
        feedback: "Proportion setup or cross-multiplication error"
      }
    ]
  }
];
