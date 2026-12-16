# RM4 - QUASI-EXPERIMENTAL DESIGNS
### Learning Objectives

* Place pre-experiments and quasi-experiments between correlational studies and true experiments.
* Spot the threats to internal validity in a pre-experiment.
* Describe the three classic quasi-experimental designs, and the main problem with each.
* Explain regression towards the mean, and why it matters when groups are chosen for extreme scores.
* Know three ways of adapting the basic designs.

* * *

# 4.1 INTRODUCTION (where these designs fit)

*A running example used throughout these notes:* a company wants to know whether standing desks reduce employees' back pain.

- In a **true experiment** (Chapter 3) the researcher controls the independent variables and **allocates participants to conditions at random**. This is the clearest way to test cause and effect.
    - *Example:* the names of 100 employees go into a lottery. The 50 drawn get standing desks and the other 50 keep their old desks.
- **Correlational and observational studies** can show only that two variables are related, not which causes which. They are often the best available in real-world settings, so their results must be interpreted with care.
    - *Example:* employees who already use standing desks report less back pain. Standing may prevent the pain, or people without pain may simply be more willing to stand.
- Two kinds of study sit in between:

| Study type | In plain words | Example |
| --- | --- | --- |
| **Pre-experiment** | A quick, simple study to get an **initial feel** for a situation, before a more rigorous one. It has no proper comparison group | The company gives standing desks to 20 volunteers. A month later they report less back pain |
| **Quasi-experiment** | A test of a treatment when participants **cannot be allocated at random**, done as carefully as if they could | One branch of the company gets standing desks and another does not. Back pain is compared before and after |

* * *

# 4.2 PRE-EXPERIMENTS (a first look before a proper study)

##### TAKEAWAYS:

- **Internal validity** is the certainty that the **treatment really caused** the observed change. **External validity** is how far the findings **generalise** to other people and other settings.

* *Example:* 20 volunteers get standing desks and report less back pain a month later. Internal validity asks whether the desks caused the improvement. External validity asks whether desks would also help employees who did not volunteer.

* *Example from the book:* a rapid-reading course. Staff read a report and answered questions on it, took the training, then read the **same** report and answered the **same** questions. Reading speed quadrupled, and the trainer declared the course a success. Three things could explain the improvement:

| Threat | In plain words | What went wrong in the course |
| --- | --- | --- |
| **Testing effects** | People do better because they have done the test before | The same text and questions were used, only about seven hours apart. People may have **remembered the content**. Familiarity also reduces anxiety. Both raise post-test scores |
| **Maturational effects** | People change naturally over time, whether or not they get the treatment | Simply spending a day concentrating on reading speed might improve it. Nobody spent the day thinking about reading **without** also having the training |
| **Sample selection bias** | The people in the study are not typical, because of how they were chosen | Everyone had **volunteered** and was keen to improve. Motivation alone could raise the scores, and the course might work less well for the less committed |

- All three weaken **internal validity**. The third also weakens **external validity**.
- This says nothing about whether the course was any good. It says the **study** could not tell.
- The same three apply to the desks. The volunteers fill in the same pain questionnaire twice *(testing effects)*, their backs may simply heal over the month *(maturation)*, and they are the employees who care most about their health *(selection bias)*.

**Another common pre-experiment** compares one organisation that adopted an intervention with another that did not.

* *Example from the book:* children's computing exam results are compared in schools that use **peer teaching** *(pupils teaching each other)* and in schools that use traditional teaching. Children cannot be allocated to schools at random, so this is not a true experiment. Two problems follow:

- The schools may not be **comparable**. Schools that adopt peer teaching may have more able or better-off pupils, with better computers at home.
- A **history effect**: something else happens to one school but not the other, such as a cut in computer maintenance funds. More generally, a **history effect** is any outside event that changes one group's results during the study.

- Pre-experiments are too weak to appear in academic journals. Their value is that they **show which problems** a proper study must solve.

* * *

# 4.3 QUASI-EXPERIMENTS (a serious test without random allocation)

- Many important questions **cannot** be answered by true experiments. Allocation is often **impossible in practice**, or **unethical**, for example when it would mean withholding a treatment from people who need it.
    - *Example:* a company cannot move employees between branches by lottery just for a study.
- Quasi-experiments are **not automatically inferior** to true experiments:
    - They are often the **next step** after laboratory research, which has to be tested in real settings to see whether it is actually useful.
    - Their practical importance, or **substantive significance**, can only be judged this way. **Substantive significance** means that the finding makes a real difference in everyday life, not only in the laboratory.
