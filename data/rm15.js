// Quiz questions for RM15 - Interviewing.
// To add a question, copy one { ... } block inside "questions" and edit the text.
// Keep the part after the push call as strict JSON: double quotes, no trailing commas.
window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  "id": "rm15",
  "label": "RM15",
  "title": "Interviewing",
  "questions": [
    {
      "q": "What is the distinctive feature of interviewing as a research method?",
      "choices": ["A direct interaction, usually verbal, between the researcher and the participant", "A fixed set of questions that is asked in the same fixed order every time", "A questionnaire that the participant fills in alone, without any help", "The absence of any influence on the answers from the researcher"],
      "answer": 0,
      "why": "The interview involves a direct exchange between researcher and participant. It need not be face-to-face, one-to-one or verbal, although it usually is."
    },
    {
      "q": "Why should the introduction to an interview not explain the hypothesis being tested?",
      "choices": ["Because participants would then refuse to take part", "Because it would make the interview take too long", "Because participants may give answers they would not otherwise have given", "Because informed consent requires secrecy"],
      "answer": 2,
      "why": "Telling participants the hypothesis would damage the validity of their answers. The introduction should encourage participation without revealing the research agenda."
    },
    {
      "q": "What is the whole series of questions asked in an interview usually called?",
      "choices": ["The interview protocol", "The interview schedule", "The link explanation", "The debriefing"],
      "answer": 1,
      "why": "The interview schedule is the series of questions. The protocol is the wider plan for carrying out the interview."
    },
    {
      "q": "Every respondent is asked the same ten questions in the same order and picks an answer from a 1 to 5 scale. What kind of interview is this?",
      "choices": ["Unstructured", "Partially structured", "A group interview", "Fully structured"],
      "answer": 3,
      "why": "A fully structured interview has a fixed set of questions in a fixed order, with fixed answer options such as rating scales."
    },
    {
      "q": "What is the main strength of a fully structured interview?",
      "choices": ["Its answers are easy to quantify and compare across respondents", "It leaves room for unexpected discoveries", "It lets respondents say as much as they choose", "It needs no piloting"],
      "answer": 0,
      "why": "Fixed questions and answers are consistent across respondents, so they can be compared, and all the necessary topics are certain to be covered."
    },
    {
      "q": "What is the main weakness of a fully structured interview?",
      "choices": ["It cannot be used when large numbers of people have to be interviewed", "Its answers cannot be quantified, because they are too varied", "It leaves little room for unanticipated discoveries, because people cannot say what matters to them", "It always produces data that are less valid than an unstructured interview"],
      "answer": 2,
      "why": "People feel constrained when they cannot give the information they think is important, so very relevant issues can be missed."
    },
    {
      "q": "An interviewer has three topics to cover, but lets the exact questions and their order develop from the conversation. What kind of interview is this?",
      "choices": ["Fully structured", "Partially structured", "A group interview", "A postal survey"],
      "answer": 1,
      "why": "In a partially structured interview the researcher has topics to cover, but the questions and their order are not fixed. Comparability is sacrificed for individual relevance."
    },
    {
      "q": "'Do you think whaling and seal culling should be banned?' Why is this a poor question?",
      "choices": ["It is a catch-all question that asks for far too much at once", "It uses jargon that the respondent may not understand", "It buries an assumption that may not be true for the respondent", "It is double-barrelled: a 'no' could refer to either issue"],
      "answer": 3,
      "why": "A double-barrelled question asks two things at once. A single answer cannot show which half of it the respondent meant."
    },
    {
      "q": "'Do you think that the terrible cruelty of whaling has been adequately reported in the press?' What is wrong with this question?",
      "choices": ["It takes for granted that the respondent sees whaling as cruel", "It is double-barrelled, because it asks about two things", "It contains a double negative that reverses the meaning", "It is a catch-all question that asks for too much detail"],
      "answer": 0,
      "why": "The question introduces an assumption before asking. The assumption may not be true for the respondent, which makes any answer hard to interpret."
    },
    {
      "q": "'I suppose you know what eco-consciousness is?' What is wrong with this question?",
      "choices": ["It is a catch-all question that asks for far too much at once", "It contains a double negative that reverses the meaning", "It is leading: pressure is put on the respondent to say yes", "It uses jargon that the respondent is unlikely to understand"],
      "answer": 2,
      "why": "A leading question points towards one answer. Some people would say no, but the wording pushes them towards yes."
    },
    {
      "q": "What is a link explanation in an interview?",
      "choices": ["An explanation of the hypothesis given at the start", "A fuller explanation given after the interview", "An explanation of why a respondent's answer was wrong", "A short, reasonable-sounding bridge before a jump to a new topic"],
      "answer": 3,
      "why": "A good schedule has a rhythm. When a jump between topics is necessary, a link explanation such as 'As a matter of routine we ask about jobs' covers it."
    },
    {
      "q": "At the end of an interview, a respondent asks what their answers reveal about them. What should the interviewer do?",
      "choices": ["Give an honest personal analysis of what the answers seem to show", "Say nothing can be said about individuals, using the same approach with every respondent", "Change the subject without any explanation and move on to the end", "Refer the respondent to a counsellor who can interpret the answers"],
      "answer": 1,
      "why": "The interviewer should be ready with a response that is non-committal and inoffensive, and should be consistent across respondents."
    },
    {
      "q": "An interviewee becomes upset while talking about a bereavement. What should the researcher do?",
      "choices": ["Acknowledge it, stay until they have calmed down or support is arranged, and have referral details ready", "Offer counselling on the spot, provided the researcher is qualified to do so", "End the interview immediately and leave the room, so that the person can be alone for a while", "Carry on with the next question after a short pause, to let the person recover a little"],
      "answer": 0,
      "why": "The researcher must not offer advice or counselling, even if qualified. Referral routes to experts should have been identified in advance."
    },
    {
      "q": "In the first stage of piloting an interview, how is it checked that the explanation of the interview is understood?",
      "choices": ["By running the whole interview with a new subsample", "By asking the pilot sample to explain the interview back in their own words", "By posting the schedule to the participants", "By calculating inter-rater reliability"],
      "answer": 2,
      "why": "A small sample from the same population explains the interview back and raises any doubts. The explanation affects both the data and whether people agree to take part."
    },
    {
      "q": "Which statement distinguishes a probe from a prompt?",
      "choices": ["A probe suggests a possible answer; a prompt is a non-committal encouragement", "A probe is always written in the schedule; a prompt is always spoken aloud", "A prompt is used only with children; a probe is used only with adult respondents", "A probe is a non-committal encouragement to say more; a prompt suggests a possible answer"],
      "answer": 3,
      "why": "A probe, such as eye contact or 'I'm confused here', must be non-directive. A prompt suggests an answer, so it should only be used if used with everybody."
    },
    {
      "q": "Which is a drawback of telephone interviewing?",
      "choices": ["It is more expensive than face-to-face interviewing", "People will not talk for long, with 15 minutes suggested as a maximum", "Interviewers cannot be monitored", "It always produces more honest answers"],
      "answer": 1,
      "why": "Telephone interviews are cheaper and faster, but people will not talk for long, answers are shorter and complex questions are harder to understand."
    },
    {
      "q": "What did Corkrey and Parkinson (2002) find about automated interactive voice response (IVR) systems?",
      "choices": ["They improved self-report of sensitive behaviours, because people felt their answers were more confidential", "They produced lower response rates than interviews carried out by human interviewers", "They could not be used together with a structured questionnaire of any kind", "They made participants less willing to take part in the study at a later date"],
      "answer": 0,
      "why": "Replacing the interviewer with an automated system increased perceived confidentiality. There was no difference in response rates between CATI and IVR."
    },
    {
      "q": "A young child answers 'yes' to almost every question an adult asks, whatever they really think. What is this tendency called?",
      "choices": ["Egocentricity", "A feedback loop", "Acquiescence bias", "Literal-mindedness"],
      "answer": 2,
      "why": "Acquiescence bias is the strong tendency of children to say 'yes' irrespective of the question. Questions that allow only yes or no should be avoided."
    },
    {
      "q": "A researcher wants to ask a child about an event. Which rewording do the notes recommend?",
      "choices": ["Keep the question as it is, but speak more slowly", "Replace 'Did you want to do that?' with 'How did you feel about doing that?'", "Add the words 'isn't it?' to the end of the question", "Ask the child's parent instead"],
      "answer": 1,
      "why": "Questions should not be open to a yes or no answer, because children tend to say 'yes'. Asking how the child felt invites their own account."
    },
    {
      "q": "In a school, the first children interviewed tell the later ones what the interview was like, and rumours spread. Which hazard of interviewing children is this?",
      "choices": ["The urge to prompt", "Susceptibility to distraction", "Literal-mindedness", "A feedback loop"],
      "answer": 3,
      "why": "In institutions, early interviewees act as informants for later ones. Ask later interviewees what they have heard and correct any misunderstandings."
    },
    {
      "q": "In a panel study, only people with a positive attitude to the research agree to be interviewed again and again. What is this an example of?",
      "choices": ["Differential drop-out", "Acquiescence bias", "A cover story", "Internal consistency checking"],
      "answer": 0,
      "why": "In a panel study some kinds of people are more likely to drop out, so the sample becomes biased. The apparent frankness of repeated interviews may be an artefact of this."
    },
    {
      "q": "A large study wants to stop any single interviewer's characteristics from biasing the results. Which method do the notes describe?",
      "choices": ["Using only one interviewer for everyone", "Matching interviewer and interviewee on gender", "Using many interviewers and allocating them to respondents at random", "Asking interviewers to hide their accent"],
      "answer": 2,
      "why": "Random allocation dilutes the effect of any one interviewer. It also lets the data from different interviewers be compared for systematic differences."
    },
    {
      "q": "What does inter-rater reliability show?",
      "choices": ["How often respondents refuse to take part", "How far two or more people coding or rating the same data agree", "How consistently one interviewer asks questions", "How many interviews were tape-recorded"],
      "answer": 1,
      "why": "Reporting inter-rater reliability shows that interpretations of the data are not purely personal to one researcher."
    },
    {
      "q": "After analysing interviews, a researcher takes the conclusions back to the interviewees to check whether they make sense. What is this called?",
      "choices": ["Debriefing", "Piloting", "Triangulation", "Authenticating interpretations"],
      "answer": 3,
      "why": "'Authenticate interpretations' is a useful rule. When interviewees disagree with the conclusions, it is not necessarily the researcher who is wrong."
    },
    {
      "q": "People who were approached refuse to be interviewed, so the researcher approaches others with the same target characteristics instead. What does this produce?",
      "choices": ["A quota sample", "A reduced sample", "A panel study", "A pilot sample"],
      "answer": 0,
      "why": "Substitution keeps the sample size and gives a quota sample. Those who refused might have given very different information, so the refusals must be reported."
    },
    {
      "q": "In the notes' four ways of structuring interview data, which one searches for complex, elaborate statements that cannot be reduced to simple elements?",
      "choices": ["Categorical analysis", "Network analysis", "Holistic analysis", "Thematic analysis"],
      "answer": 3,
      "why": "Thematic analysis looks for themes emerging from what respondents say, each usually linking a number of elements."
    }
  ]
});
