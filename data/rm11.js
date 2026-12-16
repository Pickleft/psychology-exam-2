// Quiz questions for RM11 - Correlation and Regression.
// To add a question, copy one { ... } block inside "questions" and edit the text.
// Keep the part after the push call as strict JSON: double quotes, no trailing commas.
window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  "id": "rm11",
  "label": "RM11",
  "title": "Correlation and Regression",
  "questions": [
    {
      "q": "What does a correlation coefficient sum up?",
      "choices": ["How closely the points on a scatter plot fall to a straight line", "How strongly one variable causes changes in another variable", "How steep the line of best fit is for the two variables", "How many people were in the sample that was measured"],
      "answer": 0,
      "why": "A correlation says how closely the points on a scatter plot fall to a straight line. It is written r and runs from -1 to +1."
    },
    {
      "q": "A scatter plot shows a clear curve: y rises as x increases up to 6, then falls. What is the correlation likely to be?",
      "choices": ["Close to +1, because the curve keeps rising overall", "Close to -1, because y falls after x reaches 6", "Close to zero, even though the variables are related", "Impossible to calculate for a curved relationship"],
      "answer": 2,
      "why": "A correlation measures only straight-line relationships. A curved relationship can be clear to the eye and still give r = 0."
    },
    {
      "q": "A reading test is so hard that every child under five scores 0. What is this an example of?",
      "choices": ["A ceiling effect", "A floor effect", "An outlier", "A spurious correlation"],
      "answer": 1,
      "why": "A floor effect occurs when many people score the lowest possible mark, usually because the test was too hard for them."
    },
    {
      "q": "An easy quiz is answered perfectly by half the class, so the scores cannot show who understood the topic best. What is this?",
      "choices": ["A floor effect", "A bivariate normal distribution", "An ecological fallacy", "A ceiling effect"],
      "answer": 3,
      "why": "A ceiling effect occurs when many people score the highest possible mark, usually because the test was too easy."
    },
    {
      "q": "In a small sample, one person has a score far removed from all the others. How does such an outlier usually affect a correlation?",
      "choices": ["It has no effect on r", "It makes the correlation larger than it should be", "It always makes the correlation negative", "It turns the relationship into a curved one"],
      "answer": 1,
      "why": "Outliers usually produce a spurious correlation. One extreme point can make the relationship look stronger than it is."
    },
    {
      "q": "Why should the scatter plot always be drawn before a correlation is trusted?",
      "choices": ["Because r measures only straight-line relationships and can be distorted by curves and outliers", "Because a scatter plot is needed to calculate r by hand for small samples", "Because r on its own cannot be tested for statistical significance at all", "Because the scatter plot is the only way to see which variable causes which"],
      "answer": 0,
      "why": "A lack of correlation is not proof that variables are unrelated, and a large correlation is not always to be taken at face value."
    },
    {
      "q": "Which statement about the size of a correlation is correct?",
      "choices": ["A correlation of 0.5 is always large", "A correlation below 0.3 is always useless", "A correlation above 0.9 is impossible with real data", "What counts as large depends on what is being measured"],
      "answer": 3,
      "why": "Weight on two consecutive days should correlate at about 0.95, so 0.6 would be low there. Elsewhere 0.3 can be impressively large."
    },
    {
      "q": "Which set of labels for the size of a correlation is given in the notes?",
      "choices": ["0.2 small, 0.5 medium, 0.8 large", "0.1 small, 0.3 medium, 0.5 large", "0.05 small, 0.1 medium, 0.2 large", "0.3 small, 0.6 medium, 0.9 large"],
      "answer": 1,
      "why": "Cohen's rule of thumb is 0.1 small, 0.3 medium and 0.5 large. It is a guide only, and must not be taken out of context."
    },
    {
      "q": "A correlation is used as a test statistic. What null hypothesis does it test?",
      "choices": ["That the two variables cause each other", "That the sample was drawn randomly", "That the correlation in the population is zero", "That the scatter plot forms a straight line"],
      "answer": 2,
      "why": "A correlation can be tested for significance. The null hypothesis is that the population correlation is zero."
    },
    {
      "q": "What is a bivariate normal distribution?",
      "choices": ["Both variables, and every vertical or horizontal slice of the scatter plot, are roughly normal", "Both variables are measured on an interval scale with equal units", "The scatter plot forms a perfect straight line from corner to corner", "The two variables have standard deviations of exactly the same size"],
      "answer": 0,
      "why": "Bivariate normality is the most important assumption of the Pearson correlation. It is checked by looking at slices of the scatter plot."
    },
    {
      "q": "Two variables are each roughly normal on their own, yet one slice of their scatter plot contains an outlier. What does this show?",
      "choices": ["That a Spearman correlation must be used", "That the variables are uncorrelated", "That each variable being normal guarantees bivariate normality", "That each variable being normal is necessary for bivariate normality but not sufficient"],
      "answer": 3,
      "why": "Univariate normality is necessary but not sufficient for bivariate normality. The scatter plot itself must also be checked."
    },
    {
      "q": "How does the Spearman correlation differ from the Pearson correlation?",
      "choices": ["It measures causation rather than the simple association between two variables", "It correlates the ranks of the scores, so no assumption of normal distribution is needed", "It can only be used when both of the variables have just two possible values", "It is used only when at least one of the two variables is categorical"],
      "answer": 1,
      "why": "The Spearman correlation is the non-parametric alternative. The scores are ranked first and the ranks are then correlated."
    },
    {
      "q": "On days when more ice cream is sold, more people are bitten by sharks. Which explanation do the notes favour?",
      "choices": ["Eating ice cream makes people taste sweeter to sharks", "People who see a shark choose to eat ice cream instead of swimming", "Hot weather leads more people to swim and to buy ice cream", "Shark attacks cause ice cream sales"],
      "answer": 2,
      "why": "A third variable, the weather, causes both. Whenever two variables correlate, there are three possibilities: A causes B, B causes A, or something else causes both."
    },
    {
      "q": "Students who own more books get higher marks. One explanation is that getting good marks makes students buy more books. In the notes' list of three possibilities, which one is this?",
      "choices": ["The second variable causes the first", "The first variable causes the second", "A third variable causes both", "There is no correlation"],
      "answer": 0,
      "why": "Marks are the second variable here, so good marks leading to book purchases is the second variable causing the first. Family income would be a third variable."
    },
    {
      "q": "Which statement about correlation and causation matches the notes?",
      "choices": ["Correlation proves causation", "Causation never produces correlation", "A correlation near zero proves there is no causal relationship", "Correlation does not equal causation, but causation does mean correlation"],
      "answer": 3,
      "why": "Think critically about why a correlation arose. But if one variable causes another, the two will usually correlate, so do not dismiss causation either."
    },
    {
      "q": "Richer American states tend to vote Democrat, so a student concludes that richer individuals also vote Democrat. What mistake is this?",
      "choices": ["A spurious correlation", "An ecological fallacy", "An outlier", "A floor effect"],
      "answer": 1,
      "why": "The ecological fallacy applies what is true of a group to the individuals in it. In fact rich individuals tend to vote Republican."
    },
    {
      "q": "A bank notices that people who use their credit cards in pet shops rarely fail to repay their debts, and uses this fact without caring why it is so. What kind of hypothesis interests the bank?",
      "choices": ["A causal hypothesis", "A null hypothesis", "An associative hypothesis", "An ecological hypothesis"],
      "answer": 2,
      "why": "Some researchers want to know about causation to test a theory. Others only care that there is an association, as the bank does."
    },
    {
      "q": "How does regression go further than correlation?",
      "choices": ["It predicts a score on one variable from a score on another", "It proves which of the two variables causes the other one", "It removes any outliers from the data before they are plotted", "It works well even when no scatter plot has been drawn first"],
      "answer": 0,
      "why": "Correlation tells how closely two variables are related. Regression uses a line of best fit to say what score to expect on the outcome."
    },
    {
      "q": "In the equation ŷ = a + bx, what does b stand for?",
      "choices": ["The predicted score for the person being considered", "The intercept: the height of the line where x is 0", "The residual: the gap between the real and predicted score", "The slope: how far the line rises for each step of 1 in x"],
      "answer": 3,
      "why": "The slope, or gradient, is how far the line goes up for each step of 1 along the x-axis. The intercept a is the height where x is 0."
    },
    {
      "q": "The line predicting depression six months later is ŷ = 2.89 + 0.57x. What is the predicted score for a person who scores 10 now?",
      "choices": ["5.70", "8.59", "10.00", "13.46"],
      "answer": 1,
      "why": "Put 10 into the equation: 2.89 + (0.57 times 10) = 2.89 + 5.70 = 8.59."
    },
    {
      "q": "What is a residual?",
      "choices": ["The slope of the line of best fit", "The correlation between x and y", "The difference between a person's actual score and their predicted score", "The score predicted for a person whose x is zero"],
      "answer": 2,
      "why": "A residual is what is left over after prediction. The smaller the residuals, the better the outcome has been explained."
    },
    {
      "q": "With one predictor, the standardised slope came to 0.456, exactly the same as the correlation. Why?",
      "choices": ["Because a correlation and a standardised slope are two names for the same thing", "Because both were calculated from the ranks rather than the raw scores", "Because the sample was very large, so the estimates became precise", "It is a coincidence; the two numbers measure different things"],
      "answer": 0,
      "why": "A standardised slope, called beta, is measured in standard deviations. With one predictor it always equals the correlation."
    },
    {
      "q": "What does it mean to control for a variable in multiple regression?",
      "choices": ["To remove that variable from the study before the data are collected", "To measure that variable with a reliable and valid instrument", "To make sure that the variable is normally distributed in the sample", "To hold it constant in the analysis while testing another predictor"],
      "answer": 3,
      "why": "Outside the laboratory, variables cannot be held constant in practice. Multiple regression controls for them statistically instead."
    },
    {
      "q": "In the notes' example, which result matches the multiple regression on PTSD and depression?",
      "choices": ["Depression at baseline predicts PTSD six months later, even with PTSD at baseline controlled", "Both baseline PTSD and baseline depression predict depression at six months, but only baseline PTSD predicts PTSD at six months", "Neither baseline measure predicts anything six months later", "Baseline depression predicts depression at six months but baseline PTSD does not"],
      "answer": 1,
      "why": "Once PTSD at baseline is controlled, depression at baseline is no longer a significant predictor of PTSD at six months (p = 0.208)."
    },
    {
      "q": "In the equation ŷ = a + bx, what does a stand for?",
      "choices": ["The slope of the line", "The residual for the first person", "The intercept: the height of the line where x is 0", "The correlation between x and y"],
      "answer": 2,
      "why": "The intercept, also called the constant, is where the line of best fit hits the y-axis, at x = 0."
    },
    {
      "q": "Revision hours predict marks with R-squared of 0.36. What does this mean?",
      "choices": ["Revision hours account for 36% of the differences between students' marks", "Revision hours cause 36% of the marks", "The correlation between revision and marks is 0.36", "36% of students revised"],
      "answer": 0,
      "why": "R-squared is the proportion of variance in the outcome accounted for by the predictors. The correlation here would be 0.60, which squared gives 0.36."
    }
  ]
});