- *Example from the book:* a laboratory may show that peer teaching raises computer test scores. The real question is whether it is good for children in ordinary schools.
- **Three classic designs** try to overcome the threats to internal validity (Cook & Campbell, 1979). Many variations exist.

| Design | Groups | Measurements | With the standing desks |
| --- | --- | --- | --- |
| **Non-equivalent control group (NECG)** | Two, not allocated at random | Before and after | Two branches, one with desks. Back pain measured once before and once after |
| **Time series** | One | Three or more | One branch. Back pain measured every month for a year, with the desks introduced halfway |
| **Time series with non-equivalent control group (TSNECG)** | Two, not allocated at random | Many | Both branches, measured every month |

* * *

# 4.4 NON-EQUIVALENT CONTROL GROUP DESIGNS (a control group you did not assign)

- A **non-equivalent control group (NECG) design** has a treatment group and a control group that were **not allocated at random**, which is why they are 'non-equivalent'. Both take a **pre-test** *(a measurement before the treatment)* and a **post-test** *(a measurement after it)*. The pre-test shows how similar the groups were before the treatment.
- To judge the result, look for an **interaction** between group *(treatment vs control)* and time *(pre-test vs post-test)*. In plain words: **did the two groups change by different amounts?** The usual way to check is to plot both groups on a line graph and compare the **slopes** *(how steeply the lines rise or fall)*.

| Pattern on the graph | In plain words | Meaning |
| --- | --- | --- |
| **Different slopes**, with the treatment group improving more | The treatment line falls or rises further than the control line | The treatment probably had an effect |
| **Parallel lines**, both groups changing by about the same amount | Both lines are equally steep | Usually no treatment effect |

* *Example:* back pain is scored from 0 to 10. Branch A (desks) goes from 6 to 3. Branch B (no desks) goes from 6 to 5. Both improved, but A improved by 3 points and B by only 1. The extra 2 points are probably due to the desks.

* *Example from the book:* in a study of a teaching method, both groups improve. The control group improves because its pupils are still being taught and still maturing. The treatment has worked only if the treatment group improves by **more** than that.

- Other patterns are possible. The control group may start higher, the groups may start level, or the treatment may simply let the treatment group **catch up**.

### 4.4.1 Problems with NECG designs

| Problem | In plain words | Everyday example | Example from the book |
| --- | --- | --- | --- |
| **Sample selection bias** | The groups were different **before** the treatment, because of who chose it or was chosen for it | The employees who ask for standing desks are the ones whose backs hurt most, or the ones who care most about their health | People who seek out a new therapy are often highly motivated and fed up with standard treatment. Therapists may also pick the patients most likely to benefit |
| **Selection–maturation interaction** | One group would have **improved faster anyway**, because it started out more able or more advanced | The branch with desks has younger employees, whose backs recover faster whatever you do | More able children learn computing faster. If the treatment group has more of them, its faster progress has nothing to do with the treatment |
| **Regression towards the mean** | People chosen because they score extremely high or low will probably score closer to average next time, with no treatment at all | You give desks only to the employees with the worst back-pain scores. A month later many of them score better, because several had been measured on their worst days | A treatment given to the children with the **poorest** computing skills will appear to work, because very low scorers usually improve anyway |
| **Contamination effects** | The two groups **influence each other**, so the control group gets part of the treatment | Employees in the no-desk branch borrow their colleagues' desks, or start standing at their own desks | Parents at a control school hear about the peer teaching and set up their own after-school club. The control pupils now receive the treatment too |
| **History effects** | An outside event affects **one group only**, between the pre-test and the post-test | The no-desk branch moves to a building with better chairs during the study | A campaign to persuade commuters to use city trains coincides with roadworks that make driving almost impossible. People take the train because of the roadworks |

- Any of the five can **exaggerate** the gap between the groups or **hide** it.
- **Guards against these problems:**
    - Keep control over, or at least **full knowledge of, how the samples are selected**. People whose work is being evaluated have an interest in the result.
    - Measure at the pre-test anything that could produce different rates of maturation, such as IQ. This adds to the demands on participants.
        - *Example:* record the age of every employee as well as their pain score. You can then check whether the branch with desks was simply younger.
    - For regression, draw the **control group from the same pool of extreme scorers**, where that is ethical.
        - *Example:* if the desks go to the 20 employees with the worst pain, the comparison group should also come from the employees with bad pain, not from the pain-free ones. Both groups would then drift towards the average in the same way.

