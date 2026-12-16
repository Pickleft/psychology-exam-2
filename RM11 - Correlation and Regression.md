# RM11 - CORRELATION AND REGRESSION
### Learning Objectives

* Understand how a correlation describes a straight-line relationship between two variables.
* Know what can go wrong with a correlation, and why the scatter plot must always be checked.
* Explain why a correlation does not prove causation.
* Describe the similarities and differences between correlation and regression.
* Say when multiple regression is appropriate, and how to read its output.

* * *

*A running example used throughout these notes:* 20 students record how many hours they revised for a test. Their marks are then plotted against those hours. Revision hours and marks correlate at r = 0.60. The line of best fit is: predicted mark = 40 + 4 × hours.

* * *

# 11.1 INTRODUCTION

* Correlation and its "grown-up brother", regression, are among the most commonly used methods in psychology.
* Many other statistical methods are either a form of correlation or regression, or are built on them. Understanding this chapter takes you a long way towards understanding statistics in psychology.

* * *

# 11.2 BEGINNINGS (where correlation came from)

* **Francis Galton** was a **polymath**, someone clever in many fields. He developed fingerprinting and drew the first weather maps. He was also Charles Darwin's half cousin.
* Galton was interested in heredity. He measured the heights of fathers and of their sons, to ask: do tall fathers have tall sons?
* **Karl Pearson**, a student of Galton, collected the same kind of data. He devised a way of summing up the relationship in one number. This is the **Pearson correlation**.

##### NOTE / KARL PEARSON (BOX 11.1):

*Pearson was born Carl Pearson and changed the spelling of his name. He almost became a philosopher, a lawyer or a teacher of German, and ended up as a professor of mathematics. He had a long feud with Ronald Fisher, the statistician that the F test is named after. The two worked at the same university but took tea at different times, so that they never met.*

* * *

# 11.3 CORRELATION (one number for how close the dots are to a straight line)

### 11.3.1 Representing scatterplots

- A **scatter plot** shows the relationship between two variables. Each point is one person, or one pair, placed according to their scores on both variables.
    - *Example:* each student is one dot. The position of the dot gives their revision hours and their mark.
    - *Example from the book:* Figure 11.1 plots the heights of fathers against the heights of their sons, in Pearson's data. Each point is one father and son pair. One circled point shows a father of 60.4 inches and a son of 60.8 inches. Both are a little over five feet (1.52 m).
- Tall fathers mostly had tall sons, and short fathers mostly had shorter sons. A number to sum up the strength of this relationship is useful because:
    1. It saves space. One number replaces a whole scatter plot.
    2. It allows relationships to be compared. A son's height could be compared with the father's height and with the mother's height.
    3. It can be tested for statistical significance.
- The **Pearson correlation coefficient**, written **r**, is that number. Pearson used a lower-case r. An upper-case R means something different (see 11.5.2).
- In short, a **correlation** says how closely the points on a scatter plot fall to a straight line.

### 11.3.2 The formula

- One version of the formula is: r = covariance ÷ (standard deviation of x × standard deviation of y).
- The **covariance** measures how much the two variables vary together. Dividing it by the two standard deviations **standardises** it. The result is that r always falls between −1 and +1, whatever the units of measurement.
    - *Note:* the book says that this section can be skipped. In practice a computer calculates r.

### 11.3.3 Examples of correlation

| Value of r | Meaning | What the scatter plot looks like |
| --- | --- | --- |
| +1.00 | A perfect positive relationship | All the points lie on a straight line from bottom left to top right |
| −1.00 | A perfect negative relationship | All the points lie on a straight line from top left to bottom right |
| 0.00 | No relationship | The points are scattered with no pattern |
| 0.70 | A fairly strong positive relationship | The pattern is clear to the eye |
| 0.30 | A weaker positive relationship | The pattern is hard to see by eye |
| −0.50 | A negative relationship | The points slope downwards |
| −0.10 | A very weak negative relationship | The relationship is pretty much impossible to see |

- The **sign** (+ or −) gives the direction of the relationship. The **number** gives its strength.
- With real data, r is never exactly +1.00 or −1.00. The data for the perfect line in Figure 11.2 were made up.
- *Example:* in the revision data r = 0.60. The relationship is positive and fairly strong, but the dots do not lie on the line.

### 11.3.4 Linearity, outliers and other problems

