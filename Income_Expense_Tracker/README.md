# Pennywise — Income & Expense Tracker

A responsive browser-based income and expense tracker built with HTML5, CSS3 and vanilla JavaScript (ES6+).

## Features
- Add transactions with description, amount, income/expense type, category and date.
- Instantly calculate total income, total expenses and available balance.
- Edit and delete transactions.
- Search transactions and filter by type.
- Validate required fields and positive amounts with clear messages.
- Persist transactions and theme preference with `localStorage`.
- Friendly empty state, responsive layout and dark/light mode.
- Export transaction records as CSV.

## Files
- `index.html` — semantic page structure and labelled form controls.
- `style.css` — visual styling, layout, breakpoints and dark theme.
- `script.js` — validation, event handling, calculations, DOM updates and storage.

## Run locally
Open `index.html` in a browser, or open the folder in VS Code and use Live Server. No frameworks or package installation are required.

## AI assistance disclosure
AI assistance was used for initial planning, code drafting, debugging guidance and explanations. Review and understand the code before submission.

## Testing checklist
1. Add an income and an expense; check all summary cards.
2. Submit blank fields and a zero/negative amount; check validation.
3. Edit and delete a transaction; check the totals.
4. Refresh the page; check that transactions persist.
5. Search and filter transactions.
6. Toggle dark/light mode and refresh.
7. Export CSV.
8. Test desktop, tablet and mobile widths.

## GitHub Pages deployment
Push the files to GitHub. Open repository **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/ (root)`, then save. Copy the published URL once deployment completes.

Transactions are stored locally in the current browser and are not uploaded to a server.
