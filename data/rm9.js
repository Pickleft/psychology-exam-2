// Quiz questions for RM9 - Inferential Statistics.
// To add a question, copy one { ... } block inside "questions" and edit the text.
// Keep the part after the push call as strict JSON: double quotes, no trailing commas.
window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  "id": "rm9",
  "label": "RM9",
  "title": "Inferential Statistics",
  "questions": [
    {
      "q": "What do inferential statistics allow a researcher to do?",
      "choices": ["Draw conclusions about a population from the data of a sample", "Summarise a sample with graphs and averages", "Measure every member of the population directly", "Remove chance from the results"],
      "answer": 0,
      "why": "Descriptive statistics describe only the sample. Inferential statistics use the sample to make statements about the population it came from."
    },
    {
      "q": "A mean is reported with a 95% confidence interval. What does the 95% mean?",
      "choices": ["95% of the people in the sample have scores that fall inside the interval", "The researcher can be 95% confident that the hypothesis being tested is correct", "If the study were repeated many times, the interval would contain the true population value in 95 out of 100 studies", "There is a 95% chance that the sample mean is exactly equal to the population mean"],
      "answer": 2,
      "why": "A confidence interval shows how precise an estimate is. In 95 of 100 repeated studies, an interval built this way contains the true value."
    },
    {
      "q": "A researcher's data are heavily skewed and far from a normal distribution. Which kind of test do the notes recommend?",
      "choices": ["A parametric test, such as the t-test", "A test based on ranks, such as the Mann-Whitney U test", "The same test with a larger alpha level", "No test, because skewed data cannot be analysed"],
      "answer": 1,
      "why": "Parametric tests assume roughly normal data. When that assumption fails, a rank-based alternative such as the Mann-Whitney U test is used."
    },
    {
      "q": "Forty students who used a revision app are compared with 40 students who did not. Each student belongs to only one group. Which test fits?",
      "choices": ["Matched-pair t-test", "Repeated measures ANOVA", "Chi-square test", "Independent measures t-test"],
      "answer": 3,
      "why": "Two independent groups of different people call for an independent measures t-test. The matched-pair t-test is for the same people tested twice."
    },
    {
      "q": "What does the p value of a statistical test tell you?",
      "choices": ["The probability that the null hypothesis is true, given the data", "The probability of getting results at least this extreme if the null hypothesis were true", "The probability that the alternative hypothesis is true, given the data", "The size of the effect that exists in the population, in standard units"],
      "answer": 1,
      "why": "The p value assumes the null hypothesis is true and asks how unlikely the result would be. It is not the probability that the hypothesis itself is true."
    },
    {
      "q": "In most studies, what does the null hypothesis state?",
      "choices": ["That the alternative hypothesis is true", "That the sample was selected at random", "That there is no difference between the groups", "That the effect size is large"],
      "answer": 2,
      "why": "The null hypothesis usually says there is no difference between the groups, or no association. The alternative hypothesis says there is."
    },
    {
      "q": "What is a type I error?",
      "choices": ["Rejecting the null hypothesis when it is true", "Failing to reject the null hypothesis when it is false", "Choosing a test that assumes a normal distribution", "Testing too few participants"],
      "answer": 0,
      "why": "A type I error is a false alarm: you say there is an effect when there is not. Its probability when the null hypothesis is true is alpha."
    },
    {
      "q": "A small study finds no significant difference between two groups, although a real difference exists in the population. Which kind of error has been made?",
      "choices": ["Type I error", "A type I and a type II error at once", "Type II error", "No error, because the null hypothesis was not rejected"],
      "answer": 2,
      "why": "A type II error means missing a real effect, because the null hypothesis was not rejected when it was false. Small samples make this more likely."
    },
    {
      "q": "In the notes, what does the term 'power' mean?",
      "choices": ["The probability of making a type I error when the null hypothesis is true", "The probability of rejecting the null hypothesis when the alternative hypothesis is true", "The size of the difference between two group means, in standard deviations", "The number of participants in the study divided by the number of groups"],
      "answer": 1,
      "why": "Power is the chance of finding a real effect. It is the probability of rejecting the null hypothesis when the alternative hypothesis is true."
    },
    {
      "q": "Which change would increase the power of a study?",
      "choices": ["Lowering alpha from 0.05 to 0.01", "Recruiting fewer participants", "Using measures that are less reliable", "Recruiting more participants"],
      "answer": 3,
      "why": "Larger samples give more power. A stricter alpha, fewer people and less reliable measures all reduce it."
    },
    {
      "q": "When should a power analysis be carried out?",
      "choices": ["Before the study, to find out how many participants are needed", "After the data are collected, to calculate the p value", "Only when the result is not significant", "Only in studies with more than two groups"],
      "answer": 0,
      "why": "A power analysis is done before the study. It estimates the sample size needed, and the notes recommend the free program G*Power for it."
    },
    {
      "q": "Why do most researchers advise a two-tailed test rather than a one-tailed test?",
      "choices": ["It is always the more powerful choice, whatever the hypothesis being tested", "It removes the risk of making a type I error, which a one-tailed test keeps", "It needs a smaller sample than a one-tailed test to reach the same result", "It can reveal that a treatment is worse than nothing, which a one-tailed test would miss"],
      "answer": 3,
      "why": "Lilienfeld (2007) argued that the first duty is to do no harm. A one-tailed test only looks for benefit, so it cannot show that a treatment made things worse."
    },
    {
      "q": "A study of 20,000 people finds that a drug improves mood, with p < 0.001, but the improvement is so small that nobody would notice it. What does the chapter say about this?",
      "choices": ["The result is statistically significant but may not be practically important", "The result is not statistically significant, because the effect is so small", "A type I error must have occurred, because the effect is tiny", "The sample was too small to detect an effect of any size at all"],
      "answer": 0,
      "why": "Statistical significance is not the same as practical significance. A large sample with a small effect will be significant without being important."
    },
    {
      "q": "A researcher wants to compare the means of three independent groups. Which test should they use?",
      "choices": ["Independent measures t-test", "One-way ANOVA", "Matched-pair t-test", "Chi-square test"],
      "answer": 1,
      "why": "An ANOVA compares the means of three or more groups. The t-test is for two groups only."
    },
    {
      "q": "A researcher with three groups considers running a t-test on each pair of groups instead of an ANOVA. Why is this a bad idea?",
      "choices": ["t-tests cannot be used with more than 20 participants", "t-tests assume equal variances but ANOVA does not", "Each extra test raises the risk of type I and type II errors", "It makes the effect size impossible to calculate"],
      "answer": 2,
      "why": "Running many tests multiplies the chance of errors. An ANOVA tests all the groups at once."
    },
    {
      "q": "Why are post-hoc comparisons needed after a significant one-way ANOVA?",
      "choices": ["To check that the data are normally distributed", "To calculate the effect size of the ANOVA", "To replace the F ratio with a t value", "To show which pairs of groups differ"],
      "answer": 3,
      "why": "A significant F ratio says only that some groups differ. Post-hoc tests, such as Tukey's HSD, compare every pair to find where the differences lie."
    },
    {
      "q": "What does Levene's test check?",
      "choices": ["Whether the groups have equal variances", "Whether the data are normally distributed", "Whether two means differ", "Whether an effect is large"],
      "answer": 0,
      "why": "One-way ANOVA assumes that the groups have equal variances. Levene's test is used to check that assumption."
    },
    {
      "q": "Each student takes one test after revising with an app and another test after revising without it. Which test compares the two sets of scores?",
      "choices": ["Independent measures t-test", "Matched-pair t-test", "One-way ANOVA", "Chi-square test"],
      "answer": 1,
      "why": "The matched-pair t-test is for a within-subjects design, where the same people are tested twice. It is also called the paired or dependent t-test."
    },
    {
      "q": "A researcher asks whether jurors' verdicts (guilty or not guilty) are associated with the gender of the juror. Which test fits?",
      "choices": ["Independent measures t-test", "Pearson correlation", "Chi-square test", "Friedman's ANOVA"],
      "answer": 2,
      "why": "Both variables are categorical, so a chi-square test is used. Its null hypothesis is that there is no association between them."
    },
    {
      "q": "What is Cohen's d?",
      "choices": ["The share of variance explained by the independent variable", "The probability of rejecting a true null hypothesis", "The correlation between two ranked variables", "The difference between two group means divided by a standard deviation"],
      "answer": 3,
      "why": "Cohen's d measures the gap between two means in standard deviation units. The share of variance explained describes eta-squared instead."
    },
    {
      "q": "A correlation is reported as r = -0.50 between alcohol consumption and academic performance. What do the sign and the number tell you?",
      "choices": ["The sign gives the direction and the number gives the strength: as drinking rises, performance falls", "The sign gives the strength and the number gives the size of the sample", "Both describe the effect in standard deviation units", "The relationship is causal"],
      "answer": 0,
      "why": "For a correlation, the sign shows the direction and the number shows the strength. A correlation never by itself shows causation."
    },
    {
      "q": "An odds ratio of 1 means that...",
      "choices": ["the two groups are equally likely to show the outcome", "the variables are perfectly correlated", "the null hypothesis has been rejected", "the effect is large by Cohen's labels"],
      "answer": 0,
      "why": "An odds ratio compares the odds of an outcome in two groups. When it equals 1, the odds are the same in both."
    },
    {
      "q": "Alpha is set at 0.05 and a test gives p = 0.03. What should the researcher conclude?",
      "choices": ["The result is not statistically significant", "The null hypothesis is certainly false", "The result is statistically significant", "The effect is large"],
      "answer": 2,
      "why": "A p value at or below alpha is statistically significant. This says nothing about how large or how important the effect is."
    },
    {
      "q": "By the labels used in the notes, a Cohen's d of 0.85 is...",
      "choices": ["a small effect", "a medium effect", "too small to be statistically significant", "a large effect"],
      "answer": 3,
      "why": "The labels are 0.2 to 0.3 for small, 0.5 for medium and 0.8 and above for large. The notes stress that these labels are only guides."
    },
    {
      "q": "How does the Mann-Whitney U test deal with the scores?",
      "choices": ["It converts them to z scores", "It ranks everybody's scores, ignoring the groups, and compares the ranks of the two groups", "It compares the means of the two groups directly", "It calculates the variance explained by the independent variable"],
      "answer": 1,
      "why": "The Mann-Whitney U test works on ranks rather than raw scores, which is why it does not need normally distributed data."
    }
  ]
});
