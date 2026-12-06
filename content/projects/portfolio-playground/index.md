---
title: "Portfolio Playground"
aliases: ["/tags/next.js/", "/tags/fastapi/", "/tags/yfinance/"]
lastmod: 2026-11-08
summary: "A web app for building custom investment portfolios, visualizing historical performance, and comparing risk/return metrics."
description: "Portfolio Playground: a free web app to build weighted portfolios from Yahoo Finance data and backtest returns, volatility, Sharpe ratio, and drawdown."
weight: 1
showDate: false
showReadingTime: false
showComments: false
---

<style>
.project-btn-group {
  display: flex;
  gap: 1rem;
  margin: 1.5rem 0;
  flex-wrap: wrap;
}
.project-btn {
  display: inline-block;
  padding: 0.6rem 1.5rem;
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  color: white !important;
  font-weight: 600;
  font-size: 0.95rem;
  border-radius: 0.5rem;
  text-decoration: none !important;
  box-shadow: 0 4px 14px rgba(59, 130, 246, 0.3);
  transition: transform 0.2s, box-shadow 0.2s;
}
.project-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(59, 130, 246, 0.4);
}
</style>

<div class="project-btn-group">
  <a href="https://portfolio-playground-frontend.vercel.app/" target="_blank" class="project-btn">Website</a>
  <a href="https://github.com/jianchao-li/portfolio-playground" target="_blank" class="project-btn">Source Code</a>
</div>

{{< video src="demo.mp4" autoplay="true" loop="true" muted="true" >}}

[Portfolio Playground](https://portfolio-playground-frontend.vercel.app/) lets you build custom investment portfolios from real market data, visualize their historical performance, and compare key risk/return metrics side by side. Here's what it can do.

**Portfolio Builder.** You search for any ticker symbol with autocomplete powered by Yahoo Finance search, assign percentage weights, and create a named portfolio. Want to compare a tech-heavy portfolio against a diversified index fund? Build both and see the results immediately.

**Preset Portfolios.** For quick benchmarking, there are one-click presets: S&P 500 (VOO), NASDAQ 100 (QQQ), Developed Markets ex-US (VEA), Emerging Markets (VWO), Gold (GLD), Bitcoin (IBIT), and Volatility (VIXY). These make it easy to compare your custom portfolio against common benchmarks.

**Performance Chart.** All portfolios are plotted on a normalized $100-start line chart with a configurable date range. The normalization makes comparison fair regardless of actual share prices. Interactive tooltips and hover highlighting let you drill into specific dates and portfolios.

{{< figure src="performance.png" alt="Line chart of several portfolios growing from a common $100 starting value over time" caption="Performance chart comparing multiple portfolios, normalized to a $100 starting value." >}}

**Statistics Table.** A side-by-side comparison of Total Return, Annualized Return, Volatility, Sharpe Ratio, and Max Drawdown. Each metric has a tooltip explaining what it measures.

{{< figure src="statistics.png" alt="Table comparing total return, annualized return, volatility, Sharpe ratio, and max drawdown across portfolios" caption="Statistics table showing key risk and return metrics for each portfolio." >}}

**Multi-Currency Support.** You can view all results in any of 40 currencies — from major ones like USD, EUR, GBP, JPY, and CHF to emerging-market currencies like BRL, CNY, INR, and KRW. The app fetches real exchange rates and applies the conversion, so you can see how your portfolio performs in the currency you actually spend.

**Asset Allocation View.** Hover over any portfolio chip to see a donut chart breakdown of its holdings and weights. It's a small detail, but it makes it much easier to remember what's inside each portfolio when you're comparing several at once.

{{< figure src="donut.png" alt="Donut chart showing the holdings and percentage weights of one portfolio" caption="Asset allocation donut chart showing portfolio holdings and weights on hover." >}}

For the story of how I built it with 100% AI-written code, see [Vibe Coding Portfolio Playground](/posts/vibe-coding-portfolio-playground/).

## Methodology

- Prices are daily adjusted closes from Yahoo Finance (via yfinance), so dividends and splits are reflected.
- By default, each portfolio is buy-and-hold: weights are set on the start date and then drift with market movements. You can choose monthly, quarterly or annual rebalancing instead.
- Calculations are done in USD, and assets are assumed to be USD-priced; other currencies are applied as a conversion of the USD result.
- Annualized figures assume 252 trading days per year. The Sharpe ratio uses the average 3-month US T-bill yield as the risk-free rate, regardless of the display currency.
- A portfolio's history is limited by its youngest asset, so recently launched tickers (e.g. IBIT, launched in 2024) give short histories.

## Disclaimers

This page and the accompanying [webapp](https://portfolio-playground-frontend.vercel.app/) are for informational and educational purposes only. I am not a professional investor or financial advisor, nor do I claim to be, and use of [this webapp](https://portfolio-playground-frontend.vercel.app/) does not create an advisory relationship. Data may be inaccurate, delayed, or incomplete, and I do not accept responsibility for any such inaccuracies. The content reflects my personal research and understanding and should not be interpreted as professional advice. You are solely responsible for your financial decisions — consult a qualified financial professional before making investment decisions.

The [webapp](https://portfolio-playground-frontend.vercel.app/) is deployed using free tiers of [Render](https://render.com/) and [Vercel](https://vercel.com/), so its availability is not guaranteed.
