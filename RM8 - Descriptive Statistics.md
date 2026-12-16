# RM8 - DESCRIPTIVE STATISTICS: GRAPHICAL AND NUMERICAL METHODS
### Learning Objectives

* Say what descriptive statistics are for, and why you should start with them.
* Enter data correctly and check it for errors.
* Choose the right graph for one variable: histogram, stem-and-leaf diagram, boxplot or bar chart.
* Work out and interpret the mean, median, mode, standard deviation, quartiles and skew.
* Choose the right graph for two variables, and calculate proportions, odds and an odds ratio.

* * *

# 8.1 INTRODUCTION (what descriptive statistics are for)

- **Descriptive statistics** organise and summarise a data set with a few key numbers and graphs. They describe **the sample**.
- **Inferential statistics** (Chapter 9) take that information and draw conclusions about the **population** it came from.
- **Exploratory data analysis (EDA)** is the first search for patterns in the data (Tukey, 1977).
- Always begin with descriptive statistics, before any inferential test, because it lets you:
    - get a feel for the data;
    - spot data entry mistakes, which can hide important results later;
    - see patterns that guide the later analysis;
    - check the **assumptions** that inferential tests make about the data, for example that there are no extremely large or small values.
- The authors' view: begin with **graphs**, and use numbers to back them up.

* * *

# 8.2 ENTERING DATA (getting the data into the computer)

- Programs can be free (R), need a licence (SAS, SPSS), or already be on your computer (Excel). Choose the one that the people around you use. Once you have learned one, the others are easier.
- **The data table** is a rectangular grid, called a **matrix**: variable names across the top, and **one row for each participant**.

| Rule | In plain words | Example |
| --- | --- | --- |
| **Variable names** | Keep them short, but meaningful | `ageyrs` is fine. `variable3` is not |
| **Identifier** | Always have a column that names each person, and write the same number on their paper questionnaire | `partno`. Some procedures re-order the rows, so you need to know who is who |
| **Dummy codes for binary variables** | A **binary variable** has only two values. Code it 1 if the person has the characteristic and 0 if not. Do not type words, because the computer treats 'male', 'mail' and 'man' as three different things | A variable called `female`: 1 = female, 0 = male |
| **Numbered categories** | If there are more than two options, assign a number to each option on paper first | Favourite film: Bobby = 1, Freaky Friday = 2, Herbie = 3 |
| **Missing answers** | Give them an impossible value, such as −99, and tell the program that it means missing. Or write NA. Never leave the cell empty | Someone answered "Who is Lindsay Lohan?" to the film question |
| **Codebook** | A short document explaining each variable and how it was coded | Needed months later, when you have forgotten what 3 meant |

- **Why 0 and 1 rather than 1 and 2:**
    - Errors are easier to spot. A 3 is obviously wrong. With 1 and 2, a slip of the finger may simply produce the other valid value.
    - Some procedures, such as regression (Chapter 11), are easier to interpret with 0 and 1.
- **Entering the data:**
    - Do it directly in the program you will use, not in Word or Excel first.
    - Do not rush, do not work for more than about 40 minutes without a break, do not listen to music, and do not enter data in pairs. The authors find that pairs make more errors and are not twice as fast.
    - Get comfortable, remove distractions, and use the number pad if you can.
    - Data entry is about **accuracy, not speed**. The best way to deal with errors is to avoid making them.

##### NOTE / CHECKING FOR ROGUE DATA:

*Rogue data are values that are wrong or impossible. To catch them: do not think while you type. Enter what the participant wrote, and let the computer work out right and wrong later. Use codes that expose errors. Enter some of the data twice and compare the two files, because any difference means that at least one is wrong. Make a frequency table for every variable, and look for invalid or unlikely values, or for combinations that cannot go together.*

- *Example from the book:* a football team roster lists one player at 1,195 lbs. That was a typing error: he weighed 195 lbs. It lists a 6 ft 9 in lineman at 145 lbs, where 245 lbs was meant.
- *Example from the book:* "0 years of education" and "doctor" as an occupation should never belong to the same person.
* *Example:* a student is recorded as 20 hours on social media. Check whether the questionnaire really said 20, or the 2 and the 0 belong to different answer boxes.

* * *

# 8.3 GRAPHING DATA FOR SINGLE VARIABLES (one variable at a time)

