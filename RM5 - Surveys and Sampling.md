# RM5 - SURVEYS AND SAMPLING
### Learning Objectives

* Explain how a random sample supports statements about a whole population.
* Work out a standard error and a 95% confidence interval, and say what makes an estimate precise.
* Say when non-response causes bias, and when it does not.
* Describe the main sampling strategies and survey modes, with their strengths and weaknesses.
* Judge what a small sample can and cannot show.

* * *

# 5.1 INTRODUCTION (what a survey is)

- **Sampling techniques** are not tied to any philosophical viewpoint. Whenever you want to make statements about a group without approaching all of its members, **how you draw your sample** decides how much confidence you can have in your findings.
- **Surveys** are not tied to any one way of collecting data. Structured questionnaires are the most common, but a survey can also gather qualitative data or observations.
- *Example from the book:* the Health Survey for England measures height, weight, blood pressure and lung function.
- Even **experiments** can be run as surveys, with respondents allocated at random to versions of a questionnaire that differ in wording or information.
    - *Example:* half the students receive a questionnaire that describes a new canteen as "cheap", and half receive one that describes it as "basic". Their answers are compared.

* * *

# 5.2 STATISTICAL INFERENCE: FROM SAMPLE TO POPULATION (what a sample tells us about everyone)

*A running example used throughout these notes:* a university has 20,000 students. The students' union wants to know how many hours of sleep they get on a typical night.

| Term | In plain words | In the example |
| --- | --- | --- |
| **Population** | The complete set of people or things you want your conclusion to apply to | All 20,000 students |
| **Sample** | The smaller part of the population that you actually study | The 1,000 students you ask |
| **Census** | A measurement of every member of the population | Asking all 20,000 students |
| **Statistical inference** | Using answers from the sample to estimate the answers for the whole population | Using the average from the 1,000 to estimate the average for the 20,000 |

- Populations are usually too big or too costly to measure completely, so a **census** is rare. Sampling saves money and also allows **more detailed** observations on each member.
- In a census no inference is needed, because the true value is already known, apart from measurement error.
- Do not accept the excuse that results "apply only to this sample". A properly drawn sample supports conclusions about the population **within a known margin of error**.

### 5.2.1 Sampling distributions

- A **probability distribution** shows which values of a **variable** occur, and how often. The **normal distribution** *(the bell curve)* is a common shape: most people near the middle, fewer at each end. Height and intelligence follow it.
- A **statistic** is any number calculated from data, such as an average or a percentage.
- A **sampling distribution** shows how the value of a **statistic** would vary across all the possible samples of the same size.

| | Probability distribution | Sampling distribution |
| --- | --- | --- |
| What is distributed | The **values of a variable**, for each person | The **values of a statistic**, for each possible sample |
| Example | The sleep hours of the 1,000 students in one sample | The average sleep hours of each of 10,000 different samples |

* *Example:* ten tutors each ask a different 30 students how long they sleep, and each works out the average for their 30. The ten averages will not be identical: 7.1, 7.4, 6.9, 7.2 hours, and so on. A chart of these averages is the sampling distribution of the mean.

- *Example from the book:* imagine drawing 10,000 random samples of 1,000 people and working out the mean age in each. A chart of those 10,000 means is the **sampling distribution of mean age**. It is a thought experiment: nobody really draws them.
- Any one sample gives a mean that differs somewhat from the true population value. The sampling distribution shows **how likely** each possible mean is, and this is what allows a margin of error to be put on an estimate.
- A large enough random sample **contains all the information needed** for inference, because its properties are mathematically linked to its sampling distribution.

### 5.2.2 The normal distribution

- Its shape is fixed by two numbers: the **mean** *(the average)* and the **standard deviation (s.d.)**. The s.d. is a measure of **dispersion**, meaning **spread**: roughly, how far people are from the mean on average. A small s.d. means people are alike. A large s.d. means they are scattered widely.
    - *Example:* mean sleep is 7 hours. With an s.d. of 0.5, nearly everyone sleeps between 6 and 8 hours. With an s.d. of 2, some students sleep 4 hours and some sleep 11.
- Fixed shares of the observations fall within set distances of the mean:

| Distance from the mean | Share of observations |
| --- | --- |
| 1 s.d. | 68% |
| 1.96 s.d. | 95% |
| 2.58 s.d. | 99% |

- *Example from the book:* a sample has a mean height of 168 cm and an s.d. of 10 cm. 95% of people lie within 168 ± 19.6 cm, that is between 148.4 cm and 187.6 cm. The chance that any one person is taller or shorter than this range is 5%.

- The same logic connects a sample to the wider population through four links:

| Link | In plain words |
| --- | --- |
| **Normal in, normal out** | If the variable is normally distributed in the population, so is the sampling distribution of its mean |
| **Central limit theorem** | Even if the variable is **not** normal in the population, the sampling distribution of its mean becomes normal as the sample gets larger |
| **Unbiased estimator** | The sample mean is not equal to the population mean, but the means of many repeated samples average out to it. The method is not systematically too high or too low |
| **Standard error (s.e.)** | The spread of the sampling distribution, meaning the typical gap between a sample's mean and the true mean. It is estimated from the sample as `s.e. = s.d. ÷ √n`, where n is the sample size |

- *Example, central limit theorem:* income is lopsided. Most students earn little and a few earn a lot, so the incomes themselves do not form a bell curve. But the average income of many different samples of 100 students will still pile up in a bell shape around the true average.
- *Example, unbiased estimator:* bathroom scales that read 1 kg too heavy on one day and 1 kg too light on the next are unbiased, because they average out to the truth. Scales that are always 2 kg too heavy are biased.
- *Example, standard error:* with an s.d. of 10 and 100 people, the s.e. is 10 ÷ 10 = 1. With 1,000 people it is 10 ÷ 31.6 = 0.32. A bigger sample gives a mean that sits closer to the truth.

### 5.2.3 Confidence levels and confidence intervals

- The arithmetic used above described **individuals** in a sample. Applied to **sample means**, it describes the **population**.
- A **confidence interval** is a range of values around your sample result. You state how sure you are, the **confidence level** such as 95%, that the true population value lies inside it.
    - *Example:* an election poll reports 40% support "plus or minus 3 points". The range from 37% to 43% is the confidence interval, and "95% sure" would be the confidence level.
- *Example from the book:* a random sample of 1,000 people has a mean age of 45 years with an s.d. of 10.

| Step | What you are doing | Working | Result |
| --- | --- | --- | --- |
| 1. Find the standard error | Work out how far a sample mean typically strays from the truth | 10 ÷ √1,000 | 0.316 |
| 2. Multiply by 1.96 | Take the range that covers 95% of possible sample means | 1.96 × 0.316 | 0.62 |
| 3. Add and subtract this from the sample mean | Build the range around your own result | 45 ± 0.62 | 44.4 to 45.6 years |

- We can be **95% confident** that the true mean age of the population lies between 44.4 and 45.6 years. In plain words, if the study were repeated 100 times, about 95 of the ranges would contain the true mean. Only about 5 samples in 100 of this size would give a mean outside that range.
- The same logic applies to proportions, differences between means and regression coefficients.

##### NOTE:

*The logic holds only if three conditions are met. The sample is **properly drawn** *(randomly, and without non-response bias)*, it is **large enough** *(more than about 100)*, and the characteristic is **validly measured** *(the questions really measure what they claim to)*. When they are, definite statements can be made about a population of tens of millions from a sample of 1,000.*

### 5.2.4 Factors affecting the precision of estimates

- **Precision** is the width of the confidence interval. A narrower interval means a more precise estimate. "Plus or minus 1 point" is more precise than "plus or minus 10 points".

| Factor | Effect on precision |
| --- | --- |
| **Variance** in the population *(how spread out people are)* | The more people differ on the characteristic, the **less precise** the estimate. Sleep hours that range from 4 to 11 are harder to pin down than hours that range from 6.5 to 7.5 |
| **Sample size** | The larger the sample, the **more precise** the estimate, but with **diminishing returns** |
| **How the sample is drawn** | Clustering and stratification (see 5.4) change the reliability of estimates |

- *Example from the book:* raising the sample from 500 to 1,000 cuts the standard error by 29%. Raising it from 1,000 to 1,500 cuts it by only 18%. This is why many opinion polls use about 1,000 people.

