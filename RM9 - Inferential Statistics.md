# RM9 - INFERENTIAL STATISTICS
### Learning Objectives

* Explain how a sample can be used to make statements about a population.
* Say what statistical significance, the alpha level, a p value and power mean.
* Choose the right statistical test for the design of your study.
* Report an effect size, and explain why it matters alongside the p value.

* * *

# 9.1 INTRODUCTION (from the sample to the population)

- **Descriptive statistics** (Chapter 8) describe the sample only. **Inferential statistics** use the sample to make statements about the **population** it came from.
    - *Example from the book:* you measure the video game use of 26 children aged 11 to 16. The mean tells you about those 26 children. Inferential statistics let you say something about all children of that age.
- They show whether there are real **differences between groups** or **relationships between variables** in the population. This tells you whether a manipulation works, meaning whether the independent variable affects the dependent variable.
    - *Example from the book:* a new drug for obsessive compulsive disorder (OCD). An inferential test compares the group that gets the drug with the group that does not.
- The **sample mean** is a good estimate of the **population mean**, written μ (mu), provided the sample was drawn properly. The population mean can never be known exactly, because you cannot test everyone.
- A **confidence interval (CI)** shows how precise that estimate is. To calculate one, you need the sample size, the sample mean, the sample standard deviation, and a chosen confidence level. You also assume that the variable is normally distributed in the population.
    - Most researchers use a 95% CI. It means that if the study were repeated over and over, the true population value would fall inside the interval 95 times in 100.
    - *Example from the book:* for 96 footballers with a mean weight of 223 lbs and a standard deviation of 38, the 95% CI is 223 ± 7.6 lbs, that is roughly 215 to 231 lbs. Chapter 5 shows the working.

* * *

# 9.2 STATISTICAL TESTS (choosing the right test for your design)

*A running example used throughout this section:* does a revision app improve marks? Students take a 20-mark test. Some revised with the app and some without it.

- **Parametric tests** are used when the data meet certain assumptions. The main one is that the data come from a **normal distribution**. If they do not, an alternative test based on **ranks** is used instead.

| Design of the study | Assumes a normal distribution | Does not assume it |
| --- | --- | --- |
| Two independent groups | **Independent measures t-test** | **Mann-Whitney U test** |
| The same people, twice | **Matched-pair t-test** | **Wilcoxon test** |
| The same people, three or more times | **Repeated measures ANOVA** | **Friedman's ANOVA** |
| Three or more independent groups | **One-way ANOVA** | **Kruskal-Wallis test** |
| Two numerical variables | **Pearson correlation** | **Spearman correlation** |
| Two categorical variables | **Chi-square test** | No alternative is needed. Chi-square assumes nothing about normal distributions |

* *Example:* app users against non-users is "two independent groups", so you need a t-test. Comparing the app, a paper summary and no revision is "three independent groups", so you need an ANOVA. Comparing whether students passed or failed, by whether they used the app, is "two categorical variables", so you need a chi-square test.

### 9.2.1 Significance and power

| Term | In plain words |
| --- | --- |
| **Null hypothesis (H₀)** | The assumption that there is **no difference** between the groups, or no association |
| **Alternative hypothesis (H₁)** | The opposite: that there **is** a difference |
| **p value** | The probability of getting results at least this extreme **if the null hypothesis were true**. A small p means the result would be unlikely by chance |
| **Alpha level (α)** | The cut-off you choose for deciding that a result is significant. Most researchers use 0.05 |
| **Statistical significance** | The p value is at or below alpha, so the result is unlikely to be due to chance alone |
| **Type I error** | Rejecting the null hypothesis when it is true. A false alarm: you say there is an effect when there is not |
| **Type II error** | Failing to reject the null hypothesis when it is false. You miss a real effect |
| **Power** | The chance of finding a real effect. Formally, the probability of rejecting the null hypothesis when the alternative hypothesis is true |

* *Example:* app users score 14 on average and the others score 12. The t-test gives p = 0.03. If there were truly no difference, results this far apart would happen only 3 times in 100 by chance. As 0.03 is below 0.05, the result is statistically significant.
- **What affects power:**
    - **Alpha level:** a stricter level, such as 0.01, gives less power.
    - **Sample size:** more people give more power.
    - **One-tailed or two-tailed test:** two-tailed tests are less powerful.
    - **The smallest effect you want to detect:** to detect a small effect, you need more people.
- Raising alpha from 0.01 to 0.05 cuts the risk of a type II error, but raises the risk of a type I error.
- **A non-significant result may simply mean that the study lacked power**, for example because too few people took part.

##### NOTE / HOW TO RAISE POWER (BOX 9.1):

*Use reliable measures. Increase the sample size. Use a powerful design, such as a within-subjects design. Raise the alpha level. Use a one-tailed test, if appropriate, although the authors discourage this.*

- **Do a power analysis before the study**, to find out how many participants you need. The authors recommend the free program G*Power. You enter the type of test, alpha and the smallest effect size of interest, and it estimates the sample size (Faul et al., 2007).

