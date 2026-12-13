// INT335 Design Thinking & Innovation — 120 Verified Questions (20 per Unit: 10 Definition, 10 Scenario)
// Grounded in Units 1-6 course slide decks.

window.INT335_UNITS = [
  {
    "id": 1,
    "title": "Foundations of Learning, Creativity & Design Thinking",
    "subtitle": "Learning modes, cognitive blocks, innovation, and HCD frameworks",
    "accent": "amber",
    "source": "INT335_Unit1_L1.pdf"
  },
  {
    "id": 2,
    "title": "Empathy, Observation & Problem Identification",
    "subtitle": "User research, AEIOU, What–How–Why, personas, and problem framing",
    "accent": "teal",
    "source": "INT335_Unit2_L1.pdf"
  },
  {
    "id": 3,
    "title": "Ideation & Creative Problem Solving",
    "subtitle": "Divergent & convergent thinking, SCAMPER, Crazy 8s, and matrices",
    "accent": "emerald",
    "source": "INT335_Unit3.pdf"
  },
  {
    "id": 4,
    "title": "Product Design & Prototyping",
    "subtitle": "Fidelity, paper prototypes, storyboards, wireframes, and MVP scoping",
    "accent": "blue",
    "source": "Copy of INT335_Unit4.pdf"
  },
  {
    "id": 5,
    "title": "Testing, Validation & Customer Experience",
    "subtitle": "Neutral testing, capture matrix, triage, journey maps, and accessibility",
    "accent": "purple",
    "source": "Copy of INT335_Unit5.pdf"
  },
  {
    "id": 6,
    "title": "Innovation Project, Re-Design & Product Presentation",
    "subtitle": "Iteration, pivot vs. persevere, NABC model, pitching, and storytelling",
    "accent": "coral",
    "source": "Copy of INT335_Unit6.pdf"
  }
];

