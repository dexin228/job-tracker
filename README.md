# Job Tracker

A small React app for tracking job applications: add an application, change its status, filter by status and delete it. Data is saved in the browser (localStorage), so it stays after a page reload.

## Features

- Add an application with company, position and an optional link
- Change status: Applied, Interview, Offer, Rejected
- Filter the list by status, with a count on every filter
- Data persists in localStorage

## Tech stack

React 18, Vite, plain CSS

## Run locally

```bash
npm install
npm run dev
```

Then open the address shown in the terminal (usually http://localhost:5173).

## What I learned

- **State management:** I used `useState` to store the list of applications, the active filter and the form fields.
- **Controlled forms:** I connected inputs to state with `onChange`, so React always knows the current value of each field.
- **Side effects:** I used `useEffect` to save the list to localStorage every time it changes, and loaded it back when the page opens.
- **Updating state without mutating it:** I used `map`, `filter` and the spread operator to change, add and remove items.
- **Rendering lists:** I displayed the applications with `map` and gave each item a unique `key`.
- **Conditional rendering:** The app shows different messages for an empty list and for an empty filter result.
- **Derived data:** The counts on the filter buttons are calculated from the current list instead of being stored separately.
- **Tooling:** I set up a React project with Vite, ran it locally with npm and published it on GitHub.

## Ideas for the next version

- Notes and interview dates for each application
- Sorting and search
- Unit tests with Vitest and React Testing Library