- Two rules protect you from reading a correlation wrongly:
    - A correlation near zero is **not** proof that the variables are unrelated.
    - A large correlation must **not** be taken at face value. Something may have gone wrong.

**Non-linearity**

- A correlation only measures **straight-line (linear)** relationships. If the relationship is curved, r can be zero even when the variables are clearly related.
    - *Example from the book:* in Figure 11.3a, y rises as x rises, until x reaches about 6. Then y starts to fall. The relationship is clear, but r = 0. The book notes that a relationship this curved is rare in psychology.
- A **floor effect** happens when many people score the lowest possible mark, usually because the test was too hard for them. Their scores cannot go any lower, so the scale cannot tell them apart.
    - *Example from the book:* children under five all score 0 on a reading test. Their reading ability differs, but the test cannot show it. The correlation between age and reading score is 0.57 for all the children, but 0.50 for those aged five and above.
    - *Example:* a test so hard that half the class scores 0.
- A **ceiling effect** is the opposite. Many people score the highest possible mark, usually because the test was too easy.
    - *Example:* an easy quiz that half the class gets completely right. The quiz cannot show who understood the topic best.

##### TAKEAWAYS:

*Always draw the scatter plot and look at it. If a curved or bent line would fit better than a straight one, do not trust the correlation coefficient.*

**Outliers**

- An **outlier** is a single point that lies far away from all the others. One outlier can seriously change a correlation.
- Outliers usually produce a **spurious correlation**, meaning a false one. They make the correlation larger than it should be.
    - *Example from the book:* in Figure 11.3c, almost everyone has the same reading score, except one older child who scores 23. The correlation looks noticeable, but it exists only because of that one child.
    - *Example:* one student revised for 40 hours and got 98. That single dot drags the line upwards. It makes revision look more useful than it is for everyone else.

**Size of correlations**

- How large is a large correlation? The first answer is that **it depends on what is being measured**.
    - *Example from the book:* people's weight on two consecutive days should correlate at about 0.95. A good intelligence test given a few weeks apart should give about 0.90. Either way, a correlation of 0.6 would count as low.
    - *Example from the book:* Deary et al. (2000) gave 101 people an intelligence test 66 years, to the day, after they first took it at age 11. The correlation was 0.63. People were surprised how high that was.
    - *Example from the book:* Laor et al. (1997) found r = 0.075 between a woman's weight before pregnancy and her child's blood pressure at 17. That is very low, but still interesting. Deary et al. would have thought they had made a mistake if they had found a value that low.
    - *Example from the book:* Shih et al. (2010) measured post-traumatic stress disorder (PTSD) symptoms in people admitted to hospital in Los Angeles after a trauma, and again six months later. The correlation was r = 0.55. That is about what is expected for something that changes over time, because many people recover.
- The second answer comes from rules of thumb:
    - Mischel (1968) noted that correlations between personality measures and behaviour rarely exceeded 0.3. For that kind of research, above 0.3 is good.
    - Cohen (1968) suggested that 0.1 is small, 0.3 is medium and 0.5 is large.
- Rules of thumb must not be taken out of context. A correlation of 0.5 would be very low for an intelligence test given on two consecutive days.

### 11.3.6 Statistical significance and correlation

- Most test statistics, such as F, say nothing useful in themselves. They are only used to find a p value.
- A correlation is different. It tells you the **size** of the relationship. A correlation of 0.3 is a medium-sized relationship.
- A correlation is also a **test statistic**. It tests the **null hypothesis** that the correlation in the population is zero.
- In practice, the computer prints the p value next to r.

##### NOTE / TESTING A CORRELATION (BOX 11.2):

*With 100 people and r = 0.30, the null hypothesis is that the correlation in the population is zero. Correlations do not follow a known distribution, so r is first changed with the Fisher transformation into a number that does. The result is t = 3.05 with 98 degrees of freedom, and p = 0.003. The correlation is statistically significant. The book says that this box can be skipped.*

### 11.3.7 Assumptions

| Assumption | In plain words | Example from the book |
| --- | --- | --- |
| **Normal distribution** | Both variables are roughly normal, and so is every vertical or horizontal "slice" of the scatter plot. This is called a **bivariate normal distribution** | Two variables can each be normal on their own and still fail this test, for example when a slice contains an outlier |
| **Interval scale** | The gaps between scores mean the same thing all along the scale. One point is the same amount everywhere | Shoe sizes. The gap between size 1 and size 6 is the same length of foot as the gap between size 6 and size 11. Each is one stick, five sizes long |