##### NOTE / WHY REGRESSION TOWARDS THE MEAN HAPPENS:

*Every test score contains **error**. Suppose you do worse in an exam than your real ability deserves, because you were distracted, hungover and unlucky with the topics. Those misfortunes are unlikely to strike together again, so your next mark will probably be closer to your true ability. The reverse holds after a lucky exam. In the middle of the score range, good and bad luck cancel out on average. At the extremes, a very high or very low score is likely to contain a large amount of luck, and a second large dose in the same direction is unlikely. The less **reliable** the measure *(the less consistent it is from one occasion to the next)*, the more error it contains and the stronger the effect.*

* *Example:* a footballer who usually scores 20 goals a season hits 35 in one exceptional year. The next year is usually closer to 20, even if the club changes nothing.

* * *

# 4.5 TIME SERIES DESIGNS (one group, measured again and again)

- A **time series design** measures a **single group** on **three or more occasions**, with the treatment introduced part-way through. It is often called an **interrupted time series**, because the treatment interrupts an otherwise continuous run of observations.
- **What to look for:** the **only substantial change** in scores comes **at the intervention**.

* *Example:* one branch records its average back-pain score every month for a year. Standing desks arrive after month six. If the line is flat for six months and then drops sharply, the desks are the likely cause. If it was already drifting down before month six, the desks may have done nothing.

| Threat | Why the time series holds up against it |
| --- | --- |
| **History** | A one-off event is unlikely to coincide with the treatment, or to have a lasting effect. It shows up as a single odd point, not as a lasting change |
| **Maturation** | Normal development shows up as a **gradual trend**, not as a sudden change at the intervention |
| **A false effect** | Small differences before and after the treatment will not persist if the treatment truly does nothing |

- **Use many observations.** Three points are too few to show a trend. Take as many as is realistic, but watch for **fatigue, boredom and irritation** in participants.

### 4.5.1 Problems with time series designs

| Problem | In plain words | Everyday example | Example from the book |
| --- | --- | --- | --- |
| **Testing effects** | People improve because they are **getting used to being tested**, not because of the treatment. Familiarity lowers anxiety and practice speeds up answering. This is not maturation | By the eighth monthly survey, everyone knows the questions and answers faster and more calmly, so scores creep upwards | A small treatment effect can be **swamped** by testing effects. A large one will still show |
| **Instrumentation effects** | The **way of measuring changes** over time, so later scores cannot be compared with earlier ones | The company switches to a new online form halfway through the year. The new form leads people to report more aches than the old paper form did | Reported crime rises because more crimes are reported and recorded, not because more happen. Observers get bored and start reinterpreting their coding schedule |
| **Participant mortality** | Participants are **lost** over time | Several employees leave the branch during the year. The ones who go are those who found the monthly survey a nuisance | A recycling campaign is judged by repeated measures of how much people recycle. By the time the adverts start, only the environmentally committed are still taking part, and they recycle more anyway |

- Loss of participants would matter less if it were **random**. It becomes dangerous when people leave for reasons **related to the study**. Those who remain are a **biased sample** *(a group that no longer represents the whole)*, likely to make the treatment look effective.
- Comparing only the survivors' before-and-after scores is possible but unsatisfactory, because a campaign is meant to change the people who left. So **make every effort to keep the sample**.

* * *

# 4.6 TIME SERIES WITH NON-EQUIVALENT CONTROL GROUP DESIGNS (the two designs combined)

- The **time series with non-equivalent control group (TSNECG) design**, also called the **multiple time-series design**, combines the other two. A treatment group and a non-equivalent control group are **both** measured at many points in time.
- **Key advantage:** it shows that the treatment group differs from a control group, **and** that the difference appears only **after** the treatment starts. This rules out many of the threats above.
- *Example:* both branches fill in the monthly survey all year. Only the branch with desks drops sharply at month six. Anything shared by both branches, such as testing effects or better chairs, would have shown up in both lines.
- *Example from the book:* the control group's scores drift slowly upwards, perhaps through testing, instrumentation or maturation effects. If the treatment group's scores jump well above them after the intervention, the effect is probably real.

### 4.6.1 Problems with TSNECG designs

