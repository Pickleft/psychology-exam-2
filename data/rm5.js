// Quiz questions for RM5 - Surveys and Sampling.
// To add a question, copy one { ... } block inside "questions" and edit the text.
// Keep the part inside the push call as strict JSON: double quotes, no trailing commas.
window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  "id": "rm5",
  "label": "RM5",
  "title": "Surveys and Sampling",
  "questions": [
    {
      "q": "What is a sampling frame?",
      "choices": ["A list of every member of the population from which the sample is picked", "The number of completed interviews divided by the number of people selected", "A target for how many people of each type to include in a sample", "The range of values within which the true population result is believed to lie"],
      "answer": 0,
      "why": "The sampling frame is a list of every member of the population, such as a university's student register. A target for how many people of each type to include describes quota sampling, and a range of likely values describes a confidence interval."
    },
    {
      "q": "In sampling, what does the term 'epsem' refer to?",
      "choices": ["A design in which whole groups are picked instead of individuals", "A method giving every member of the population an equal chance of being picked", "A sample in which some responses are counted more than others", "A list from which the names of participants are drawn"],
      "answer": 1,
      "why": "Epsem stands for the Equal Probability of SElection Method, the principle behind a simple random sample. An SRS is the yardstick other designs are compared with."
    },
    {
      "q": "What does 'statistical power' mean?",
      "choices": ["How wide the confidence interval around an estimate is", "The share of selected people who complete the interview", "The chance a study has of spotting an effect that really exists", "How similar members of one cluster are to each other"],
      "answer": 2,
      "why": "Statistical power is the chance of detecting an effect that really exists; large samples give smaller standard errors and more power. How similar the members of one cluster are to each other describes rho, the intra-class correlation."
    },
    {
      "q": "What does the standard error of a sample mean describe?",
      "choices": ["How spread out the individual answers are around the sample mean", "The share of sample means that fall within two standard deviations", "How much the population values differ from person to person", "The typical gap between a sample's mean and the true population mean"],
      "answer": 3,
      "why": "The standard error is the spread of the sampling distribution, estimated as s.d. divided by the square root of n. How spread out the individual answers are describes the standard deviation, a different quantity."
    },
    {
      "q": "Which term matches this definition: 'any number calculated from data, such as an average or a percentage'?",
      "choices": ["Statistic", "Variable", "Sampling frame", "Design factor"],
      "answer": 0,
      "why": "A statistic is any number calculated from data. The design factor is the square root of the design effect, and a variable is the characteristic being measured on each person."
    },
    {
      "q": "In survey analysis, what does weighting involve?",
      "choices": ["Dividing the sample size by the population size", "Counting some responses more than others when the results are added up", "Removing ineligible addresses, such as shops, from the calculation", "Asking each respondent the same question in two different ways"],
      "answer": 1,
      "why": "Weighting corrects for unequal chances of selection and for non-response: under-represented groups are given more weight and over-represented groups less."
    },
    {
      "q": "What does the design effect (deff) measure?",
      "choices": ["How many clusters a complex sample needs for a given precision", "How much the response rate falls as fieldwork goes on", "How much less precise a complex design is than a simple random sample of the same size", "How often a questionnaire gives the same answers when it is repeated"],
      "answer": 2,
      "why": "Deff is the ratio of the real variance under the design used to the variance a simple random sample of the same size would have given. Its square root, deft, shows how much standard errors are inflated."
    },
    {
      "q": "A survey team selects 1,000 households and completes 650 interviews; there are no ineligible addresses. What is the response rate?",
      "choices": ["35%", "45%", "54%", "65%"],
      "answer": 3,
      "why": "The response rate is the number of completed interviews divided by the number of people selected: 650 out of 1,000 is 65%. The remaining 35% is the non-response rate."
    },
    {
      "q": "Student incomes are lopsided: most students earn little and a few earn a lot. Yet the average income of many different samples of 100 students piles up in a bell shape around the true average. Which idea explains this?",
      "choices": ["The central limit theorem", "The design effect", "Non-response weighting", "Systematic random sampling"],
      "answer": 0,
      "why": "Even when the variable itself is not normal in the population, the sampling distribution of its mean becomes normal as the sample gets larger. That is the central limit theorem."
    },
    {
      "q": "Bathroom scales that read exactly 2 kg too heavy every time they are used are best described as what?",
      "choices": ["Unbiased but imprecise", "Biased", "Affected by non-response", "Subject to the central limit theorem"],
      "answer": 1,
      "why": "A measurement method that is always wrong in the same direction is biased. Scales that are sometimes too heavy and sometimes too light would average out to the truth, so they would be unbiased."
    },
    {
      "q": "A canteen survey is answered mainly by students unhappy with the food, so it understates satisfaction. Yet its question about how far students travel gives an accurate picture. What does this show?",
      "choices": ["A low response rate always makes every estimate biased", "Weighting cannot be applied to questions about travel", "Non-response bias affects particular variables, not the whole survey", "Unhappy students travel shorter distances than other students"],
      "answer": 2,
      "why": "Bias arises only if non-respondents differ from respondents on the variable being measured. Unhappy students live at similar distances to everyone else, so the travel question stays unbiased."
    },
    {
      "q": "Instead of picking 1,000 students scattered across a university, a researcher picks 20 lectures at random and surveys all 50 students in each. What is the main consequence?",
      "choices": ["The sample no longer needs a sampling frame", "Standard errors shrink because so many lectures are covered", "Every student now has an equal chance of selection", "Fieldwork is cheaper, but the standard errors are larger"],
      "answer": 3,
      "why": "Clustering saves travel, but students in the same lecture share a course and often a hall, so they answer alike. Fifty similar answers give less new information, so estimates are less certain."
    },
    {
      "q": "A researcher splits the student list into first-years, second-years and third-years, then samples at random within each year. Why does this help, given that year of study is linked to sleep hours?",
      "choices": ["It guarantees that no year is missed or overloaded by pure chance", "It removes the need for a random starting seed", "It makes the fieldwork cheaper than clustering would", "It allows each student's answer to be counted more than once"],
      "answer": 0,
      "why": "Stratification reduces sampling error when the strata are related to what is being measured, because each sub-group is properly represented instead of being left to chance."
    },
    {
      "q": "An interviewer outside the library is told to find 50 men and 50 women, and approaches people until each target is filled. Which method is this?",
      "choices": ["Systematic random sampling", "Quota sampling", "Stratified random sampling", "A census"],
      "answer": 1,
      "why": "Quota sampling sets targets for how many people of each type to include, and the researcher finds people who fit each target until it is full. No random selection is involved."
    },
    {
      "q": "A sleep survey is advertised only by email, so students who rarely check their inbox are under-represented. What is this problem called?",
      "choices": ["Item non-response", "Selection weighting", "Coverage bias", "A disproportionate design"],
      "answer": 2,
      "why": "Coverage bias means some of the population has no chance of entering the sample, and those left out differ from the rest. Here the students missed may be the busiest ones."
    },
    {
      "q": "Which statement correctly distinguishes a sampling distribution from a probability distribution?",
      "choices": ["A sampling distribution shows the values of a variable for each person; a probability distribution shows the values of a statistic for each possible sample", "A probability distribution applies only to qualitative data, while a sampling distribution applies only to numbers", "A sampling distribution can only be drawn after a census has been completed", "A probability distribution shows the values of a variable for each person; a sampling distribution shows the values of a statistic for each possible sample"],
      "answer": 3,
      "why": "A probability distribution concerns each person's value of a variable, such as sleep hours. A sampling distribution concerns how a statistic, such as a mean, would vary across all possible samples of the same size."
    },
    {
      "q": "A student takes part in a survey but deliberately skips the questions about income. Which type of non-response is this?",
      "choices": ["Item non-response", "Unit non-response", "Coverage error", "Quota failure"],
      "answer": 0,
      "why": "Item non-response means the person takes part but skips some questions, often on sensitive topics such as income or drug use. Unit non-response means the selected person gives no information at all."
    },
    {
      "q": "An election poll reports 40% support 'plus or minus 3 points', and the researchers say they are '95% sure'. What is the range from 37% to 43% called?",
      "choices": ["The confidence level", "The confidence interval", "The sampling interval", "The standard error"],
      "answer": 1,
      "why": "The confidence interval is the range of values around the sample result. The confidence level, here 95%, states how sure you are that the true value lies inside it. The sampling interval belongs to systematic sampling."
    },
    {
      "q": "For a normally distributed variable, what share of observations falls within 1.96 standard deviations of the mean?",
      "choices": ["68%", "99%", "95%", "About half"],
      "answer": 2,
      "why": "The notes give fixed shares: 68% within one s.d., 95% within 1.96 s.d. and 99% within 2.58 s.d. In the height example, that covered 148.4 to 187.6 cm."
    },
    {
      "q": "Raising a sample from 500 to 1,000 cuts the standard error by 29%, but raising it from 1,000 to 1,500 cuts it by only 18%. What does this illustrate?",
      "choices": ["That clustering removes the benefit of a larger sample", "That response rates fall as samples grow", "That small samples are never worth running", "The diminishing returns of increasing sample size"],
      "answer": 3,
      "why": "Each extra respondent adds less precision than the last, which is why many opinion polls use about 1,000 people. The notes present these exact figures as the example of this principle."
    }
  ]
});