- Each variable being normal on its own is **necessary** for bivariate normality, but it is not **sufficient**.
- True interval scales are rare in psychology.
    - *Example from the book:* a depression scale runs from 0 to 24. A person scoring 8 clearly has 8 more points than a person scoring 0. It is hard to say whether the difference between 0 and 8 is really the same as the difference between 8 and 16.
- Psychologists do not let this stop them. If the distribution looks roughly normal, a Pearson correlation is pretty safe.
- For **Likert scales**, the author is happy with five response points and only slightly uneasy with four, although some people disagree.

### 11.3.8 Some other kinds of correlation

- The Pearson correlation is a **parametric** correlation, because it assumes a normal distribution.
- The **Spearman correlation** is the **non-parametric** alternative. Charles Spearman developed it. The scores are ranked first and the ranks are then correlated, so no assumption of normal distribution is needed. It shows how closely the **ranks** of the two variables agree.
    - *Example:* a student ranked third for revision hours and fifth for marks has similar ranks.
- It is not widely used. Of 25 articles that used a correlation in one journal in 2010, only 3 used a Spearman correlation.
- Three other kinds appear occasionally. They are unlikely to be needed.
    - The **point-biserial correlation** is for one variable with only two values. The **phi correlation** is for two such variables. Both were shortcuts from the days before computers. A Pearson correlation now gives the same answer.
    - **Polychoric and tetrachoric correlations** are used in advanced models with categorical data.

### 11.3.9 Causality and correlation

- Does a correlation show that one variable **causes** the other? No, not on its own.
- *Example from the book:* on days when more ice cream is sold, more people are bitten by sharks.
- Whenever two variables A and B correlate, there are **three possible explanations**:

| Possibility | In plain words | With ice cream and shark bites |
| --- | --- | --- |
| A causes B | The first variable produces the second | Eating ice cream makes people taste sweeter to sharks. Unlikely |
| B causes A | The second variable produces the first | People who see a shark give up swimming and have an ice cream instead. Also unlikely |
| C causes both | A third variable, often unknown, causes A and B | Hot weather. More people swim in July, so more are bitten, and more ice cream is sold |

- The rule is never to jump to the conclusion that one variable causes the other. Always consider all three possibilities.

* *Example:* students who own more books get higher marks. Perhaps owning books leads to more reading and higher marks. Perhaps getting good marks makes students buy more books. Or a third variable, such as family income, leads to both.

More examples from the book:

| Correlation | The tempting but wrong conclusion | What is really going on |
| --- | --- | --- |
| Dog owners have more burglaries. Among people below the poverty line, 19% of dog owners had a break-in, against 12% of non-owners | Dogs attract burglars | Three options are open. Dog owners may leave the door open for the dog. Being burgled may make people get a dog. Or living in a flat may make both burglary and dog ownership less likely |
| Children who sleep with the light on become short-sighted (Stone et al., 2004) | The light damages the eyes | The parents. Short-sighted parents leave the light on, because they need it to see at night, and pass poor eyesight to their children |
| Sleeping with shoes on goes with waking up with a headache | Shoes cause headaches | People who sleep in their shoes are usually drunk, and being drunk causes the headache |
| Women taking hormone replacement therapy (HRT) had less heart disease (Lawlor et al., 2004) | HRT protects the heart | The women taking HRT were richer and more interested in health. They ate better, exercised more and smoked less. HRT actually raised the risk of dying of heart disease |

- A **spurious correlation** like the HRT one is real, but it is produced by a third variable and not by a causal link between the two.
- **Correlation does not equal causation.** The reverse does hold: **causation does mean correlation**. If one variable causes another, the two will usually correlate.
- So do not dismiss causation too quickly, either.
    - *Example from the book:* age correlates with the amount of broccoli people eat. Could eating broccoli make people older? No, only time does that. Could a third variable cause both? No. So it is safe to conclude that older people eat more broccoli.
- Tufte (2003) put it neatly: "correlation is not causation, but it sure is a hint".

**Associative and causative hypotheses**