window.INT335_QUESTIONS = [
  {
    "id": "U1-Q01",
    "globalNumber": 1,
    "unit": 1,
    "unitNumber": 1,
    "type": "definition",
    "topic": "Focused vs. Diffuse Mode",
    "question": "Which statement accurately defines the focused thinking mode in brain processing?",
    "options": [
      {
        "text": "Relaxed daydreaming that forms distant associations across unrelated subjects.",
        "explanation": "Incorrect because relaxed daydreaming describes the diffuse mode rather than focused concentration."
      },
      {
        "text": "Concentrated attention on a specific task using established neural pathways.",
        "explanation": "Correct because focused mode directs tight attention along familiar neural pathways sequentially."
      },
      {
        "text": "Random trial and error performed without studying the underlying problem first.",
        "explanation": "Incorrect because focused mode applies structured analytical effort rather than random guessing."
      },
      {
        "text": "Group discussion aimed at delaying evaluation during early brainstorming sessions.",
        "explanation": "Incorrect because group ideation describes brainstorming rules rather than individual focused cognition."
      }
    ],
    "correctIndex": 1
  },
  {
    "id": "U1-Q02",
    "globalNumber": 2,
    "unit": 1,
    "unitNumber": 2,
    "type": "definition",
    "topic": "VARK Framework",
    "question": "In the VARK learning framework, what does the letter 'R' represent?",
    "options": [
      {
        "text": "Reflective observation through silent journaling after classroom activities.",
        "explanation": "Incorrect because VARK stands for Visual, Auditory, Reading/Writing, and Kinesthetic preferences."
      },
      {
        "text": "Rapid prototyping using physical cardboard and paper models.",
        "explanation": "Incorrect because rapid prototyping is a design practice rather than a VARK category."
      },
      {
        "text": "Reading and Writing preferences using books, notes, and written material.",
        "explanation": "Correct because the R in VARK represents learners preferring text, books, and notes."
      },
      {
        "text": "Retrieval practice performed through spaced self-testing quizzes.",
        "explanation": "Incorrect because retrieval practice is an evidence-backed study strategy outside the VARK acronym."
      }
    ],
    "correctIndex": 2
  },
  {
    "id": "U1-Q03",
    "globalNumber": 3,
    "unit": 1,
    "unitNumber": 3,
    "type": "definition",
    "topic": "Functional Fixedness",
    "question": "What is functional fixedness as a cognitive barrier?",
    "options": [
      {
        "text": "The tendency to view objects solely for their traditional or conventional purpose.",
        "explanation": "Correct because functional fixedness restricts problem solvers to an object's customary everyday use."
      },
      {
        "text": "The habit of rejecting new ideas before exploring their merits completely.",
        "explanation": "Incorrect because rejecting ideas too early defines premature judgment rather than functional fixedness."
      },
      {
        "text": "Following group consensus simply to fit in with conventional team norms.",
        "explanation": "Incorrect because matching group opinions defines conformity rather than object-use fixation."
      },
      {
        "text": "Over-reliance on prior domain expertise when encountering unfamiliar design challenges.",
        "explanation": "Incorrect because relying on past solutions defines the expertise trap instead of fixedness."
      }
    ],
    "correctIndex": 0
  },
  {
    "id": "U1-Q04",
    "globalNumber": 4,
    "unit": 1,
    "unitNumber": 4,
    "type": "definition",
    "topic": "Cognitive Blocks",
    "question": "Which cognitive block describes over-reliance on past solutions because the more you know, the more you reach for what worked before?",
    "options": [
      {
        "text": "Fear of failure",
        "explanation": "Incorrect because fear of failure stems from worrying about criticism when proposing ideas."
      },
      {
        "text": "Conformity bias",
        "explanation": "Incorrect because conformity means copying conventional group thinking just to fit in smoothly."
      },
      {
        "text": "Premature judgment",
        "explanation": "Incorrect because premature judgment dismisses emerging ideas before teams explore their potential."
      },
      {
        "text": "The expertise trap",
        "explanation": "Correct because the expertise trap makes experienced people default to familiar past solutions."
      }
    ],
    "correctIndex": 3
  },
  {
    "id": "U1-Q05",
    "globalNumber": 5,
    "unit": 1,
    "unitNumber": 5,
    "type": "definition",
    "topic": "Creativity, Invention, Innovation",
    "question": "According to Unit 1, how does innovation differ from creativity and invention?",
    "options": [
      {
        "text": "Innovation only means imagining novel concepts without building any working artifact.",
        "explanation": "Incorrect because merely imagining original and useful concepts defines creativity without implementation."
      },
      {
        "text": "Innovation successfully implements creative ideas in the real world to deliver value.",
        "explanation": "Correct because creativity becomes true innovation only when implemented to deliver real value."
      },
      {
        "text": "Innovation is creating a brand-new device even if nobody ever adopts it.",
        "explanation": "Incorrect because creating something entirely new without value delivery defines invention alone."
      },
      {
        "text": "Innovation refers strictly to minor cosmetic upgrades on existing hardware connectors.",
        "explanation": "Incorrect because minor upgrades describe incremental invention rather than value-creating innovation broadly."
      }
    ],
    "correctIndex": 1
  },
  {
    "id": "U1-Q06",
    "globalNumber": 6,
    "unit": 1,
    "unitNumber": 6,
    "type": "definition",
    "topic": "Disruptive Innovation",
    "question": "Which definition best captures disruptive innovation?",
    "options": [
      {
        "text": "Small, steady refinements made to an existing product like USB to USB-C.",
        "explanation": "Incorrect because small improvements to existing products define incremental invention rather than disruption."
      },
      {
        "text": "Solving equations that have a single known, verifiable mathematical answer.",
        "explanation": "Incorrect because solving equations describes a well-defined problem rather than market disruption."
      },
      {
        "text": "A new product, service, or model transforming markets via simpler, cheaper solutions.",
        "explanation": "Correct because disruptive innovation transforms markets by addressing unmet needs more accessibly."
      },
      {
        "text": "Building a technically impressive product regardless of whether users actually desire it.",
        "explanation": "Incorrect because ignoring user desirability leads to commercial failure rather than market disruption."
      }
    ],
    "correctIndex": 2
  },
  {
    "id": "U1-Q07",
    "globalNumber": 7,
    "unit": 1,
    "unitNumber": 7,
    "type": "definition",
    "topic": "Kinds of Problems",
    "question": "How is a 'wicked problem' characterized in Design Thinking?",
    "options": [
      {
        "text": "Complex and interconnected, yielding better or worse outcomes rather than one right answer.",
        "explanation": "Correct because wicked problems like healthcare and climate lack single right answers."
      },
      {
        "text": "Clear goals and tight constraints leading to a single provably correct answer.",
        "explanation": "Incorrect because clear goals with one correct answer define well-defined technical problems."
      },
      {
        "text": "Simple puzzles that traditional engineering formulas can solve on the first attempt.",
        "explanation": "Incorrect because routine puzzles and equations belong to the well-defined problem category."
      },
      {
        "text": "Minor UI bugs discovered during the final testing phase of a waterfall pipeline.",
        "explanation": "Incorrect because UI bugs are specific technical fixes rather than interconnected wicked problems."
      }
    ],
    "correctIndex": 0
  },
  {
    "id": "U1-Q08",
    "globalNumber": 8,
    "unit": 1,
    "unitNumber": 8,
    "type": "definition",
    "topic": "Lawson's Experiment",
    "question": "What core difference did Lawson's experiment reveal between scientists and designers?",
    "options": [
      {
        "text": "Scientists avoid teamwork while designers never test their proposed concepts.",
        "explanation": "Incorrect because designers actively test multiple solutions rapidly rather than avoiding user tests."
      },
      {
        "text": "Scientists focus on aesthetics while designers focus exclusively on mathematical proofs.",
        "explanation": "Incorrect because Lawson studied problem-solving strategies rather than artistic taste versus mathematics."
      },
      {
        "text": "Scientists iterate rapidly while designers refuse to analyze problem constraints.",
        "explanation": "Incorrect because Lawson observed the opposite pattern regarding upfront analysis versus rapid iteration."
      },
      {
        "text": "Scientists are problem-focused through deep analysis, whereas designers are solution-focused through rapid iteration.",
        "explanation": "Correct because Lawson showed scientists analyze problems thoroughly while designers test rapid solutions."
      }
    ],
    "correctIndex": 3
  },
  {
    "id": "U1-Q09",
    "globalNumber": 9,
    "unit": 1,
    "unitNumber": 9,
    "type": "definition",
    "topic": "IDEO HCD Framework",
    "question": "In the IDEO Human-Centred Design framework, what are the three overlapping lenses where genuine innovation sits?",
    "options": [
      {
        "text": "Empathy, Ideation, and Waterfall Delivery.",
        "explanation": "Incorrect because Waterfall is a linear engineering model opposed to human-centred design."
      },
      {
        "text": "Desirability, Feasibility, and Viability.",
        "explanation": "Correct because IDEO places genuine innovation where human desirability, technical feasibility, and viability overlap."
      },
      {
        "text": "Visual, Auditory, and Kinesthetic Learning.",
        "explanation": "Incorrect because those three terms come from the VARK learning style model."
      },
      {
        "text": "Plan, Build, and Ship Phases.",
        "explanation": "Incorrect because sequential planning, building, and shipping describe traditional Waterfall stages."
      }
    ],
    "correctIndex": 1
  },
  {
    "id": "U1-Q10",
    "globalNumber": 10,
    "unit": 1,
    "unitNumber": 10,
    "type": "definition",
    "topic": "Stanford d.school vs. Waterfall",
    "question": "In the Stanford d.school five-stage model, why is there a dashed feedback arrow from Test back to Empathize?",
    "options": [
      {
        "text": "Because testing happens only once right before shipping the final software.",
        "explanation": "Incorrect because testing once at the very end describes traditional linear Waterfall development."
      },
      {
        "text": "Because teams should skip defining the problem whenever user tests fail.",
        "explanation": "Incorrect because teams refine understanding through empathy rather than skipping problem definition altogether."
      },
      {
        "text": "Because Design Thinking is iterative, letting test insights deepen user empathy.",
        "explanation": "Correct because testing feeds back into empathy, making the workflow iterative rather than linear."
      },
      {
        "text": "Because prototypes must be polished before any user ever sees them.",
        "explanation": "Incorrect because Design Thinking encourages early, rough prototypes tested repeatedly with real users."
      }
    ],
    "correctIndex": 2
  },
  {
    "id": "U1-Q11",
    "globalNumber": 11,
    "unit": 1,
    "unitNumber": 11,
    "type": "scenario",
    "topic": "Focused & Diffuse Alternation",
    "question": "Priya has spent three hours debugging a complex scheduling algorithm and feels completely stuck. Based on Unit 1, what should she do next?",
    "options": [
      {
        "text": "Take a short walk to engage diffuse mode after her focused struggle.",
        "explanation": "Correct because alternating focused struggle with a break lets diffuse mode reorganize ideas."
      },
      {
        "text": "Skip all study beforehand and rely purely on diffuse dreaming tomorrow.",
        "explanation": "Incorrect because diffuse mode cannot work on an empty mind without prior struggle."
      },
      {
        "text": "Force herself to stare at the code for four more uninterrupted hours.",
        "explanation": "Incorrect because staying locked in focused mode prevents broader associative connections from forming."
      },
      {
        "text": "Switch her notes to audio recordings because VARK guarantees higher coding scores.",
        "explanation": "Incorrect because teaching or studying in a VARK preference lacks controlled evidence."
      }
    ],
    "correctIndex": 0
  },
  {
    "id": "U1-Q12",
    "globalNumber": 12,
    "unit": 1,
    "unitNumber": 12,
    "type": "scenario",
    "topic": "VARK & Evidence",
    "question": "An instructor redesigns an entire engineering course so 'Visual' learners only watch videos and 'Auditory' learners only hear lectures, expecting dramatically higher exam scores. What does research in Unit 1 predict?",
    "options": [
      {
        "text": "Exam scores will double because matching VARK styles is strongly proven.",
        "explanation": "Incorrect because controlled studies have repeatedly disproved matching instruction to VARK styles."
      },
      {
        "text": "Only Kinesthetic learners benefit from matching instruction in university settings.",
        "explanation": "Incorrect because no VARK category shows reliable gains when instruction matches preferred styles."
      },
      {
        "text": "Results will likely not improve because VARK-matched teaching fails controlled studies.",
        "explanation": "Correct because VARK aids self-reflection, whereas matching instruction fails controlled experiments unlike retrieval practice."
      },
      {
        "text": "Students will suffer functional fixedness if they watch any diagram videos.",
        "explanation": "Incorrect because watching diagrams does not inherently trigger object-use functional fixedness."
      }
    ],
    "correctIndex": 2
  },
  {
    "id": "U1-Q13",
    "globalNumber": 13,
    "unit": 1,
    "unitNumber": 13,
    "type": "scenario",
    "topic": "Beating Functional Fixedness",
    "question": "During a campus design sprint, students stall after naming only six uses for an empty tin can. Which Unit 1 technique will best help them break functional fixedness?",
    "options": [
      {
        "text": "Wait until someone with ten years of hardware expertise chooses one.",
        "explanation": "Incorrect because deferring to veteran experts risks falling into the expertise trap."
      },
      {
        "text": "Stop thinking about the can and list its physical properties first.",
        "explanation": "Correct because listing properties like hollowness or conductivity unlocks unexpected non-obvious uses."
      },
      {
        "text": "Ask the class to vote immediately on the very first idea.",
        "explanation": "Incorrect because voting on the first idea causes premature judgment during ideation."
      },
      {
        "text": "Follow the conventional kitchen use so the design remains familiar.",
        "explanation": "Incorrect because sticking to conventional uses reinforces conformity and functional fixedness."
      }
    ],
    "correctIndex": 1
  },
  {
    "id": "U1-Q14",
    "globalNumber": 14,
    "unit": 1,
    "unitNumber": 14,
    "type": "scenario",
    "topic": "Cognitive Blocks in Teams",
    "question": "Whenever a junior member proposes an unconventional campus app feature, senior teammates dismiss it within seconds as impractical. Which cognitive block is hurting the team?",
    "options": [
      {
        "text": "Diffuse thinking overload",
        "explanation": "Incorrect because diffuse thinking encourages open, associative exploration rather than quick dismissal."
      },
      {
        "text": "Disruptive innovation bias",
        "explanation": "Incorrect because disruptive innovation welcomes unconventional models that challenge existing norms."
      },
      {
        "text": "Retrieval practice fatigue",
        "explanation": "Incorrect because retrieval practice is an evidence-backed study method, not a team block."
      },
      {
        "text": "Premature judgment",
        "explanation": "Correct because dismissing ideas before fully exploring them exemplifies premature judgment."
      }
    ],
    "correctIndex": 3
  },
  {
    "id": "U1-Q15",
    "globalNumber": 15,
    "unit": 1,
    "unitNumber": 15,
    "type": "scenario",
    "topic": "Creativity vs. Innovation",
    "question": "A student invents a smart umbrella that projects weather icons onto its handle, wins a campus showcase, yet nobody ever buys or uses it in daily life. How does Unit 1 classify this?",
    "options": [
      {
        "text": "Creativity and invention, because it exists yet delivers no adopted value.",
        "explanation": "Correct because creativity and invention only become innovation when implemented to create real value."
      },
      {
        "text": "Disruptive innovation, because it replaced traditional raincoats across the market.",
        "explanation": "Incorrect because a product nobody adopts has not transformed any market or delivered value."
      },
      {
        "text": "Incremental innovation, because every new invention automatically creates user value.",
        "explanation": "Incorrect because novelty alone is invention, whereas innovation strictly requires real-world value delivery."
      },
      {
        "text": "Human-centred viability, because the prototype looked polished at the showcase.",
        "explanation": "Incorrect because showcase polish without user adoption means it lacks desirability and viability."
      }
    ],
    "correctIndex": 0
  },
  {
    "id": "U1-Q16",
    "globalNumber": 16,
    "unit": 1,
    "unitNumber": 16,
    "type": "scenario",
    "topic": "Airbnb Photography Pivot",
    "question": "In 2009, Airbnb analytics showed flat New York bookings but could not explain why. How did the founders apply Design Thinking to uncover the real cause?",
    "options": [
      {
        "text": "They sent an online multiple-choice survey asking hosts about pricing tiers.",
        "explanation": "Incorrect because they visited hosts in person rather than relying solely on remote surveys."
      },
      {
        "text": "They rebuilt the entire backend architecture using Waterfall project milestones.",
        "explanation": "Incorrect because changing engineering architecture would not reveal why listing photos deterred guests."
      },
      {
        "text": "They visited hosts personally, observed amateur photos, and shot professional listings.",
        "explanation": "Correct because direct observation revealed poor photos that raw booking data could not explain."
      },
      {
        "text": "They raised listing prices by twenty percent to signal higher quality.",
        "explanation": "Incorrect because raising prices ignored the visual trust barrier observed directly with hosts."
      }
    ],
    "correctIndex": 2
  },
  {
    "id": "U1-Q17",
    "globalNumber": 17,
    "unit": 1,
    "unitNumber": 17,
    "type": "scenario",
    "topic": "Google Glass Lesson",
    "question": "Google Glass failed as a consumer product in 2013, yet succeeded later as Glass Enterprise Edition for warehouse technicians. What key Design Thinking lesson does this illustrate?",
    "options": [
      {
        "text": "Cutting-edge feasibility guarantees commercial success across every consumer segment.",
        "explanation": "Incorrect because technical feasibility alone failed consumers without social desirability or clear use."
      },
      {
        "text": "A product is never inherently good or bad, only good for someone.",
        "explanation": "Correct because the same technology succeeded once matched to hands-free factory users' real needs."
      },
      {
        "text": "High pricing always creates luxury desirability regardless of social privacy concerns.",
        "explanation": "Incorrect because the high price and recording concerns alienated everyday consumers in 2013."
      },
      {
        "text": "Consumer products should skip user research whenever hardware is already built.",
        "explanation": "Incorrect because skipping user desirability pushed Google Glass outside the three IDEO lenses."
      }
    ],
    "correctIndex": 1
  },
  {
    "id": "U1-Q18",
    "globalNumber": 18,
    "unit": 1,
    "unitNumber": 18,
    "type": "scenario",
    "topic": "Aravind Eye Care",
    "question": "To make cataract surgery affordable for rural patients, Dr. V studied how McDonald's delivers consistent meals cheaply at scale. What technique did he apply?",
    "options": [
      {
        "text": "Traditional Waterfall planning",
        "explanation": "Incorrect because Waterfall describes sequential software delivery rather than cross-industry design inspiration."
      },
      {
        "text": "Functional fixedness",
        "explanation": "Incorrect because functional fixedness traps thinking inside traditional uses instead of reframing healthcare."
      },
      {
        "text": "Premature judgment",
        "explanation": "Incorrect because borrowing ideas from fast food required open reframing rather than premature rejection."
      },
      {
        "text": "Analogous inspiration",
        "explanation": "Correct because studying an unrelated industry like fast food exemplifies analogous inspiration."
      }
    ],
    "correctIndex": 3
  },
  {
    "id": "U1-Q19",
    "globalNumber": 19,
    "unit": 1,
    "unitNumber": 19,
    "type": "scenario",
    "topic": "Waterfall vs. HCD",
    "question": "A team locks every requirement in month one, builds for five months without showing users, and conducts usability testing one week before launch. Which approach are they using, and what is the risk?",
    "options": [
      {
        "text": "Traditional Waterfall, where late feedback makes discovering wrong assumptions extremely costly.",
        "explanation": "Correct because linear Waterfall delays user feedback until the end when changes cost most."
      },
      {
        "text": "Stanford d.school iteration, because testing occurs right before public release.",
        "explanation": "Incorrect because d.school iterates early and loops testing back into empathy throughout development."
      },
      {
        "text": "IDEO desirability testing, because building first proves technical feasibility immediately.",
        "explanation": "Incorrect because IDEO tests desirability with users before committing to full engineering builds."
      },
      {
        "text": "Lawson's designer mindset, because they spent months planning one final build.",
        "explanation": "Incorrect because Lawson showed designers rapidly test multiple solutions instead of one delayed build."
      }
    ],
    "correctIndex": 0
  },
  {
    "id": "U1-Q20",
    "globalNumber": 20,
    "unit": 1,
    "unitNumber": 20,
    "type": "scenario",
    "topic": "Spot the Mistake 1.1",
    "question": "A student team says: 'We decided to build a hostel attendance app, picked our favourite backend stack, and started coding in week two.' Why is this NOT genuine Design Thinking?",
    "options": [
      {
        "text": "Because Design Thinking teams are forbidden from writing software in week two.",
        "explanation": "Incorrect because the flaw is skipping user understanding, not the calendar week of coding."
      },
      {
        "text": "Because attendance tracking is a well-defined math equation requiring no app.",
        "explanation": "Incorrect because campus workflows are ill-defined human problems needing observation, not pure math."
      },
      {
        "text": "Because they jumped straight to a predetermined solution without observing users first.",
        "explanation": "Correct because genuine Design Thinking observes and understands user needs before committing to solutions."
      },
      {
        "text": "Because hostel residents prefer Waterfall documentation over working software prototypes.",
        "explanation": "Incorrect because residents care about solved problems rather than internal Waterfall documentation practices."
      }
    ],
    "correctIndex": 2
  },
  {
    "id": "U2-Q01",
    "globalNumber": 21,
    "unit": 2,
    "unitNumber": 1,
    "type": "definition",
    "topic": "Sympathy, Empathy, Compassion",
    "question": "How does Unit 2 distinguish sympathy, empathy, and compassion in design work?",
    "options": [
      {
        "text": "Sympathy leads to action, while compassion stays distant without acting.",
        "explanation": "Incorrect because compassion combines empathy with action, whereas sympathy remains emotionally distant."
      },
      {
        "text": "Sympathy feels for someone distantly, empathy understands their view, compassion acts.",
        "explanation": "Correct because sympathy stays distant, empathy produces understanding, and compassion triggers design change."
      },
      {
        "text": "Empathy and sympathy are identical terms meaning statistical survey analysis.",
        "explanation": "Incorrect because both involve human understanding rather than quantitative survey statistics, yet differ in distance."
      },
      {
        "text": "Compassion means defending your prototype when users feel confused during testing.",
        "explanation": "Incorrect because defending prototypes violates neutral testing and ignores users' lived frustrations."
      }
    ],
    "correctIndex": 1
  },
  {
    "id": "U2-Q02",
    "globalNumber": 22,
    "unit": 2,
    "unitNumber": 2,
    "type": "definition",
    "topic": "Computational Empathy",
    "question": "What is the definition of computational empathy in software engineering?",
    "options": [
      {
        "text": "Designing software systems that understand and respond to human emotions and behaviour.",
        "explanation": "Correct because computational empathy builds systems that sense and adapt to user behaviour."
      },
      {
        "text": "Measuring server latency during peak traffic using automated load tests.",
        "explanation": "Incorrect because load testing measures system throughput rather than understanding human emotions or behaviour."
      },
      {
        "text": "Sketching paper wireframes in greyscale before writing any frontend CSS.",
        "explanation": "Incorrect because paper wireframing is low-fidelity prototyping rather than adaptive computational empathy."
      },
      {
        "text": "Calculating severity times frequency scores after completing five user interviews.",
        "explanation": "Incorrect because severity times frequency is issue triage rather than adaptive software behaviour."
      }
    ],
    "correctIndex": 0
  },
  {
    "id": "U2-Q03",
    "globalNumber": 23,
    "unit": 2,
    "unitNumber": 3,
    "type": "definition",
    "topic": "Qualitative vs. Quantitative",
    "question": "In user research, what is the primary difference between qualitative and quantitative methods?",
    "options": [
      {
        "text": "Qualitative needs hundreds of users, while quantitative uses only three interviews.",
        "explanation": "Incorrect because qualitative uses small samples of 5 to 20 while quantitative needs 100 plus."
      },
      {
        "text": "Qualitative measures click metrics, while quantitative records open-ended emotional stories.",
        "explanation": "Incorrect because numbers and metrics belong to quantitative research while stories belong to qualitative."
      },
      {
        "text": "Qualitative replaces quantitative completely once a prototype reaches version two.",
        "explanation": "Incorrect because the two methods are partners: qualitative discovers insights and quantitative validates scale."
      },
      {
        "text": "Qualitative explores why and how with small samples; quantitative measures what and how many at scale.",
        "explanation": "Correct because qualitative uncovers deep insights while quantitative validates patterns across large user samples."
      }
    ],
    "correctIndex": 3
  },
  {
    "id": "U2-Q04",
    "globalNumber": 24,
    "unit": 2,
    "unitNumber": 4,
    "type": "definition",
    "topic": "AEIOU Framework",
    "question": "In the AEIOU field observation framework, what do the five letters stand for?",
    "options": [
      {
        "text": "Assumptions, Empathy, Ideation, Outcomes, Usability.",
        "explanation": "Incorrect because those five design terms do not match the AEIOU observation checklist."
      },
      {
        "text": "Analysis, Evaluation, Interviews, Objectives, Utility.",
        "explanation": "Incorrect because AEIOU structures live field observation rather than post-hoc interview evaluation."
      },
      {
        "text": "Activities, Environment, Interactions, Objects, Users.",
        "explanation": "Correct because AEIOU studies what people do, where, how they engage, tools, and users."
      },
      {
        "text": "Accessibility, Aesthetics, Engagement, Input, Output.",
        "explanation": "Incorrect because accessibility and interface mechanics belong to usability rather than AEIOU observation."
      }
    ],
    "correctIndex": 2
  },
  {
    "id": "U2-Q05",
    "globalNumber": 25,
    "unit": 2,
    "unitNumber": 5,
    "type": "definition",
    "topic": "What-How-Why Framework",
    "question": "In the What–How–Why observation framework, at which stage does carefully labelled inference begin?",
    "options": [
      {
        "text": "During the WHAT stage while recording purely physical actions.",
        "explanation": "Incorrect because the WHAT stage records strictly factual actions without jumping to interpretation."
      },
      {
        "text": "During the WHY stage when uncovering underlying motivations, emotions, and needs.",
        "explanation": "Correct because WHY moves beyond visible actions and effort to infer underlying user motivations."
      },
      {
        "text": "Before entering the field so observers already know the answer.",
        "explanation": "Incorrect because interpreting before observing produces guesswork rather than evidence-grounded design insight."
      },
      {
        "text": "Only inside the final quantitative A/B test dashboard.",
        "explanation": "Incorrect because What–How–Why guides qualitative field observation synthesis rather than A/B dashboards."
      }
    ],
    "correctIndex": 1
  },
  {
    "id": "U2-Q06",
    "globalNumber": 26,
    "unit": 2,
    "unitNumber": 6,
    "type": "definition",
    "topic": "Explicit vs. Implicit Needs",
    "question": "How does an implicit user need differ from an explicit user need?",
    "options": [
      {
        "text": "Explicit needs are stated directly; implicit needs are unspoken and revealed through observation.",
        "explanation": "Correct because users state explicit needs aloud while observation uncovers unspoken implicit needs."
      },
      {
        "text": "Explicit needs require AI models, while implicit needs only apply to hardware.",
        "explanation": "Incorrect because both need types exist across physical, digital, and service design contexts."
      },
      {
        "text": "Explicit needs focus on feelings like trust, while implicit needs mean battery life.",
        "explanation": "Incorrect because feeling trust or safety is implicit whereas wanting better battery is explicit."
      },
      {
        "text": "Explicit needs are always false, while implicit needs are never actionable.",
        "explanation": "Incorrect because explicit needs are real starting clues while implicit needs inspire deeper innovation."
      }
    ],
    "correctIndex": 0
  },
  {
    "id": "U2-Q07",
    "globalNumber": 27,
    "unit": 2,
    "unitNumber": 7,
    "type": "definition",
    "topic": "The Say-Do Gap",
    "question": "What does 'the say–do gap' mean in user research?",
    "options": [
      {
        "text": "The pause between asking an interview question and writing notes.",
        "explanation": "Incorrect because waiting silently for three to five seconds is the embrace silence technique."
      },
      {
        "text": "The time delay between shipping an MVP and gathering quantitative analytics.",
        "explanation": "Incorrect because release timing does not describe the mismatch between stated and actual behaviour."
      },
      {
        "text": "The distance between a user's home and the campus testing lab.",
        "explanation": "Incorrect because physical distance relates to access rather than contradictions in user reporting."
      },
      {
        "text": "The difference between what users claim they prefer and what they actually choose.",
        "explanation": "Correct because people's stated self-image often contradicts their actual observed actions and choices."
      }
    ],
    "correctIndex": 3
  },
  {
    "id": "U2-Q08",
    "globalNumber": 28,
    "unit": 2,
    "unitNumber": 8,
    "type": "definition",
    "topic": "User Persona vs. Target Archetype",
    "question": "What distinguishes a User Persona from a Target Archetype?",
    "options": [
      {
        "text": "A persona is invented fiction, while an archetype comes from one person.",
        "explanation": "Incorrect because personas must trace to real research data rather than pure invented fiction."
      },
      {
        "text": "A persona segments whole markets, while an archetype names one specific interviewee.",
        "explanation": "Incorrect because archetypes segment broad groups whereas a persona represents one concrete individual."
      },
      {
        "text": "A persona models one concrete individual to empathise; an archetype groups shared behaviours to segment.",
        "explanation": "Correct because archetypes segment target audiences while personas make one group concrete enough for design."
      },
      {
        "text": "There is no difference; both terms refer to an empathy map quadrant.",
        "explanation": "Incorrect because empathy maps have Says, Thinks, Does, and Feels quadrants rather than archetypes."
      }
    ],
    "correctIndex": 2
  },
  {
    "id": "U2-Q09",
    "globalNumber": 29,
    "unit": 2,
    "unitNumber": 9,
    "type": "definition",
    "topic": "Empathy Mapping",
    "question": "What are the four quadrants of an Empathy Map?",
    "options": [
      {
        "text": "Likes, Criticisms, Questions, Ideas.",
        "explanation": "Incorrect because those four quadrants belong to the Unit 5 Feedback Capture Matrix."
      },
      {
        "text": "Says, Thinks, Does, Feels.",
        "explanation": "Correct because an empathy map synthesizes what users say, think, do, and feel."
      },
      {
        "text": "Need, Approach, Benefits, Competition.",
        "explanation": "Incorrect because NABC is a product communication model covered in Unit 6."
      },
      {
        "text": "Setup, Problem, Discovery, Resolution.",
        "explanation": "Incorrect because those labels belong to storyboard panels rather than an empathy map."
      }
    ],
    "correctIndex": 1
  },
  {
    "id": "U2-Q10",
    "globalNumber": 30,
    "unit": 2,
    "unitNumber": 10,
    "type": "definition",
    "topic": "Problem Statement Format",
    "question": "What is the standard structure for a Design Thinking Problem Statement in Unit 2?",
    "options": [
      {
        "text": "[User] needs [need] because [insight].",
        "explanation": "Correct because this format frames user, need, and insight without baking in a solution."
      },
      {
        "text": "We need [feature] because [technology stack] is trending.",
        "explanation": "Incorrect because starting with a feature bakes the solution into the problem statement prematurely."
      },
      {
        "text": "How might we build [button] for [deadline]?",
        "explanation": "Incorrect because embedding a button fails the Goldilocks test by smuggling in the solution."
      },
      {
        "text": "[Competitor] lacks [price] so we will charge [amount].",
        "explanation": "Incorrect because competitor pricing lacks the human user, real need, and behavioural insight."
      }
    ],
    "correctIndex": 0
  },
  {
    "id": "U2-Q11",
    "globalNumber": 31,
    "unit": 2,
    "unitNumber": 11,
    "type": "scenario",
    "topic": "You Are Not the User",
    "question": "During a campus timetable redesign, a teammate says, 'I'm an engineering student too, so I already know what students want; we don't need interviews.' Which mistake is this?",
    "options": [
      {
        "text": "Using the Five Whys ladder too deeply.",
        "explanation": "Incorrect because the Five Whys explores root causes during interviews rather than skipping research."
      },
      {
        "text": "Applying the 80/20 listening rule during fieldwork.",
        "explanation": "Incorrect because listening 80 percent of the time prevents assumptions rather than reinforcing them."
      },
      {
        "text": "Falling into the 'You Are Not the User' trap by treating personal experience as the whole sample.",
        "explanation": "Correct because one designer's experience is merely a hypothesis that must be tested externally."
      },
      {
        "text": "Confusing quantitative analytics with qualitative empathy maps.",
        "explanation": "Incorrect because no analytics or empathy maps were collected when interviews were skipped entirely."
      }
    ],
    "correctIndex": 2
  },
  {
    "id": "U2-Q12",
    "globalNumber": 32,
    "unit": 2,
    "unitNumber": 12,
    "type": "scenario",
    "topic": "CoWIN Inclusive Design",
    "question": "In the CoWIN case study, teams realized millions of citizens lacked smartphones or strong internet. What design response enabled national-scale inclusion?",
    "options": [
      {
        "text": "Requiring every citizen to download a heavy high-resolution mobile application.",
        "explanation": "Incorrect because one rigid smartphone-only flow would have excluded millions of least-connected citizens."
      },
      {
        "text": "Creating multiple assisted pathways like helpdesks and on-site registration on one backend.",
        "explanation": "Correct because designing for the least-connected user with assisted pathways enabled national inclusion."
      },
      {
        "text": "Restricting vaccination bookings solely to English-speaking urban desktop users.",
        "explanation": "Incorrect because restricting languages and devices violates inclusive empathy for diverse Indian citizens."
      },
      {
        "text": "Eliminating verifiable certificates to reduce server storage requirements.",
        "explanation": "Incorrect because CoWIN provided QR-verifiable certificates while opening slot APIs to third parties."
      }
    ],
    "correctIndex": 1
  },
  {
    "id": "U2-Q13",
    "globalNumber": 33,
    "unit": 2,
    "unitNumber": 13,
    "type": "scenario",
    "topic": "Photocopy Shop AEIOU",
    "question": "While observing a campus photocopy shop using AEIOU, a student writes: 'The shop is badly managed and students are impatient.' Why would the instructor reject this note?",
    "options": [
      {
        "text": "Because AEIOU notes must be written as percentages rather than sentences.",
        "explanation": "Incorrect because field notes record rich qualitative observations rather than requiring statistical percentages."
      },
      {
        "text": "Because observers should interrupt the shopkeeper to fix management issues immediately.",
        "explanation": "Incorrect because field observers act as a fly on the wall without interfering."
      },
      {
        "text": "Because photocopy shops are unsuitable public sites for campus observation.",
        "explanation": "Incorrect because public service areas are valid observation sites when ethics guidelines are followed."
      },
      {
        "text": "Because those statements are personal judgments rather than factual, countable observations.",
        "explanation": "Correct because good AEIOU notes record objective actions and counts rather than subjective labels."
      }
    ],
    "correctIndex": 3
  },
  {
    "id": "U2-Q14",
    "globalNumber": 34,
    "unit": 2,
    "unitNumber": 14,
    "type": "scenario",
    "topic": "Research Ethics & Consent",
    "question": "A pair of students wants to study how peers organize study desks by entering hostel rooms unannounced and snapping photos of students' faces for their slide deck. Which Unit 2 rules are violated?",
    "options": [
      {
        "text": "Informed consent, public-area safety, anonymity, and avoiding photographing people.",
        "explanation": "Correct because Unit 2 requires consent scripts, public spaces, pseudonyms, and sketching instead of photos."
      },
      {
        "text": "Only the rule against asking leading interview questions.",
        "explanation": "Incorrect because entering private rooms and photographing faces breaches core ethical safety and privacy."
      },
      {
        "text": "None, as long as they blur the background afterward.",
        "explanation": "Incorrect because hostel rooms are discouraged residential spaces and photographing people without consent violates ethics."
      },
      {
        "text": "Only the Goldilocks test for How Might We questions.",
        "explanation": "Incorrect because the Goldilocks test evaluates HMW framing rather than fieldwork ethics and consent."
      }
    ],
    "correctIndex": 0
  },
  {
    "id": "U2-Q15",
    "globalNumber": 35,
    "unit": 2,
    "unitNumber": 15,
    "type": "scenario",
    "topic": "Interview Question Critique",
    "question": "During user discovery, an interviewer asks: 'Wouldn't it be great if the hostel mess had a pre-order app?' Why is this a poor interview question?",
    "options": [
      {
        "text": "It relies too heavily on the Five Whys root-cause technique.",
        "explanation": "Incorrect because Five Whys digs into actual past behaviour rather than pitching an app."
      },
      {
        "text": "It uses the 'Show me' demonstration technique too early.",
        "explanation": "Incorrect because asking them to demonstrate a current workflow avoids hypothetical solution pitching."
      },
      {
        "text": "It is closed, leading, hypothetical, and pitches your own solution.",
        "explanation": "Correct because good questions explore real past experiences openly rather than pitching hypothetical solutions."
      },
      {
        "text": "It follows the 80/20 rule by letting the user talk too much.",
        "explanation": "Incorrect because a closed yes/no question forces brief agreement rather than open storytelling."
      }
    ],
    "correctIndex": 2
  },
  {
    "id": "U2-Q16",
    "globalNumber": 36,
    "unit": 2,
    "unitNumber": 16,
    "type": "scenario",
    "topic": "Embrace Silence Technique",
    "question": "After an interviewee finishes giving a polite one-sentence answer about campus Wi-Fi, the interviewer pauses quietly for four seconds instead of jumping to the next question. What happens?",
    "options": [
      {
        "text": "The interview violates research consent because silence pressures participants.",
        "explanation": "Incorrect because brief neutral pauses are ethical and help interviewees share deeper honest thoughts."
      },
      {
        "text": "The interviewee often fills the silence with the deeper truth they held back.",
        "explanation": "Correct because embracing three to five seconds of silence is the most productive interviewing technique."
      },
      {
        "text": "The interviewer loses quantitative validity by altering the survey script.",
        "explanation": "Incorrect because qualitative interviews are conversational explorations rather than rigid quantitative survey instruments."
      },
      {
        "text": "The session shifts from the WHY stage back to the WHAT stage.",
        "explanation": "Incorrect because deeper unspoken revelations usually move understanding toward underlying motivations and feelings."
      }
    ],
    "correctIndex": 1
  },
  {
    "id": "U2-Q17",
    "globalNumber": 37,
    "unit": 2,
    "unitNumber": 17,
    "type": "scenario",
    "topic": "Five Whys Root Cause",
    "question": "In the library Five Whys example, a student initially says 'I don't use the library much' because 'it's too crowded,' which after five Whys reveals fear of wasting time memorizing for exams. Why does this matter?",
    "options": [
      {
        "text": "It proves the only possible solution is constructing a larger building.",
        "explanation": "Incorrect because building a bigger library was the surface assumption before uncovering exam pressure."
      },
      {
        "text": "It shows the first Why is always the accurate root cause.",
        "explanation": "Incorrect because Unit 2 explicitly stresses that the first Why is almost never real."
      },
      {
        "text": "It converts qualitative interviews into a 100-person A/B test automatically.",
        "explanation": "Incorrect because Five Whys reveals deeper qualitative drivers rather than generating quantitative A/B metrics."
      },
      {
        "text": "It shifts the problem from building space to helping study time feel effective.",
        "explanation": "Correct because peeling back symptoms uncovered the emotional and systemic driver behind library avoidance."
      }
    ],
    "correctIndex": 3
  },
  {
    "id": "U2-Q18",
    "globalNumber": 38,
    "unit": 2,
    "unitNumber": 18,
    "type": "scenario",
    "topic": "Namma Yatri Case Study",
    "question": "When most mobility apps focused only on riders, Namma Yatri studied Bengaluru auto-rickshaw drivers and discovered their deepest pain point was powerlessness over opaque algorithms. What principle did Namma Yatri prove?",
    "options": [
      {
        "text": "Empathizing with service providers—not just consumers—produces radically better solutions.",
        "explanation": "Correct because designing for drivers yielded a zero-commission model scaling to millions of rides."
      },
      {
        "text": "Drivers care exclusively about surge pricing rather than predictability or control.",
        "explanation": "Incorrect because Namma Yatri found powerlessness and unpredictable commissions hurt more than base price."
      },
      {
        "text": "Hidden algorithms increase driver trust when commission cuts are automated.",
        "explanation": "Incorrect because opaque algorithm changes without appeal undermined drivers' earnings and sense of control."
      },
      {
        "text": "Only riders count as valid users in a two-sided marketplace.",
        "explanation": "Incorrect because ignoring drivers meant designing around them rather than genuinely designing for them."
      }
    ],
    "correctIndex": 0
  },
  {
    "id": "U2-Q19",
    "globalNumber": 39,
    "unit": 2,
    "unitNumber": 19,
    "type": "scenario",
    "topic": "Persona Discipline",
    "question": "A student adds to a persona card: 'Rahul loves cricket and drinks three coffees a day,' even though no interviewee ever mentioned cricket or coffee. What should the mentor advise?",
    "options": [
      {
        "text": "Keep it because colorful fictional hobbies make personas feel more human.",
        "explanation": "Incorrect because unverified details turn a research summary into misleading fictional decoration."
      },
      {
        "text": "Promote Rahul from a persona to a target archetype immediately.",
        "explanation": "Incorrect because adding unverified hobbies does not transform an individual profile into a market segment."
      },
      {
        "text": "Delete those lines because every persona detail must trace to real interview data.",
        "explanation": "Correct because if you cannot point to the interview a detail came from, delete it."
      },
      {
        "text": "Move the invented quote into the Empathy Map's SAYS quadrant.",
        "explanation": "Incorrect because the SAYS quadrant must hold direct real quotes from actual observed users."
      }
    ],
    "correctIndex": 2
  },
  {
    "id": "U2-Q20",
    "globalNumber": 40,
    "unit": 2,
    "unitNumber": 20,
    "type": "scenario",
    "topic": "Goldilocks Test for HMW",
    "question": "Which 'How Might We' statement passes Unit 2's Goldilocks Test by targeting a human need without smuggling in a solution?",
    "options": [
      {
        "text": "'How might we improve all of higher education worldwide?'",
        "explanation": "Incorrect because this statement is far too broad to generate usable, actionable design ideas."
      },
      {
        "text": "'How might we reduce waiting frustration in the campus cafeteria?'",
        "explanation": "Correct because it focuses on a real, scoped human need without dictating a solution."
      },
      {
        "text": "'How might we add a bright red QR button to the cafeteria menu?'",
        "explanation": "Incorrect because specifying a red QR button is too narrow and smuggles in the solution."
      },
      {
        "text": "'Why don't students just eat lunch earlier to skip the queue?'",
        "explanation": "Incorrect because blaming users with 'why don't you' breaks both HMW framing and neutrality."
      }
    ],
    "correctIndex": 1
  },
  {
    "id": "U3-Q01",
    "globalNumber": 41,
    "unit": 3,
    "unitNumber": 1,
    "type": "definition",
    "topic": "Creative Problem Solving (CPS)",
    "question": "What are the four sequential stages of the Creative Problem Solving (CPS) process?",
    "options": [
      {
        "text": "Clarify, Ideate, Develop, Implement.",
        "explanation": "Correct because CPS opens with Clarify and Ideate, then closes with Develop and Implement."
      },
      {
        "text": "Plan, Build, Test, Ship.",
        "explanation": "Incorrect because those four steps represent the traditional linear Waterfall engineering model."
      },
      {
        "text": "Visual, Auditory, Reading, Kinesthetic.",
        "explanation": "Incorrect because VARK describes learning preferences rather than a creative problem-solving workflow."
      },
      {
        "text": "Likes, Criticisms, Questions, Ideas.",
        "explanation": "Incorrect because those four buckets belong to the Feedback Capture Matrix for testing."
      }
    ],
    "correctIndex": 0
  },
  {
    "id": "U3-Q02",
    "globalNumber": 42,
    "unit": 3,
    "unitNumber": 2,
    "type": "definition",
    "topic": "Divergent vs. Convergent",
    "question": "How do divergent thinking and convergent thinking work together during ideation?",
    "options": [
      {
        "text": "They run simultaneously so every bad idea is rejected instantly.",
        "explanation": "Incorrect because mixing generation with immediate judgment kills promising ideas before exploration."
      },
      {
        "text": "Convergent thinking comes first to select one idea before brainstorming begins.",
        "explanation": "Incorrect because teams must diverge to expand possibilities before converging to select the best."
      },
      {
        "text": "They alternate in sequence: first expand ideas without judgment, then evaluate and narrow.",
        "explanation": "Correct because diverging generates options freely while subsequent converging logically selects the strongest solution."
      },
      {
        "text": "Design teams use only divergent thinking and never evaluate feasibility.",
        "explanation": "Incorrect because diverging forever without converging prevents teams from ever making concrete decisions."
      }
    ],
    "correctIndex": 2
  },
  {
    "id": "U3-Q03",
    "globalNumber": 43,
    "unit": 3,
    "unitNumber": 3,
    "type": "definition",
    "topic": "Constraint Framing",
    "question": "In Unit 3, how should a design team view constraints such as limited budget, tight deadlines, or regulations?",
    "options": [
      {
        "text": "As excuses to abandon user research and skip prototyping.",
        "explanation": "Incorrect because tight limits make rapid user-focused validation even more critical to avoid waste."
      },
      {
        "text": "As impossible barriers that prevent creative solutions from emerging.",
        "explanation": "Incorrect because Unit 3 teaches that constraints focus creativity rather than blocking it."
      },
      {
        "text": "As hidden flaws to ignore until after launching the final product.",
        "explanation": "Incorrect because ignoring real limits creates unrealistic concepts that fail legal or budget checks."
      },
      {
        "text": "As the design brief itself, which can be converted into creative opportunities.",
        "explanation": "Correct because framing constraints clarifies scope and pivots limits into focused HMW opportunities."
      }
    ],
    "correctIndex": 3
  },
  {
    "id": "U3-Q04",
    "globalNumber": 44,
    "unit": 3,
    "unitNumber": 4,
    "type": "definition",
    "topic": "Osborn's Brainstorming Rules",
    "question": "Which four original principles formed Alex Osborn's foundation for brainstorming?",
    "options": [
      {
        "text": "Critique early, stay silent, work alone, and polish sketches.",
        "explanation": "Incorrect because brainstorming welcomes group energy and strictly defers criticism during idea generation."
      },
      {
        "text": "Suspend judgment, think freely, quantity matters, and combine and improve.",
        "explanation": "Correct because Osborn's four rules suspend criticism to maximize quantity and build on ideas."
      },
      {
        "text": "Define personas, write scripts, run A/B tests, and pitch investors.",
        "explanation": "Incorrect because those steps span research, testing, and pitching rather than Osborn's rules."
      },
      {
        "text": "Substitute, combine, adapt, and eliminate redundant product features.",
        "explanation": "Incorrect because those moves belong to Bob Eberle's SCAMPER checklist rather than Osborn's rules."
      }
    ],
    "correctIndex": 1
  },
  {
    "id": "U3-Q05",
    "globalNumber": 45,
    "unit": 3,
    "unitNumber": 5,
    "type": "definition",
    "topic": "SCAMPER Technique",
    "question": "Who developed the SCAMPER structured creativity technique, and what does the 'E' stand for?",
    "options": [
      {
        "text": "Bob Eberle; 'E' stands for Eliminate.",
        "explanation": "Correct because Bob Eberle created SCAMPER, where E asks what unnecessary parts can be removed."
      },
      {
        "text": "Herbert Simon; 'E' stands for Empathize.",
        "explanation": "Incorrect because Herbert Simon wrote on design thinking while Bob Eberle created SCAMPER."
      },
      {
        "text": "Charlie Munger; 'E' stands for Evaluate.",
        "explanation": "Incorrect because Charlie Munger popularized inversion thinking whereas Bob Eberle developed SCAMPER."
      },
      {
        "text": "Jakob Nielsen; 'E' stands for Error prevention.",
        "explanation": "Incorrect because Jakob Nielsen authored usability heuristics rather than the SCAMPER ideation prompts."
      }
    ],
    "correctIndex": 0
  },
  {
    "id": "U3-Q06",
    "globalNumber": 46,
    "unit": 3,
    "unitNumber": 6,
    "type": "definition",
    "topic": "Crazy 8s",
    "question": "What is the exact format of the Crazy 8s sketching exercise?",
    "options": [
      {
        "text": "Eight teammates spend one hour polishing a single high-fidelity Figma screen.",
        "explanation": "Incorrect because Crazy 8s produces eight rapid rough sketches rather than one polished screen."
      },
      {
        "text": "One person sketches eight gradual refinements of the exact same screen layout.",
        "explanation": "Incorrect because every panel must explore a distinct idea rather than refining one concept."
      },
      {
        "text": "An individual folds a sheet into eight panels and sketches eight distinct ideas in eight minutes.",
        "explanation": "Correct because one minute per panel prevents self-censorship and forces eight distinct ideas."
      },
      {
        "text": "Teams write eight HMW questions and vote silently using sticky dots.",
        "explanation": "Incorrect because Crazy 8s is visual sketching under time pressure, not HMW voting."
      }
    ],
    "correctIndex": 2
  },
  {
    "id": "U3-Q07",
    "globalNumber": 47,
    "unit": 3,
    "unitNumber": 7,
    "type": "definition",
    "topic": "Mind Mapping",
    "question": "Which guideline should be followed for labels on branches inside a Mind Map?",
    "options": [
      {
        "text": "Write full multi-sentence paragraphs on every sub-branch for completeness.",
        "explanation": "Incorrect because long sentences clutter mind maps and slow down associative visual thinking."
      },
      {
        "text": "Hide relationships between branches so each topic stays isolated.",
        "explanation": "Incorrect because mind maps specifically reveal hierarchies and connections radiating from a central idea."
      },
      {
        "text": "Rank ideas numerically by weighted feasibility before adding any sub-branches.",
        "explanation": "Incorrect because weighted scoring is a convergent evaluation tool done after divergent mapping."
      },
      {
        "text": "Use short keywords and phrases rather than long sentences around a central idea.",
        "explanation": "Correct because concise keywords on radiating branches clarify hierarchy and aid recall."
      }
    ],
    "correctIndex": 3
  },
  {
    "id": "U3-Q08",
    "globalNumber": 48,
    "unit": 3,
    "unitNumber": 8,
    "type": "definition",
    "topic": "Reverse & Inversion Thinking",
    "question": "How does the Reverse Thinking / Worst Possible Idea method help teams generate useful solutions?",
    "options": [
      {
        "text": "By asking users to rate existing products on a five-point satisfaction scale.",
        "explanation": "Incorrect because rating products is quantitative evaluation rather than reverse problem generation."
      },
      {
        "text": "By asking how to make the problem worse, then flipping each bad idea into a design move.",
        "explanation": "Correct because criticizing comes easily, and flipping each terrible move yields concrete design instructions."
      },
      {
        "text": "By reversing the order of Waterfall phases so coding happens before problem definition.",
        "explanation": "Incorrect because coding before defining problems violates human-centred design rather than applying reverse thinking."
      },
      {
        "text": "By deleting all low-scoring ideas from a weighted matrix without discussion.",
        "explanation": "Incorrect because reverse thinking is a divergent generation technique rather than convergent score deletion."
      }
    ],
    "correctIndex": 1
  },
  {
    "id": "U3-Q09",
    "globalNumber": 49,
    "unit": 3,
    "unitNumber": 9,
    "type": "definition",
    "topic": "Affinity Clustering",
    "question": "During Affinity Clustering, how should a team group sticky notes before discussing patterns?",
    "options": [
      {
        "text": "Group related ideas in silence first, name each cluster, then discuss patterns.",
        "explanation": "Correct because silent grouping prevents dominant voices from steering clusters before patterns emerge."
      },
      {
        "text": "Debate every single sticky note aloud before placing it on the wall.",
        "explanation": "Incorrect because debating each note aloud slows clustering and reintroduces premature judgment."
      },
      {
        "text": "Discard any cluster that contains fewer than five notes immediately.",
        "explanation": "Incorrect because a sparse cluster often signals an unexplored opportunity worth investigating further."
      },
      {
        "text": "Sort notes alphabetically by the author's first name.",
        "explanation": "Incorrect because affinity clustering groups ideas by shared thematic meaning rather than author names."
      }
    ],
    "correctIndex": 0
  },
  {
    "id": "U3-Q10",
    "globalNumber": 50,
    "unit": 3,
    "unitNumber": 10,
    "type": "definition",
    "topic": "Prioritisation Matrices",
    "question": "How do the 2x2 Relevance–Feasibility matrix and the Impact–Effort matrix serve different moments in ideation?",
    "options": [
      {
        "text": "Impact–Effort generates raw ideas, while Relevance–Feasibility writes user personas.",
        "explanation": "Incorrect because both matrices are convergent evaluation tools rather than generation or persona tools."
      },
      {
        "text": "Both matrices are identical and cannot be used in the same project.",
        "explanation": "Incorrect because teams use Relevance–Feasibility first on long lists and Impact–Effort on shortlists."
      },
      {
        "text": "Relevance–Feasibility sorts the long list, while Impact–Effort schedules the shortlist.",
        "explanation": "Correct because Relevance–Feasibility filters many ideas while Impact–Effort sequences top priorities."
      },
      {
        "text": "Weighted scoring replaces both matrices by forbidding teams from setting criteria weights.",
        "explanation": "Incorrect because weighted matrices explicitly require teams to agree on criteria weights upfront."
      }
    ],
    "correctIndex": 2
  },
  {
    "id": "U3-Q11",
    "globalNumber": 51,
    "unit": 3,
    "unitNumber": 11,
    "type": "scenario",
    "topic": "Yes, And vs. No, But",
    "question": "In a brainstorming session for reducing campus plastic waste, Meera suggests edible spoons and Rohan replies, 'No, but edible spoons get soggy in hot soup.' Why does Unit 3 warn against Rohan's response?",
    "options": [
      {
        "text": "Because edible packaging cannot be scored in a feasibility matrix later.",
        "explanation": "Incorrect because edible packaging can easily be scored later during the convergent Develop stage."
      },
      {
        "text": "Because saying 'no, but' mixes premature judgment into divergence and blocks idea flow.",
        "explanation": "Correct because 'yes, and' builds momentum during divergence while 'no, but' kills ideas early."
      },
      {
        "text": "Because brainstorming rules require rejecting impossible ideas within five seconds.",
        "explanation": "Incorrect because brainstorming explicitly defers judgment and welcomes wild ideas without early criticism."
      },
      {
        "text": "Because Rohan failed to apply Charlie Munger's inversion thinking formula.",
        "explanation": "Incorrect because Rohan's criticism blocked a peer's idea rather than reversing a failure mode."
      }
    ],
    "correctIndex": 1
  },
  {
    "id": "U3-Q12",
    "globalNumber": 52,
    "unit": 3,
    "unitNumber": 12,
    "type": "scenario",
    "topic": "Rapid Brainstorming Sprint",
    "question": "A team runs an 8-minute Rapid Brainstorming Sprint targeting 30 ideas, stops at minute four with 12 obvious ideas, and wraps up early. What did they miss according to Unit 3?",
    "options": [
      {
        "text": "They missed calculating weighted cost ratios for those twelve ideas.",
        "explanation": "Incorrect because weighted scoring happens in convergence after the sprint ends, not mid-sprint."
      },
      {
        "text": "They spent too long welcoming wild ideas in the first four minutes.",
        "explanation": "Incorrect because early minutes usually produce obvious ideas before wilder breakthroughs emerge later."
      },
      {
        "text": "They broke Osborn's rule by failing to critique each of the twelve ideas.",
        "explanation": "Incorrect because brainstorming forbids criticism during generation rather than requiring it mid-sprint."
      },
      {
        "text": "They missed the wildest, highest-value ideas that emerge in the last two minutes.",
        "explanation": "Correct because late ideas arrive after exhausting obvious thoughts, which is why late counts matter."
      }
    ],
    "correctIndex": 3
  },
  {
    "id": "U3-Q13",
    "globalNumber": 53,
    "unit": 3,
    "unitNumber": 13,
    "type": "scenario",
    "topic": "Constraint Reframing",
    "question": "An engineering team designing an electric bicycle faces a strict Rs. 25,000 budget cap and 4 kg battery weight limit. What is the pivot step in moving from constraints to ideas?",
    "options": [
      {
        "text": "Convert each constraint into an opportunity-focused 'How Might We' question.",
        "explanation": "Correct because Step 3 turns limits like a tight budget into creative HMW prompts."
      },
      {
        "text": "Ignore the weight limit during ideation and hope hardware gets lighter later.",
        "explanation": "Incorrect because ignoring real constraints produces unrealistic designs that fail feasibility analysis."
      },
      {
        "text": "Ask the client to double the budget before running any Crazy 8s.",
        "explanation": "Incorrect because Design Thinking treats genuine constraints as the design brief rather than obstacles."
      },
      {
        "text": "Move straight to coding a smartphone app since hardware has limits.",
        "explanation": "Incorrect because abandoning the electric bicycle problem avoids solving the stated user challenge."
      }
    ],
    "correctIndex": 0
  },
  {
    "id": "U3-Q14",
    "globalNumber": 54,
    "unit": 3,
    "unitNumber": 14,
    "type": "scenario",
    "topic": "SCAMPER & Biomimicry",
    "question": "Engineers redesigning a high-speed train nose modeled its shape after a kingfisher's beak to reduce tunnel noise. Which SCAMPER prompt does this biomimicry example illustrate?",
    "options": [
      {
        "text": "E — Eliminate",
        "explanation": "Incorrect because Eliminate removes unnecessary components rather than borrowing proven forms from nature."
      },
      {
        "text": "R — Reverse",
        "explanation": "Incorrect because Reverse flips sequence or roles rather than adapting shapes from biological organisms."
      },
      {
        "text": "A — Adapt",
        "explanation": "Correct because Adapt borrows solutions from other industries or nature, including biomimicry examples."
      },
      {
        "text": "C — Combine",
        "explanation": "Incorrect because Combine merges two existing products or functions rather than mimicking kingfisher anatomy."
      }
    ],
    "correctIndex": 2
  },
  {
    "id": "U3-Q15",
    "globalNumber": 55,
    "unit": 3,
    "unitNumber": 15,
    "type": "scenario",
    "topic": "SCAMPER on Campus Bus",
    "question": "In the Campus Bus SCAMPER worked example, a team suggests scheduling consecutive classes in the same block instead of shuttling students across campus. Which SCAMPER move is that, and why does Unit 3 highlight it?",
    "options": [
      {
        "text": "Substitute; because it swaps diesel buses for electric scooters.",
        "explanation": "Incorrect because moving classes instead of students flips the direction rather than swapping vehicles."
      },
      {
        "text": "Reverse; because E and R question core assumptions and prove most valuable.",
        "explanation": "Correct because reversing who moves challenges whether the shuttle bus is even needed."
      },
      {
        "text": "Modify; because it enlarges bus seating from thirty to sixty seats.",
        "explanation": "Incorrect because changing seating capacity is Modify whereas reversing movement is Reverse/Rearrange."
      },
      {
        "text": "Put to another use; because parked buses become shaded student lounges.",
        "explanation": "Incorrect because using parked buses as lounges is Put to Another Use, not moving classes."
      }
    ],
    "correctIndex": 1
  },
  {
    "id": "U3-Q16",
    "globalNumber": 56,
    "unit": 3,
    "unitNumber": 16,
    "type": "scenario",
    "topic": "Reverse Thinking Library",
    "question": "To fix library overcrowding, a team asks 'How could we make the library even worse?' and lists 'Let one student reserve six seats with notebooks.' Reversing this gives which actionable feature?",
    "options": [
      {
        "text": "Close the library completely during the two weeks before semester exams.",
        "explanation": "Incorrect because closing before exams makes crowding worse rather than reversing the problem."
      },
      {
        "text": "Remove all power sockets from reading tables to discourage laptops.",
        "explanation": "Incorrect because removing sockets worsens usability instead of fixing seat hoarding."
      },
      {
        "text": "Keep the entire building strictly silent so group discussion is banned.",
        "explanation": "Incorrect because total silence ruins group work; reversing it creates zoned floor areas."
      },
      {
        "text": "Auto-release any seat left empty for twenty minutes.",
        "explanation": "Correct because flipping seat hoarding directly yields a testable auto-release rule."
      }
    ],
    "correctIndex": 3
  },
  {
    "id": "U3-Q17",
    "globalNumber": 57,
    "unit": 3,
    "unitNumber": 17,
    "type": "scenario",
    "topic": "Inversion Thinking",
    "question": "Inspired by Charlie Munger's Inversion Thinking, a startup founder lists everything that guarantees failure—ignoring customers, weak quality, high prices—and designs the opposite. What core question drives this approach?",
    "options": [
      {
        "text": "'What should we avoid?'",
        "explanation": "Correct because inversion avoids failure modes systematically rather than only chasing abstract success."
      },
      {
        "text": "'Which colour palette wins design awards?'",
        "explanation": "Incorrect because visual styling does not represent Munger's failure-avoidance inversion paradigm."
      },
      {
        "text": "'How can we converge before brainstorming any alternatives?'",
        "explanation": "Incorrect because premature convergence harms ideation rather than applying inversion thinking."
      },
      {
        "text": "'Who among our friends agrees with our current roadmap?'",
        "explanation": "Incorrect because seeking agreement from friends introduces bias instead of identifying failure causes."
      }
    ],
    "correctIndex": 0
  },
  {
    "id": "U3-Q18",
    "globalNumber": 58,
    "unit": 3,
    "unitNumber": 18,
    "type": "scenario",
    "topic": "Zerodha Reframe",
    "question": "Before 2010, Indian stockbrokers competed solely on what percentage of each trade to charge. Zerodha asked, 'Why price brokerage as a percentage at all?' and introduced a flat fee per trade. What lesson does Unit 3 draw?",
    "options": [
      {
        "text": "Hiring more relationship managers is essential to serve first-time retail investors.",
        "explanation": "Incorrect because Zerodha replaced relationship managers with software to keep marginal costs near zero."
      },
      {
        "text": "Divergent thinking means generating more answers inside existing pricing rules.",
        "explanation": "Incorrect because optimizing inside an unexamined assumption only copies competitors' existing framing."
      },
      {
        "text": "Divergent thinking is also about generating better questions by deleting buried assumptions.",
        "explanation": "Correct because challenging the industry's percentage-fee assumption unlocked flat fees and huge market growth."
      },
      {
        "text": "Venture funding is mandatory before launching any disruptive financial platform.",
        "explanation": "Incorrect because Zerodha avoided outside funding so it would never compromise its pricing promise."
      }
    ],
    "correctIndex": 2
  },
  {
    "id": "U3-Q19",
    "globalNumber": 59,
    "unit": 3,
    "unitNumber": 19,
    "type": "scenario",
    "topic": "Weighted Scoring Matrix",
    "question": "A team uses a weighted scoring matrix with weights agreed upfront (User Value x3, Feasibility x2, Speed x2, Novelty x1, Cost x1). Why does Unit 3 say the real value is NOT the final number at the bottom?",
    "options": [
      {
        "text": "Because teams should ignore the matrix whenever the winner feels surprising.",
        "explanation": "Incorrect because surprises prompt inspecting weights and trust rather than arbitrarily ignoring criteria."
      },
      {
        "text": "Because agreeing on weights beforehand forces the team to define what 'best' means.",
        "explanation": "Correct because setting weights upfront aligns everyone on decision priorities before scoring begins."
      },
      {
        "text": "Because weighted matrices remove the need to check legal or technical feasibility.",
        "explanation": "Incorrect because feasibility remains an explicit weighted criterion inside the screening matrix."
      },
      {
        "text": "Because every idea in the matrix automatically receives the exact same score.",
        "explanation": "Incorrect because weighted criteria differentiate competing concepts clearly to support defensible decisions."
      }
    ],
    "correctIndex": 1
  },
  {
    "id": "U3-Q20",
    "globalNumber": 60,
    "unit": 3,
    "unitNumber": 20,
    "type": "scenario",
    "topic": "2x2 Prioritisation Trap",
    "question": "After plotting eight ideas on a 2x2 Relevance vs. Feasibility matrix, a team realizes their favourite, most complex pet idea landed in the 'Avoid' quadrant (low relevance, low feasibility). What should they do?",
    "options": [
      {
        "text": "Redraw the axes secretly so the pet idea moves into Prioritise.",
        "explanation": "Incorrect because manipulating axes hides weak relevance and wastes effort on low-value work."
      },
      {
        "text": "Build the 'Avoid' idea immediately because it was the most difficult.",
        "explanation": "Incorrect because high effort with low user relevance should be rejected, not prioritized."
      },
      {
        "text": "Label it a Quick Win even though its feasibility is low.",
        "explanation": "Incorrect because Quick Wins require high feasibility, whereas low relevance and low feasibility mean Avoid."
      },
      {
        "text": "Acknowledge their attachment honestly and let the 'Avoid' idea go.",
        "explanation": "Correct because Unit 3 asks teams to confront reluctance when pet ideas sit in Avoid."
      }
    ],
    "correctIndex": 3
  },
  {
    "id": "U4-Q01",
    "globalNumber": 61,
    "unit": 4,
    "unitNumber": 1,
    "type": "definition",
    "topic": "Prototyping Philosophy",
    "question": "According to Unit 4, what is the central definition and purpose of a prototype?",
    "options": [
      {
        "text": "A polished production release ready for public marketing.",
        "explanation": "Incorrect because a prototype is an early learning artifact rather than a finished product."
      },
      {
        "text": "A formal legal contract specifying backend database schemas.",
        "explanation": "Incorrect because prototypes make concepts tangible for testing rather than serving as legal contracts."
      },
      {
        "text": "A question in physical or tangible form built to learn something specific.",
        "explanation": "Correct because prototyping tests specific hypotheses rapidly so teams learn before investing heavily."
      },
      {
        "text": "A multi-month CAD engineering blueprint created before observing any users.",
        "explanation": "Incorrect because Unit 4 warns against heavy CAD before rough rapid mockups expose real flaws."
      }
    ],
    "correctIndex": 2
  },
  {
    "id": "U4-Q02",
    "globalNumber": 62,
    "unit": 4,
    "unitNumber": 2,
    "type": "definition",
    "topic": "Low vs. High Fidelity",
    "question": "How do low-fidelity prototypes differ from high-fidelity prototypes?",
    "options": [
      {
        "text": "Low-fidelity uses paper or cardboard in minutes for concepts; high-fidelity uses code or Figma.",
        "explanation": "Correct because low-fidelity rapidly explores ideas cheaply while high-fidelity tests detailed usability later."
      },
      {
        "text": "Low-fidelity takes weeks to build, while high-fidelity takes five minutes on paper.",
        "explanation": "Incorrect because low-fidelity takes minutes to hours while high-fidelity takes days to weeks."
      },
      {
        "text": "Low-fidelity is only for hardware, while high-fidelity is strictly for mobile apps.",
        "explanation": "Incorrect because both digital and physical products begin with rough sketches before detailed models."
      },
      {
        "text": "Low-fidelity hides layout flaws with colour, while high-fidelity must stay greyscale.",
        "explanation": "Incorrect because early greyscale wireframes reveal layout issues while high-fidelity adds final colour polish."
      }
    ],
    "correctIndex": 0
  },
  {
    "id": "U4-Q03",
    "globalNumber": 63,
    "unit": 4,
    "unitNumber": 3,
    "type": "definition",
    "topic": "The Polish Trap",
    "question": "What does 'The Polish Trap' refer to in early-stage prototyping?",
    "options": [
      {
        "text": "Spending too little time making button labels readable during testing.",
        "explanation": "Incorrect because readable real labels help testing, whereas over-polishing aesthetics creates polite silence."
      },
      {
        "text": "Users hesitating to criticize a prototype that looks expensive and final.",
        "explanation": "Correct because rough sketches invite honest criticism while polished mockups elicit polite, unhelpful praise."
      },
      {
        "text": "Using greyscale boxes instead of bright brand gradients in wireframes.",
        "explanation": "Incorrect because greyscale wireframing avoids the polish trap by keeping focus on layout."
      },
      {
        "text": "Throwing away a cardboard mockup after running one user test.",
        "explanation": "Incorrect because willingness to discard rough prototypes is a healthy habit, not a trap."
      }
    ],
    "correctIndex": 1
  },
  {
    "id": "U4-Q04",
    "globalNumber": 64,
    "unit": 4,
    "unitNumber": 4,
    "type": "definition",
    "topic": "Paper Prototyping",
    "question": "In digital paper prototyping, how is screen interactivity simulated during a test?",
    "options": [
      {
        "text": "Users write HTML code on paper before compiling it on a laptop.",
        "explanation": "Incorrect because paper prototyping tests concepts before a single line of code is written."
      },
      {
        "text": "Users click a wireless mouse against a static printed poster.",
        "explanation": "Incorrect because users tap with a finger while a teammate dynamically swaps paper sheets."
      },
      {
        "text": "A voice assistant describes each wireframe without showing any sketches.",
        "explanation": "Incorrect because paper prototyping uses physical sketches on separate sheets with interactive paper cutouts."
      },
      {
        "text": "One teammate acts as the 'computer' and swaps paper sheets when the user taps.",
        "explanation": "Correct because swapping sheets manually lets teams test screen transitions cheaply before coding."
      }
    ],
    "correctIndex": 3
  },
  {
    "id": "U4-Q05",
    "globalNumber": 65,
    "unit": 4,
    "unitNumber": 5,
    "type": "definition",
    "topic": "Storyboarding",
    "question": "What is a storyboard in product design, and what six panels form Unit 4's structure?",
    "options": [
      {
        "text": "Sequential sketches showing context and emotion: Setup, Problem, Discovery, Action, Experience, Resolution.",
        "explanation": "Correct because six-panel storyboards capture the user's surrounding situation and emotional journey over time."
      },
      {
        "text": "A backend flowchart listing database tables: Auth, Query, Cache, Render, Log, Exit.",
        "explanation": "Incorrect because storyboards portray human context and emotions rather than server architecture diagrams."
      },
      {
        "text": "A financial spreadsheet comparing Cost, Risk, Feasibility, Novelty, Speed, and Profit.",
        "explanation": "Incorrect because comparing scored criteria describes a screening matrix rather than a visual storyboard."
      },
      {
        "text": "A wireframe rulebook covering Greyscale, Verbs, Proximity, Annotations, Numbers, and Speed.",
        "explanation": "Incorrect because those rules govern digital wireframing rather than six-panel narrative storyboarding."
      }
    ],
    "correctIndex": 0
  },
  {
    "id": "U4-Q06",
    "globalNumber": 66,
    "unit": 4,
    "unitNumber": 6,
    "type": "definition",
    "topic": "Wireframing",
    "question": "What is a digital wireframe, and why does Rule 1 require it to stay strictly greyscale?",
    "options": [
      {
        "text": "A final marketing banner; greyscale saves printer ink during pitches.",
        "explanation": "Incorrect because wireframes represent interface structure and hierarchy rather than final marketing banners."
      },
      {
        "text": "An encrypted user flow; greyscale prevents competitors from copying brand logos.",
        "explanation": "Incorrect because greyscale keeps team focus on layout rather than hiding brand identity."
      },
      {
        "text": "A simple visual screen layout; greyscale prevents colour from hiding layout problems.",
        "explanation": "Correct because deferring colour exposes hierarchy, spacing, and layout flaws clearly during wireframing."
      },
      {
        "text": "A database schema; greyscale denotes tables with missing primary keys.",
        "explanation": "Incorrect because wireframes depict screen elements like buttons and inputs rather than database schemas."
      }
    ],
    "correctIndex": 2
  },
  {
    "id": "U4-Q07",
    "globalNumber": 67,
    "unit": 4,
    "unitNumber": 7,
    "type": "definition",
    "topic": "User Flows",
    "question": "How does Unit 4 distinguish a user flow from a wireframe ('the route, not the rooms')?",
    "options": [
      {
        "text": "A user flow colours buttons, while a wireframe writes backend code.",
        "explanation": "Incorrect because neither wireframes nor user flows involve backend coding or decorative colour styling."
      },
      {
        "text": "A wireframe shows one screen's layout; a user flow maps movement between screens.",
        "explanation": "Correct because wireframes detail individual rooms while user flows trace paths and decisions across screens."
      },
      {
        "text": "A user flow lists team roles, while a wireframe tracks project expenses.",
        "explanation": "Incorrect because user flows map task completion steps using screen boxes and decision diamonds."
      },
      {
        "text": "A wireframe covers only errors, while a user flow forbids decision branches.",
        "explanation": "Incorrect because user flows explicitly use decision diamonds to trace both success and failure branches."
      }
    ],
    "correctIndex": 1
  },
  {
    "id": "U4-Q08",
    "globalNumber": 68,
    "unit": 4,
    "unitNumber": 8,
    "type": "definition",
    "topic": "Minimum Viable Product (MVP)",
    "question": "What accurately defines a Minimum Viable Product (MVP) in Unit 4?",
    "options": [
      {
        "text": "A buggy, half-finished product shipped without solving any user task.",
        "explanation": "Incorrect because an MVP is not a broken product; half a car is unusable."
      },
      {
        "text": "A complete final release containing all Version 2.0 wishlist features.",
        "explanation": "Incorrect because non-essential features belong on the Version 2.0 list outside the MVP."
      },
      {
        "text": "An internal wireframe deck that real users are never allowed to touch.",
        "explanation": "Incorrect because an MVP is launched to real users to deliver value and learn fast."
      },
      {
        "text": "A complete version of a smaller promise containing only essential problem-solving features.",
        "explanation": "Correct because a skateboard is a usable MVP for transport, delivering core value quickly."
      }
    ],
    "correctIndex": 3
  },
  {
    "id": "U4-Q09",
    "globalNumber": 69,
    "unit": 4,
    "unitNumber": 9,
    "type": "definition",
    "topic": "Wizard of Oz Prototyping",
    "question": "What is the 'Wizard of Oz' prototyping technique?",
    "options": [
      {
        "text": "A human behind the curtain manually creates responses so a system feels automated.",
        "explanation": "Correct because Wizard of Oz tests whether users want an intelligent feature before building it."
      },
      {
        "text": "Using automated AI agents to write production code from verbal prompts.",
        "explanation": "Incorrect because Wizard of Oz fakes automation manually rather than using real AI code generation."
      },
      {
        "text": "Drawing six stick-figure panels to show how a user discovers a product.",
        "explanation": "Incorrect because six-panel narrative drawing defines storyboarding rather than Wizard of Oz simulation."
      },
      {
        "text": "Taping floor outlines inside an empty room to simulate physical crowd flow.",
        "explanation": "Incorrect because taping floor outlines prototypes physical spaces rather than hidden manual system responses."
      }
    ],
    "correctIndex": 0
  },
  {
    "id": "U4-Q10",
    "globalNumber": 70,
    "unit": 4,
    "unitNumber": 10,
    "type": "definition",
    "topic": "Wireframing Rules",
    "question": "According to Unit 4's Twelve Wireframing Rules, what minimum size should touch targets have, and how should buttons be labelled?",
    "options": [
      {
        "text": "At least 16 px wide; label buttons with abstract nouns like 'Seat'.",
        "explanation": "Incorrect because 16 px is too tiny for fingertips and noun labels lack clear actions."
      },
      {
        "text": "At least 24 px wide; fill every button with lorem ipsum placeholders.",
        "explanation": "Incorrect because Unit 4 requires real text and fingertip-sized touch targets around 48 px."
      },
      {
        "text": "About 48 px (fingertip size); label buttons with verbs like 'Book seat'.",
        "explanation": "Correct because 48 px targets suit fingertips and verb labels clarify what clicking accomplishes."
      },
      {
        "text": "Any size fits; leave buttons unlabelled until the high-fidelity visual phase.",
        "explanation": "Incorrect because unlabelled buttons make wireframes ambiguous and prevent testing real user comprehension."
      }
    ],
    "correctIndex": 2
  },
  {
    "id": "U4-Q11",
    "globalNumber": 71,
    "unit": 4,
    "unitNumber": 11,
    "type": "scenario",
    "topic": "Choosing Prototyping Method",
    "question": "A campus team wants to redesign the chaotic layout of a crowded medical clinic waiting room to reduce bottlenecks. Which prototyping method from Unit 4 matches what they need to test?",
    "options": [
      {
        "text": "Build a high-fidelity Figma mobile app before visiting the clinic.",
        "explanation": "Incorrect because a mobile wireframe cannot test physical room crowding, flow, or queueing."
      },
      {
        "text": "Put tape on the floor at real scale to test flow and crowding.",
        "explanation": "Correct because full-scale floor taping directly tests spatial flow, crowding, and physical queueing."
      },
      {
        "text": "Record a screencast video of an imaginary hospital website.",
        "explanation": "Incorrect because a website video tests digital demand rather than physical waiting room layout."
      },
      {
        "text": "Write a 500-line backend database simulator in Python.",
        "explanation": "Incorrect because backend code does not test physical space ergonomics or crowd bottlenecks."
      }
    ],
    "correctIndex": 1
  },
  {
    "id": "U4-Q12",
    "globalNumber": 72,
    "unit": 4,
    "unitNumber": 12,
    "type": "scenario",
    "topic": "Activity 4.1 Question First",
    "question": "A student team spends five days building a detailed 3D-printed smart bottle prototype before writing down what assumption they want to test. What does Unit 4 say about their effort?",
    "options": [
      {
        "text": "Spending five days guarantees the prototype will uncover all user pain points.",
        "explanation": "Incorrect because heavy upfront effort violates speed and risks polished feedback without clear learning."
      },
      {
        "text": "High-fidelity 3D printing should always precede asking any design questions.",
        "explanation": "Incorrect because teams must define the specific question before choosing the cheapest rapid prototype."
      },
      {
        "text": "Any prototype taking five days automatically qualifies as a Minimum Viable Product.",
        "explanation": "Incorrect because an MVP solves a core user problem in real use, not untested craft."
      },
      {
        "text": "A prototype without a clear question is just craft; make it smaller.",
        "explanation": "Correct because Unit 4 states if building takes over two days, shrink the test."
      }
    ],
    "correctIndex": 3
  },
  {
    "id": "U4-Q13",
    "globalNumber": 73,
    "unit": 4,
    "unitNumber": 13,
    "type": "scenario",
    "topic": "Polish Trap in Practice",
    "question": "When Priya shows users a pixel-perfect, animated UI mockup, everyone smiles and says 'Looks great!' without pointing out flaws. When she shows rough marker sketches, users immediately say 'This navigation is confusing.' Why?",
    "options": [
      {
        "text": "Rough sketches give users permission to critique instead of giving polite praise.",
        "explanation": "Correct because polished mockups trigger politeness while unfinished sketches invite honest, actionable criticism."
      },
      {
        "text": "Users dislike digital screens and only understand ink drawings on paper.",
        "explanation": "Incorrect because users understand digital screens, yet polish signals finality that discourages critical feedback."
      },
      {
        "text": "Marker sketches automatically solve navigation hierarchy without needing user flows.",
        "explanation": "Incorrect because sketches expose navigation confusion rather than magically solving layout hierarchy alone."
      },
      {
        "text": "Animations prevent human eyes from reading any text on a screen.",
        "explanation": "Incorrect because social hesitation toward expensive-looking work—not visual blindness—causes polite responses."
      }
    ],
    "correctIndex": 0
  },
  {
    "id": "U4-Q14",
    "globalNumber": 74,
    "unit": 4,
    "unitNumber": 14,
    "type": "scenario",
    "topic": "GE MRI Adventure Series",
    "question": "Doug Dietz saw children crying before entering his GE MRI scanner, requiring risky sedation. Instead of rebuilding the scanner hardware, he turned the room into a pirate ship adventure. What prototyping lesson did he demonstrate?",
    "options": [
      {
        "text": "Loud machine noises must always be eliminated mechanically before testing with children.",
        "explanation": "Incorrect because the noise stayed and was reframed imaginatively as the pirate ship's engine."
      },
      {
        "text": "Hospital equipment should be designed exclusively around radiologists' technical workflows.",
        "explanation": "Incorrect because designing only for radiologists ignored the terrified six-year-old patient's emotional needs."
      },
      {
        "text": "Sometimes the cheapest, highest-impact prototype changes the story rather than the hardware.",
        "explanation": "Correct because reframing the experience as an adventure slashed paediatric sedation without hardware redesign."
      },
      {
        "text": "Children respond better to high-fidelity CAD manuals than decorated physical environments.",
        "explanation": "Incorrect because decorating the room changed the lived emotional journey for young patients immediately."
      }
    ],
    "correctIndex": 2
  },
  {
    "id": "U4-Q15",
    "globalNumber": 75,
    "unit": 4,
    "unitNumber": 15,
    "type": "scenario",
    "topic": "Wireframe Review (Spot the Mistake)",
    "question": "A teammate's hostel-laundry wireframe uses lorem ipsum text, three identical buttons ('Slots', 'Machines', 'Confirm'), bright orange headers, and no empty state when slots are full. Which wireframing rules are broken?",
    "options": [
      {
        "text": "Only the rule requiring 15 minutes or less per sketch.",
        "explanation": "Incorrect because the screen violates content, colour, button hierarchy, verb labels, and state rules."
      },
      {
        "text": "Real content, one primary action, greyscale only, verb labels, and empty/error states.",
        "explanation": "Correct because fake text, equal buttons, decorative colour, noun labels, and missing states break rules."
      },
      {
        "text": "None, because bright orange highlights help validate brand viability early.",
        "explanation": "Incorrect because Unit 4 restricts wireframes to greyscale so colour cannot hide layout flaws."
      },
      {
        "text": "Only the rule requiring sticky notes instead of digital lines.",
        "explanation": "Incorrect because digital wireframes are valid when following greyscale, real copy, and state conventions."
      }
    ],
    "correctIndex": 1
  },
  {
    "id": "U4-Q16",
    "globalNumber": 76,
    "unit": 4,
    "unitNumber": 16,
    "type": "scenario",
    "topic": "User Flow Missing Path",
    "question": "A student draws a user flow for campus bus booking showing only: Open App -> Pick Stop -> Confirm -> Done. What crucial part does Unit 4 warn everyone forgets in user flows?",
    "options": [
      {
        "text": "Adding drop shadows and brand typography to each flowchart box.",
        "explanation": "Incorrect because user flows stay simple with boxes, diamonds, and arrows rather than visual styling."
      },
      {
        "text": "Embedding the team's NABC competition analysis inside the Confirm diamond.",
        "explanation": "Incorrect because NABC competition belongs in product pitches rather than screen navigation flow diagrams."
      },
      {
        "text": "Replacing every decision diamond with an empty placeholder screen.",
        "explanation": "Incorrect because decision diamonds are essential to model branching conditions inside user flows."
      },
      {
        "text": "Tracing failure and error paths like no network or zero seats remaining.",
        "explanation": "Correct because tracing failure cases reveals dead ends early while fixes are still cheap."
      }
    ],
    "correctIndex": 3
  },
  {
    "id": "U4-Q17",
    "globalNumber": 77,
    "unit": 4,
    "unitNumber": 17,
    "type": "scenario",
    "topic": "MVP Scope Discipline",
    "question": "In Activity 4.4, a team lists ten features for a study-group finder, cuts seven to keep three core features for MVP, and deletes the other seven forever. What mistake did they make with the cut features?",
    "options": [
      {
        "text": "They deleted them instead of saving them on a Version 2.0 list.",
        "explanation": "Correct because Unit 4 advises saving cut ideas for later instead of deleting them forever."
      },
      {
        "text": "They should have launched all ten features simultaneously as the MVP.",
        "explanation": "Incorrect because launching ten features defeats MVP focus on minimal essential value and speed."
      },
      {
        "text": "They forgot to remove the core feature serving the primary user need.",
        "explanation": "Incorrect because keeping only features tied directly to core user needs defines proper MVP scoping."
      },
      {
        "text": "They should have built half of a car rather than a complete skateboard.",
        "explanation": "Incorrect because half a car is unusable, whereas an MVP delivers a complete smaller promise."
      }
    ],
    "correctIndex": 0
  },
  {
    "id": "U4-Q18",
    "globalNumber": 78,
    "unit": 4,
    "unitNumber": 18,
    "type": "scenario",
    "topic": "Jaipur Foot Context",
    "question": "Imported Western prosthetics failed rural Indian amputees because users needed to squat, sit cross-legged, and walk barefoot in wet fields. What prototyping insight drove the Jaipur Foot's success?",
    "options": [
      {
        "text": "Copying imported specifications closely avoids needing local field fittings.",
        "explanation": "Incorrect because imported specifications omitted critical local requirements like walking barefoot without shoes."
      },
      {
        "text": "Patients should wait six months for centralized factory fittings.",
        "explanation": "Incorrect because Jaipur Foot used rapid same-day iterative fittings on the spot with users."
      },
      {
        "text": "Iterative on-the-spot fittings tailored to real local cultural and physical context.",
        "explanation": "Correct because testing real local movements uncovered unstated requirements like waterproof barefoot durability."
      },
      {
        "text": "Using expensive robotic sensors matters more than rugged waterproof flexibility.",
        "explanation": "Incorrect because rugged affordability and cultural fit mattered far more than costly fragile electronics."
      }
    ],
    "correctIndex": 2
  },
  {
    "id": "U4-Q19",
    "globalNumber": 79,
    "unit": 4,
    "unitNumber": 19,
    "type": "scenario",
    "topic": "Dropbox Video Prototype",
    "question": "In 2007, Drew Houston released a short screencast showing Dropbox syncing files seamlessly before the hard backend engineering was finished, creating a huge waitlist overnight. What specific question did this prototype answer?",
    "options": [
      {
        "text": "'Can our servers scale to one million concurrent uploads?'",
        "explanation": "Incorrect because a screencast video cannot verify backend engineering scalability or server performance."
      },
      {
        "text": "'Do people actually want this product enough to sign up?'",
        "explanation": "Correct because the video validated genuine user demand cheaply before costly engineering investment."
      },
      {
        "text": "'Which CSS colour contrast passes WCAG accessibility?'",
        "explanation": "Incorrect because the screencast tested market desire rather than frontend visual contrast ratios."
      },
      {
        "text": "'How many minutes does paper prototyping take per screen?'",
        "explanation": "Incorrect because Drew Houston tested product demand via video rather than paper-swapping timing."
      }
    ],
    "correctIndex": 1
  },
  {
    "id": "U4-Q20",
    "globalNumber": 80,
    "unit": 4,
    "unitNumber": 20,
    "type": "scenario",
    "topic": "Wizard of Oz Roles",
    "question": "A team wants to test whether students will use an AI nutrition recommender inside the mess app without spending weeks training an ML model. They recruit a nutrition student to type replies live behind a chat screen. Who are the three roles in this Wizard of Oz test?",
    "options": [
      {
        "text": "Developer, Designer, and Investor.",
        "explanation": "Incorrect because Wizard of Oz testing assigns simulation, testing, and observation roles rather than investors."
      },
      {
        "text": "Sketcher, Computer, and Stakeholder.",
        "explanation": "Incorrect because 'computer' refers to paper prototype sheet swapping rather than Wizard of Oz."
      },
      {
        "text": "Sponsor, Competitor, and Moderator.",
        "explanation": "Incorrect because those roles do not match the three-person Wizard of Oz testing protocol."
      },
      {
        "text": "Wizard (produces replies), User (believes it is real), and Facilitator (runs/records).",
        "explanation": "Correct because Wizard, User, and Facilitator let teams observe real demand for unbuilt intelligence."
      }
    ],
    "correctIndex": 3
  },
  {
    "id": "U5-Q01",
    "globalNumber": 81,
    "unit": 5,
    "unitNumber": 1,
    "type": "definition",
    "topic": "Neutral User Testing",
    "question": "What is the foundational rule of Neutral User Testing in Unit 5?",
    "options": [
      {
        "text": "You are testing the design, not the user; struggles mean the design needs improvement.",
        "explanation": "Correct because user struggles pinpoint design flaws rather than blaming participants for mistakes."
      },
      {
        "text": "You are testing how smart the user is at figuring out complex menus.",
        "explanation": "Incorrect because blaming users misses usability defects and violates neutral human-centred testing."
      },
      {
        "text": "You must explain every button beforehand so the user never feels confused.",
        "explanation": "Incorrect because explaining beforehand hides real discoverability flaws and breaks Show, Don't Tell testing."
      },
      {
        "text": "You should recruit only close friends because they give warmer feedback.",
        "explanation": "Incorrect because friends avoid harsh truths; teams should test with unfamiliar target users."
      }
    ],
    "correctIndex": 0
  },
  {
    "id": "U5-Q02",
    "globalNumber": 82,
    "unit": 5,
    "unitNumber": 2,
    "type": "definition",
    "topic": "Task Scenarios",
    "question": "What makes a user testing Task Scenario well-written according to Unit 5?",
    "options": [
      {
        "text": "It names the exact menu buttons the participant should click in sequence.",
        "explanation": "Incorrect because naming buttons gives away the navigation path instead of testing natural discovery."
      },
      {
        "text": "It asks yes-or-no opinion questions like 'Was the checkout easy?'",
        "explanation": "Incorrect because asking if checkout was easy is a leading question, not a scenario."
      },
      {
        "text": "It gives a realistic, contextual goal without telling the user how to do it.",
        "explanation": "Correct because goal-oriented scenarios reveal how users naturally navigate without UI hints."
      },
      {
        "text": "It lets the facilitator jump in after two seconds whenever the user pauses.",
        "explanation": "Incorrect because rescuing users immediately prevents observing where and why the interface fails."
      }
    ],
    "correctIndex": 2
  },
  {
    "id": "U5-Q03",
    "globalNumber": 83,
    "unit": 5,
    "unitNumber": 3,
    "type": "definition",
    "topic": "Show, Don't Tell",
    "question": "What does the 'Show, Don't Tell' testing approach require?",
    "options": [
      {
        "text": "Presenting a twenty-slide pitch deck instead of letting users touch the prototype.",
        "explanation": "Incorrect because slides tell users what you built instead of letting them try it."
      },
      {
        "text": "Handing over the prototype without explanation and observing how users figure it out.",
        "explanation": "Correct because observing unaided exploration captures true actions, hesitations, and completion outcomes."
      },
      {
        "text": "Reading your product's codebase aloud to verify technical feasibility.",
        "explanation": "Incorrect because reading code aloud does not test user interaction with a working prototype."
      },
      {
        "text": "Defending every design choice whenever a participant voices confusion.",
        "explanation": "Incorrect because defending designs biases participants and prevents learning from honest user confusion."
      }
    ],
    "correctIndex": 1
  },
  {
    "id": "U5-Q04",
    "globalNumber": 84,
    "unit": 5,
    "unitNumber": 4,
    "type": "definition",
    "topic": "Feedback Capture Matrix",
    "question": "What are the four quadrants of the Feedback Capture Matrix?",
    "options": [
      {
        "text": "Says, Thinks, Does, Feels.",
        "explanation": "Incorrect because those four quadrants belong to the Unit 2 Empathy Map."
      },
      {
        "text": "Need, Approach, Benefits, Competition.",
        "explanation": "Incorrect because NABC is Unit 6's product pitch communication framework."
      },
      {
        "text": "Substitute, Combine, Adapt, Modify.",
        "explanation": "Incorrect because those four prompts are the first half of the SCAMPER ideation tool."
      },
      {
        "text": "Likes, Criticisms, Questions, Ideas.",
        "explanation": "Correct because separating likes, criticisms, questions, and ideas prevents mixing feedback types."
      }
    ],
    "correctIndex": 3
  },
  {
    "id": "U5-Q05",
    "globalNumber": 85,
    "unit": 5,
    "unitNumber": 5,
    "type": "definition",
    "topic": "Severity x Frequency Triage",
    "question": "How is the Priority Score calculated when triaging usability bottlenecks in Unit 5?",
    "options": [
      {
        "text": "Severity (1 to 5) multiplied by Frequency (1 to 5).",
        "explanation": "Correct because multiplying impact severity by occurrence frequency ranks urgent bottlenecks above minor complaints."
      },
      {
        "text": "Severity plus word count of user complaints divided by two.",
        "explanation": "Incorrect because weighing complaint length falls into the Loud Minority trap."
      },
      {
        "text": "Number of team votes multiplied by prototype cost.",
        "explanation": "Incorrect because team votes ignore objective failure counts and actual user severity."
      },
      {
        "text": "Likes minus Criticisms divided by total test minutes.",
        "explanation": "Incorrect because capture matrix counts do not calculate Severity times Frequency triage priority."
      }
    ],
    "correctIndex": 0
  },
  {
    "id": "U5-Q06",
    "globalNumber": 86,
    "unit": 5,
    "unitNumber": 6,
    "type": "definition",
    "topic": "Customer Journey Map",
    "question": "What is a 'touchpoint' in Customer Experience (CX) and Customer Journey Mapping?",
    "options": [
      {
        "text": "Only the final payment button inside a mobile checkout screen.",
        "explanation": "Incorrect because touchpoints include every physical and digital contact, not just checkout buttons."
      },
      {
        "text": "The minimum 48 px size required for accessible mobile tap targets.",
        "explanation": "Incorrect because 48 px describes physical touch-target sizing rather than CX journey touchpoints."
      },
      {
        "text": "Any moment of contact between user and service, like a poster, form, counter, or alert.",
        "explanation": "Correct because journey maps track every contact moment across Awareness, Consideration, Use, and Loyalty."
      },
      {
        "text": "A weekly engineering meeting held to update version numbers.",
        "explanation": "Incorrect because internal engineering meetings are not direct customer-facing service touchpoints."
      }
    ],
    "correctIndex": 2
  },
  {
    "id": "U5-Q07",
    "globalNumber": 87,
    "unit": 5,
    "unitNumber": 7,
    "type": "definition",
    "topic": "Nielsen's Usability Heuristics",
    "question": "In Nielsen's Ten Usability Heuristics, what does 'Recognition over recall' mean?",
    "options": [
      {
        "text": "Requiring users to memorize keyboard shortcuts before opening any menu.",
        "explanation": "Incorrect because forcing memorization increases cognitive recall load rather than aiding recognition."
      },
      {
        "text": "Minimizing user memory load by making options, actions, and objects visible.",
        "explanation": "Correct because visible cues let users recognize choices immediately instead of recalling hidden commands."
      },
      {
        "text": "Removing all error messages so screens look minimalist and clean.",
        "explanation": "Incorrect because Error Recovery requires clear messages with helpful solutions when mistakes occur."
      },
      {
        "text": "Showing progress spinners only after an operation crashes.",
        "explanation": "Incorrect because Visibility of System Status informs users continuously while tasks are happening."
      }
    ],
    "correctIndex": 1
  },
  {
    "id": "U5-Q08",
    "globalNumber": 88,
    "unit": 5,
    "unitNumber": 8,
    "type": "definition",
    "topic": "Accessibility Dimensions",
    "question": "What are the four main categories of accessibility needs highlighted in Unit 5?",
    "options": [
      {
        "text": "Financial, Legal, Technical, and Schedule.",
        "explanation": "Incorrect because those categories describe feasibility dimensions from Unit 3 rather than accessibility."
      },
      {
        "text": "Process, Support, Productivity, and Financial.",
        "explanation": "Incorrect because those four categories classify user pain points in Unit 2."
      },
      {
        "text": "Awareness, Consideration, Use, and Loyalty.",
        "explanation": "Incorrect because those four terms represent stages of a Customer Journey Map."
      },
      {
        "text": "Visual, Motor, Cognitive, and Auditory.",
        "explanation": "Correct because inclusive digital design supports diverse visual, motor, cognitive, and auditory abilities."
      }
    ],
    "correctIndex": 3
  },
  {
    "id": "U5-Q09",
    "globalNumber": 89,
    "unit": 5,
    "unitNumber": 9,
    "type": "definition",
    "topic": "The Curb-Cut Effect",
    "question": "What principle does 'The Curb-Cut Effect' teach about accessibility?",
    "options": [
      {
        "text": "Designing for extreme access needs produces better products for everyone.",
        "explanation": "Correct because wheelchair curb ramps also help parents with strollers, travellers with suitcases, and carts."
      },
      {
        "text": "Accessibility features only benefit a tiny minority and always hurt ordinary users.",
        "explanation": "Incorrect because the curb-cut effect proves inclusive solutions improve usability for the whole base."
      },
      {
        "text": "Accessibility should be treated solely as a late legal compliance checklist.",
        "explanation": "Incorrect because Unit 5 frames accessibility as a core design method rather than afterthought compliance."
      },
      {
        "text": "Pavement ramps should be removed once digital maps are launched.",
        "explanation": "Incorrect because physical and digital curb cuts remain broadly beneficial design improvements for everyone."
      }
    ],
    "correctIndex": 0
  },
  {
    "id": "U5-Q10",
    "globalNumber": 90,
    "unit": 5,
    "unitNumber": 10,
    "type": "definition",
    "topic": "Nielsen's Heuristics Usage",
    "question": "When and how should a team apply Nielsen's Ten Usability Heuristics?",
    "options": [
      {
        "text": "Only after launching to 10,000 paying subscribers.",
        "explanation": "Incorrect because inspection heuristics catch obvious usability flaws cheaply before live deployment."
      },
      {
        "text": "By scoring 1 to 5 without needing any concrete examples.",
        "explanation": "Incorrect because Activity 5.5 warns that heuristic scores mean nothing without specific testing evidence."
      },
      {
        "text": "As an inspection pass without users first, backed by concrete evidence.",
        "explanation": "Correct because teams can inspect prototypes cheaply with heuristics before running live user tests."
      },
      {
        "text": "As a replacement for ever conducting live tests with five external users.",
        "explanation": "Incorrect because heuristic inspection complements early prep rather than replacing real user validation."
      }
    ],
    "correctIndex": 2
  },
  {
    "id": "U5-Q11",
    "globalNumber": 91,
    "unit": 5,
    "unitNumber": 11,
    "type": "scenario",
    "topic": "The Art of Not Helping",
    "question": "During a live prototype test, the user stares silently at the screen for four seconds trying to find the submit option. The student facilitator wants to say, 'Oh, just tap the top-right icon!' What should the facilitator do instead?",
    "options": [
      {
        "text": "Tap the top-right icon for them so the test finishes faster.",
        "explanation": "Incorrect because rescuing the user hides exactly where the interface failed to communicate clearly."
      },
      {
        "text": "Count silently to ten and say nothing while observing where they look.",
        "explanation": "Correct because resisting the urge to rescue reveals the exact moment the design fails."
      },
      {
        "text": "Apologize and explain that the designer ran out of time yesterday.",
        "explanation": "Incorrect because defending the design biases the participant and excuses real usability friction."
      },
      {
        "text": "Tell the user, 'No, no, you're tapping the wrong side.'",
        "explanation": "Incorrect because blaming the user violates neutral testing and damages participant trust."
      }
    ],
    "correctIndex": 1
  },
  {
    "id": "U5-Q12",
    "globalNumber": 92,
    "unit": 5,
    "unitNumber": 12,
    "type": "scenario",
    "topic": "Activity 5.1 Facilitator Faults",
    "question": "After a user struggles on a booking screen, the facilitator asks, 'Most people find this screen intuitive—was that easy for you?' Which two faults from Activity 5.1 did the facilitator commit?",
    "options": [
      {
        "text": "Running a five-user sample and reading the introduction script.",
        "explanation": "Incorrect because five users and the word-for-word script are best practices, not faults."
      },
      {
        "text": "Waiting silently for ten seconds and writing direct quotes.",
        "explanation": "Incorrect because silent observation and verbatim quotes are essential neutral testing habits."
      },
      {
        "text": "Using a goal-oriented task scenario and tracking completion time.",
        "explanation": "Incorrect because goal-oriented scenarios and timing measure real usability neutrally."
      },
      {
        "text": "Applying social pressure and asking a leading question.",
        "explanation": "Correct because claiming most find it intuitive pressures users and 'was that easy' leads them."
      }
    ],
    "correctIndex": 3
  },
  {
    "id": "U5-Q13",
    "globalNumber": 93,
    "unit": 5,
    "unitNumber": 13,
    "type": "scenario",
    "topic": "Rewriting Poor Task Scenarios",
    "question": "A test script instructs the participant: 'Click the Settings gear icon and toggle Notifications off.' Why does Unit 5 require rewriting this task, and which rewrite works best?",
    "options": [
      {
        "text": "It names UI controls; rewrite as 'You want fewer alerts—show how you'd stop them.'",
        "explanation": "Correct because removing button names creates a realistic, goal-oriented scenario testing natural navigation."
      },
      {
        "text": "It is too vague; rewrite as 'Click top-right gear, scroll down, click switch three.'",
        "explanation": "Incorrect because giving step-by-step button instructions tests obedience rather than interface discoverability."
      },
      {
        "text": "It avoids hypotheticals; rewrite as 'Would you ever disable notifications in theory?'",
        "explanation": "Incorrect because hypothetical questions ask opinions instead of observing actual user task completion."
      },
      {
        "text": "It is fine as written because good tasks always include exact button names.",
        "explanation": "Incorrect because Unit 5's rule states if a task names a button, rewrite it."
      }
    ],
    "correctIndex": 0
  },
  {
    "id": "U5-Q14",
    "globalNumber": 94,
    "unit": 5,
    "unitNumber": 14,
    "type": "scenario",
    "topic": "The Loud Minority Trap",
    "question": "In five test sessions, one articulate user spends ten minutes complaining about the green header colour (Severity 1, Freq 2), while four quiet users silently fail to find 'Cancel Booking' (Severity 5, Freq 4). How should the team prioritize?",
    "options": [
      {
        "text": "Fix the green colour first because that user gave the longest verbal feedback.",
        "explanation": "Incorrect because prioritizing noisy complaints over silent task failures falls into the Loud Minority trap."
      },
      {
        "text": "Ignore both issues because four users did not complain loudly.",
        "explanation": "Incorrect because silent task failures have Severity 5 and high frequency, demanding immediate fixes."
      },
      {
        "text": "Fix 'Cancel Booking' first (score 20), because teams count failures, not complaint volume.",
        "explanation": "Correct because Severity 5 times Frequency 4 equals 20, far outranking cosmetic colour complaints."
      },
      {
        "text": "Average both scores together and redesign the entire brand logo.",
        "explanation": "Incorrect because averaging unrelated issues hides critical task blockers behind minor aesthetic preferences."
      }
    ],
    "correctIndex": 2
  },
  {
    "id": "U5-Q15",
    "globalNumber": 95,
    "unit": 5,
    "unitNumber": 15,
    "type": "scenario",
    "topic": "Cost-Aware Triage Judgment",
    "question": "In Unit 5's worked triage table, 'App crashes if the name field is empty' scores only 5 (Severity 5 x Frequency 1), while 'Login takes three taps instead of two' scores 10. Why did the team still fix the crash immediately?",
    "options": [
      {
        "text": "Because 5 is mathematically larger than 10 in UX prioritization.",
        "explanation": "Incorrect because 5 is lower than 10, so cheap fix effort justified fixing immediately."
      },
      {
        "text": "Because the fix takes ten minutes; score guides priority alongside fix cost.",
        "explanation": "Correct because Unit 5 pairs priority score with 'how expensive is the fix?' judgment."
      },
      {
        "text": "Because crashes are categorized under Likes in the Feedback Capture Matrix.",
        "explanation": "Incorrect because crashes are severe functional failures rather than positive Likes."
      },
      {
        "text": "Because login tap counts never belong in severity-frequency triage.",
        "explanation": "Incorrect because extra login friction validly scored 10 for the next iteration."
      }
    ],
    "correctIndex": 1
  },
  {
    "id": "U5-Q16",
    "globalNumber": 96,
    "unit": 5,
    "unitNumber": 16,
    "type": "scenario",
    "topic": "Unowned Touchpoint in CX",
    "question": "Students love a campus shuttle app's tracking screen, yet the overall Customer Journey Map plunges to an emotional low point at the rainy bus shelter where paper route posters contradict app schedules. What CX insight explains this?",
    "options": [
      {
        "text": "Journey maps only track in-app clicks and ignore physical bus shelters.",
        "explanation": "Incorrect because Customer Journey Maps deliberately span every physical and digital service touchpoint."
      },
      {
        "text": "The software developers should add animations to the splash screen.",
        "explanation": "Incorrect because splash screen animations do not repair contradictory physical signage at the shelter."
      },
      {
        "text": "Emotional low points represent the Loyalty stage where users delight in delays.",
        "explanation": "Incorrect because emotional low points highlight severe user frustration rather than positive loyalty."
      },
      {
        "text": "Bad experiences often come from an unowned touchpoint outside the core app.",
        "explanation": "Correct because contradictory posters at the stop represent a broken touchpoint nobody owned."
      }
    ],
    "correctIndex": 3
  },
  {
    "id": "U5-Q17",
    "globalNumber": 97,
    "unit": 5,
    "unitNumber": 17,
    "type": "scenario",
    "topic": "Error Recovery Heuristic",
    "question": "When a student enters a roll number in the wrong format, a portal flashes 'Invalid Input Error 403' and clears the entire form. Which Nielsen usability heuristics are violated?",
    "options": [
      {
        "text": "Error recovery (no clear solution) and error prevention / user control.",
        "explanation": "Correct because vague error codes without recovery guidance and wiped inputs violate Nielsen's heuristics."
      },
      {
        "text": "Aesthetic design only, because error 403 uses three digits.",
        "explanation": "Incorrect because the deeper failure is unhelpful recovery guidance and losing user-entered form data."
      },
      {
        "text": "Flexibility for experts, because experts prefer losing typed form data.",
        "explanation": "Incorrect because wiping valid fields frustrates both novices and experts rather than offering flexibility."
      },
      {
        "text": "The curb-cut effect, because error codes only affect mobile users.",
        "explanation": "Incorrect because unclear error messages harm cognitive accessibility across all desktop and mobile users."
      }
    ],
    "correctIndex": 0
  },
  {
    "id": "U5-Q18",
    "globalNumber": 98,
    "unit": 5,
    "unitNumber": 18,
    "type": "scenario",
    "topic": "Accessibility Audit Constraints",
    "question": "During Activity 5.6, a team tests their own app one-handed, at minimum brightness, and with sound muted. On bright sunlight simulation, red status text disappears and alerts relying purely on beeps are missed. Which accessibility principles failed?",
    "options": [
      {
        "text": "Only desktop keyboard tabbing, because mobile phones do not need contrast.",
        "explanation": "Incorrect because low brightness and sunlight expose poor colour contrast directly on mobile screens."
      },
      {
        "text": "Only motor accessibility, because red text requires two hands to read.",
        "explanation": "Incorrect because missing visual contrast and sound-only alerts break visual and auditory accessibility."
      },
      {
        "text": "Sufficient colour contrast, non-colour-only cues, and visual alternatives to audio.",
        "explanation": "Correct because situational constraints show why contrast, text labels, and visual alerts help everyone."
      },
      {
        "text": "None, because accessibility only applies to permanent clinical disabilities.",
        "explanation": "Incorrect because Unit 5 stresses situational challenges like sunlight and muted sound benefit everyone."
      }
    ],
    "correctIndex": 2
  },
  {
    "id": "U5-Q19",
    "globalNumber": 99,
    "unit": 5,
    "unitNumber": 19,
    "type": "scenario",
    "topic": "Xbox Adaptive Controller",
    "question": "When co-designing the Xbox Adaptive Controller with disabled gamers, Microsoft redesigned the box itself with loop pull tabs and a flat-opening tray so it could be opened one-handed. What key CX lesson does this teach?",
    "options": [
      {
        "text": "Hardware teams should replace gamers' existing switches instead of adding 3.5 mm jacks.",
        "explanation": "Incorrect because Unit 5 stresses building an adapter with jacks instead of replacing existing workarounds."
      },
      {
        "text": "The product experience starts before the device turns on—even unboxing counts.",
        "explanation": "Correct because tricky packaging creates the first failure point before gameplay even begins."
      },
      {
        "text": "Teams should design for disabled users secretly without consulting disability groups.",
        "explanation": "Incorrect because Microsoft followed 'Nothing about us without us' by testing with users from start."
      },
      {
        "text": "Packaging matters only for luxury jewellery, not accessible electronics.",
        "explanation": "Incorrect because accessible unboxing proved essential so users could lift the controller independently."
      }
    ],
    "correctIndex": 1
  },
  {
    "id": "U5-Q20",
    "globalNumber": 100,
    "unit": 5,
    "unitNumber": 20,
    "type": "scenario",
    "topic": "Extended Challenge Re-testing",
    "question": "After triaging feedback from five external testers and iterating on their prototype, a team re-tests with two brand-new users. According to Unit 5, what two critical questions must they ask after re-testing?",
    "options": [
      {
        "text": "'Did users like our fonts?' and 'Can we add five extra Version 2.0 tabs?'",
        "explanation": "Incorrect because feature bloat and font praise do not verify whether core bottlenecks resolved."
      },
      {
        "text": "'How fast can we switch back to Waterfall?' and 'Who scored highest?'",
        "explanation": "Incorrect because re-testing drives iterative improvement rather than reverting to linear Waterfall development."
      },
      {
        "text": "'Can we skip the Capture Matrix?' and 'Did our friends enjoy the demo?'",
        "explanation": "Incorrect because Unit 5 forbids testing only friends and relies on structured feedback synthesis."
      },
      {
        "text": "'What improved vs. what accidentally broke?' and 'Which finding recurred across sessions?'",
        "explanation": "Correct because checking regressions and trusting recurring findings ensures iteration truly improves usability."
      }
    ],
    "correctIndex": 3
  },
  {
    "id": "U6-Q01",
    "globalNumber": 101,
    "unit": 6,
    "unitNumber": 1,
    "type": "definition",
    "topic": "Design Iteration Principles",
    "question": "In Unit 6, what are the four continuous stages of the endless iteration loop, and what correlates most strongly with final product quality?",
    "options": [
      {
        "text": "Plan, Code, Freeze, Launch; brilliance of the very first idea correlates with quality.",
        "explanation": "Incorrect because quality grows through repeated loops rather than relying on one initial idea."
      },
      {
        "text": "Guess, Defend, Polish, Sell; keeping version one untouched correlates with quality.",
        "explanation": "Incorrect because having only one version signals lack of evidence-driven experimental learning."
      },
      {
        "text": "Observe, Build, Test, Learn; the number of iterations correlates with product quality.",
        "explanation": "Correct because each Observe–Build–Test–Learn pass converts assumptions into evidence and accumulates quality."
      },
      {
        "text": "Empathize, Budget, Legal, Ship; longer meetings correlate with product quality.",
        "explanation": "Incorrect because rapid small experiments based on evidence—not long meetings—drive iterative quality."
      }
    ],
    "correctIndex": 2
  },
  {
    "id": "U6-Q02",
    "globalNumber": 102,
    "unit": 6,
    "unitNumber": 2,
    "type": "definition",
    "topic": "Feedback Prioritisation Matrix",
    "question": "In Unit 6's Feedback Prioritisation Matrix, what distinguishes 'Critical' priority from 'High' priority feedback?",
    "options": [
      {
        "text": "Critical prevents core task completion (fix immediately); High frustrates multiple users (fix before launch).",
        "explanation": "Correct because core blockers demand immediate fixes while widespread frustrations must be resolved pre-launch."
      },
      {
        "text": "Critical is nice-to-have polish (backlog); High annoys one user (fix immediately).",
        "explanation": "Incorrect because nice-to-have items belong in Low backlog priority rather than Critical."
      },
      {
        "text": "Critical means changing brand colours; High means deleting core user tasks.",
        "explanation": "Incorrect because colours are rarely critical blockers unless contrast breaks task completion."
      },
      {
        "text": "There is no difference; both wait until Version 3.0 after public launch.",
        "explanation": "Incorrect because both Critical and High issues must be resolved before final launch."
      }
    ],
    "correctIndex": 0
  },
  {
    "id": "U6-Q03",
    "globalNumber": 103,
    "unit": 6,
    "unitNumber": 3,
    "type": "definition",
    "topic": "Refactor vs. Re-Design",
    "question": "When does user feedback call for a 'Refactor' rather than a full 'Re-Design'?",
    "options": [
      {
        "text": "When the core concept is flawed and users completely misunderstand the purpose.",
        "explanation": "Incorrect because a flawed core concept and systemic confusion require a major re-design."
      },
      {
        "text": "When the core concept works, issues are specific, and only navigation tweaks are needed.",
        "explanation": "Correct because refactoring makes targeted improvements when users grasp the core purpose well."
      },
      {
        "text": "When repeated testing shows fundamental structural failures across every screen.",
        "explanation": "Incorrect because fundamental structural failures indicate systemic flaws needing a full re-design."
      },
      {
        "text": "When the team decides to change the target user, problem, and platform simultaneously.",
        "explanation": "Incorrect because changing everything at once is starting over rather than a focused refactor."
      }
    ],
    "correctIndex": 1
  },
  {
    "id": "U6-Q04",
    "globalNumber": 104,
    "unit": 6,
    "unitNumber": 4,
    "type": "definition",
    "topic": "Pivot vs. Persevere",
    "question": "How does Unit 6 define a strategic 'Pivot' compared to restarting from scratch?",
    "options": [
      {
        "text": "Throwing away all research and changing user, problem, and solution at once.",
        "explanation": "Incorrect because changing everything simultaneously is starting a new project, not a disciplined pivot."
      },
      {
        "text": "Continuing the exact same flawed plan purely out of team exhaustion.",
        "explanation": "Incorrect because persevering should be based on user value evidence, not fatigue or stubbornness."
      },
      {
        "text": "Adding ten extra unrequested features so the slide deck looks fuller.",
        "explanation": "Incorrect because adding clutter ignores evidence; deleting features is often the stronger design act."
      },
      {
        "text": "Keeping what you learned from evidence while changing one major assumption.",
        "explanation": "Correct because a true pivot changes user, problem, or solution—never all three at once."
      }
    ],
    "correctIndex": 3
  },
  {
    "id": "U6-Q05",
    "globalNumber": 105,
    "unit": 6,
    "unitNumber": 5,
    "type": "definition",
    "topic": "The NABC Model",
    "question": "What do the four letters in the NABC product communication model stand for?",
    "options": [
      {
        "text": "Need, Approach, Benefits/Costs, Competition.",
        "explanation": "Correct because NABC frames quantified user need, approach, honest benefits versus costs, and alternatives."
      },
      {
        "text": "Navigation, Accessibility, Branding, Coding.",
        "explanation": "Incorrect because those four technical topics do not form the NABC communication canvas."
      },
      {
        "text": "Novelty, Aesthetics, Budget, Constraints.",
        "explanation": "Incorrect because NABC communicates value propositions rather than listing ideation screening criteria."
      },
      {
        "text": "Notes, Actions, Backlogs, Conclusions.",
        "explanation": "Incorrect because those terms describe meeting minutes rather than the NABC pitch structure."
      }
    ],
    "correctIndex": 0
  },
  {
    "id": "U6-Q06",
    "globalNumber": 106,
    "unit": 6,
    "unitNumber": 6,
    "type": "definition",
    "topic": "Elevator Pitch",
    "question": "What is the standard length and five-part flow of an Elevator Pitch in Unit 6?",
    "options": [
      {
        "text": "10 minutes (1,500 words): Tech Stack, Database, APIs, Pricing, Q&A.",
        "explanation": "Incorrect because elevator pitches last 60 to 90 seconds and focus on human problems."
      },
      {
        "text": "30 minutes (4,000 words): History, Literature Review, Bibliography, Appendix, Thanks.",
        "explanation": "Incorrect because elevator pitches concisely communicate value in roughly 150 to 180 spoken words."
      },
      {
        "text": "60–90 seconds (150–180 words): Hook, Problem, Solution, Value, Ask.",
        "explanation": "Correct because a concise pitch grabs attention, states the problem, and makes an ask."
      },
      {
        "text": "15 seconds (20 words): Company Name, Tagline, Slogan, Logo, Exit.",
        "explanation": "Incorrect because 20 words cannot convey the concrete problem, solution, value, and specific ask."
      }
    ],
    "correctIndex": 2
  },
  {
    "id": "U6-Q07",
    "globalNumber": 107,
    "unit": 6,
    "unitNumber": 7,
    "type": "definition",
    "topic": "Pitch Storytelling Arc",
    "question": "In Storytelling for Product Presentations, what does 'Start Specific, Then Generalise' mean?",
    "options": [
      {
        "text": "Begin with five minutes of market statistics before naming any real person.",
        "explanation": "Incorrect because opening with abstract percentages fails to build human empathy before numbers appear."
      },
      {
        "text": "Open with one named person's concrete struggle, then cite statistics to show scale.",
        "explanation": "Correct because stories like 'Meet Priya...' create empathy first while statistics prove broader impact."
      },
      {
        "text": "Read a bulleted feature list before mentioning what problem the app solves.",
        "explanation": "Incorrect because people remember human stories rather than disconnected lists of technical features."
      },
      {
        "text": "Hide all test failures so investors believe version one worked flawlessly.",
        "explanation": "Incorrect because sharing failures honestly builds credibility and trust during product presentations."
      }
    ],
    "correctIndex": 1
  },
  {
    "id": "U6-Q08",
    "globalNumber": 108,
    "unit": 6,
    "unitNumber": 8,
    "type": "definition",
    "topic": "High-Impact Presentation Order",
    "question": "In Unit 6's High-Impact Product Presentation plan, which section gets the longest time (3 minutes), and what is its one job?",
    "options": [
      {
        "text": "Opening hook; read every bullet on the problem slide verbatim.",
        "explanation": "Incorrect because the opening hook lasts 30 seconds and reading slides verbatim is a mistake."
      },
      {
        "text": "Call to action; list the backend JavaScript frameworks and server ports.",
        "explanation": "Incorrect because the call to action takes 30 seconds to deliver one specific ask."
      },
      {
        "text": "Future roadmap; promise ten unbuilt AI features.",
        "explanation": "Incorrect because future roadmap takes 1 minute while the live prototype demo commands 3 minutes."
      },
      {
        "text": "Prototype demo; 'Show, don't tell' how the working solution operates.",
        "explanation": "Correct because demonstrating the actual prototype live is more convincing than static feature slides."
      }
    ],
    "correctIndex": 3
  },
  {
    "id": "U6-Q09",
    "globalNumber": 109,
    "unit": 6,
    "unitNumber": 9,
    "type": "definition",
    "topic": "NABC Competition",
    "question": "In the NABC model, why does Unit 6 note 'giving up' or 'do nothing' as a crucial competitor?",
    "options": [
      {
        "text": "Because users often abandon broken workflows rather than adopting complex new tools.",
        "explanation": "Correct because real alternatives include clunky workarounds and simply giving up on the task."
      },
      {
        "text": "Because teams should give up whenever a competitor launches a similar feature.",
        "explanation": "Incorrect because 'do nothing' describes user inaction as an alternative, not team surrender."
      },
      {
        "text": "Because NABC forbids mentioning any existing software companies by name.",
        "explanation": "Incorrect because NABC welcomes naming real alternatives alongside the 'do nothing' baseline."
      },
      {
        "text": "Because listing no competitors proves your innovation has zero market risk.",
        "explanation": "Incorrect because Unit 6 warns if you cannot name a competitor, you have not looked."
      }
    ],
    "correctIndex": 0
  },
  {
    "id": "U6-Q10",
    "globalNumber": 110,
    "unit": 6,
    "unitNumber": 10,
    "type": "definition",
    "topic": "Pitch Practice Rule",
    "question": "According to Unit 6's Pitch Practice Checklist, if a listener describes your project wrongly after hearing your 60-second pitch, whose fault is it?",
    "options": [
      {
        "text": "The listener's fault for lacking a computer science degree.",
        "explanation": "Incorrect because pitches must be clear enough for listeners outside your technical field."
      },
      {
        "text": "The room projector's fault for hiding backend architecture diagrams.",
        "explanation": "Incorrect because verbal elevator pitches should communicate clearly without relying on complex diagrams."
      },
      {
        "text": "The pitch's fault; you must rewrite the sentence that misled the listener.",
        "explanation": "Correct because misunderstanding signals unclear framing or jargon in your pitch, not listener error."
      },
      {
        "text": "Nobody's fault; acronyms naturally confuse outsiders.",
        "explanation": "Incorrect because the checklist explicitly bans jargon and unexplained acronyms from elevator pitches."
      }
    ],
    "correctIndex": 2
  },
  {
    "id": "U6-Q11",
    "globalNumber": 111,
    "unit": 6,
    "unitNumber": 11,
    "type": "scenario",
    "topic": "Iteration Log Trigger",
    "question": "Reviewing Activity 6.1's Iteration Log, a team notices they still have only Version 1, or every change came from 'team opinion' rather than 'testing evidence'. What does Unit 6 conclude?",
    "options": [
      {
        "text": "Their first idea was brilliant enough to skip user testing altogether.",
        "explanation": "Incorrect because rarely is version one optimal; surviving products evolve through evidence-based experiments."
      },
      {
        "text": "Having only one opinion-driven version signals missed learning from real testing.",
        "explanation": "Correct because Unit 6 shows quality grows from repeated evidence iterations, not initial brilliance."
      },
      {
        "text": "Opinion-based tweaks are superior to observed failures during live demos.",
        "explanation": "Incorrect because Design Iteration requires evidence over personal opinion and user needs over preferences."
      },
      {
        "text": "They should delete the iteration log before final submission.",
        "explanation": "Incorrect because the Semester Project checklist requires documenting all versions in the iteration log."
      }
    ],
    "correctIndex": 1
  },
  {
    "id": "U6-Q12",
    "globalNumber": 112,
    "unit": 6,
    "unitNumber": 12,
    "type": "scenario",
    "topic": "Refactor vs. Re-Design Decision",
    "question": "During testing of a campus notes app, 5 out of 5 students immediately grasp its purpose and love saving PDFs, yet three students overlook the 'Filter by Course' dropdown tucked in a corner. Should the team Refactor or Re-Design?",
    "options": [
      {
        "text": "Refactor, because the core concept works and only specific navigation needs tweaking.",
        "explanation": "Correct because specific discoverability issues on a working core concept call for targeted refactoring."
      },
      {
        "text": "Full Re-Design, because any minor dropdown miss proves the concept is flawed.",
        "explanation": "Incorrect because users grasp the purpose; systemic confusion would be needed for full redesign."
      },
      {
        "text": "Pivot the target user from students to restaurant chefs immediately.",
        "explanation": "Incorrect because students value the app; pivoting users when core assumptions hold wastes momentum."
      },
      {
        "text": "Add a virtual reality tour to distract users from the dropdown.",
        "explanation": "Incorrect because adding unrelated features worsens clutter instead of fixing the specific navigation issue."
      }
    ],
    "correctIndex": 0
  },
  {
    "id": "U6-Q13",
    "globalNumber": 113,
    "unit": 6,
    "unitNumber": 13,
    "type": "scenario",
    "topic": "Burbn to Instagram Pivot",
    "question": "In 2010, Kevin Systrom's check-in app Burbn was losing to established rivals, yet analytics showed its tiny user base ignored check-ins and used Burbn purely to share photos. What decisive action created Instagram?",
    "options": [
      {
        "text": "Adding twenty extra gaming badges to force users back into check-ins.",
        "explanation": "Incorrect because Burbn already suffered from too many features; adding badges would deepen clutter."
      },
      {
        "text": "Firing the engineering team and switching from mobile to desktop spreadsheets.",
        "explanation": "Incorrect because the team and technical foundation stayed while changing the core product promise."
      },
      {
        "text": "Ignoring user data because roadmap plans always beat user behaviour.",
        "explanation": "Incorrect because Unit 6 stresses watching what users actually do—behaviour beat the roadmap."
      },
      {
        "text": "Deleting everything except photo sharing, filters, likes, and comments.",
        "explanation": "Correct because deleting features to focus on the one behaviour users chose sparked explosive growth."
      }
    ],
    "correctIndex": 3
  },
  {
    "id": "U6-Q14",
    "globalNumber": 114,
    "unit": 6,
    "unitNumber": 14,
    "type": "scenario",
    "topic": "Activity 6.3 Pivot Choice",
    "question": "A student team built a smart fridge tracker for hostel rooms, then discovered hostel rooms do not allow personal fridges, though shared hostel floor kitchens desperately need expiry tracking. Which single pivot dimension in Activity 6.3 should they change?",
    "options": [
      {
        "text": "Change the user, problem, and solution simultaneously into a fitness app.",
        "explanation": "Incorrect because changing all three at once restarts a brand-new project instead of pivoting."
      },
      {
        "text": "Change nothing and persevere with personal-fridge features inside fridge-free rooms.",
        "explanation": "Incorrect because core assumptions failed when hostel rules prohibit personal fridges."
      },
      {
        "text": "Change only the user/context from personal rooms to shared floor kitchens.",
        "explanation": "Correct because keeping the core expiry insight while changing one assumption is a clean pivot."
      },
      {
        "text": "Fill only the 'Persevere' column so the team feels unified.",
        "explanation": "Incorrect because teams must honestly list both persevere and pivot evidence before deciding."
      }
    ],
    "correctIndex": 2
  },
  {
    "id": "U6-Q15",
    "globalNumber": 115,
    "unit": 6,
    "unitNumber": 15,
    "type": "scenario",
    "topic": "NABC Lost-and-Found",
    "question": "In the Campus Lost-and-Found NABC example, why does the Need statement say 'Around forty items a week reach security and fewer than a quarter are claimed' while Cost mentions 'one moderator for ten minutes a day'?",
    "options": [
      {
        "text": "To inflate costs so investors reject the project quickly.",
        "explanation": "Incorrect because honest low operational cost builds credibility rather than scaring away stakeholders."
      },
      {
        "text": "Because strong NABC pitches quantify Need with numbers and state Cost honestly.",
        "explanation": "Correct because specific numbers prove problem scale and honest costs establish practical realism."
      },
      {
        "text": "Because NABC forbids describing how the Approach actually works.",
        "explanation": "Incorrect because Approach explicitly explains how the photo board notifies owners by roll number."
      },
      {
        "text": "To avoid mentioning competing noticeboards or WhatsApp groups.",
        "explanation": "Incorrect because Competition explicitly contrasts the board against WhatsApp groups, noticeboards, and giving up."
      }
    ],
    "correctIndex": 1
  },
  {
    "id": "U6-Q16",
    "globalNumber": 116,
    "unit": 6,
    "unitNumber": 16,
    "type": "scenario",
    "topic": "Pitch Teardown (SmartCampus 360)",
    "question": "Team 7 opens their 90-second pitch: 'We are SmartCampus 360, built on React Native, Node.js, MongoDB, and JWT authentication with eight modules.' What is the fatal flaw diagnosed in Spot the Mistake 6.1?",
    "options": [
      {
        "text": "React Native and MongoDB are banned technologies in INT335 projects.",
        "explanation": "Incorrect because any working stack is allowed; leading with jargon instead of users fails."
      },
      {
        "text": "Ninety seconds is way too short to list eight software modules.",
        "explanation": "Incorrect because listing eight modules is the problem—pitches should focus on one clear pain."
      },
      {
        "text": "They forgot to read the slide text slowly word for word.",
        "explanation": "Incorrect because reading slides word for word is listed among common presentation mistakes."
      },
      {
        "text": "Zero humans, real user problems, evidence, or specific asks appear in the pitch.",
        "explanation": "Correct because leading with stack jargon hides who suffers, why it matters, and asks."
      }
    ],
    "correctIndex": 3
  },
  {
    "id": "U6-Q17",
    "globalNumber": 117,
    "unit": 6,
    "unitNumber": 17,
    "type": "scenario",
    "topic": "How Slack Pitched",
    "question": "Entering a crowded workplace chat market in 2013 where feature checklists all looked alike, how did Slack win the room during its pitch?",
    "options": [
      {
        "text": "Named the pain in one sentence ('email is broken for teams') with live demo and beta quotes.",
        "explanation": "Correct because Slack named a sharp pain, showed live software, and cited one metric."
      },
      {
        "text": "Displayed a 40-row dashboard of projected hypothetical revenues.",
        "explanation": "Incorrect because Slack used real beta testimonials and one memorable metric rather than bloated dashboards."
      },
      {
        "text": "Avoided demonstrating the live product to protect secret UI details.",
        "explanation": "Incorrect because Slack demonstrated the product live rather than hiding behind static slides."
      },
      {
        "text": "Listed twenty more features than every existing workplace chat tool.",
        "explanation": "Incorrect because Unit 6 teaches a crowded market is a communication problem, not feature bloat."
      }
    ],
    "correctIndex": 0
  },
  {
    "id": "U6-Q18",
    "globalNumber": 118,
    "unit": 6,
    "unitNumber": 18,
    "type": "scenario",
    "topic": "Backup Plan & Live Demo",
    "question": "Right before a final innovation showcase, a team's live Wi-Fi fails in the auditorium. Based on Unit 6's Presentation Outline advice, how should a prepared team have planned for this?",
    "options": [
      {
        "text": "Cancel the presentation because slides without live Wi-Fi are worthless.",
        "explanation": "Incorrect because prepared teams bring recorded video or screenshots to keep storytelling smoothly."
      },
      {
        "text": "Spend three minutes debugging server logs live on the projector.",
        "explanation": "Incorrect because live debugging wastes strict time limits and loses audience attention immediately."
      },
      {
        "text": "Assume the live demo will fail and keep backup video or screenshots ready.",
        "explanation": "Correct because Unit 6 explicitly advises assuming demo failure and preparing recorded backups."
      },
      {
        "text": "Replace the demo with a full reading of the reflection journal.",
        "explanation": "Incorrect because reading lengthy journals breaks presentation pacing and violates minimal-text visual tips."
      }
    ],
    "correctIndex": 2
  },
  {
    "id": "U6-Q19",
    "globalNumber": 119,
    "unit": 6,
    "unitNumber": 19,
    "type": "scenario",
    "topic": "The Section That Earns Trust",
    "question": "While preparing their Innovation Project Showcase, a team wants to delete their failed prototype tests so evaluators think everything succeeded on day one. What does Unit 6 say actually earns audience trust?",
    "options": [
      {
        "text": "Deleting early versions so only the final polished screen appears.",
        "explanation": "Incorrect because hiding early failures erases the evidence trail of iterative learning."
      },
      {
        "text": "Honestly sharing 'what we got wrong, and what it taught us' alongside real test data.",
        "explanation": "Correct because transparency about failures proves designs evolved from real user evidence, earning credibility."
      },
      {
        "text": "Quoting what teammates wished users said instead of observed behaviour.",
        "explanation": "Incorrect because showcase evidence sections require what users actually did rather than wishful quotes."
      },
      {
        "text": "Speaking 20 percent over the time limit to explain every minor setting.",
        "explanation": "Incorrect because going over time is a common presentation mistake that undermines audience engagement."
      }
    ],
    "correctIndex": 1
  },
  {
    "id": "U6-Q20",
    "globalNumber": 120,
    "unit": 6,
    "unitNumber": 20,
    "type": "scenario",
    "topic": "Storytelling Before Statistics",
    "question": "A student wants to open a campus navigation pitch with '60% of first-years report navigation confusion.' How does Unit 6 advise restructuring that opening for maximum impact?",
    "options": [
      {
        "text": "Remove the 60% statistic completely because numbers weaken presentations.",
        "explanation": "Incorrect because statistics remain valuable once paired after a concrete human story to prove scale."
      },
      {
        "text": "Start with the JWT authentication architecture before mentioning students.",
        "explanation": "Incorrect because technical architecture delays human connection and repeats the SmartCampus 360 mistake."
      },
      {
        "text": "List fifteen navigation app features on slide one with small text.",
        "explanation": "Incorrect because people forget feature lists and cluttered slides violate minimal-text visual clarity."
      },
      {
        "text": "Start with Priya missing three classes, then use 60% second to show she isn't alone.",
        "explanation": "Correct because starting specific with a named user builds empathy before generalizing with statistics."
      }
    ],
    "correctIndex": 3
  }
];
