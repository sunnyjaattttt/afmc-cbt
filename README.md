# Sunny Prep · AFMC CBT · NEET 2026 practice

A browser-based practice tool for students preparing for NEET. Students can work through a mock paper, enter answers in a 180-question OMR grid, and review errors after submission.

## Try it locally

Install Python 3, clone this repository and start a local web server from the project root.

```sh
git clone https://github.com/sunnyjaattttt/afmc-cbt.git
cd afmc-cbt
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000 in a browser. The local server serves the front end only. The sign-in screen uses Firebase Authentication and Firestore configured in `auth.js`. For development, use a separate Firebase project with test accounts and synthetic data. Avoid writing test records to the live project.

## Review a practice session

1. Select a paper and read the exam mode rules before starting.
2. Answer a question and check its status in the question palette.
3. Open Quick OMR Entry and verify that the same option is selected.
4. Submit the practice attempt. When analysis is available, compare the paper report with the Mistake Notebook.

## Report a problem

Include the browser, device, paper identifier, question number, steps to reproduce, expected result and actual result. Remove personal details and login information from screenshots.

## Content and licensing

Check permissions before redistributing exam papers, answer keys or revision material. Code and study materials may have different rights holders.
