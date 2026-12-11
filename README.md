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

- Managing state with `useState`
- Saving data with `useEffect` and localStorage
- Rendering lists and handling forms in React

## Ideas for the next version

- Notes and interview dates for each application
- Sorting and search
- Unit tests with Vitest and React Testing Library
