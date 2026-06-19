# Product Store SPA

A React single-page application that fetches products from the [Fake Store API](https://fakestoreapi.com/), with real-time search and category filtering.

## Install and Run

```bash
npm install
npm start
```

The app runs at [http://localhost:3000](http://localhost:3000).

## Tools and Libraries

- **React** — UI and state management (`useState`, `useEffect`, `useMemo`, `useCallback`)
- **CSS3** — Styling and responsive layout
- **Fetch API** — Data fetching from Fake Store API
- **Create React App** — Project setup and build tooling

## Project Structure

```
src/
├── components/
│   ├── Button/
│   ├── Card/
│   ├── CategoryTabs/
│   ├── LoadingSpinner/
│   └── SearchBar/
├── hooks/
│   ├── useFilteredProducts.js
│   └── useProducts.js
├── App.js
└── App.css
```

## Challenges and Solutions

1. **Avoiding unnecessary re-renders** — Filtering logic is wrapped in `useMemo` inside `useFilteredProducts`, and the `Card` component uses `React.memo` so individual cards do not re-render when unrelated state changes.

2. **Responsive layout** — CSS Grid with media queries adjusts the product grid from multiple columns on desktop, to two columns on tablet, to a single column on mobile.