*A running example used in this section:* ten students say how many hours they spent on social media yesterday: 1, 2, 2, 3, 3, 4, 4, 5, 6, 20.

### 8.3.1 Histograms

- A **histogram** shows the **distribution** of one variable, meaning how its values are spread out. The variable goes along the horizontal axis, divided into **bins**. The height of each column is the **frequency**: how many people fall in that bin. The variable must be roughly **continuous**, meaning measured in numbers rather than categories.
- **Bins are the critical idea.** A bin is one slice of the horizontal axis, such as all weights from 200 to 210 lbs.

| Type | In plain words | Example |
| --- | --- | --- |
| **Dot histogram** | One dot for each person, stacked in columns | Works like the game Connect Four |
| **Stem-and-leaf diagram** | Like a dot histogram, but each dot shows the last digit of the real value, so no information is lost | A stem of 2 with leaves 3 and 5 means two people scored 23 and 25 |
| **Generic histogram** | Bars instead of dots | The usual histogram |

* *Example:* with bins one hour wide, the social media hours give: 1 hour, one student; 2 hours, two students; 3 hours, two; 4 hours, two; 5 hours, one; 6 hours, one; 20 hours, one. Most students cluster between 1 and 6 hours, and one sits far away.

- **Choosing the bin width matters.** Too narrow shows too much detail. Too wide hides real patterns.
    - *Example from the book:* football players' weights in bins of 10 lbs show a bump in the 240s with gaps either side. That is probably a fluke of one team. Bins of 50 lbs hide the fact that there are two groups, lighter players and heavy linemen. Bins of 25 lbs show the two groups clearly.
- Statistics programs suggest a bin width, but treat this only as a suggestion. Try several and keep the one that shows **real patterns** without random bumps. Label both axes clearly.

##### NOTE / RULES FOR SUGGESTING A BIN WIDTH (BOX 8.1):

*Statisticians have formulas for a sensible bin width, and programs use them as defaults. **Sturges' rule**, from the 1920s, divides the range of the data by the logarithm of the sample size. For the footballers it gives about 21 lbs. **Scott's rule** uses 3.49 times the standard deviation, divided by the cube root of the sample size. This gives about 30 lbs. The **Freedman–Diaconis rule** uses 2 times the interquartile range, again divided by the cube root of the sample size. This gives about 31 lbs. Researchers tend to prefer the last two. The program then rounds the answer to a tidy number. For assignments, the default is rarely the best choice.*

- A so-called 'true histogram' rescales the vertical axis, so that each bar's height is the **proportion** of people in that bin and the total area is 1.

### 8.3.2 Numerical statistics associated with histograms

| Statistic | In plain words | With the social media hours |
| --- | --- | --- |
| **Mean** | Add up all the values and divide by the number of people. It marks the centre of the data | 1 + 2 + 2 + 3 + 3 + 4 + 4 + 5 + 6 + 20 = 50. Then 50 ÷ 10 = **5 hours** |
| **Variance** | The average of the squared distances from the mean. Its units are squared, so it is hard to picture | 270 ÷ 9 = **30** |
| **Standard deviation (s.d.)** | The square root of the variance. Roughly, how far people are from the mean on average. It measures **spread** | The square root of 30 is **about 5.5 hours** |
| **Skewness** | Whether the distribution is lopsided | One very high value, 20, pulls the tail to the right. This is **positive skew** |

- *Example of the standard deviation:* each person's distance from the mean of 5 is squared: 16, 9, 9, 4, 4, 1, 1, 0, 1, 225. These add up to 270. Dividing by the number of people minus one, which is 9, gives the variance of 30. Some texts divide by the number of people instead. The difference is small (Chapter 9).
- *Example from the book:* the 97 footballers weigh 21,734 lbs in total. Their mean is 224 lbs and their s.d. is 39.58 lbs.
- The **mean** is a measure of **central tendency**, meaning where the middle of the data lies. The **standard deviation** is a measure of **spread**. Both are in the same units as the original variable. They can be calculated for any **interval variable**, which is one measured in equal units, such as time or weight.
- **The normal curve** (bell-shaped curve, or Gaussian curve) is a smooth, symmetrical bell shape. It is described by only two numbers: the mean and the standard deviation.
- **Reading skewness:** a value above 0 means the tail is pulled to the right. A value below 0 means it is pulled to the left. A value near 0 means the shape is roughly symmetrical.
    - *Example from the book:* the footballers' weights are stretched to the right by a few heavy players, so they do not look much like the normal curve. The number of sexual partners reported by high-school students is strongly skewed to the right.
