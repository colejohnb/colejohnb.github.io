# John Cole | Operations Strategy & Analytics

[Open the live portfolio](https://colejohnb.github.io/)

This site presents three projects from my Johns Hopkins coursework in Python. It includes an interactive illustration of a missing-data finding and short descriptions of all 13 course modules.

| Case study | What I used |
| --- | --- |
| Admissions prediction | NumPy for a neural network built from scratch, PyTorch and DistilBERT for the second model, and Flask to serve predictions |
| Loan default analysis | pandas to audit missing values and Dash to explore differences by borrower and loan characteristics |
| Admissions dashboard | Flask, PostgreSQL, RabbitMQ, Docker Compose, and AWS EC2 |

## Run the portfolio locally

Clone this repository and open [index.html](index.html) in a browser. The website and its chart use standard HTML, CSS, and JavaScript and need no package installation or build step. GitHub Pages serves the root of the `main` branch.

The site describes the course projects and illustrates their results. Their Python implementations, datasets, and environment files are in the private course repository.

## Loan Default Explorer

Open [the live dashboard](https://colejohnb.github.io/loan-defaults/) or `loan-defaults/index.html` locally. Use the region filter to explore recorded default rates by borrower age and loan-amount quartile. The independent record-inclusion control compares missing-data rules across the full dataset.

The browser loads only aggregate counts. Each displayed age and amount group has at least 100 records. The all-region groups use counts combined before applying that threshold. The source is the [Loan Default Dataset](https://www.kaggle.com/datasets/yasserh/loan-default-dataset), version 1.
