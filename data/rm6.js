// Quiz questions for RM6 - Questionnaire Design.
// To add a question, copy one { ... } block inside "questions" and edit the text.
// Keep the part inside the push call as strict JSON: double quotes, no trailing commas.
window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  "id": "rm6",
  "label": "RM6",
  "title": "Questionnaire Design",
  "questions": [
    {
      "q": "What is a non-attitude, according to Converse?",
      "choices": ["An opinion invented on the spot just to have one", "A view someone holds but is too shy to express", "An answer the researcher forces by listing fixed options", "A preference that changes every time it is measured"],
      "answer": 0,
      "why": "Converse argued that people often make up an answer just to have one and to avoid looking stupid. Such answers mean little: asked again, they may give the opposite, and they do not predict behaviour."
    },
    {
      "q": "What is the purpose of a filter question?",
      "choices": ["To check that respondents read the instructions carefully", "To route people past questions that do not apply to them", "To hide sensitive questions among harmless ones", "To let respondents answer in their own words"],
      "answer": 1,
      "why": "A filter question sends people past items that are irrelevant to them, for example asking whether someone is unemployed and telling them to ignore the next question if they are not."
    },
    {
      "q": "What does back-translation involve when a questionnaire is translated for use in another country?",
      "choices": ["Reading the translation aloud to a pilot group to check the tone", "Asking bilingual respondents to translate the questions themselves", "A second, independent person translating it back, then comparing versions for meaning", "Producing two translations and keeping whichever wording is shorter"],
      "answer": 2,
      "why": "One person translates the form into the target language and a second, independent person translates it back; the two versions in the original language are then compared for meaning."
    },
    {
      "q": "In test research, what are 'norms'?",
      "choices": ["The rules about how a published scale must be given", "The average of a respondent's own answers across the items", "The wording rules for writing standard questionnaires", "The scores of other groups who took the same test in the past"],
      "answer": 3,
      "why": "Norms are the scores other groups obtained on the same test in the past. For example, wellbeing scores from police officers can be compared against these earlier scores."
    },
    {
      "q": "What does 'satisficing' mean in questionnaire research?",
      "choices": ["Taking the easy option, such as ticking 'No opinion' without really thinking", "Choosing the first response option offered on every question", "Giving answers that make the respondent look good to others", "Stopping halfway through a long questionnaire"],
      "answer": 0,
      "why": "Krosnick et al. (2002) found that people satisfice through lack of motivation, time pressure or fatigue, ticking 'No opinion' even when they hold a view. Giving answers that make the respondent look good describes social desirability instead."
    },
    {
      "q": "Which term matches this definition: 'estimates of numerical facts about a population, such as how often students use the canteen each week'?",
      "choices": ["Exploratory factor analysis", "Population parameter estimates", "Construct validation", "Social desirability"],
      "answer": 1,
      "why": "That is the notes' definition of population parameter estimates, one of the four aims a questionnaire study can have. Exploratory factor analysis instead looks for hidden groupings among answers."
    },
    {
      "q": "In cross-cultural questionnaire research, what is acquiescence bias?",
      "choices": ["A habit of choosing the middle option on every scale", "A reluctance to answer forms that look like official documents", "A tendency to agree with any statement, whatever it says", "A habit of skipping questions on sensitive topics"],
      "answer": 2,
      "why": "Some cultures tend to agree with any statement, so average scores differ for reasons that have nothing to do with the attitude itself. Always choosing the middle option is over-using the neutral midpoint, a separate weakness."
    },
    {
      "q": "A questionnaire asks: 'Is the canteen cheap and quick?' What is wrong with this question?",
      "choices": ["It is a value judgement", "It contains a technical term", "It assumes respondents visit the canteen", "It is double-barrelled"],
      "answer": 3,
      "why": "It packs two questions into one: someone may think yes to cheap and no to quick, so a single answer cannot be interpreted. The remedy is to split it into two questions."
    },
    {
      "q": "A form asks every student: 'How many meals do you buy at the canteen each week?' Some students never go there. Which wording problem is this?",
      "choices": ["A hidden assumption", "A context effect", "A vague quantifier", "A hypothetical question"],
      "answer": 0,
      "why": "The question takes for granted something that may not be true, namely that the person uses the canteen at all. A vague quantifier would be a word like 'frequently', which this question avoids."
    },
    {
      "q": "In a study of children's smoking, saliva samples were collected and children were told the samples would confirm their answers, although only some were tested. Children who thought they could be checked reported more smoking. What is this technique called?",
      "choices": ["The forced-choice design", "The bogus pipeline", "A consistency check", "Back-translation"],
      "answer": 1,
      "why": "The bogus pipeline makes people believe there is another way of checking their behaviour. It involves deceiving respondents, which is hard to justify if they cannot be debriefed."
    },
    {
      "q": "Students report their weekly beer drinking fairly openly in a lifestyle survey, but give lower figures when the same question appears in a health questionnaire. Which problem is this?",
      "choices": ["Social desirability", "A double-barrelled question", "A context effect", "A hidden assumption"],
      "answer": 2,
      "why": "The answer changes depending on which other questions surround it, which is the definition of a context effect. The notes give this exact beer example with lower answers in a health survey."
    },
    {
      "q": "'Would you agree that canteen prices are unfair?' is an example of which wording problem?",
      "choices": ["A vague or ambiguous term", "A technical term", "A value judgement", "A leading question"],
      "answer": 3,
      "why": "The wording points towards one answer by inviting agreement. A value judgement is different: it contains the researcher's or sponsor's opinion, for instance by calling canteens badly run."
    },
    {
      "q": "'Do you expect to invest in a savings plan in the future?' is a poor item. According to the notes, what is the main fix?",
      "choices": ["State a time frame, such as the next year", "Turn it into a ranking question", "Add a 'don't know' option", "Replace it with several agree or disagree items"],
      "answer": 0,
      "why": "Questions about intentions must always state a time frame, otherwise the answer is 'Who knows?'. A better item asks whether the person expects to open a savings plan in the next year."
    },
    {
      "q": "Before writing its closed canteen questions, the union holds an informal group discussion with ten students about what they like and dislike. Why?",
      "choices": ["To check the final layout of the printed form", "To learn the likely answers, which become the response options", "To reduce the number of background questions needed", "To test whether the form takes less than 45 minutes"],
      "answer": 1,
      "why": "Closed questions need the researcher to know the likely answers in advance. Interviews or focus groups show which questions matter to respondents and how they would answer, before the form is piloted."
    },
    {
      "q": "A researcher wants to survey fans of a niche music scene. Why might a web questionnaire suit this group?",
      "choices": ["It guarantees a probability sample of the whole population", "It removes all wording and layout problems", "Hard-to-find groups can be reached through their existing online communities", "It removes the need to compare the sample with the population"],
      "answer": 2,
      "why": "The notes list hard-to-find groups as a web advantage: existing online communities reach people keen on the topic. The notes still warn that a true probability sample is hard to obtain online."
    },
    {
      "q": "'Put these six factors in order of importance, with 1 as the most important.' Which response format is this?",
      "choices": ["A multiple response item", "A categorical question", "A rating scale", "A ranking"],
      "answer": 3,
      "why": "A ranking asks respondents to order options by importance. A rating scale instead asks them to choose one point on an ordered scale, such as from strongly agree to strongly disagree."
    },
    {
      "q": "Students rate 'The canteen is clean' from strongly disagree to strongly agree, and separately order price, speed, taste and healthiness from most to least important. Which formats are these?",
      "choices": ["A rating scale, then a ranking", "A ranking, then a rating scale", "Two categorical questions", "Two multiple response items"],
      "answer": 0,
      "why": "Choosing one point on an ordered scale is a rating scale; putting options in order of importance is a ranking. The notes use exactly this pair of canteen examples to contrast them."
    },
    {
      "q": "'If the canteen moved two miles away, would you still go?' and 'Would you agree that prices are unfair?' each illustrate a different wording problem. Which pair?",
      "choices": ["A hidden assumption, then a context effect", "A hypothetical question, then a leading question", "A leading question, then a hypothetical question", "A value judgement, then a double-barrelled question"],
      "answer": 1,
      "why": "The first asks what someone would do in a situation they may not accept as possible; the second points towards one answer. People who accept or reject a hypothetical premise give answers that cannot be compared."
    },
    {
      "q": "According to the notes on question order, where should sensitive questions never be placed?",
      "choices": ["In the middle of the form", "At the very end", "At the beginning", "Beside the demographic questions"],
      "answer": 2,
      "why": "Sensitive questions must never come at the beginning, because people need time to get used to the subject. The rule about avoiding the middle applies to background questions, not to sensitive ones."
    },
    {
      "q": "Why do the web survey guidelines tell designers not to show a pre-selected answer, or leave the first option showing in a drop-down box?",
      "choices": ["It slows respondents down and lengthens the form", "It makes the responses impossible to encrypt", "It breaks the limit of 10 to 15 rows in a grid", "It suggests an answer to the respondent"],
      "answer": 3,
      "why": "Both practices push people towards a particular response. The 10 to 15 row limit is a separate rule about how many rows a grid on one page should contain."
    }
  ]
});