- A skewness below −1 or above 1 is a cause for concern, because some inferential tests assume a normal distribution.

### 8.3.3 Boxplots (box-and-whisker plot)

- A **boxplot** is a graph of the **five-number summary**: the five numbers that split the data into four roughly equal groups.

| Number | In plain words | Social media hours, in order: 1, 2, 2, 3, 3, 4, 4, 5, 6, 20 |
| --- | --- | --- |
| **Minimum** | The lowest value | 1 |
| **Q1 (lower quartile)** | Separates the lowest quarter from the rest. It is the middle of the lower half | 2 |
| **Median** | The middle value. Half the people are below it and half above | Halfway between 3 and 4, so 3.5 |
| **Q3 (upper quartile)** | Separates the highest quarter from the rest. It is the middle of the upper half | 5 |
| **Maximum** | The highest value | 20 |

- The **range** is the maximum minus the minimum. Here 20 − 1 = 19.
- The **interquartile range (IQR)** is Q3 minus Q1. Here 5 − 2 = 3. It is the range covered by the middle half of the people.
- *Example from the book:* nine students went on 12, 13, 15, 16, 21, 22, 23, 37 and 40 dates. Minimum 12, Q1 15, median 21, Q3 23, maximum 40, range 28.
- *Example from the book:* the footballers' five numbers are minimum 160, Q1 191, median 215, Q3 262 and maximum 320 lbs. So half the team weighs between 191 and 262 lbs.
- *Example from the book:* Galton (1907) found that any one person's guess at the weight of an ox is likely to be wrong, but the median of many guesses comes close to the truth. He called this the people's voice, *vox populi*.
- Statisticians disagree about exactly how to calculate quartiles, so programs give slightly different answers.

**Making a boxplot:**

| Part | What it shows |
| --- | --- |
| **The box** | Runs from Q1 to Q3, so it holds the middle half of the data. A line inside marks the median |
| **The whiskers** | Lines from each end of the box out to the most extreme values that are still close by. They may reach up to 1.5 × IQR beyond the box |
| **Points beyond the whiskers** | **Outliers**: unusually extreme values, drawn as individual dots. Tukey (1977) calls those more than 1.5 × IQR away *outside points*, and those 3 × IQR away *far outside points* |

- An **outlier** is a value that stands far apart from the rest of the data.
- *Example:* for the social media hours, the box runs from 2 to 5, with the median line at 3.5. A whisker may reach at most 1.5 × 3 = 4.5 beyond the box, so up to 9.5. The top whisker therefore stops at 6, and the value 20 is drawn as a lone dot. It is an outlier.

### 8.3.4 Single variable barplot

- A **bar chart** is used when the variable is **categorical**, meaning it consists of named groups rather than numbers. To test this, shuffle the order of the values. If the chart still makes sense, the variable is categorical.
- Bar charts and histograms look alike, but the order of the bars can be swapped.
- *Example from the book:* Karlsen (1987) recorded the marital status of 241 people accused of witchcraft in colonial New England: 148 married, 51 single, 38 widowed, and 4 divorced or deserted.

| Statistic | In plain words | Example from the book |
| --- | --- | --- |
| **Frequency** | The number of people in a category | 148 married |
| **Proportion** | That number divided by the total | 148 ÷ 241 = 0.61 |
| **Mode** | The category with the largest proportion | Married |
| **Odds** | The number in the category, divided by the number outside it | 148 ÷ 93 = 1.59 |

- The proportions add up to 1: 0.61 + 0.21 + 0.16 + 0.02. Write them in one style throughout, whether as .61, 0.61 or 61%.
- A proportion of 0.50 gives odds of 1.00, and a proportion above 0.50 gives odds above 1.00. Odds are less intuitive than proportions, but they have better statistical properties. More advanced statistics for categorical data build on them.

* * *

# 8.4 GRAPHING TWO VARIABLES (looking for a relationship)