- **Cost.** The design needs more time, money and participants. This matters less with **archival data** *(records that already exist, such as sales figures)* than with data collected for the study.
- **Unequal dropout** *(differential mortality)*. If people who lose interest leave one group rather than the other, the gap between the groups is either exaggerated or squeezed.
- **The control group finds out.** Over a long study the two groups may talk. Controls may then seek the treatment for themselves, or **withdraw** on learning that they may never receive it.
- **Control group feelings.** Controls who feel deliberately disadvantaged may **stop trying**. Others **try harder** to make up for missing the treatment. This is **compensatory rivalry**, and it hides real treatment effects.
    - *Example:* the no-desk branch hears about the desks. Some employees there lose interest and stop filling in the survey. Others do extra back exercises to prove they do not need desks, so their pain improves too.
- **Weak effects** are still hard to detect, especially when scores vary a lot from one observation to the next. Detection is easiest with a **stable baseline** *(a steady, flat level of scores before the intervention)* in both groups, and may need large samples for enough **statistical power** *(the chance a study has of spotting an effect that really exists)*.

### Box 4.1 Single-case designs (the A-B-A design)

- A meaningful experiment can be run on **one person**. The best known is the **A-B-A design**, which works like a time series. It is used mostly in clinical settings, to test whether a treatment suits one particular patient. Common conditions are instead tested with randomised controlled trials (Chapter 3). A **randomised controlled trial** is a true experiment on a treatment, with people assigned by lottery to treatment or no treatment.
- The target behaviour is measured continuously through three phases:
    - **A (baseline):** record how often the behaviour occurs naturally, before any treatment.
    - **B (treatment):** introduce the treatment.
    - **A again:** **remove** the treatment. If the behaviour returns towards its baseline level, the treatment was probably responsible.

* *Example:* a child has frequent tantrums. Phase A: count the tantrums each week for a month. Phase B: introduce a reward chart, and tantrums fall. Phase A again: remove the chart. If tantrums rise again, the chart was probably working.

- **Limitation:** improvement may come from **natural recovery** rather than the treatment. This is hardest to judge when the improvement is small.
- **Fix: add a control variable.** This is a second behaviour that should recover naturally just as much, but that the treatment should **not** affect. If the two curves run **parallel**, the change is recovery, not treatment.
    - *Example:* the target behaviour is "returns to work after an injury". The control behaviour is "sleep quality", which should also improve naturally with recovery but is not aimed at by the back-strengthening exercises. If both improve together, recovery alone may explain both.
- **Ethical problem:** A-B-A takes away a treatment that may be helping. The **A-B-A-B** design ends with a treatment phase instead.

* * *

# 4.7 MODIFICATIONS TO THE BASIC DESIGNS (ways to make them stronger)

| Modification | In plain words | Example from the book |
| --- | --- | --- |
| **More groups** | Different **amounts** of the treatment, or different **combinations**, instead of only a treatment group and a control group | Peer teaching for two or four periods a week, compared with traditional teaching for two or four periods. This shows whether more peer teaching is worth the extra time |
| **Separate pre- and post-test samples** | **Different people** take the pre-test and the post-test, so nobody is tested twice. This only works with a large pool of people, chosen close to randomly | Being asked how much they recycle can make people decide to recycle more. This is the **Hawthorne effect**, named after the Illinois electricity plant where it was first described (Roethlisberger and Dickson, 1939). Separate samples avoid it |
| **Treatment withdrawal** | Introduce the treatment, later **remove** it, and watch for the scores to change back. It suits treatments whose effect is expected to last only **while the treatment continues** | Speed cameras. Speeds are recorded before the cameras go up, while they are in place, and after they are removed. If speeds climb again, the cameras were working |

- The **Hawthorne effect** means that people change their behaviour simply because they know someone is studying them.
- *Example:* with the standing desks, a "more groups" design would compare full-time standing, part-time standing and sitting. A "separate samples" design would survey one group of employees before the desks arrive and a different group afterwards. A "treatment withdrawal" design would remove the desks after six months and see whether back pain returns.

* * *

# CONCLUSION (4.8)

* Giving up experimental control in order to study the real world **always brings difficulties**, so quasi-experiments do not always give unambiguous answers.
* Their value is that they **flag up the likely threats to validity**. Once you know where the problems lie, you can deal with them and estimate their likely impact.
* Done with care, quasi-experiments can be the **most powerful available** way of testing important hypotheses.
