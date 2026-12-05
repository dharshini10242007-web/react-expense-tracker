# React Expense Tracker

Record income and expenses and see a monthly summary.
Built with React + Vite. Data is saved in `localStorage`.

## Run in VS Code

1. Unzip, then in VS Code: **File -> Open Folder -> react-expense-tracker**
2. Open the terminal (Ctrl + `) and run:

```bash
npm install
npm run dev
```

3. Open the URL shown (usually http://localhost:5173).

## Features / Tasks covered

- Add, edit and delete transactions (`useReducer`)
- Validation for title, amount, category and date
- Income, expense and balance totals using `reduce()` + `useMemo`
- Filter by month and category (both applied together)
- Category-wise bar chart using only HTML + CSS (percentage widths)
- Data saved in `localStorage`

## Push to GitHub (public repo named `react-expense-tracker`)

```bash
git init
git add .
git commit -m "Expense tracker"
git branch -M main
git remote add origin https://github.com/<your-username>/react-expense-tracker.git
git push -u origin main
```

## Deploy (Vercel or Netlify)

- Build command: `npm run build`
- Output directory: `dist`

Submit the GitHub URL and the deployed URL to your trainer.

Note: Vite 6 needs Node.js 18 or newer.