* * *

# 5.3 NON-RESPONSE (when those who answer differ from those who do not)

- The **response rate** is the number of completed interviews divided by the number of people selected. The **non-response rate** is the share who did not take part.
    - *Example from the book:* 1,000 households are selected and 650 interviews are completed. The response rate is 65% and the non-response rate is 35%. Addresses that turn out to be ineligible, such as shops, are left out of the calculation.

| Type | In plain words | Example |
| --- | --- | --- |
| **Unit non-response** | A selected person gives no information at all | Nobody at home, or a refusal to take part |
| **Item non-response** | A person takes part, but skips some questions | Deliberately, on sensitive topics such as income or drug use, or by accident through haste or poor questionnaire design |

- **Two consequences:**
    - **Less precision**, because fewer answers means a smaller sample. This is easily fixed by selecting a **larger sample** to begin with.
    - **Non-response bias**, meaning estimates that are systematically wrong. This is the serious problem.

##### NOTE / WHEN NON-RESPONSE CAUSES BIAS:

*Bias arises **only if the people who do not respond differ from those who do, on the variable being measured**. If rich people are less likely to answer, the estimated mean income will be **too low**. If respondents and non-respondents have the same average income, the estimate is unbiased, even with a very low response rate. Bias therefore belongs to **particular variables**, not to the survey as a whole.*

* *Example:* a canteen survey is answered mainly by students who are unhappy with the food. The survey will suggest that satisfaction is lower than it really is. A separate question about how far students travel may be perfectly unbiased, because unhappy students live at the same distance as everyone else.

- **Response rates have been falling for 20 to 30 years.** Rates of 70–80% were once common and are now hard to achieve. The causes are not fully understood, but social change and the growing number of survey requests are thought to matter.
- **Remedies:** better interviewer training, better timing of calls, better survey design, and **non-response weighting**.
    - *Example of non-response weighting:* only 10% of the answers come from first-year students, although they are a quarter of the university. In the analysis, each first-year answer is counted 2.5 times, so that first-years make up a quarter of the result again.

* * *

# 5.4 SAMPLING STRATEGIES (how to choose who takes part)

- **First define the population** precisely, because it is the group your conclusions will apply to. *Example from the book:* to study whether youth unemployment affects wellbeing, the population is employed and unemployed young people.
    - *Example:* "students" is not precise enough. All 20,000, including part-time and distance students? Or only full-time students living on campus?
- **Then obtain a sampling frame**, a **list of every member of the population** from which you pick the sample.
    - *Example:* the university's student register. Its weakness: it may still list students who have quietly dropped out.

| Sampling frame | In plain words | Limitation |
| --- | --- | --- |
| **Electoral Register** | The list of people eligible to vote | Incomplete, and people can now ask to be removed from the public version, so it is rarely used |
| **Postcode Address File (PAF)** | The list of all UK postal addresses, kept on computer, nearly 100% coverage, regularly updated | Lists addresses, not people. A household is contacted and one member chosen at random. About 13% of addresses are businesses and other non-domestic places |

### 5.4.1 Simple and systematic random samples

- A **simple random sample (SRS)** gives every member of the population an **equal chance** of being picked. This is known as **epsem**, the Equal Probability of SElection Method. It is rarely used for national samples, but it is the **yardstick** *(the standard that other methods are compared with)*.
    - *Example:* write all 20,000 student numbers on slips, put them in a drum, and draw 1,000.
- **How to draw one:** number every member from 1 to N, then pick random numbers until the sample is full. No number is picked twice, which is called **sampling without replacement**. The slip is not put back in the drum.
- By hand this is slow. **Systematic random sampling** is quicker and usually treated as equivalent:
    1. Number the list from first to last.
    2. Divide the population size N by the sample size n. The result is the **sampling interval**.
    3. Pick a random starting number, the **seed**, and then take every interval-th member.

- *Example from the book:* 1,600 names are on the list and 200 are needed, so the interval is 1,600 ÷ 200 = 8. A seed of 5 selects the 5th person, then the 13th (5 + 8), then the 21st (13 + 8), and so on.
- Strictly this is not epsem, because once the 5th person is chosen the 4th and 6th can never be. In practice it is treated as equivalent to an SRS.
- An SRS is impractical for a population spread across a whole country, because interviewers would have to travel everywhere. Any design that departs from equal probability is a **complex sample design**.

