---
title: "Luck or Skill? Why a Great Track Record Tells You Less Than It Seems"
summary: "If a fund manager has beaten the market for ten years in a row, isn't that proof of skill? This post explains, with a simple coin-flipping game and real fund data, why a great track record tells you less than it seems."
description: "Luck vs skill in investing explained simply: a coin-flipping contest among 1,000 managers, why it takes decades of results to tell skill from luck, whether winning funds stay on top, and Warren Buffett's own advice."
topics: ["investing"]
date: 2026-12-12T22:31:00+01:00
draft: false
showTableOfContents: true
---
Imagine you are choosing a fund for your savings. One manager stands out: she has beaten the market ten years in a row. It seems like an easy decision. Ten years can't be a coincidence, can it?

In this post, I want to explore why it might be, and why a great track record tells you less than it seems. The question at the heart of it is simple: when a manager beats the market, how can you tell whether it was skill or luck?

## A Coin-Flipping Contest

Let's start with a game. Imagine 1,000 fund managers who have no skill at all. Each year, whether a manager beats the market comes down to a coin flip: heads, they beat it; tails, they don't.

After the first year, about half of them, 500, have beaten the market. After the second year, about half of those, 250, have beaten it twice in a row. Each year, the number of managers with a perfect record is cut in half:

{{< chart >}}
type: 'bar',
data: {
  labels: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
  datasets: [
    {
      label: 'Managers With a Perfect Record',
      data: [500.0, 250.0, 125.0, 62.5, 31.25, 15.62, 7.81, 3.91, 1.95, 0.98],
      borderColor: 'rgb(54, 162, 235)',
      backgroundColor: 'rgba(54, 162, 235, 0.6)',
      borderWidth: 2
    }
  ]
},
options: {
  scales: {
    x: {
      title: {
        display: true,
        text: 'Years'
      }
    },
    y: {
      title: {
        display: true,
        text: 'Number of Managers'
      }
    }
  },
  plugins: {
    legend: {
      display: false
    },
    tooltip: {
      callbacks: {
        label: function(context) {
          return context.parsed.y + ' managers';
        }
      }
    }
  }
}
{{< /chart >}}

<small>**Figure 1.** Out of 1,000 coin-flipping managers, how many, on average, have beaten the market every single year so far</small>

After 5 years, about 31 managers have beaten the market every single year. After 10 years, about 1 is left. Remember, none of them has any skill. They are just the lucky ones in a big crowd.

