// utils/quizData.js
const quizData = {
  trueFalse: {
    title: "True / False",
    questions: [
      {
        id: 1,
        question: "Total Variable Cost (TVC) changes as the volume of output changes.",
        correct: true,
        explanation: "TVC changes with output because variable costs depend on production volume."
      },
      {
        id: 2,
        question: "The distance between the TC curve and the TVC curve is equal to the TVC.",
        correct: false,
        explanation: "The distance between TC and TVC curves is TFC (Total Fixed Cost), which remains constant."
      },
      {
        id: 3,
        question: "In a perfectly competitive market, a single buyer can influence the price of a product.",
        correct: false,
        explanation: "In perfect competition, both buyers and sellers are price takers - no single entity can influence price."
      },
      {
        id: 4,
        question: "The demand curve faced by an individual firm in perfect competition is vertical.",
        correct: false,
        explanation: "The demand curve for an individual firm in perfect competition is perfectly elastic (horizontal), not vertical."
      },
      {
        id: 5,
        question: "In perfect competition, Average Revenue is equal to the price of the product (AR = P).",
        correct: true,
        explanation: "AR = TR/Q = (P×Q)/Q = P, so AR always equals price in any market structure."
      }
    ]
  },

  multipleChoice: {
    title: "Multiple Choice",
    questions: [
      {
        id: 6,
        question: "The TFC curve is horizontal because:",
        options: [
          "Costs rise with output",
          "Costs fall with output",
          "Costs are constant",
          "It depends on MC"
        ],
        correct: 2,
        hint: "TFC stands for Total Fixed Cost - fixed means constant regardless of output."
      },
      {
        id: 7,
        question: "When output increases, AFC:",
        options: [
          "Increases",
          "Remains constant",
          "Decreases",
          "Becomes zero"
        ],
        correct: 2,
        hint: "AFC = TFC/Q. As Q increases, what happens to the fraction?"
      },
      {
        id: 8,
        question: "Which of the following is NOT a characteristic of perfect competition?",
        options: [
          "Large number of buyers",
          "Homogeneous products",
          "Barriers (restrictions) to entry",
          "Perfect information"
        ],
        correct: 2,
        hint: "Perfect competition has free entry and exit - no barriers."
      },
      {
        id: 9,
        question: "An individual firm in a perfectly competitive market is a:",
        options: [
          "Price maker",
          "Price taker",
          "Price leader",
          "Price fixer"
        ],
        correct: 1,
        hint: "Firms in perfect competition accept the market price - they don't set it."
      },
      {
        id: 10,
        question: "If a firm increases its price above the market level in perfect competition:",
        options: [
          "It earns more profit",
          "It loses all customers",
          "Other firms follow",
          "Market price rises"
        ],
        correct: 1,
        hint: "With homogeneous products and perfect information, consumers will buy from cheaper sellers."
      }
    ]
  },

  workout: {
    title: "Workout",
    questions: [
      {
        id: 11,
        type: "table",
        question: "From the table given below, calculate TFC, TVC, AFC, AVC, AC and MC.",
        tableData: [
          { q: 0, tc: 40 },
          { q: 1, tc: 70 },
          { q: 2, tc: 95 },
          { q: 3, tc: 130 },
          { q: 4, tc: 170 },
          { q: 5, tc: 220 }
        ],
        correctAnswers: [
          { q: 0, tfc: 40, tvc: 0,  mc: null, afc: null, avc: null, ac: null },
          { q: 1, tfc: 40, tvc: 30, mc: 30,  afc: 40,   avc: 30,   ac: 70 },
          { q: 2, tfc: 40, tvc: 55, mc: 25,  afc: 20,   avc: 27.5, ac: 47.5 },
          { q: 3, tfc: 40, tvc: 90, mc: 35,  afc: 13.33, avc: 30,   ac: 43.33 },
          { q: 4, tfc: 40, tvc: 130, mc: 40, afc: 10,   avc: 32.5, ac: 42.5 },
          { q: 5, tfc: 40, tvc: 180, mc: 50, afc: 8,    avc: 36,   ac: 44 }
        ],
        hint: "TFC is TC at Q=0. TVC = TC - TFC. MC = change in TC. AFC = TFC/Q. AVC = TVC/Q. AC = TC/Q."
      },
      {
        id: 12,
        type: "theory",
        question: "What are the two main types of market structure? How do you classify them?",
        correctAnswer: "Perfect competition and imperfect competition (monopoly, oligopoly, monopolistic competition). Classified by: number of firms, product differentiation, barriers to entry, and control over price.",
        hint: "Think about competition vs. no competition, and the spectrum in between."
      },
      {
        id: 13,
        type: "theory",
        question: "Prove the relationship between production and cost in short-run MC and MPL both mathematically and graphically.",
        correctAnswer: "MC = w/MPL (where w is wage rate). As MPL increases, MC decreases, showing inverse relationship. Graphically, when MPL is at maximum, MC is at minimum.",
        hint: "Consider the law of diminishing returns and how it affects both curves."
      }
    ]
  }
};

export default quizData;