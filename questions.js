// ============================================================================
// ASSESSMENT QUESTIONS (questions.js)
//
// Structure for each question:
// - prompt: Question text (wrap inline LaTeX in \\( ... \\) and block in \\[ ... \\])
// - options: Array of 8 objects (A through H):
//     {
//       text: "Answer text",
//       points: 1 (exact correct answer) OR 0 / 0.25 / 0.5 / 0.75 (partial/zero credit),
//       feedback: "Explanation shown in Scoring details if selected" (empty "" ok for full-credit answer)
//     }
// ============================================================================

window.ASSESSMENT_QUESTIONS = [
  {
    prompt: "Placeholder question 1: Simplify the expression \\( \\frac{36}{48} + \\frac{5}{12} \\) completely.",
    options: [
      {
        text: "\\( \\frac{7}{6} \\)",
        points: 1,
        feedback: ""
      },
      {
        text: "\\( 1\\frac{1}{6} \\)",
        points: 0.75,
        feedback: "Equivalent value as a mixed number; check whether improper fractions or mixed numbers are preferred, or verify full simplification."
      },
      {
        text: "\\( \\frac{14}{12} \\)",
        points: 0.5,
        feedback: "Arithmetic is right, but the fraction was not reduced to lowest terms."
      },
      {
        text: "\\( \\frac{56}{48} \\)",
        points: 0.5,
        feedback: "Correct common-denominator sum, but not simplified to lowest terms."
      },
      {
        text: "\\( \\frac{41}{60} \\)",
        points: 0,
        feedback: "Added numerators and denominators directly instead of finding a common denominator."
      },
      {
        text: "\\( \\frac{13}{12} \\)",
        points: 0.25,
        feedback: "Common denominator used, but \\( \\frac{36}{48} \\) was mis-simplified to \\( \\frac{8}{12} \\) instead of \\( \\frac{9}{12} \\)."
      },
      {
        text: "\\( \\frac{11}{12} \\)",
        points: 0,
        feedback: "Mis-simplified \\( \\frac{36}{48} \\) to \\( \\frac{6}{12} \\) before adding."
      },
      {
        text: "None of the above",
        points: 0,
        feedback: "One of the listed choices simplifies to the exact sum."
      }
    ]
  },
  {
    prompt: "Placeholder question 2: Solve for \\( x \\) when \\( 3(2x - 5) = 4x + 7 \\).",
    options: [
      {
        text: "\\( x = 1 \\)",
        points: 0,
        feedback: "Subtracted \\( 7 \\) instead of adding \\( 15 \\) when isolating constants."
      },
      {
        text: "\\( x = 4 \\)",
        points: 0.25,
        feedback: "Forgot to distribute the \\( 3 \\) to \\( -5 \\), solving \\( 6x - 5 = 4x + 7 \\) instead."
      },
      {
        text: "\\( x = 6 \\)",
        points: 0.25,
        feedback: "Divided \\( 12 \\) by \\( 2 \\) after a distribution error."
      },
      {
        text: "\\( x = 11 \\)",
        points: 1,
        feedback: ""
      },
      {
        text: "\\( x = -4 \\)",
        points: 0,
        feedback: "Sign error on both sides while collecting like terms."
      },
      {
        text: "\\( x = -11 \\)",
        points: 0.5,
        feedback: "Correct magnitude, but reversed the sign when isolating \\( 2x = 22 \\)."
      },
      {
        text: "\\( x = \\frac{11}{5} \\)",
        points: 0.5,
        feedback: "Added \\( 4x \\) to \\( 6x \\) (getting \\( 10x = 22 \\)) instead of subtracting \\( 4x \\)."
      },
      {
        text: "No real solution",
        points: 0,
        feedback: "This linear equation has a unique real solution."
      }
    ]
  },
  {
    prompt: "Placeholder question 3: Factor and find the positive root of \\( x^2 - 5x - 24 = 0 \\).",
    options: [
      {
        text: "\\( 3 \\)",
        points: 0.5,
        feedback: "Factored as \\( (x + 8)(x - 3) \\), reversing the signs on the factors."
      },
      {
        text: "\\( 4 \\)",
        points: 0,
        feedback: "Used factor pair \\( 4 \\) and \\( 6 \\), whose difference is \\( 2 \\) rather than \\( 5 \\)."
      },
      {
        text: "\\( 6 \\)",
        points: 0,
        feedback: "Used factor pair \\( 6 \\) and \\( 4 \\), which gives a middle coefficient of \\( -2 \\)."
      },
      {
        text: "\\( 8 \\)",
        points: 1,
        feedback: ""
      },
      {
        text: "\\( 12 \\)",
        points: 0,
        feedback: "Used factor pair \\( 12 \\) and \\( 2 \\), whose difference is \\( 10 \\) rather than \\( 5 \\)."
      },
      {
        text: "\\( 24 \\)",
        points: 0,
        feedback: "Selected the constant term magnitude rather than factoring the quadratic."
      },
      {
        text: "\\( 5 \\)",
        points: 0,
        feedback: "Selected the linear coefficient rather than solving for the roots."
      },
      {
        text: "None of the above",
        points: 0,
        feedback: "The quadratic factors cleanly over the integers as \\( (x - 8)(x + 3) = 0 \\)."
      }
    ]
  },
  {
    prompt: "Placeholder question 4: Simplify \\( \\sqrt{72} - \\sqrt{18} \\).",
    options: [
      {
        text: "\\( \\sqrt{54} \\)",
        points: 0,
        feedback: "Radicals cannot be subtracted directly under a single square root (\\( \\sqrt{a} - \\sqrt{b} \\neq \\sqrt{a-b} \\))."
      },
      {
        text: "\\( 3\\sqrt{2} \\)",
        points: 1,
        feedback: ""
      },
      {
        text: "\\( 6\\sqrt{2} \\)",
        points: 0.25,
        feedback: "Simplified \\( \\sqrt{72} = 6\\sqrt{2} \\) accurately, but forgot to subtract \\( \\sqrt{18} = 3\\sqrt{2} \\)."
      },
      {
        text: "\\( 9\\sqrt{2} \\)",
        points: 0.5,
        feedback: "Simplified both radicals accurately, then added \\( 6\\sqrt{2} + 3\\sqrt{2} \\) instead of subtracting."
      },
      {
        text: "\\( \\sqrt{18} \\)",
        points: 0.5,
        feedback: "Equivalent value, but not simplified into simplest radical form \\( 3\\sqrt{2} \\)."
      },
      {
        text: "\\( 3\\sqrt{6} \\)",
        points: 0,
        feedback: "Factored out \\( 9 \\) incorrectly from the radicands."
      },
      {
        text: "\\( 6 \\)",
        points: 0,
        feedback: "Dropped the \\( \\sqrt{2} \\) factor when combining like radicals."
      },
      {
        text: "None of the above",
        points: 0,
        feedback: "Both terms simplify to multiples of \\( \\sqrt{2} \\)."
      }
    ]
  },
  {
    prompt: "Placeholder question 5: If \\( f(x) = 2x^2 - 3x + 1 \\), evaluate \\( f(-2) \\).",
    options: [
      {
        text: "\\( -13 \\)",
        points: 0,
        feedback: "Evaluated \\( (-2)^2 \\) as \\( -4 \\) and \\( -3(-2) \\) as \\( -6 \\)."
      },
      {
        text: "\\( -1 \\)",
        points: 0.25,
        feedback: "Treated \\( 2(-2)^2 \\) as \\( -8 \\) instead of \\( +8 \\)."
      },
      {
        text: "\\( 3 \\)",
        points: 0.5,
        feedback: "Squared \\( -2 \\) properly to get \\( 8 \\), but subtracted \\( 6 \\) instead of adding \\( -3(-2) = +6 \\)."
      },
      {
        text: "\\( 11 \\)",
        points: 0.25,
        feedback: "Computed \\( (2 \\cdot -2)^2 = 16 \\) before subtracting instead of squaring \\( x \\) first."
      },
      {
        text: "\\( 15 \\)",
        points: 1,
        feedback: ""
      },
      {
        text: "\\( 17 \\)",
        points: 0.5,
        feedback: "Sign arithmetic was right, but added \\( 1 \\) twice or miscounted \\( 8 + 6 + 1 \\)."
      },
      {
        text: "\\( 9 \\)",
        points: 0.25,
        feedback: "Forgot the leading coefficient \\( 2 \\) on \\( x^2 \\), computing \\( 4 + 6 - 1 \\)."
      },
      {
        text: "None of the above",
        points: 0,
        feedback: "Substituting \\( x = -2 \\) yields \\( 2(4) - 3(-2) + 1 = 15 \\)."
      }
    ]
  },
  {
    prompt: "Placeholder question 6: Find the slope of the line perpendicular to \\( 4x - 6y = 12 \\).",
    options: [
      {
        text: "\\( \\frac{2}{3} \\)",
        points: 0.5,
        feedback: "Found the slope of the given line (parallel slope), rather than the negative reciprocal for a perpendicular line."
      },
      {
        text: "\\( -\\frac{2}{3} \\)",
        points: 0.25,
        feedback: "Negated the original slope without taking its reciprocal."
      },
      {
        text: "\\( \\frac{3}{2} \\)",
        points: 0.5,
        feedback: "Took the reciprocal of \\( \\frac{2}{3} \\), but forgot to negate it (or made a sign error solving for \\( y \\))."
      },
      {
        text: "\\( -\\frac{3}{2} \\)",
        points: 1,
        feedback: ""
      },
      {
        text: "\\( -\\frac{6}{4} \\)",
        points: 0.75,
        feedback: "Perpendicular slope value is accurate, but fraction was not reduced to lowest terms."
      },
      {
        text: "\\( 4 \\)",
        points: 0,
        feedback: "Read the \\( x \\)-coefficient from standard form \\( Ax + By = C \\) as the slope."
      },
      {
        text: "\\( -\\frac{1}{4} \\)",
        points: 0,
        feedback: "Took the negative reciprocal of \\( 4 \\) without first isolating \\( y \\)."
      },
      {
        text: "Undefined",
        points: 0,
        feedback: "Neither \\( 4x - 6y = 12 \\) nor its perpendicular line is vertical."
      }
    ]
  }
];
