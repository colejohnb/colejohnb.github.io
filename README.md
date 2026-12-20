# John Cole | Operations Strategy & Analytics

[Open the live portfolio](https://colejohnb.github.io/)

The three projects below cover admissions analytics, prediction and loan defaults. The [coursework overview](https://colejohnb.github.io/#software-coursework) summarizes all 13 modules.

| Case study | What I built and found |
| --- | --- |
| [Loan default analysis](https://colejohnb.github.io/loan-defaults/) | An interactive explorer that shows how the relationship between loan amount and recorded default varied by term |
| [Admissions prediction](https://colejohnb.github.io/#neural-network) | A neural network built in NumPy and a fine-tuned DistilBERT model evaluated on the same 4,879 held-out records, with Flask serving predictions |
| [Admissions data pipeline](https://colejohnb.github.io/#admissions-pipeline) | Flask queues jobs through RabbitMQ. A Python worker scrapes [The GradCafe](https://www.thegradcafe.com/), where graduate school applicants share application details and results, then cleans records and updates PostgreSQL or recomputes 11 dashboard analyses on request. I later trained and evaluated both models on the cleaned records. The Flask form serves DistilBERT predictions independently of dashboard refreshes. |

## Run the portfolio locally

Clone this repository and open [index.html](index.html) in a browser. The website and its chart use standard HTML, CSS, and JavaScript and need no package installation or build step. GitHub Pages serves the root of the `main` branch.

The site describes the course projects and illustrates their results. The case studies link to the relevant coursework and source files.

## Loan Default Explorer

Open [the live dashboard](https://colejohnb.github.io/loan-defaults/) or `loan-defaults/index.html` locally. Start with the loan term comparison, then use the region filter to explore recorded default rates by borrower age and loan-amount quartile. The record-inclusion control compares missing-data rules across the full dataset.

Among 360-month loans, recorded defaults fell from 30.18% (8,315 of 27,551) in the lowest loan-amount quartile to 21.37% (7,053 of 33,010) in the highest. Among 181–359-month loans, the rates were 32.82% (1,351 of 4,116) and 33.19% (541 of 1,630). The amount cutoffs are fixed across all terms. Loans with 360-month terms accounted for about 82% of the 148,670 records. These are observed associations in the pre-pandemic 2019 dataset.

The [coursework analysis](https://github.com/colejohnb/jhu-python-coursework/tree/main/module_10) documents the pandas preparation and produces `reports/loan_terms_rates.csv`. The term table covers all regions and excludes 41 records with missing terms. The coursework labels the last band as ≥360 months, which consists entirely of 360-month loans in this dataset.

The browser loads only aggregate counts. Each displayed age and amount group has at least 100 records. The all-region groups use counts combined before applying that threshold. The source is the [Loan Default Dataset](https://www.kaggle.com/datasets/yasserh/loan-default-dataset), version 1.
