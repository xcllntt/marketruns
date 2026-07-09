# MarketRuns 🧺

**Know wetin your pot go cost before you enter market.**

MarketRuns is a free, offline-capable food-cost calculator and market list built for Nigerians. No signup, no ads, no wahala — pick a pot, see the full ingredient cost at *your* market's prices, tick things off as you buy, and settle the eternal cook-vs-buka debate with actual numbers.

**👉 Use it here: https://xcllntt.github.io/marketruns/**

## The problem

Every Nigerian who has ever carried a market bag knows these questions:

- *"How much will one pot of jollof for 6 actually cost me?"*
- *"I have ₦15k — will it cover this soup or not?"*
- *"Wait, how much have I spent so far in this market?"*
- *"Is cooking at home really cheaper than ordering, with these prices?"*

Food inflation means the answers change every month, and nobody wants to do the maths standing in front of the pepper seller. MarketRuns does it instantly.

## What it does

| Tab | What it answers |
|---|---|
| 🍲 **Cook Am** | Pick a dish (jollof, egusi, efo riro, pepper soup…) + how many plates → full scaled ingredient list with cost per item, total pot cost, and cost per plate |
| 🧺 **Market List** | One tap sends a whole recipe to your list. Set a budget, tick items as you buy, edit the real price you paid — running totals and "still remain" update live |
| ⚖️ **Cook vs Buy** | Your pot's per-plate cost vs buka/delivery price → savings per plate, per month, and how many *free plates* that saving buys |

## Built for Nigerian reality

- **Your market, your prices** — every ingredient price is tap-to-edit and remembered on your device. Defaults are typical Lagos-ish prices, but Mile 12 no be Wuse, so edit freely.
- **Market-real units** — kg, litres, cups, bunches, tubers, wraps. Whole items (ponmo, dry fish, sachets) round *up* because market no dey sell half ponmo.
- **12 real dishes** — jollof, fried rice, egusi, efo riro, ogbono, okra, stew, beans + dodo, moi moi, goat pepper soup, asaro, jollof spaghetti. Quantities scale with your plate count.
- **Works offline** — it's a PWA; once loaded it works with zero network. Add to Home Screen and use it inside the market.
- **Tiny & private** — no frameworks, no external requests, everything stays in your phone's localStorage.

## Run locally

It's a static site — no build step:

```bash
git clone https://github.com/xcllntt/marketruns.git
cd marketruns
python3 -m http.server 8080   # then open http://localhost:8080
```

## Disclaimer

Estimates only. Actual prices depend on your market, your bargaining power, and whether the seller likes your face. Recipe quantities are sensible home-pot averages — adjust to taste.

---

Made with 🇳🇬 pepper (plenty).
