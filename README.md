# Company story from filings

One page that turns a company's filings (JSON) into a plain story. No build step: open `index.html`.

- `clean.js`: reads raw filings, returns yearly figures, events and a list of problems. Input is not changed.
- `index.html`: draws the page. `sample.js` holds the sample data.
- `test-company.json`, `clean-company.json`, `long-company.json`: made-up test inputs.

Choices: the later accounts win when a year is filed twice; missing years stay blank; a suspected unit mistake is corrected, marked and shown with the original.

Limits: the unit check needs accounts for the years on both sides.