- Sometimes researchers want to know about **causation**, because it tests a psychological theory. Sometimes they only care that there is an **association**.
    - *Example from the book:* a theory might explain why owning a pet causes better mental health. A bank does not care why. It only cares that people who use their credit cards in pet shops are far less likely to fail to repay their debts.
    - *Example:* a streaming service only needs to know which viewing habits go with cancelling a subscription. It does not need to know which causes which.

**The ecological fallacy**

- A **fallacy** is an incorrect belief that comes from faulty reasoning.
- The **ecological fallacy** is applying what is true of a **group** to the **individuals** in it.
    - *Example from the book:* engineering students read more books with equations than psychology students, and psychology students are cooler. At the group level, equation books go with being less cool. It does not follow that a psychology student who reads books with equations is less cool.
    - *Example from the book:* richer American states, such as California and New York, tend to vote Democrat. It does not follow that richer individuals vote Democrat. Rich individuals tend to vote Republican.
    - *Example:* schools with more computers get better results. It does not follow that the pupils with the most computers at home get the best results.

* * *

# 11.4 REGRESSION (predicting a score from another score)

**What is regression for?**

- Regression is "the grown-up brother" of correlation, although historically regression came first. The two are closely related and can give the same answer.
- **Correlation** tells you how closely two variables are related. It does not tell you what score to **expect** on one variable, given a score on the other.
- **Regression** does exactly that. It draws a line through the scatter plot and uses the line to make predictions.
    - *Example from the book:* hours of study correlate strongly with essay grades. You could go to a party or study for three hours. The correlation alone cannot say how the three hours will change your grade. You want the actual value.
    - *Example:* knowing that r = 0.60 does not tell you what mark to expect from three hours of revision. The regression line does: 52.
- The two variables also play different roles in regression. In correlation, it makes no difference which is which.

| Term | In plain words | In the revision example |
| --- | --- | --- |
| **Outcome variable**, also called the **dependent variable** (y) | The variable being predicted | The mark |
| **Predictor variable**, also called the **independent variable** (x) | The variable used to make the prediction | Revision hours |

- The phrase "regress y on x" means predicting y from x.
    - *Note:* the book warns that "dependent" and "independent" are poor names. A statistical test cannot tell you whether the independent variable really is independent.
- *Example from the book:* Shih et al. measured depression with a scale called the PHQ-8. A score above 11 suggests major depression. Depression when admitted to hospital correlated 0.46 with depression six months later. Very few people scored 0 at the start, because they had just been injured badly enough to need hospital. Six months later, many scored 0. The average score fell from 7.95 to 7.41. The correlation still cannot say what score to expect six months later for a person who scores 10 now.
- A **line of best fit** is the straight line that comes closest to all the points on a scatter plot. Read up from a score on the x-axis to the line, then across to the y-axis. The result is the predicted score.
    - *Example from the book:* reading up from 10 gives a depression score of about 8 six months later.

### 11.4.2 Using the equation of a straight line

- Reading from a graph is a little inaccurate. An equation is better. A straight line needs two numbers.

| Number | In plain words | In the depression example |
| --- | --- | --- |
| **Slope**, or **gradient** (b) | How far the line goes up for each step of 1 along the x-axis | 0.57. Each extra point of depression now predicts 0.57 of a point more six months later |
| **Intercept** (a), also called the **constant** | The height of the line where x is 0 | 2.89. A person scoring 0 now is predicted to score 2.89 six months later |

- *Example:* a hill that rises 20 cm for every metre along the ground has a slope of 0.2, which is "1 in 5".
- A predicted score is written **ŷ**, said "y-hat". The hat shows that it is a prediction and not a real score.
- The equation is: **ŷ = a + b x**
    - *Example from the book:* a person with a depression score of 10 now: ŷ = 2.89 + (0.57 × 10) = 8.59. The estimate from the graph was about 8.
    - *Example:* a student who revised for 3 hours: predicted mark = 40 + (4 × 3) = 52.

### 11.4.3 Standard errors and statistical significance

- A regression slope has a **standard error**. This is used to give a confidence interval and a p value for the slope.
- *Example from the book:* the slope is 0.57, with a 95% confidence interval of 0.47 to 0.67. In 95 out of 100 studies, an interval built this way will contain the true slope. This is not the same as being 95% sure that the true value lies in this particular interval.
- The computer also gives a **t value** for the slope. Here t = 11.17 and p < 0.001. A slope this steep would be very unlikely if the true slope were zero.
- *Example:* the revision line has a slope of 4 marks per hour. If its p value is below 0.05, revision hours predict marks better than chance.

