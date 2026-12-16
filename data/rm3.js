// Quiz questions for RM3 - Experimental Design.
// To add a question, copy one { ... } block inside "questions" and edit the text.
// Keep the part inside push( ... ) as strict JSON: double quotes, no trailing commas.
window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  "id": "rm3",
  "label": "RM3",
  "title": "Experimental Design",
  "questions": [
    {
      "q": "What is a variable, as the notes define it?",
      "choices": ["Anything that can take different values from one person or moment to another", "Anything the experimenter deliberately changes between groups", "The measure that depends on the manipulation", "A fixed attribute that nobody can be allocated to at random"],
      "answer": 0,
      "why": "A variable is anything that can take different values between people or moments, such as hours of sleep. The other options describe the IV, the DV, or wrongly limit variables to fixed attributes."
    },
    {
      "q": "A confounding variable is...",
      "choices": ["Any variable that adds random noise to every score", "Anything else that changes consistently along with the IV", "The variable measured to see the effect of the treatment", "A variable the experimenter changes on purpose"],
      "answer": 1,
      "why": "A confounding variable changes consistently along with the IV, so its effects cannot be separated from the treatment and the results cannot be interpreted. Unsystematic noise is just 'error', not a confound."
    },
    {
      "q": "In an experiment, the independent variable is...",
      "choices": ["The score the experimenter measures at the end", "The group that receives no treatment", "The thing the experimenter changes on purpose", "A precise, testable statement of what is expected"],
      "answer": 2,
      "why": "The IV is what the experimenter manipulates, such as music on or off. The DV is what is measured because it depends on the IV; the control group and the hypothesis are different ideas."
    },
    {
      "q": "A measure is reliable when...",
      "choices": ["It really measures what it claims to measure", "It produces quantitative scores that statistics can test", "It gives the same result for every participant", "Measuring again in the same way gives about the same result"],
      "answer": 3,
      "why": "Reliability means a repeat measurement gives about the same result, like bathroom scales showing 60 kg every time. A measure can be reliable without being valid, which is the first option's claim."
    },
    {
      "q": "A placebo is...",
      "choices": ["A fake treatment with no active ingredient, so people cannot tell which condition they are in", "A procedure where neither the experimenter nor participants know the groups", "The extra effort people make because someone is watching them", "An effect that carries over from an earlier condition"],
      "answer": 0,
      "why": "A placebo is a fake treatment, like a sugar pill that looks and tastes exactly like the real medicine. The double-blind is a procedure, and the other options describe reactivity and order effects."
    },
    {
      "q": "The notes use 'power' to mean...",
      "choices": ["How many participants a design needs at minimum", "The chance a study has of spotting an effect that really exists", "How strongly the IV influences the DV", "The sensitivity gained by testing each participant twice"],
      "answer": 1,
      "why": "Power is the chance a study has of spotting an effect that really exists. Too few participants lowers it, which is why one lucky student in a small group can hide a real effect."
    },
    {
      "q": "In experimental design, a 'level' of the IV is...",
      "choices": ["The statistical test used to compare the groups", "One complete run of the whole experiment", "One of the different amounts or kinds of the IV that you test", "The number of dependent variables recorded in the study"],
      "answer": 2,
      "why": "A level is one of the amounts or kinds of the IV tested, so no coffee, one cup and two cups are three levels. Levels can be quantitative, such as doses, or qualitative, such as different additives."
    },
    {
      "q": "The music group is tested in a quiet room while the silence group is tested in a noisy canteen, and the music group scores higher. What does the room noise count as?",
      "choices": ["A level of the IV", "An order effect", "Random error that cancels out", "A confounding variable"],
      "answer": 3,
      "why": "Room noise changes consistently along with the IV, so nobody can tell whether the music or the quiet room caused the score. When a confound is present, the results cannot be interpreted."
    },
    {
      "q": "Students who own more books get higher marks. According to the notes, what can a correlation like this tell us?",
      "choices": ["Nothing beyond the fact that the two things go together", "That the books caused the higher marks", "That the higher marks came before the books were bought", "That a third factor must be neuroticism"],
      "answer": 0,
      "why": "A correlation shows only that two things go together; it cannot say which causes which, or whether something else causes both. Keen students may simply enjoy buying books, so the direction is unclear."
    },
    {
      "q": "A researcher compares men and women on memory. According to the notes, why is this a quasi-experiment rather than a true experiment?",
      "choices": ["Memory cannot be measured precisely enough", "Nobody can be allocated to their sex at random", "The two groups would refuse to be tested together", "The difference between the groups would be too small to detect"],
      "answer": 1,
      "why": "Random allocation is a defining feature of an experiment. You cannot make people male or female by lottery, so a study comparing them is a quasi-experiment with initially non-equivalent groups."
    },
    {
      "q": "A researcher puts all 60 names in a hat and draws 30 for the music group. What does the notes say this achieves?",
      "choices": ["It removes individual differences such as intelligence entirely", "It guarantees the two groups end up with equal average marks", "It spreads individual differences evenly across the conditions", "It keeps the experimenter ignorant of who is in which group"],
      "answer": 2,
      "why": "Randomisation does not remove individual differences but spreads them evenly, so they stop varying systematically with the IV. If people chose their own group, the music lovers' enthusiasm would become a confound."
    },
    {
      "q": "In a within-subjects study, half the students revise with music first and half revise in silence first, with the order decided at random. What is this technique called?",
      "choices": ["Matched pairs", "Latin Squares", "Replication", "Counter-balancing"],
      "answer": 3,
      "why": "Counter-balancing gives half the participants one order and half the reverse, so practice helps each condition for some students and cancels out. Latin Squares is for arranging many different orders."
    },
    {
      "q": "Stress is measured before and after a relaxation course, but a fire alarm goes off on the day of the second test. Which threat to validity is this?",
      "choices": ["History", "Maturation", "Instrument change", "Regression towards the mean"],
      "answer": 0,
      "why": "History is something outside the study that happens while it is running and changes behaviour. Maturation is natural change over time, and instrument change is the measuring itself altering."
    },
    {
      "q": "A student who usually scores 60% has a bad day and gets 30%, then scores 55% on the next test. What does the notes call this pattern?",
      "choices": ["Selection-maturation interaction", "Regression towards the mean", "Repeated testing", "Differential attrition"],
      "answer": 1,
      "why": "After an unusually high or low score, the next score tends to return to the person's usual average. It looks like improvement, but they have only gone back to normal."
    },
    {
      "q": "Students work harder only while the teacher stands beside them and pays attention, and slack off when the teacher leaves. Which reactivity threat is this?",
      "choices": ["Demand characteristics", "Evaluation apprehension", "The Hawthorne effect", "The John Henry effect"],
      "answer": 2,
      "why": "The Hawthorne effect is working harder simply because someone is paying attention to you, first seen at the Hawthorne factory from 1924 to 1932. The John Henry effect is control-group awareness of missing out."
    },
    {
      "q": "In a two-group experiment, what is the role of the control group?",
      "choices": ["It receives the treatment under investigation", "It is tested twice, once before and once after treatment", "It is matched pair by pair with the other group", "It receives no treatment, so there is something to compare against"],
      "answer": 3,
      "why": "The control group receives no treatment so that it can be compared with the experimental group, which receives the treatment. If the groups start similar, later differences are probably caused by the treatment."
    },
    {
      "q": "Bathroom scales always read exactly 2 kg too heavy. In the notes' terms, the scales are...",
      "choices": ["Reliable but not valid", "Valid but not reliable", "Neither reliable nor valid", "Both reliable and valid"],
      "answer": 0,
      "why": "They give about the same reading every time, so they are reliable, but they do not truly measure weight, so they are not valid. The notes stress that results can be reliable without being valid."
    },
    {
      "q": "A researcher compares today's 30-year-olds with today's 70-year-olds on memory. Which design is this, and which weakness does the notes name for it?",
      "choices": ["Longitudinal, and its weakness is that it can take a lifetime", "Cross-sectional, and its weakness is cohort effects", "Longitudinal, and its weakness is repeated testing", "Cross-sectional, and its weakness is order effects"],
      "answer": 1,
      "why": "Testing a different group at each age at one moment is cross-sectional. Its weakness is cohort effects: the 70-year-olds also grew up in a different era, so age and life experience are tangled."
    },
    {
      "q": "According to the notes, how many different orders are needed to counter-balance four conditions?",
      "choices": ["2", "6", "24", "48"],
      "answer": 2,
      "why": "Two conditions need 2 orders, three need 6 and four need 24, and each order needs its own group. This fast growth is why studies with many orders use Latin Squares designs."
    },
    {
      "q": "The notes' conclusion says careful design can handle most time, group and experimenter threats. Which problem does it say no design fully removes?",
      "choices": ["History", "Differential mortality", "Instrument change", "Reactivity"],
      "answer": 3,
      "why": "The conclusion names reactivity as the one problem no design fully removes: participants know they are being studied and change their behaviour. History and instrument change are handled well by baselines and random test orders."
    }
  ]
});