### 5.4.2 Complex sample designs

| Technique | In plain words | Effect on the estimates |
| --- | --- | --- |
| **Clustering** | Pick whole groups instead of scattered individuals, so that participants are near one another | Cheaper to run, but **larger standard errors** *(less certain estimates)* for a fixed sample size, because people in the same group are more similar to each other than strangers are |
| **Stratification** | Split the list into sub-groups *(strata)* based on variables related to what is being measured, then sample at random within each | **Less sampling error**, provided the strata really are related to the survey variables |

- *Example, clustering:* instead of picking 1,000 students scattered across the whole university, pick 20 lectures at random and survey all 50 students in each. You visit 20 rooms instead of chasing 1,000 individuals. But students in the same lecture share a course, an age group and often a hall of residence, so they answer more alike. Fifty similar answers give less new information than fifty scattered ones.
- *Example, stratification:* split the list into first-years, second-years and third-years, then pick at random from each. This guarantees that no year is missed or overloaded by pure chance. It helps because year of study is related to sleep hours, the thing you are measuring.
- Stratification can be **proportionate**, with each sub-group's share of the sample matching its share of the population, or **disproportionate**.
    - *Example:* first-years are a quarter of the university. Proportionate: a quarter of the sample is first-year. Disproportionate: you take half the sample from the first-years, so that there are enough of them to report separately.
- *Example from the book:* a survey of Great Britain deliberately **over-samples Wales**, so that enough Welsh people take part for Wales to be reported separately.
- **Weighting** means counting some responses more than others when the results are added up. It corrects for unequal chances of selection and for non-response. Under-represented groups are given **more** weight and over-represented groups **less**.
    - *Example:* in the disproportionate sample, first-years were half the sample but only a quarter of the population. For a university-wide figure, each first-year answer is counted as half an answer, so that first-years are a quarter of the result again. In the book's example, Welsh responses are weighted back down for national figures.
- The price of weighting is **some loss of precision** when the weights vary a lot.

### 5.4.3 Complex designs and variance estimation

- Clustering, stratification and weighting all change the standard errors, usually making them larger.
- The **design effect (deff)** measures how much less precise a complex design is than a simple random sample of the same size. It is the ratio of the real variance under the design used to the variance an SRS would have given: `deff = 1 + ρ(n − 1)`.
- **ρ (rho)** is the **intra-class correlation**: how similar the members of one cluster are to each other. A rho of 0.10 means that two people from the same cluster are 10% more likely to share a value than two people picked from the whole population.
- **n** is the **cluster size**. The design effect grows as clusters get bigger and as rho rises.
- The **design factor (deft)** is the square root of deff. It shows how much the standard errors are inflated. A deft of 2 means standard errors **twice** as large as an SRS would give.
- The **effective sample size (neff)** is the size of the SRS that would give the same precision. It equals n ÷ deff.

* *Example with numbers:* the 1,000 students come from 20 lectures of 50. Students in the same lecture are a little alike: say rho = 0.10. Then deff = 1 + 0.10 × (50 − 1) = 5.9. Your sample of 1,000 is only as precise as a simple random sample of 1,000 ÷ 5.9, which is about 170 students. The deft is the square root of 5.9, which is about 2.4, so your standard errors are about two and a half times wider.

##### NOTE / A PRACTICAL WARNING:

*Correct standard errors for complex designs need special procedures, such as Taylor Series approximation and Balanced Repeated Replication. Many popular statistics packages do not apply these by default. They report standard errors **as if the sample were a simple random one**, and these are biased whenever there is clustering, stratification or weighting. In the example above, such a package would report a variance almost six times too small.*

### 5.4.4 Quota sampling

- **Quota sampling** sets **targets** for how many people of each type to include, so that the sample resembles the population. It is **not** random: the researcher simply finds people who fit each target until it is filled.
- *Example from the book:* a population is 50% female, and 16% of males and 14% of females are left-handed. For a sample of 100, the quotas are:

| | Left-handed | Right-handed |
| --- | --- | --- |
| **Males (50)** | 8 | 42 |
| **Females (50)** | 7 | 43 |

- The researcher approaches people until each quota is full. Once seven left-handed women have taken part, any more are turned away.

| Advantage | Disadvantage |
| --- | --- |
| Fast and cheap, and no list of the population is needed | **Selection bias** on any characteristic that has no quota. People who are nowhere near the researcher can never be picked, and the researcher may avoid anyone who looks uncooperative. Quotas with many conditions are very hard to fill |

* *Example:* an interviewer outside the library is told to find 50 men and 50 women. The sample matches the population on sex, but it contains only people who use the library at midday, and only those who looked friendly.

* * *

# 5.5 SURVEY MODE (how the questionnaire is administered)

- **Survey mode** is the way the questionnaire is completed and how involved the interviewer is. The main division is between **interviewer-administered** *(someone asks the questions)* and **self-completion** *(people fill it in alone)* surveys.

| Mode | In plain words | Strengths | Weaknesses |
| --- | --- | --- | --- |
| **CAPI**: computer assisted personal interviewing | An interviewer meets the person face to face and types answers into a laptop | The **gold standard**: highest response rates and best data | Highest cost |
| **CATI**: computer assisted telephone interviewing | An interviewer phones from a central office and types answers into a computer | Reasonably high response rates, lower cost, faster results | Lower response rates and shorter interviews than CAPI. Harder as more people screen calls or own only a mobile phone |
| **Postal** (self-completion) | A paper questionnaire is posted, and the person returns it by post | Much cheaper | Lower response rates and lower data quality without an interviewer |
| **Internet** (self-completion) | An online questionnaire | Huge pool of respondents, very fast, very cheap, can use multimedia | **Coverage bias**: people without internet differ from those with it. There is no sampling frame of users, so a probability sample is hard to obtain |

- Most interviewer-administered surveys now use computers, which makes fieldwork more efficient and reduces data-entry errors.
- **Online panels** are people recruited from many sources and paid to take part. They allow quota samples that match the population on many characteristics, yet studies show they still have **substantial biases**.
- **Coverage bias** means that some of the population has no chance of being in the sample, and those left out are different from the rest.
    - *Example:* the sleep survey is advertised only by email. Students who rarely check email are under-represented, and they may be exactly the ones with the busiest lives.

* * *

# 5.6 SMALL SAMPLE ISSUES (what small studies can still show)

- Large samples are preferable. They give **smaller standard errors** and more **statistical power**, so results are clearer and more convincing. **Statistical power** is the chance a study has of spotting an effect that really exists.
- Large samples are often impossible. *Example from the book:* patients with a rare disorder, or offenders with a particular criminal history, are simply few in number. Such research is **not a waste of time**. It can give valuable insights, and single cases can be especially useful when studied in depth (Chapter 4).

##### NOTE:

*A small sample can give an unclear, non-significant result. You then cannot tell whether there is **really no effect** or whether the sample was **too small to detect it**. Nor can you argue the opposite, that an effect found with a small sample must be impressive because of it.*

* *Example:* you compare the sleep of 8 student athletes with that of 8 other students. The difference is small and unclear. With 80 in each group, the same difference might show clearly, or vanish.

**If you know your sample will be small:**

- Do not lean too heavily on statistical tests. Treat the study as **exploratory** *(a first look, not a final answer)*.
- Report **effect sizes** *(how large the differences or correlations are, for example "athletes sleep 40 minutes longer")*, which matter in their own right.
- See the study as one contribution that a later **meta-analysis** *(a method that combines the results of many studies into one large analysis)* can pool with similar ones, giving a much larger effective sample.
- Treat it as a kind of **pilot**, whose promising results can attract funding for a larger study.

* * *

# CONCLUSION (5.7)

* More psychologists are running large surveys, and surveys are cheaper than ever. Their value still depends on **good design** and on attention to the issues in this chapter.

# 5.8 DISCUSSION QUESTIONS

1. Samples are said to matter only because they represent a population. Might we ever be interested in a sample in its own right?
2. A survey has a response rate of 30%. Does this mean its estimates are biased?
3. Will most surveys be done on the internet in future? What are the main barriers?