**Errors and residuals**

- A **residual** is what is left over after the prediction. It is the difference between a person's actual score and their predicted score.
    - *Example from the book:* the first person scored 2 at the start and 10 six months later. The prediction was 2.89 + (0.57 × 2) = 4.03. The residual is 10 − 4.03 = 5.97.
    - *Example:* a student who revised for 3 hours was predicted 52 and scored 60. The residual is +8.
- Residuals show how well the outcome has been explained. The smaller the residuals, the better the prediction.
- The **F statistic** tests how well the predictors explain the outcome. Here F = 124.77, with 1 and 476 degrees of freedom, and p < 0.001.
- With one predictor, F is the square of t (11.17² = 124.77), so the two are the same test. F asks whether the prediction is better than chance. t asks whether the slope differs from zero.

### 11.4.4 Standardised regression lines

- **Problem:** a slope is expressed in the units of its scale. The depression scale runs to 24, but other scales differ. A slope of 0.57 means little without knowing the scale.
- **Solution:** **standardise** the slope. This removes the units by measuring everything in standard deviations.
- The result is called **beta (β)**, or the **standardised regression coefficient**. It means: for each 1 standard deviation higher on x, the predicted score is β standard deviations higher on y.
    - *Example from the book:* the standardised slope for depression is 0.456. The correlation between the two variables is also 0.456. They are the same number, because a correlation and a standardised slope are two names for the same thing.
    - *Example:* in the revision data, the standard deviation of hours is 3 and of marks is 20. A slope of 4 marks per hour is 12 marks per 3 hours, which is 0.60 standard deviations. Beta is 0.60, the same as r.

### 11.4.5 Calculating the regression line

- This section can also be skipped. The formulas are:
    - **Slope:** b = r × (standard deviation of y ÷ standard deviation of x)
    - **Intercept:** a = mean of y − (b × mean of x)
    - *Example:* b = 0.60 × (20 ÷ 3) = 4. The mean of the marks is 68 and the mean of the hours is 7, so a = 68 − (4 × 7) = 40.

### 11.4.6 Example

- *Example from the book:* the PTSD score on admission to hospital is predicted from age. The scatter plot shows more young people than old, but no strong skew. The slope is 0.007, so the PTSD score rises by only 0.007 points for each year of age.
- The 95% confidence interval is −0.09 to 0.10, and p = 0.892. The null hypothesis cannot be rejected. The standardised coefficient is 0.005, a very small relationship.

##### TAKEAWAYS:

*When reading a regression result, look at the slope for the size and direction of the effect, at the confidence interval and p value for its uncertainty, and at beta to compare it with other predictors.*

* * *

# 11.5 MULTIPLE REGRESSION (several predictors at once)

* Multiple regression extends regression to **several predictor variables** at the same time.
* It is very widely used. Analysis of variance (Chapter 10) can be seen as a kind of multiple regression. It is also the basis of many other statistical methods.

### 11.5.1 What does multiple regression do?

- Multiple regression evaluates the effects of several predictors **at the same time**.
- It tests the effect of one variable while **controlling** for another. Controlling means holding the other variable **constant** in the analysis.
- In a laboratory experiment, variables are controlled by keeping them the same for everyone. Noise levels are kept constant and everyone receives the same instructions.
- Outside the laboratory this is impossible.
    - *Example from the book:* the people in the study by Shih et al. were of different ages, and had different injuries of different severity. These things cannot be held constant. They can only be controlled **statistically**.
    - *Example:* revision hours and the mark on the previous test might each predict the exam mark on their own. A multiple regression shows whether revision still predicts the exam mark for students who all got the same mark last time. If it does, revision matters in its own right.

### 11.5.2 R and multiple R

| Term | In plain words |
| --- | --- |
| **Multiple R** | With one predictor, the correlation between that predictor and the outcome. With several predictors, the correlation between the outcome and the combination of all the predictors |
| **R-squared (R²)** | Multiple R squared. The **proportion of variance** in the outcome that is accounted for by the predictors. In plain words, the share of the differences between people that the predictors explain |

