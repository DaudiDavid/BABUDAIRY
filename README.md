# BabuDairy

A lightweight, offline-first web application built to help small-scale Kenyan dairy farmers track daily milk yields, manage morning *duka* bulk sales and evening gate pickups, calculate customer balances, and monitor true net farm profit.

## Why I Built This
For decades, my grandparents woke up at 4:00 AM every day—milking their cattle and cycling kilometers through the dawn to sell milk so I could go to school. Today, at 80 years old and having lost sight in one eye, my grandfather can no longer make those morning rides, yet his love for dairy farming remains unchanged.

I built **BabuDairy** to honor their sacrifice and solve a real operational challenge on their farm: replacing fragile paper notebooks with a simple, offline-ready digital ledger. It tracks daily milk yields, morning wholesale *duka* collections, evening neighbor pickups, M-Pesa balances, and feed expenses—ensuring not a single shilling is lost.


## Key Features
- Daily Milk Production Log: Records morning and evening yields per cow minus household consumption to show milk available for sale.
- Duka & Customer Management:Separates morning wholesale *dukas* from evening home-pickup customers with custom per-liter pricing and duplicate prevention.
- Billing & M-Pesa/Cash Ledger:Automatically calculates total liters taken, total billed (KES), payments received, and pending balances per customer.
- Herd Health & Feed Expense Tracker: Logs dairy meal, fodder, minerals, and veterinary costs to compute live true net profit.
- Offline Persistence: Uses browser `localStorage` so the app works reliably on the farm without mobile data.

## Tech Stack
- HTML5, CSS3 (Responsive Mobile-First Grid), Vanilla JavaScript (`localStorage`)