**One-tailed or two-tailed?**

- A **one-tailed test** is used when the hypothesis predicts a direction: this group will do **better**.
- A **two-tailed test** looks for a difference in either direction.

##### NOTE:

*One-tailed tests are more powerful, but most researchers advise against them. A two-tailed test can reveal that a treatment is **worse** than nothing, which a one-tailed test would miss. Lilienfeld (2007) argues that the first duty is to "do no harm". He found that some relaxation treatments actually brought on panic attacks in people prone to panic. The New England Journal of Medicine requires two-sided p values.*

##### NOTE / STATISTICAL SIGNIFICANCE IS NOT PRACTICAL SIGNIFICANCE:

*The p value alone cannot tell you what to do with the results. A result can be significant and too small to matter, or it can just miss the cut-off and still matter.*

- *Example from the book:* an anti-epilepsy drug has a higher average effect in 500 children, but p = 0.06. This is just outside the usual range, yet the drug may still help many children.
- *Example from the book:* people living on a distant planet reach over 200 years of age, with p = 0.0001. The effect is tiny in practice, because only one person could ever get there.
- In general, a large sample with a small effect will be statistically significant without being important.

### 9.2.2 The t-test

- The **independent measures t-test** compares the means of **two groups** of different people.
- *Example from the book:* 100 people each learn 20 words. The 58 who listened to Lindsay Lohan recalled a mean of 7.8 words. The 42 who listened to the thrash metal band Fracture Pattern recalled 9.5 words. The gap could be a real difference or a fluke of sampling. The t-test decides which.
- **Assumptions:**
    - **Independence:** one person's answers do not depend on another's. The participants did not recall the words together.
    - **Normality:** the data are normally distributed.
- **Reading the result:** the output gives a t value and a p value. Here p = 0.002, which is below 0.05, so the difference is statistically significant. The type of music affected how much was learned.
- **In SPSS:** choose Analyze, then Compare Means, then Independent-Samples T Test. Select the test variable (words recalled) and the grouping variable (listening group).

### 9.2.3 The Mann-Whitney U test

- The alternative to the t-test when the data are **not normally distributed**. It still compares two independent groups.
- It works by **ranking** everybody's scores, ignoring the groups, and then comparing the average ranks of the two groups. The output is read in the same way as for a t-test.

### 9.2.4 The matched-pair t-test

- The t-test for a **within-subjects design**, where the same people are tested twice. It also goes by the names paired t-test, paired samples t-test and dependent t-test.
- It is interpreted in exactly the same way: look at the t value and the p value.
* *Example:* each student takes one test after revising with the app, and another test after revising without it.

### 9.2.5 One-way analysis of variance (ANOVA)

- An **ANOVA** compares the means of **three or more groups**.
- **Assumptions:** the groups are independent, the data are normal, and the groups have equal variances. **Levene's test** checks this last one.
- **Why not just run several t-tests?** Each extra test increases the risk of a type I error and of a type II error.
- *Example from the book:* a third group listens to the rapper Ice-T while learning. An ANOVA tests whether any of the three groups differ.
- **Reading the result:** look at the **F ratio** and its p value. A significant F tells you only that *some* groups differ. It does not tell you which ones.
- **Post-hoc comparisons** then compare every pair of groups to find where the differences lie. They are designed to correct for the extra risk of a type I error. More than 20 are available in SPSS. **Tukey's Honestly Significant Difference (HSD) test** is one of the most used.
    - *Example from the book:* Tukey's test shows that the Lohan group and the Fracture Pattern group differ significantly, but that the Ice-T group and the Fracture Pattern group do not.
- **Eta-squared (η²)** is the effect size for an ANOVA. It is the share of the variation in the scores that is explained by the independent variable. The book gives Cohen's labels: 0.20 small, 0.50 medium and over 0.80 large.
    - *Note:* many other textbooks use much smaller benchmarks for eta-squared, about 0.01, 0.06 and 0.14. Check which ones your course expects.
- A **factorial ANOVA** is used when there are two independent variables, as in a 2 × 2 design (Chapter 10). You then interpret each **main effect**, meaning the effect of one independent variable on its own, as well as the interactions between them.
- If the assumptions are not met, use the **Kruskal-Wallis test**. It ranks the data and extends the Mann-Whitney test to three or more groups.

### 9.2.6 Within-subjects ANOVA

- A **repeated measures ANOVA** is used when the same people are tested in three or more conditions. It is a way to increase power.
    - *Example from the book:* each participant learns 20 words with each of the three types of music.
- Check for order effects, or counterbalance the order of the conditions.
- The alternative, when the data are not normal, is **Friedman's ANOVA**. It ranks each person's scores across the conditions and is less affected by outliers.

### 9.2.7 Chi-square (χ²)