- With several predictors there is a separate slope for each one, but still only one value of R and one of R².
    - *Example:* revision hours alone give R² = 0.60² = 0.36. Revision hours explain 36% of the differences between students' marks.

### 11.5.3 Multiple regression example: PTSD and depression

- *Example from the book:* PTSD and depression measured at the same time correlate at r = 0.73.
- On their own, each predicts the other six months later:
    - PTSD at baseline predicts depression at six months: b = 0.20, p < 0.001, beta = 0.45.
    - Depression at baseline predicts PTSD at six months: b = 1.35, p < 0.001, beta = 0.44.
- These results are not surprising. They do not show which condition comes first, because the two already went together at baseline.
- Multiple regression asks a sharper question. Does PTSD at baseline predict depression at six months **while depression at baseline is held constant**? And does it work the other way round?
- With several predictors, **beta** is the correlation with the outcome **after controlling for the other predictors**. It is the correlation that would be found if everyone had the same score on the other variables.

| Outcome | Predictor | b (slope) | 95% CI | p | beta | What it means |
| --- | --- | --- | --- | --- | --- | --- |
| Depression at six months | PTSD at baseline | 0.11 | 0.06 to 0.16 | < 0.001 | 0.25 | Significant, even with baseline depression controlled |
| Depression at six months | Depression at baseline | 0.34 | 0.19 to 0.48 | < 0.001 | 0.27 | Significant, even with baseline PTSD controlled |
| PTSD at six months | PTSD at baseline | 0.53 | 0.41 to 0.66 | < 0.001 | 0.49 | Significant, even with baseline depression controlled |
| PTSD at six months | Depression at baseline | 0.22 | −0.13 to 0.58 | 0.208 | 0.07 | Not significant once PTSD is controlled |

- **How to read it:**
    - Both baseline measures predict depression at six months. If everyone had the same level of depression at baseline, those with more PTSD would be more depressed six months later. If everyone had the same level of PTSD, those who were more depressed would be more depressed later.
    - Only PTSD predicts PTSD at six months. Depression at baseline no longer matters once PTSD is controlled.
- **Interpretation:** PTSD symptoms, such as flashbacks, nightmares and feeling constantly on guard, are unpleasant. It is not surprising that they lead to depression. It is harder to see how depression could lead to PTSD. The link between depression at baseline and PTSD at six months is **spurious**. It arose only because depression and PTSD went together at baseline.

##### TAKEAWAYS:

*With one predictor, beta equals the correlation. With several predictors, each beta is the correlation with the outcome once the other predictors have been taken into account.*

* * *

# 11.6 EXERCISES

1. Two researchers study the same two variables. The first finds r = 0.50, p = 0.03. The second finds r = 0.01, p < 0.001. The first says that their result is better, because the correlation is larger. The second says that theirs is better, because the p value is smaller. What explains the smaller p value with the smaller correlation? Who is right, and which result, if either, is better?
2. Match the four scatter plots in Figure 11.13 with these correlations: (1) r = −0.2; (2) r = −0.05; (3) r = 0.52; (4) r = 0.73.
3. Most passengers on the Titanic drowned. Of those who survived, many lived longer than the average person. Perhaps surviving gave them a "will to survive". Can you think of another explanation? (Hints: the survivors were not randomly selected. 60% of first class passengers survived, against 24% of third class passengers. First class tickets were very expensive.)
4. Using the data from Shih et al., depression at six months was regressed on optimism at baseline. The result was b = −2.11, 95% CI −3.06 to −1.15, p < 0.001, beta = −0.20. The analysis was then repeated, with optimism and depression at baseline as predictors. Optimism then gave b = −1.22, 95% CI −2.10 to −0.35, p = 0.006, beta = −0.12. Depression at baseline gave b = 0.54, 95% CI 0.44 to 0.64, p < 0.001, beta = 0.43. Why does the coefficient drop from −2.11 to −1.22? It is still significant. How can this result be interpreted?

# 11.7 DISCUSSION QUESTIONS

1. Review the differences and the similarities between correlation and regression. Give a situation where a correlation is suitable, and one where regression is needed.
2. Regression can be used when an experiment is impossible. For example, researchers have used it to claim that more gun ownership means less crime, that the death penalty has no effect on crime rates, and that longer prison sentences reduce crime. What are the dangers of such analyses?
