# RepoRadar

RepoRadar is a responsive GitHub repository explorer built with React and Vite. Search public projects, compare activity, filter by language, and save favourites in your browser.

## Problem statement

Discovering useful open-source projects across GitHub can be time-consuming. RepoRadar brings repository search, activity metrics, and a personal shortlist into one dashboard.

## Features

- Search by keyword or choose a suggested topic, with keyboard submission and empty-input validation.
- Sort by stars, forks, or most recent update using GitHub's search API.
- Filter the current page by programming language, including languages present in its results.
- Browse paginated results with repository details, links, license information, and activity metrics.
- Save and remove favourites using localStorage.
- Responsive layouts, keyboard focus states, loading skeletons, retryable errors, and empty states.

## Technology

React, JavaScript, Vite, Tailwind CSS 4, Lucide React, and the browser Fetch API. No backend or API key is required.

## API integration

The application calls the [GitHub REST API search endpoint](https://docs.github.com/en/rest/search/search#search-repositories). Requests include the keyword, sort order, page number, and 12 results per page. The service validates responses and translates connection, rate-limit, validation, and server failures into friendly messages. An AbortController and effect cleanup prevent outdated responses from replacing newer results.

GitHub exposes at most 1,000 results per search and rate-limits unauthenticated requests. Pagination respects that window. Language filtering is local to the fetched page, so it does not change GitHub's total count. Search runs on submission or topic selection, never on each keystroke. GitHub may mark results incomplete, which the interface reports.

## Getting started

Use Node.js 20.19+ on the 20.x line or Node.js 22.12+.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. To create and preview the production build:

```sh
npm run build
npm run preview
```

Run the utility and API service tests with `npm test`. Tests use isolated fetch stubs to exercise failures without consuming GitHub's rate limit.

## Project structure

```text
public/                 Favicon
src/
  components/           Navigation, hero, cards, and results states
  hooks/                Repository requests and persisted favourites
  services/             GitHub API integration
  utils/                Date, number, and pagination helpers
  App.jsx               Dashboard state and composition
  main.jsx              React entry point
  index.css             Tailwind and dashboard styles
tests/                  Node test runner suites
vite.config.js          Vite and Tailwind plugins
```

## Screenshots

*Desktop dashboard screenshot placeholder.*

*Mobile dashboard screenshot placeholder.*

## Deployment

Import the GitHub repository into Vercel, select the Vite preset, use `npm run build` as the build command and `dist` as the output directory. No environment variables are needed. The app uses a single page with anchor navigation, so no rewrite configuration is required.

**Deployment URL:** Not deployed yet.

## Future improvements

- Add an optional theme preference and local search history.
- Add browser-based end-to-end tests for responsive layouts and interaction flows.
- Support optional server-side language qualifiers for filtering across the full result set.
