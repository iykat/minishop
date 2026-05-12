# Assignment: Basic Data Fetching with `useState` + `useEffect`

This is a short warm-up before we start learning **TanStack Query (React Query)**.
You will fetch a list of "minishops" from a tiny local API and render them on the page —
using only `useState`, `useEffect`, and `axios`. No external data libraries yet.

**Estimated time:** ~20–30 minutes.

---

## Setup

This branch already has everything wired up for you:

- `axios` is installed.
- `json-server` is installed as a dev dependency.
- `db.json` at the project root contains the minishops data.
- A `serve-json` script is registered in `package.json`.
- `src/components/MiniShopsPage.tsx` is a stub component that `App.tsx` already renders.

You will need **two terminals**:

```bash
# Terminal 1 — start the fake API on http://localhost:4000
npm run serve-json

# Terminal 2 — start the Vite dev server
npm run dev
```

Confirm the API is up by visiting <http://localhost:4000/minishops> in your
browser. You should see a JSON array of shops.

---

## Your task

Open `src/components/MiniShopsPage.tsx` and **replace the stub** with a real
component that:

1. Fetches `http://localhost:4000/minishops` with `axios` inside a `useEffect`.
2. Tracks two pieces of state with `useState`:
   - `isLoading` — `true` while the request is in flight, `false` once it resolves.
   - `data` — the array of minishops returned from the API. Starts as `[]`.
3. While loading, renders `<h2>Loading...</h2>`.
4. Once loaded, renders an `<h2>MiniShops</h2>` heading and a `<div>` for each
   shop showing its `name`.

For reference, the shape we built in class for `SuperHeroesPage` looked like this:

```jsx
import { useState, useEffect } from 'react'
import axios from 'axios'

export const SuperHeroesPage = () => {
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])

  useEffect(() => {
    axios.get('http://localhost:4000/superheroes').then(res => {
      setData(res.data)
      setIsLoading(false)
    })
  }, [])

  if (isLoading) {
    return <h2>Loading...</h2>
  }

  return (
    <>
      <h2>Super Heroes Page</h2>
      {data.map(hero => {
        return <div>{hero.name}</div>
      })}
    </>
  )
}
```

Your `MiniShopsPage` should follow the same shape — but for minishops, and
written in TypeScript (this project uses `.tsx`).

### TypeScript expectations

- Declare a type for a minishop, e.g.

  ```ts
  type MiniShop = {
    id: number
    name: string
    category: string
    location: string
  }
  ```

- Type the `data` state as `MiniShop[]`.
- No `any`.
- Give each rendered `<div>` a `key` prop (use `shop.id`).

---

## Done when

- `npm run dev` shows the dev server with no TypeScript errors.
- With `npm run serve-json` running, the page briefly shows "Loading..." and
  then renders the five minishop names from `db.json`.
- The component uses **only** `useState` and `useEffect` — no React Query,
  no SWR, no custom data-fetching hooks.

Commit your work on this branch (`exercise-data-fetching`) and push it.

---

## Why we're doing this

Next we'll rewrite this exact page with **TanStack Query** and you'll see how
much of the boilerplate (loading state, manual `useEffect`, manual state
updates, no caching, no retries, no refetching) disappears. To appreciate
what a data-fetching library buys you, you first need to feel the pain of
doing it by hand.
