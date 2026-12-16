// Quiz questions for RM8 - Descriptive Statistics.
// To add a question, copy one { ... } block inside "questions" and edit the text.
// Keep the part inside the push call as strict JSON: double quotes, no trailing commas.
window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  "id": "rm8",
  "label": "RM8",
  "title": "Descriptive Statistics",
  "questions": [
    {
      "q": "What does the interquartile range show?",
      "choices": ["The distance between the highest and lowest values", "The range covered by the middle half of the people", "The average distance of the values from the mean", "The share of people falling in the largest category"],
      "answer": 1,
      "why": "The IQR is Q3 minus Q1, which in the social media example is 5 minus 2, giving 3 hours. The distance between the highest and lowest values is the range, and the average distance from the mean is the standard deviation."
    },
    {
      "q": "What is a codebook?",
      "choices": ["The sheet on which participants write their answers", "A short document explaining each variable and how it was coded", "A table listing every possible score on a test", "The program command that saves the data file"],
      "answer": 1,
      "why": "A codebook is needed months later, when you have forgotten what a code such as 3 meant. It explains each variable and its coding in the data table."
    },
    {
      "q": "What is special about a stem-and-leaf diagram compared with an ordinary histogram?",
      "choices": ["It can display two variables at once", "It works only with categorical data", "Each mark shows the last digit of the real value, so no information is lost", "It automatically removes outliers from the display"],
      "answer": 2,
      "why": "A stem of 2 with leaves 3 and 5 shows the exact scores 23 and 25, whereas the bars of a generic histogram lose that detail."
    },
    {
      "q": "In the conformity study described in the notes, what is a 'confederate'?",
      "choices": ["A bystander who joins in with the group's answer", "A participant who guesses wrongly on purpose", "The researcher who records the answers", "Someone working for the researchers"],
      "answer": 3,
      "why": "The confederate pretended to be a passer-by asking for the time and then walked away. The study tested whether the next person would conform by repeating the wrong choice."
    },
    {
      "q": "Which statement about variance is correct?",
      "choices": ["It is the average of the squared distances from the mean", "It is the square root of the standard deviation", "It shares the same units as the original variable", "It can only be calculated for categorical variables"],
      "answer": 0,
      "why": "Variance averages the squared distances from the mean, so its units are squared and hard to picture. Taking its square root gives the standard deviation, which is in the original units."
    },
    {
      "q": "What is a binary variable?",
      "choices": ["A variable measured in equal units", "A variable that has only two values", "A variable whose values are all missing", "A variable with more than two ordered options"],
      "answer": 1,
      "why": "A binary variable has just two values, such as a variable called female coded 1 for female and 0 for male. An interval variable, such as time or weight, is measured in equal units instead."
    },
    {
      "q": "A distribution is stretched by a few unusually high values. What is this called?",
      "choices": ["Negative skew", "A normal distribution", "Positive skew", "A far outside point"],
      "answer": 2,
      "why": "High values pull the tail to the right, giving positive skew, like the one student with 20 hours of social media. The footballers' weights are stretched rightwards by a few heavy players."
    },
    {
      "q": "A football roster lists one player at 1,195 lbs. According to the notes, what kind of problem is this?",
      "choices": ["A far outside point that should be kept", "A missing value that needs a code", "Evidence of positive skew", "A typing error found while checking for rogue data"],
      "answer": 3,
      "why": "The player actually weighed 195 lbs; the 1 was a slip. Rogue data are wrong or impossible values, caught by frequency tables and checks for unlikely values."
    },
    {
      "q": "Why do the notes recommend coding binary variables as 0 and 1 rather than 1 and 2?",
      "choices": ["Errors are easier to spot, and regression is easier to interpret", "It allows missing answers to be left as empty cells", "It keeps the variable names short in the matrix", "It makes the odds equal to the proportion"],
      "answer": 0,
      "why": "With 0 and 1 a value of 3 is obviously wrong, but with 1 and 2 a slip of the finger simply produces the other valid value. Regression is also easier to interpret with 0 and 1."
    },
    {
      "q": "Sixty people read a chapter while hearing one of three pieces of music. The mean score is highest for one piece, but its median is not. Why do the two statistics disagree?",
      "choices": ["The median ignores half of the participants", "Two very high scores pull that group's mean upwards", "The three groups sat different tests", "The median cannot be worked out for test scores"],
      "answer": 1,
      "why": "Two people did very well on that piece while most did badly, and the mean is pulled up by outliers while the median is not. That is why the notes say to look at both."
    },
    {
      "q": "A student has hours of sleep and test marks for each classmate and wants to see whether they rise and fall together. Which graph should they draw?",
      "choices": ["A histogram of the marks", "A clustered bar chart", "A scatter plot", "A stem-and-leaf diagram"],
      "answer": 2,
      "why": "A scatter plot shows two numerical variables together, with one dot per person. If the dots drift upwards from left to right, more sleep goes with higher marks."
    },
    {
      "q": "A researcher charts students' ways of travelling to campus, then swaps the order of the bars. The chart still makes sense. What does this show?",
      "choices": ["The data contain an outlier", "The variable is continuous", "The bin width is too wide", "The variable is categorical"],
      "answer": 3,
      "why": "This is the notes' shuffle test: if reordering the bars keeps the chart meaningful, the variable consists of named groups. A histogram's variable is continuous, so its order cannot be swapped."
    },
    {
      "q": "One student writes 'Who is Lindsay Lohan?' instead of choosing a favourite film. How should this missing answer be recorded in the data table?",
      "choices": ["As an impossible value such as -99, or as NA", "As a 0 in every column of the row", "By leaving the cell empty until it is known", "By copying another student's answer to complete the row"],
      "answer": 0,
      "why": "Missing answers get an impossible value such as -99, which the program is told means missing, or are written as NA. The notes warn never to leave the cell empty."
    },
    {
      "q": "In the conformity study, a bystander's odds of conforming were 0.80 and an actor's were 0.33, giving an odds ratio of 2.44. What does this ratio mean?",
      "choices": ["A bystander conformed in 2.44 per cent of cases", "A bystander's odds of conforming were about two and a half times an actor's", "Bystanders were 2.44 times more likely to be asked for the time", "The actors' answers were 2.44 times less accurate"],
      "answer": 1,
      "why": "The odds ratio is one group's odds divided by the other group's. Here 0.80 divided by 0.33 is about 2.44, so the bystander's odds of conforming were roughly two and a half times larger."
    },
    {
      "q": "The ten students' social media hours give a boxplot with a box from 2 to 5, so the IQR is 3. How is the value 20 shown?",
      "choices": ["As a second box beside the first", "It is not drawn, because it is missing data", "As a lone dot beyond the top whisker", "As the widest bar in the plot"],
      "answer": 2,
      "why": "Whiskers may reach at most 1.5 times the IQR beyond the box, here up to 9.5, so the top whisker stops at 6. The value 20 stands far apart, so it is drawn as an outlier dot."
    },
    {
      "q": "Which statement distinguishes a histogram from a bar chart?",
      "choices": ["A histogram is for two variables at once; a bar chart is for one", "A histogram shows medians; a bar chart shows frequencies", "A bar chart divides its axis into bins; a histogram lists named groups", "A histogram is for roughly continuous variables; a bar chart is for categorical ones"],
      "answer": 3,
      "why": "A histogram shows the distribution of one roughly continuous variable, split into bins. A bar chart shows a categorical variable, and its bars can be reordered because the groups have no natural order."
    },
    {
      "q": "What is the difference between descriptive and inferential statistics?",
      "choices": ["Descriptive statistics describe the sample; inferential statistics draw conclusions about the population it came from", "Descriptive statistics use graphs only; inferential statistics use numbers only", "Descriptive statistics come after testing; inferential statistics come first", "Descriptive statistics apply to categorical data; inferential statistics apply to numerical data"],
      "answer": 0,
      "why": "Descriptive statistics organise and summarise the data set; inferential statistics take that information and draw conclusions about the population. The notes say to always begin with the descriptive ones."
    },
    {
      "q": "Of 241 people accused of witchcraft, 148 were married and 93 were not. What is the difference between the proportion and the odds of being married?",
      "choices": ["The proportion divides by the total, giving 0.61; the odds divide by those outside, giving 1.59", "The proportion gives 1.59 and the odds give 0.61, so the two are reversed here", "The proportion must be a whole number because it counts people, but the odds need not be", "Both are equal to 148 divided by 93, and only their names differ from each other"],
      "answer": 0,
      "why": "A proportion is the number in the category divided by the total: 148 divided by 241 is 0.61. The odds divide by the number outside the category: 148 divided by 93 is 1.59."
    },
    {
      "q": "The notes flag a skewness value as a cause for concern when it falls where?",
      "choices": ["Below 0", "Above 0.5", "Below -1 or above 1", "Outside the interquartile range"],
      "answer": 2,
      "why": "A skewness below -1 or above 1 is a cause for concern, because some inferential tests assume a normal distribution. A value below 0 would only mean the tail is pulled to the left."
    },
    {
      "q": "Programs suggest bin widths using several formulas. According to the notes, which rules do researchers tend to prefer?",
      "choices": ["Sturges' rule and Scott's rule", "Sturges' rule and the Freedman-Diaconis rule", "Whatever number the program's default rounds to", "Scott's rule and the Freedman-Diaconis rule"],
      "answer": 3,
      "why": "Scott's rule gives about 30 lbs and the Freedman-Diaconis rule about 31 lbs for the footballers' weights, and researchers tend to prefer these two. Sturges' rule, from the 1920s, gives about 21 lbs."
    }
  ]
});
