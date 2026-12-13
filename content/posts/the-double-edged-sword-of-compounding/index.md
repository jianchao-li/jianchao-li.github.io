---
title: "The Double-Edged Sword of Compounding"
aliases: ["/post/the-double-edged-sword-of-compounding/"]
summary: "Compounding can turn a modest return into a large sum over time, which is why it is often called the investor's best friend. But it works on costs as well as returns. This post explains what compound interest is, how it shows up in investment returns, and why a fee that looks small can take a large share of what you end up with."
description: "Compound vs simple interest, annualized returns (with a calculator), and how a 2% yearly fee compounds into a loss of over 60% of the result over 50 years: Bogle's magic of compounding returns and tyranny of compounding costs."
topics: ["investing"]
date: 2025-01-03T22:08:00+01:00
lastmod: 2026-12-13
draft: false
showTableOfContents: true
---
Starting with this post, I want to venture into a new area — investing — distinct from my usual topics of computer vision, deep learning, etc. Investing has become my latest hobby, and after diving into it, I have found it both fascinating and inspiring.

In this first post, I will explore a fundamental concept in the world of investing: [compound interest](https://en.wikipedia.org/wiki/Compound_interest). To me, it represents the ["first principle"](https://en.wikipedia.org/wiki/First_principle) of investing.

## What Is Compound Interest?

Suppose you deposit $10,000 at an interest rate of 7% a year. That is more than a bank would usually pay, but we will see later why it is a useful number. After one year, you earn $700 in interest ($10,000 × 7%), and you have $10,700.

What you earn in the second year depends on how the interest is calculated. With [simple interest](https://en.wikipedia.org/wiki/Interest#Simple_interest), it is always calculated on the original $10,000, which is called the *principal*, so you earn the same $700 every year, even if you leave all the interest in.

With compound interest, it is calculated on the principal plus all the interest already earned. In the second year, you earn 7% of $10,700, which is $749, and end the year with $11,449. In the third year, you earn 7% of $11,449, which is $801.43, and so on. The interest itself earns interest, which in turn earns more interest, so the interest keeps growing [exponentially](https://en.wikipedia.org/wiki/Exponential_growth), like a snowball rolling downhill.

Here is how the two compare over 50 years:

{{< chart >}}
type: 'line',
data: {
  labels: ['0', '5', '10', '15', '20', '25', '30', '35', '40', '45', '50'],
  datasets: [
    {
      label: 'Compound Interest',
      data: [10000.0, 14025.52, 19671.51, 27590.32, 38696.84, 54274.33, 76122.55, 106765.81, 149744.58, 210024.52, 294570.25],
      borderColor: 'rgb(34, 139, 34)',
      backgroundColor: 'rgba(34, 139, 34, 0.1)',
      borderWidth: 2,
      tension: 0.3,
      pointRadius: 4
    },
    {
      label: 'Simple Interest',
      data: [10000, 13500, 17000, 20500, 24000, 27500, 31000, 34500, 38000, 41500, 45000],
      borderColor: 'rgb(220, 53, 69)',
      backgroundColor: 'rgba(220, 53, 69, 0.1)',
      borderWidth: 2,
      tension: 0,
      pointRadius: 4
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
        text: 'Value ($)'
      },
      ticks: {
        callback: function(value) {
          return '$' + value.toLocaleString();
        }
      }
    }
  },
  plugins: {
    legend: {
      labels: {
        usePointStyle: true,
        pointStyle: 'line'
      }
    },
    tooltip: {
      callbacks: {
        label: function(context) {
          return context.dataset.label + ': $' + context.parsed.y.toLocaleString();
        }
      }
    }
  }
}
{{< /chart >}}

<small>**Figure 1.** $10,000 at 7% interest a year for 50 years, with interest calculated on the principal plus the interest already earned (compound interest) or only on the $10,000 principal (simple interest)</small>

For the first few years, the two lines are hard to tell apart. After 10 years, compound interest has turned the $10,000 into $19,672, against $17,000 with simple interest. But the gap keeps widening. After 30 years, compound interest gives $76,123 against $31,000, and after 50 years, $294,570 against $45,000: about six and a half times as much.

Notice also where most of the growth happens: at the end. With compound interest, the deposit grows by $144,826 in the last 10 years alone, more than in the first 40 years put together ($139,745). The rate never changes, but the amount it applies to keeps growing, and so does every year's gain. This is the magic of compounding, and its main ingredient is time.

## Investment Returns Compound

An investment doesn't pay a fixed interest rate, but its return is usually reported as an *annualized return* (also called the [compound annual growth rate](https://en.wikipedia.org/wiki/Compound_annual_growth_rate)), which is equivalent to compound interest: it is the fixed yearly rate that, compounded, would turn the starting value into the ending value. For example, if a fund reports a return of 7% a year over 20 years, it means that $10,000 invested at the start grew to $38,697, exactly as it would have at 7% compound interest. And 7% a year is roughly the long-run return of US stocks after inflation, which is why I used it as the interest rate earlier.

But an annualized return of 7% doesn't mean the fund returned 7% every year. Real returns jump around from year to year, and the annualized return smooths them into a single number. Take a fund that drops by 10% in one year and grows by 20% in the next. $1,000 invested at the start falls to $900 ($1,000 × (1 - 10%)), then grows to $1,080 ($900 × (1 + 20%)). The annualized return is the fixed rate that would turn $1,000 into $1,080 over two years: about 3.92% a year. Note that the annualized return is not a simple average of the yearly returns, which here would be 5% ((-10% + 20%) / 2).

You can work out the annualized return for any starting value, ending value and number of years with the calculator below. It starts with the example above:

{{< annualized-return start="1000" end="1080" years="2" >}}

So when you see a long-run return like 7% a year, read it as compound interest at that rate, with a bumpy ride along the way. That is how I will use it in the rest of this post.

## Costs Compound Too

So far, we have assumed that you keep everything your investments earn. In real life, investing costs money. A common investment cost is the [total expense ratio](https://en.wikipedia.org/wiki/Total_expense_ratio) (TER) of a fund: a percentage of your money that the fund takes every year to pay for running it. Other costs include trading costs, sales charges, adviser fees, etc.

Suppose the market returns 7% a year, and you pay a fee of 2% a year. That is high for a fund's TER alone, but close to what [John C. Bogle](https://en.wikipedia.org/wiki/John_C._Bogle), the founder of Vanguard, [estimated](https://johncbogle.com/wordpress/wp-content/uploads/2010/04/FAJ-All-In-Investment-Expenses-Jan-Feb-2014.pdf) an investor in an average actively managed fund pays once all costs are added up: 2.27% a year.

The fee comes out of the return, so you keep 5% a year. Bogle called this "humble arithmetic" in a [2005 talk to the American Association of Individual Investors](https://johncbogle.com/speeches/JCB_AAII0505.pdf): "gross return, minus cost, equals net return." When returns vary from year to year, subtracting the fee from the annualized return is no longer exact, but it stays close.

Both rates compound, so the gap between them widens year after year. Here is $10,000 over 50 years:

{{< chart >}}
type: 'line',
data: {
  labels: ['0', '5', '10', '15', '20', '25', '30', '35', '40', '45', '50'],
  datasets: [
    {
      label: 'Market (7%)',
      data: [10000.0, 14025.52, 19671.51, 27590.32, 38696.84, 54274.33, 76122.55, 106765.81, 149744.58, 210024.52, 294570.25],
      borderColor: 'rgb(34, 139, 34)',
      backgroundColor: 'rgba(34, 139, 34, 0.1)',
      borderWidth: 2,
      tension: 0.3,
      pointRadius: 4
    },
    {
      label: 'You, After a 2% Fee (5%)',
      data: [10000.0, 12762.82, 16288.95, 20789.28, 26532.98, 33863.55, 43219.42, 55160.15, 70399.89, 89850.08, 114674.0],
      borderColor: 'rgb(220, 53, 69)',
      backgroundColor: 'rgba(220, 53, 69, 0.15)',
      borderWidth: 2,
      tension: 0.3,
      pointRadius: 4,
      fill: '-1'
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
        text: 'Value ($)'
      },
      ticks: {
        callback: function(value) {
          return '$' + value.toLocaleString();
        }
      }
    }
  },
  plugins: {
    legend: {
      labels: {
        usePointStyle: true,
        pointStyle: 'line'
      }
    },
    tooltip: {
      callbacks: {
        label: function(context) {
          return context.dataset.label + ': $' + context.parsed.y.toLocaleString();
        }
      }
    }
  }
}
{{< /chart >}}

<small>**Figure 2.** $10,000 over 50 years at an illustrative 7% market return, and the same investment after a 2% yearly fee; the shaded area is what the fee costs</small>

After 10 years, you have $16,289, 83% of the market's $19,672. After 50 years, you have $114,674, just 39% of the market's $294,570. The fee took less than a third of each year's return, but 61% of the final result: $179,896. In the end, the fee cost you more than you kept.

Why does the loss grow so much faster than the fee? Over the 50 years, you pay about $41,900 in fees. The rest of the loss, about $138,000, is the growth those fees would have earned if they had stayed invested. Every dollar paid in fees stops compounding for you. That is the other edge of the sword: the same compounding that grows your returns also grows your costs.

Bogle summed up both edges at the end of the same talk:

> "[I]nvestors who ignore costs are courting failure; investors who control costs are maximizing their chances of success. The long-term differences in the wealth they accumulate will be truly staggering. Why? Because for the former group, the magic of compounding returns is overwhelmed by the tyranny of compounding costs; for the latter group, the magic of compounding returns stands almost on its own." — John C. Bogle, 2005

## Is My Fund's Fee High?

I have often seen people ask whether a fund's fee is high: is 0.5% a lot? What about 1%? As we have just seen, the fee per year doesn't tell you much on its own. A better question is: what share of the final result will it take over the years I plan to invest? Here is the answer for a range of fees over the same 50 years, at the 7% return used so far and, since that is only an illustration, at 5% and 9% as well:

{{< chart >}}
type: 'bar',
data: {
  labels: ['0.03%', '0.1%', '0.25%', '0.5%', '1%', '2%'],
  datasets: [
    {
      label: '5% Market Return',
      data: [98.58, 95.35, 88.76, 78.77, 61.97, 38.23],
      backgroundColor: 'rgba(255, 165, 0, 0.6)',
      borderColor: 'rgb(255, 165, 0)',
      borderWidth: 2
    },
    {
      label: '7% Market Return',
      data: [98.61, 95.43, 88.96, 79.12, 62.53, 38.93],
      backgroundColor: 'rgba(34, 139, 34, 0.6)',
      borderColor: 'rgb(34, 139, 34)',
      borderWidth: 2
    },
    {
      label: '9% Market Return',
      data: [98.63, 95.51, 89.15, 79.46, 63.08, 39.62],
      backgroundColor: 'rgba(54, 162, 235, 0.6)',
      borderColor: 'rgb(54, 162, 235)',
      borderWidth: 2
    }
  ]
},
options: {
  scales: {
    x: {
      title: {
        display: true,
        text: 'Yearly Fee'
      }
    },
    y: {
      min: 0,
      max: 100,
      title: {
        display: true,
        text: 'Share Kept After 50 Years (%)'
      },
      ticks: {
        callback: function(value) {
          return value + '%';
        }
      }
    }
  },
  plugins: {
    tooltip: {
      callbacks: {
        label: function(context) {
          return context.dataset.label + ': you keep ' + context.parsed.y + '%';
        }
      }
    }
  }
}
{{< /chart >}}

<small>**Figure 3.** Share of the market's result you keep after 50 years, for a range of yearly fees, at illustrative market returns of 5%, 7% and 9% a year</small>

At a 7% return, a fee of 0.03% a year, which some broad [index funds](https://en.wikipedia.org/wiki/Index_fund) charge, leaves you 98.61% of the market's result after 50 years: in Figure 2, your line would closely follow the market's. At 0.5%, you keep about 79%, and at 1%, about 63%.

These numbers are for a 7% return, but as the chart shows, a higher or lower return hardly changes them. With a 2% fee, for example, you keep 38.23% of the market's result at a 5% return and 39.62% at 9%, against 38.93% at 7%. A fee does take a bigger part of each year's return when returns are low (2% is 40% of a 5% return, but 22% of a 9% one), yet the share of the final result it takes mainly grows with the size of the fee and how long you pay it. So whether a fee is high depends on what it takes over your whole investment horizon, not on how small it looks in a single year.

This also means that a low fee works whatever the market does. At 0.03% a year, you keep over 98.5% of the market's result after 50 years at all three returns. With low costs, you always keep the large majority of what the market delivers.

Couldn't a more expensive fund earn its fee back by beating the market? Some funds do, for a while. But as I explored in [The Arithmetic You Can't Beat](/posts/the-arithmetic-you-cannot-beat/), investors as a group can't: before costs, they earn the market's return, so after costs, they must trail it by what they pay.

You can't control what the market returns, but you can control what you pay. That is the first of the four rules Bogle gave at the end of his 2005 talk: "pare costs to the bone. Realize that in investing you get what you don't pay for."

## Summary

Compound interest means earning interest on past interest, so money grows faster the longer it stays invested. Investment returns are usually reported as annualized returns, which are equivalent to compound interest, even though real returns vary from year to year. Costs compound too: a fee that looks small each year takes a much larger share of the final result over decades, and that share grows with the size of the fee and how long you pay it. You can't control the market's return, but you can control what you pay, and with low costs, you keep the large majority of whatever the market delivers.