Now imagine reading about that last manager in the news. Ten straight years of beating the market! It would be very hard not to call it skill. Warren Buffett made the same point in his [2016 letter to Berkshire Hathaway shareholders](https://www.berkshirehathaway.com/letters/2016ltr.pdf): "If 1,000 managers make a market prediction at the beginning of a year, it's very likely that the calls of at least one will be correct for nine consecutive years."

Real managers are not coins, of course, and some of them may be genuinely skilled. But the game shows the problem: when many people are trying, luck alone produces impressive records. So an impressive record, on its own, can't tell you who is skilled.

## Why Not Just Look at More Years?

If ten years isn't enough, why not look at twenty, or thirty? The trouble is that, even over many years, a skilled manager's record can look almost the same as a lucky one's.

Let's say a manager, Sophie, has real skill: on average, she beats the market by 2% a year. Let's call this her *true edge*. That would be a very good result, but you never see it directly. What you see is how she did each year, and that jumps around a lot, depending on which stocks happened to do well. For a typical active US stock fund (one where a manager picks the stocks), these yearly ups and downs relative to the market are about 7% (Antti Petajisto, ["Active Share and Mutual Fund Performance"](https://obj.portfolioconstructionforum.edu.au/articles_perspectives/PortfolioConstruction-Forum_Antti-Petajisto_Active-share-and-mutual-fund-performance.pdf), 2013).

Now let's compare Sophie with another manager, Luke, who has no skill at all: his true edge is 0%, so on average, he just matches the market. His results have the same typical ups and downs of about 7% a year. Here is one example of what 30 years of their results could look like:

{{< chart >}}
type: 'line',
data: {
  labels: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30'],
  datasets: [
    {
      label: 'Sophie (Skilled)',
      data: [-2.1, -9.3, 4.4, -1.2, 0.4, 2.9, -7.8, -2.7, -0.5, -11.9, 7.7, 8.3, 4.3, -3.4, -0.8, -3.3, -4.4, 9.8, 5.6, 11.7, -5.7, 12.3, 3.1, -3.2, 12.5, 14.8, 1.7, 10.8, 2.5, 3.8],
      borderColor: 'rgb(54, 162, 235)',
      backgroundColor: 'rgba(54, 162, 235, 0.6)',
      borderWidth: 2,
      tension: 0,
      pointRadius: 4,
      fill: false
    },
    {
      label: 'Luke (No Skill)',
      data: [-3.8, -1.9, -3.4, -5.4, -2.3, 6.6, 5.8, -8.8, 5.2, -1.0, 15.3, -6.1, -5.8, -2.9, -8.2, -8.7, 0.8, -1.6, 2.6, 6.1, -2.7, -5.0, -5.4, 5.2, -4.1, 6.9, 16.7, -5.6, -4.0, 13.8],
      borderColor: 'rgb(255, 165, 0)',
      backgroundColor: 'rgba(255, 165, 0, 0.6)',
      borderWidth: 2,
      tension: 0,
      pointRadius: 4,
      fill: false
    },
    {
      label: 'Sophie\'s True Edge (2%)',
      data: [2.0, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0],
      borderColor: 'rgb(54, 162, 235)',
      backgroundColor: 'rgba(54, 162, 235, 0.6)',
      borderWidth: 2,
      borderDash: [5, 5],
      pointRadius: 0,
      fill: false
    },
    {
      label: 'Luke\'s True Edge (0%)',
      data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      borderColor: 'rgb(255, 165, 0)',
      backgroundColor: 'rgba(255, 165, 0, 0.6)',
      borderWidth: 2,
      borderDash: [5, 5],
      pointRadius: 0,
      fill: false
    }
  ]
},
options: {
  scales: {
    x: {
      title: {
        display: true,
        text: 'Year'
      }
    },
    y: {
      title: {
        display: true,
        text: 'Return Relative to the Market'
      },
      ticks: {
        callback: function(value) {
          return value + '%';
        }
      }
    }
  },
  plugins: {
    legend: {
      labels: {
        usePointStyle: true,
        pointStyle: 'line',
        pointStyleWidth: 30,
        generateLabels: function(chart) {
          return Chart.defaults.plugins.legend.labels.generateLabels(chart).map(function(item) {
            item.lineDash = chart.data.datasets[item.datasetIndex].borderDash || [];
            return item;
          });
        }
      }
    },
    tooltip: {
      callbacks: {
        label: function(context) {
          return context.dataset.label + ': ' + context.parsed.y + '%';
        }
      }
    }
  }
}
{{< /chart >}}

<small>**Figure 2.** One simulated example of how far Sophie, a manager with a true edge of 2% a year, and Luke, a manager with no skill, beat (above zero) or trailed (below zero) the market in each of 30 years; the dashed lines show their true edges (both with typical yearly ups and downs of about 7% relative to the market; an illustration)</small>

The two solid lines cross again and again. In 12 of the 30 years, Luke, the manager without skill, did better than Sophie. From year 9 to year 11, he did better three years in a row. And the best single year of either manager, year 27, belonged to Luke. Without the labels, it would be hard to say which line belongs to the skilled manager.

The dashed lines show why. The real difference between the two managers is a gap of 2% a year, while in this example their yearly results range from about 12% below the market to about 17% above it. The gap is real, but it is small next to the swings. And in real life, you never see the dashed lines, only the solid ones. Looking at a longer record helps, because the swings partly even out over time, but only slowly: telling skill from luck this way takes decades, much longer than you would want to wait before deciding where to put your money.

The economists Eugene Fama and Kenneth French found exactly this problem when they studied thousands of US funds in ["Luck versus Skill in the Cross-Section of Mutual Fund Returns"](https://onlinelibrary.wiley.com/doi/abs/10.1111/j.1540-6261.2010.01598.x) (2010). They found that some managers do have enough skill to cover their costs, but that "these good funds are indistinguishable from the lucky bad funds." In other words, the skilled managers are there, but their records look just like those of lucky ones.

## Do Winners Stay on Top?

But suppose you did manage to pick out a skilled manager from past results before investing. Does that mean the great record will carry on in the years ahead?

Not necessarily. In a [1998 speech](https://johncbogle.com/wordpress/wp-content/uploads/2019/08/mit-1-98.pdf), John Bogle, the founder of Vanguard, ranked US stock funds by how they did against one another in the 1970s, then followed the same funds through the 1980s. The top quarter had beaten the average fund by 4.7 percentage points a year in the 1970s, and lost most of that lead in the 1980s: 30 of its 34 funds fell back. The bottom quarter moved the other way: 33 of its 34 funds improved, and as a group they caught up with the average fund. Both ends moved back toward the middle.

This is called [reversion to the mean](https://en.wikipedia.org/wiki/Regression_toward_the_mean), and Bogle came back to it again and again, often shortening it to "RTM." He made "Remember Reversion to the Mean" the first of his "Ten Simple Rules for Investors" in [*The Clash of the Cultures*](https://johncbogle.com/wordpress/wp-content/uploads/2013/05/c09.pdf) (2012), with a clear message for fund investors: "selecting your fund for tomorrow by picking a winner from yesterday is an exercise fraught with peril." In the same chapter, he went through eight top-performing funds of the past that "succeeded in achieving market-beating returns—often over long periods—but finally faltered."

The pattern hasn't gone away. S&P Dow Jones Indices checks it every year in its [U.S. Persistence Scorecard](https://www.spglobal.com/spdji/en/documents/spiva/persistence-scorecard-year-end-2025.pdf). It takes the funds that were in the top quarter of their peers in one year and counts how many stay in the top quarter in every following year.

Let's first work out what pure luck would give. If results were random, a top fund would have a 1 in 4 chance of staying in the top quarter each year. So each year, the number of funds still on top would be divided by 4. Out of 505 funds, about 126 would still be there after one year (505 ÷ 4), about 32 after two years (126 ÷ 4), about 8 after three (32 ÷ 4), and about 2 after four (8 ÷ 4).

Here is what actually happened to the 505 US stock funds that were in the top quarter in 2021:

{{< chart >}}
type: 'line',
data: {
  labels: ['2021 (start)', '2022', '2023', '2024', '2025'],
  datasets: [
    {
      label: 'Pure Chance',
      data: [505, 126.25, 31.56, 7.89, 1.97],
      borderColor: 'rgb(255, 165, 0)',
      backgroundColor: 'rgba(255, 165, 0, 0.6)',
      borderWidth: 2,
      borderDash: [5, 5],
      tension: 0.3,
      pointRadius: 4,
      fill: false
    },
    {
      label: 'Actual Funds',
      data: [505, 177, 2, 0, 0],
      borderColor: 'rgb(54, 162, 235)',
      backgroundColor: 'rgba(54, 162, 235, 0.6)',
      borderWidth: 2,
      tension: 0.3,
      pointRadius: 4,
      fill: false
    }
  ]
},
options: {
  scales: {
    x: {
      title: {
        display: true,
        text: 'Year'
      }
    },
    y: {
      title: {
        display: true,
        text: 'Funds Still in the Top Quarter'
      }
    }
  },
  plugins: {
    legend: {
      labels: {
        usePointStyle: true,
        pointStyle: 'line',
        pointStyleWidth: 30,
        generateLabels: function(chart) {
          return Chart.defaults.plugins.legend.labels.generateLabels(chart).map(function(item) {
            item.lineDash = chart.data.datasets[item.datasetIndex].borderDash || [];
            return item;
          });
        }
      }
    },
    tooltip: {
      callbacks: {
        label: function(context) {
          return context.dataset.label + ': ' + context.parsed.y + ' funds';
        }
      }
    }
  }
}
{{< /chart >}}

<small>**Figure 3.** Of the 505 US stock funds in the top quarter in 2021, how many stayed in the top quarter every year after, compared with pure chance (S&P Dow Jones Indices, U.S. Persistence Scorecard Year-End 2025)</small>

In the first year, more of them stayed on top than luck alone would predict: 177 instead of about 126. But after that, they fell away even faster. By 2024, not a single one of the 505 funds had stayed in the top quarter every year, while pure luck would have left about 8. This is reversion to the mean at work: whatever lifted these funds to the top in 2021 didn't last. As S&P puts it in the report, "consistent outperformance is typically fleeting." Or, in Bogle's words: "No, the past is not prologue."

## But Some Investors Really Are Skilled

At this point, you might object: surely some investors are genuinely skilled. What about Warren Buffett?

That is a fair objection: skill does exist. But the more useful question for an investor is not whether skilled managers exist. It is whether *you* can find one in advance.

On that question, Buffett gave a clear answer in his 2016 letter:

> "There are, of course, some skilled individuals who are highly likely to out-perform the S&P over long stretches. In my lifetime, though, I've identified – early on – only ten or so professionals that I expected would accomplish this feat." [...] "The probability is also very high that the person soliciting your funds will not be the exception who does well." — Warren Buffett, 2016

In other words, even one of the greatest investors of all time picked out only about ten people in his whole life whom he expected to beat the S&P 500 (an index of 500 large US companies) over the long run. His advice in the same letter: "Both large and small investors should stick with low-cost index funds." (An index fund simply buys every stock in a market index, such as the S&P 500, instead of trying to pick winners.)

## Buy the Haystack

So let's go back to the manager from the start of this post, the one who beat the market ten years in a row. She might be skilled. But she might also be the lucky one out of 1,000. Her record alone can't tell you which, and by the time it could, decades would have passed.

John Bogle put the answer in one line, Rule 5 of his "Ten Simple Rules for Investors": "Forget the Needle, Buy the Haystack." Instead of searching for the rare skilled manager, the needle, you can simply own the whole market, the haystack, through a low-cost index fund. An index fund doesn't need to tell skill from luck. As I showed in [The Arithmetic You Can't Beat](/posts/the-arithmetic-you-cannot-beat/), it earns the market's return minus a small fee, which is more than most active investors end up with.

## Summary

When a fund manager beats the market, it is very hard to tell whether it was skill or luck. In a big crowd, luck alone produces impressive records; telling a real edge apart from luck would take decades of results; and in S&P's data, funds at the top soon reverted to the mean. Skill does exist, but the skilled managers look just like the lucky ones, which is why John Bogle's answer was to stop searching for the needle and buy the haystack. The evidence comes from Bogle, Fama and French, and S&P Dow Jones Indices, and the advice to stick with low-cost index funds comes from Warren Buffett too.

## Disclaimers

I am not a professional investor or financial advisor, nor do I claim to be. You are solely responsible for your financial decisions. I do not accept responsibility for any inaccuracies in this blog post. The content reflects my personal research and understanding and should not be interpreted as professional advice.
