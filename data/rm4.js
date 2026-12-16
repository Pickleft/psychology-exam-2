// Quiz questions for RM4 - Quasi-experimental Designs.
// To add a question, copy one { ... } block inside "questions" and edit the text.
// Keep the part inside push( ... ) as strict JSON: double quotes, no trailing commas.
window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  "id": "rm4",
  "label": "RM4",
  "title": "Quasi-experimental Designs",
  "questions": [
    {
      "q": "What is a quasi-experiment?",
      "choices": ["A test of a treatment when participants cannot be allocated at random, done as carefully as if they could", "A quick, simple first look at a situation with no proper comparison group", "A study that shows two variables are related but not which causes which", "A true experiment carried out in a real-world setting"],
      "answer": 0,
      "why": "In a quasi-experiment participants cannot be allocated at random, but the study is done as carefully as if they could. A pre-experiment is the quick first look, and correlational studies only show relations."
    },
    {
      "q": "What is a pre-experiment?",
      "choices": ["A study comparing two naturally occurring groups before and after a treatment", "A quick, simple study to get an initial feel for a situation, with no proper comparison group", "An experiment run on a single patient in a clinical setting", "A design with three or more measurements on one group"],
      "answer": 1,
      "why": "A pre-experiment is a quick, simple first look, such as giving desks to 20 volunteers. It is too weak for academic journals, but it shows which problems a proper study must solve."
    },
    {
      "q": "The notes use 'substantive significance' to mean...",
      "choices": ["Whether the finding reaches statistical significance at the usual alpha level", "How many participants a study needs before its findings can be trusted", "That the finding makes a real difference in everyday life, not only in the laboratory", "How well the design controls for threats such as history effects"],
      "answer": 2,
      "why": "Substantive significance means the finding makes a real difference in everyday life. The notes say this can only be judged outside the laboratory, which is a strength of quasi-experiments."
    },
    {
      "q": "Internal validity is...",
      "choices": ["How far the findings generalise to other people and settings", "How consistent the measure is from one occasion to the next", "Whether the control group was drawn from the same pool", "The certainty that the treatment really caused the observed change"],
      "answer": 3,
      "why": "Internal validity is the certainty that the treatment really caused the change; external validity is how far the findings generalise. Consistency is reliability, a related but separate idea."
    },
    {
      "q": "Contamination effects occur when...",
      "choices": ["The two groups influence each other, so the control group gets part of the treatment", "More participants drop out of one group than the other", "An outside event affects one group only during the study", "The researcher picks the patients most likely to benefit"],
      "answer": 0,
      "why": "In a contamination effect the groups influence each other, for example when employees in the no-desk branch start standing at their own desks, so the control group receives part of the treatment."
    },
    {
      "q": "Compensatory rivalry is when...",
      "choices": ["The control group seeks out the treatment for itself and uses it anyway", "Controls who feel disadvantaged stop trying, or try harder to make up for missing the treatment", "The treatment group competes with each other for the rewards on offer", "Participants withdraw when they learn that they may never be treated"],
      "answer": 1,
      "why": "Compensatory rivalry is a control-group feeling: employees without desks do extra back exercises to prove they do not need them, so their pain improves too and the real treatment effect is hidden."
    },
    {
      "q": "Instrumentation effects are...",
      "choices": ["Participants improving because they are getting used to being tested", "Participants being lost from the study over time", "The way of measuring changing over time, so later scores cannot be compared with earlier ones", "The treatment interrupting an otherwise continuous run of observations"],
      "answer": 2,
      "why": "Instrumentation effects happen when the measuring itself changes, such as a new online form that invites more aches to be reported. Testing effects and participant mortality are different problems."
    },
    {
      "q": "A company puts 100 employees' names in a lottery and gives standing desks to the 50 drawn. What kind of study is this?",
      "choices": ["A quasi-experiment", "A correlational study", "A pre-experiment", "A true experiment"],
      "answer": 3,
      "why": "The researcher controls the treatment and allocates participants to conditions at random, which makes it a true experiment and the clearest way to test cause and effect."
    },
    {
      "q": "Employees who already use standing desks report less back pain. According to the notes, why does this correlational finding not settle the question?",
      "choices": ["People without pain may simply be more willing to stand", "Back pain cannot be measured in a questionnaire", "Standing desks are too expensive to test properly", "The employees were allocated to desks by lottery"],
      "answer": 0,
      "why": "A correlation cannot say which causes which: standing may prevent the pain, or people who already have no pain may be more willing to stand all day."
    },
    {
      "q": "Branch A gets desks and its average pain score falls from 6 to 3. Branch B has no desks and falls from 6 to 5. What should the researcher conclude?",
      "choices": ["Both groups improved, so there is no treatment effect", "The desks probably had an effect, because Branch A changed by more", "Nothing can be concluded, because the groups were not allocated at random", "The extra drop in Branch A only shows the groups started out equivalent"],
      "answer": 1,
      "why": "The usual check is whether the two groups changed by different amounts. Both improved, but Branch A improved by 3 points and B by only 1, so the extra 2 points are probably due to the desks."
    },
    {
      "q": "In a time series design, what pattern does the researcher hope to see?",
      "choices": ["A gradual trend running across the whole year", "Scores that rise steadily before the treatment begins", "The only substantial change in scores coming at the intervention", "Large swings at every measurement point"],
      "answer": 2,
      "why": "The only substantial change should come at the intervention. A flat line that drops sharply when the desks arrive points to the desks, while a pre-existing drift suggests they did nothing."
    },
    {
      "q": "A campaign persuades commuters to use city trains, but roadworks at the same time make driving almost impossible. Which threat does this illustrate?",
      "choices": ["Sample selection bias", "Regression towards the mean", "Contamination effects", "A history effect"],
      "answer": 3,
      "why": "A history effect is any outside event that changes one group's results during the study. People took the train because of the roadworks, not because of the campaign."
    },
    {
      "q": "A child's tantrums fall while a reward chart is in place. When the chart is removed, the tantrums rise again. What does the notes conclude?",
      "choices": ["The chart was probably working", "The improvement was natural recovery", "The measurement must have changed", "The child had regressed towards the mean"],
      "answer": 0,
      "why": "In the A-B-A design, if the behaviour returns towards its baseline level when the treatment is removed, the treatment was probably responsible. Natural recovery is the rival explanation, not the conclusion here."
    },
    {
      "q": "Standing desks are given only to the 20 employees with the worst back-pain scores, and a month later many of them score better. Which problem does the notes warn about?",
      "choices": ["Participant mortality", "Regression towards the mean", "Instrumentation effects", "Compensatory rivalry"],
      "answer": 1,
      "why": "People chosen for extreme scores tend to score closer to average next time, with no treatment, because several had been measured on their worst days. The control group should come from the same pool of bad scorers."
    },
    {
      "q": "By the eighth monthly survey, employees answer faster and more calmly because they know the questions, and scores creep upwards. Which threat is this?",
      "choices": ["Maturational effects", "Instrumentation effects", "Testing effects", "Selection-maturation interaction"],
      "answer": 2,
      "why": "Testing effects are improvements from getting used to being tested, through lower anxiety and practice, not from the treatment. The notes say a small treatment effect can be swamped by them."
    },
    {
      "q": "Neither design allocates participants at random. What mainly distinguishes a quasi-experiment from a pre-experiment?",
      "choices": ["A quasi-experiment tests the treatment as carefully as if allocation had been possible", "A quasi-experiment is quicker and cheaper to run", "A pre-experiment always includes a pre-test and a post-test", "A quasi-experiment is only used in clinical settings"],
      "answer": 0,
      "why": "A pre-experiment is a quick first look with no proper comparison group. A quasi-experiment is a serious test done as carefully as possible despite having no random allocation, such as comparing two branches."
    },
    {
      "q": "What extra advantage does the TSNECG design have over the plain NECG design?",
      "choices": ["It needs less time, money and participants than the simpler design", "It shows the difference between the groups appears only after the treatment starts", "It avoids the need for any measurements taken before the treatment", "It removes every threat connected with reactivity without extra effort"],
      "answer": 1,
      "why": "Both branches are measured at many points, so a jump appearing only in the treatment line after the intervention rules out threats shared by both groups, such as testing effects or better chairs."
    },
    {
      "q": "In a pre-experiment, scores improve between the two tests. How do testing effects differ from maturational effects?",
      "choices": ["Testing effects are natural growth over time; maturation comes from having practised the test", "There is no real difference, because the notes use the two terms for the same idea", "Maturation only ever affects children, whereas testing effects only ever affect adults", "Testing effects come from having done the test before; maturation is natural change whether or not the treatment was given"],
      "answer": 3,
      "why": "Testing effects are improvements from having done the test before, such as remembered content and lower anxiety. Maturational effects are natural changes over time that would happen without the treatment."
    },
    {
      "q": "According to the notes' NOTE box, when is regression towards the mean strongest?",
      "choices": ["When the measure is highly reliable", "When the sample is very large", "When the measure is less reliable, so scores contain more error", "When the two groups are allocated at random"],
      "answer": 2,
      "why": "The less reliable the measure, the more error it contains, and a second large dose of luck in the same direction is unlikely. Extreme scores carry the most luck, so they drift back hardest."
    },
    {
      "q": "What do the notes say is the value of pre-experiments, given that they are too weak for academic journals?",
      "choices": ["They prove cause and effect better than true experiments", "They show which problems a proper study must solve", "They remove the need for any comparison group", "They guarantee findings that generalise widely"],
      "answer": 1,
      "why": "Pre-experiments give an initial feel for a situation and reveal the likely threats, such as testing, maturation and selection bias, which a proper study must then solve."
    }
  ]
});