| The two variables | The graph | What it shows |
| --- | --- | --- |
| One categorical, one numerical | Bar chart where each bar's height is the group's mean or median | Whether the groups differ |
| Two numerical | **Scatter plot** | Whether the two variables rise and fall together |
| Two categorical | Clustered bar chart, or a table | Whether the categories go together |

### 8.4.1 Barplots for group differences

- Each bar is one group. Its height is that group's mean or median.
- *Example from the book:* 60 people read a chapter while listening to one of three pieces of music, then took a 20-item test. Judging by the **mean**, one piece, Fracture Pattern, looks the best. That is because two people did very well on it, while most did badly. The **median** shows that it did not work for most people.

##### NOTE:

*The **mean** is pulled up or down by outliers. The **median** is not. This is why it is worth looking at both.*

- Keep bar charts simple: a plain font, short labels and no decoration.

### 8.4.2 Scatter plots

- A **scatter plot** shows two numerical variables together. One runs along the bottom axis and the other up the side. Each dot is one person.
- *Example from the book:* for each chilli, length is plotted against heat. As chillies get longer they tend to get milder, so the small ones are the hottest. One chilli, Nu Mex Big Jim, sits apart from the rest. It is an **outlier**.
* *Example:* plot each student's hours of sleep against their mark on a test. If the dots drift upwards from left to right, more sleep goes with higher marks.
- The **correlation** measures how well a straight line fits the dots. It runs from −1 to +1 (Chapter 11).
- Always look at the plot before calculating. A single odd dot can produce a correlation where there is no real relationship.
    - *Example from the book:* the correlation between ocean temperature and fish stock is 0.13. This suggests that warmer water goes with larger fish. One exercise asks whether something is fishy about these data.

### 8.4.3 Graphing two categorical variables

- The most common and usually the most useful way to present two categorical variables is a **table**.
- *Example from the book:* in Carlucci et al. (2011), a **confederate**, meaning someone working for the researchers, asked a passer-by for the time and then walked away. Both people were then shown six faces, none of them the right person, and asked to pick out the confederate. So the first person had to make a mistake. The question was whether the second person would **conform**, meaning go along with the wrong choice. Of the 93 people who had spoken to the confederate, 23 conformed (24.7%; chance was 16.7%). Of the 83 bystanders, 37 conformed (44.6%).
- A **clustered bar chart** puts a bar for each combination side by side. The main choice is which variable goes along the bottom, and which is shown by shading.
- With only four numbers, such a chart has a low **data-to-ink ratio** (Tufte): a lot of ink for little information. It is better described in the text or in a table.

| Statistic | In plain words | Example from the book |
| --- | --- | --- |
| **Odds** for each group | Number who conformed, divided by the number who did not | Bystanders: 37 ÷ 46 = 0.80. Actors: 23 ÷ 70 = 0.33 |
| **Odds ratio** | One group's odds divided by the other group's. It shows how many times more likely one group is | 0.80 ÷ 0.33 = 2.44. A bystander's odds of conforming were about two and a half times an actor's |

- *Example from the book:* men and women were asked what comes to mind when science is mentioned. Women more often said biological science, which includes psychology. Men more often said technology.

* * *

# 8.5 CONCLUSIONS

CONCLUSION $\rightarrow$ **Always look at your data before you analyse it. A histogram, boxplot or scatter plot shows the shape, the spread and any rogue values that the numbers alone would hide.**

* Histograms and boxplots each describe a single variable. Such methods are called **univariate**, from the Latin for one.
* How much a histogram shows depends on the bin width. Narrow bins give detail. Wide bins lose it. A stem-and-leaf diagram shows the exact values.
* A boxplot shows the least, but gives the key points of the data at a glance.
* Checking for data entry errors and for patterns helps to guide the later analysis.

# EXERCISES AND DISCUSSION QUESTIONS

1. Why is describing your data important?
2. What is the difference between descriptive statistics and inferential statistics, and which should you start with?
3. Using data you have collected, calculate the mean, median and mode, and draw a boxplot. Are there any outliers?
4. Find a bar chart in a newspaper. What does it summarise, and how could it be made more informative?
5. What should you keep in mind when choosing a bin width?
6. How should you check for data entry problems?
7. When should you use a histogram, a stem-and-leaf diagram, a boxplot, a bar chart and a scatter plot?
8. What is a five-number summary?
9. How can you measure how spread out your data are?
8. What is a five-number summary?
9. How can you measure how spread out your data are?