- The **chi-square test** looks for an association between **two categorical variables**, such as a verdict (guilty or not guilty) and the gender of the juror.
- The null hypothesis is that there is **no association**. A small χ² means that no association was found. A large χ² means that there is one. So χ² measures how badly the idea of "no association" fits the data.
- *Example from the book:* the South Beach study from Chapter 8. The researchers asked whether what the first witness said was linked to what the second person then said. It was: χ²(5) = 71.31, p < 0.001. This is memory conformity.

* * *

# 9.3 TYPES OF EFFECT SIZES (how big is the effect?)

- An **effect size** says how strongly two or more variables are related, or how large the difference between groups is.
- A p value says only "significant" or "not significant". An effect size says **how big** the effect is, which is what matters for practical use.
- Wilkinson and the APA Task Force on Statistical Inference (1999) told researchers to "always present effect sizes for primary outcomes" (p. 599).
- *Example from the book:* a drug reduces insomnia in 500 people, with p < 0.001. It would be hasty to stop there. The effect size shows how much good the drug actually does.

| Effect size | Used for | In plain words | Rough labels | Example |
| --- | --- | --- | --- | --- |
| **9.3.1 Correlation (r)** | Two numerical variables | How closely the dots on a scatter plot follow a straight line. It runs from −1 to +1. The sign gives the direction and the number gives the strength | r = 0.1 small, 0.3 medium, 0.5 large (Cohen, 1992) | Alcohol consumption and academic performance, r = −0.50. As drinking rises, performance falls |
| **9.3.2 Cohen's d** | The difference between two means | The gap between the group means, measured in standard deviations | 0.2 to 0.3 small, 0.5 medium, 0.8 and above large | The music study: (7.83 − 9.45) ÷ 2.66 = −0.61, between a medium and a large effect |
| **Odds ratio (OR)** | Two binary variables | How many times more likely an outcome is in one group than in the other | No set labels. A value of 1 means the groups are equal | 22% of men and 11% of women admit hiding money from a partner. The odds ratio is (22 ÷ 78) ÷ (11 ÷ 89) = 2.28 |

- **Pearson's product moment correlation** is the most used correlation.
- A correlation does **not** show causation. *Example from the book:* ice cream sales and crime rates in Central Park rise together. Ice cream does not cause crime. A third factor, such as hot weather, may cause both.
- Some relationships are clear but **not linear**, so a straight line does not describe them. Always look at the scatter plot first.
- **Cohen's d** needs the two group means and a standard deviation. Use the standard deviation of either group if they are similar. If they differ, use a **pooled** standard deviation, which is the square root of the average of the two squared standard deviations.
- **The labels are only guides.** The authors agree with criticisms that they are arbitrary. Judge the practical importance of the result yourself.

##### NOTE / FOUR DEFINITIONS TO REMEMBER (BOX 9.3):

*Alpha (α) is the probability of a type I error when the null hypothesis is true. Power is the probability of rejecting the null hypothesis when the alternative hypothesis is true, in other words of avoiding a type II error. The null hypothesis is usually that there is no difference between groups. The alternative hypothesis is usually that there is a difference.*

* * *

# 9.4 CONCLUSION

CONCLUSION $\rightarrow$ **A few well-chosen tests are enough to answer most basic research questions. Report an effect size next to every p value, because a statistically significant result is not necessarily one that matters.**

* Many tests exist, more than one chapter or one book can cover. Those in this chapter are enough to test basic scientific hypotheses.
* Knowing the difference between statistical significance and practical significance matters in psychology. It also helps in everyday life, when judging what products to buy or how to read news stories.

# 9.5 EXERCISES

1. Run your own music study. Ask 30 friends to learn words, 15 with one type of music and 15 with another. Enter the scores, plot them to check the assumptions, and choose a test. Is there a difference? What test would you use with four groups?
2. Download G*Power. How many participants do you need for an independent samples t-test with power of 0.80? When should you do a power analysis?
3. Use the output from exercise 1 to calculate Cohen's d. Is the effect small or large?

# 9.6 DISCUSSION QUESTIONS

1. Describe the relationship between the population of interest and a sample.
2. How do researchers make inferences about a population of interest based on a sample?
3. Describe issues associated with sampling. What is random sampling? What is a convenience sample? Which type is most often used in psychological research?
4. What is a confidence interval? Why is it important to provide confidence intervals?
5. Which characteristics of your sample should you consider when picking a statistical test?
6. What does "statistically significant" mean? What does it tell you about your statistic? What misconceptions come with the term?
7. What is power? What can you conclude about your data if you do not reach the right level of power? What can you do to increase power?
8. What is the difference between statistical significance and practical significance?
9. When should you conduct a t-test, and when an ANOVA? What characteristics of your data should you consider first? What happens if you violate an assumption of these tests?
10. Why do ANOVAs require post-hoc comparisons?
11. You want to understand the association between ice cream consumption and headaches. You gather information from 30 people about their ice cream consumption and how often they get headaches. Which statistical test of association would you conduct?
12. What is an effect size? Why has the APA encouraged researchers to report effect sizes? What are some effect size indices?
13. What is hypothesis testing? What are its advantages and disadvantages?
14. What is a type I error? What is a type II error? When is each type of error most detrimental?
