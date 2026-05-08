# Assignment: MiniShop — prop drilling vs. `useContext`

You will build the same small shopping page twice:

1. **Part 1** — pass shared state down through props (prop drilling).
2. **Part 2** — refactor it to use `useContext` so the prop drilling goes away.

You will submit your work as **two git branches** so the before/after is easy to compare.

**Estimated time:** ~2 hours total.

---

## Setup

```bash
cd minishop
npm install
npm run dev
```

The scaffold already gives you this component tree (one file per component, all under `src/components/`):

```
App
└── Layout
    └── Page
        ├── Header
        │   ├── ThemeToggle
        │   └── CartIcon
        ├── ProductList
        │   └── ProductCard
        └── Footer
            └── ThemeLabel
```

Every component currently renders placeholder text. Your job is to make them work.

---

## Branch workflow (required)

You must submit two branches:

| Branch                  | Contains                              |
| ----------------------- | ------------------------------------- |
| `part-1-prop-drilling`  | Part 1 finished. No `useContext`.     |
| `part-2-use-context`    | Part 2 finished. Branched off Part 1. |

Steps:

```bash
# Part 1
git checkout -b part-1-prop-drilling
# ...do Part 1, commit your work...
git push -u origin part-1-prop-drilling

# Part 2 — branch FROM Part 1 so the diff shows only the refactor
git checkout -b part-2-use-context
# ...do Part 2, commit your work...
git push -u origin part-2-use-context
```

Submit links to both branches.

---

## Part 1 — Prop drilling

**Rule for Part 1: do not use `useContext` anywhere.** Pass values through props only.

### State (lives in `App.tsx`)

Declare two pieces of state in `App`:

- `theme` — either `"light"` or `"dark"`. Starts as `"light"`.
- `cart` — an array of products. Each product has `id: number`, `name: string`, `price: number`. Starts as `[]`.

Also declare two functions in `App`:

- `toggleTheme()` — flips `theme` between `"light"` and `"dark"`.
- `addToCart(product)` — appends `product` to `cart`. Adding the same product twice should produce two entries in the array (no quantity logic needed).

### What each component must do

| Component       | Must do                                                                  |
| --------------- | ------------------------------------------------------------------------ |
| `ThemeToggle`   | Render a button that calls `toggleTheme` when clicked.                   |
| `ThemeLabel`    | Render `"Dark mode"` or `"Light mode"` based on the current `theme`.     |
| `CartIcon`      | Render the current cart count, e.g. `cart: 3`.                           |
| `ProductList`   | Define at least 3 products and render a `ProductCard` for each.          |
| `ProductCard`   | Show the product's name and price, plus a button that adds it to `cart`. |
| `Layout`, `Page`, `Header`, `Footer` | Forward whatever props their children need.       |

### Prop drilling requirement

`Layout` and `Page` must receive props they do not use themselves and forward them to children. This is the "pain" you will remove in Part 2.

### TypeScript

Every component that accepts props must have an explicit prop type (`type FooProps = { ... }`). No `any`. No untyped destructuring.

### Part 1 is done when

- The dev server runs with no TypeScript errors.
- Clicking the toggle changes the footer label between `"Light mode"` and `"Dark mode"`.
- Clicking "add to cart" on any product increases the header's cart count by 1.
- `Layout` and `Page` each have at least one prop they only forward.

Commit and push to `part-1-prop-drilling`.

---

## Part 2 — Refactor to `useContext`

Branch off `part-1-prop-drilling` so your diff shows the refactor only.

### Create two contexts under `src/contexts/`

- `src/contexts/ThemeContext.tsx` — exports `ThemeContext` and a `ThemeProvider` component. The provider owns the `theme` state and `toggleTheme` function. Its context value is `{ theme, toggleTheme }`.
- `src/contexts/CartContext.tsx` — exports `CartContext` and a `CartProvider` component. The provider owns the `cart` state and `addToCart` function. Its context value is `{ cart, addToCart }`.

### Wire the providers in

In `src/main.tsx`, wrap `<App />` with both providers:

```tsx
<ThemeProvider>
  <CartProvider>
    <App />
  </CartProvider>
</ThemeProvider>
```

`App.tsx` should no longer hold any of the theme or cart state — that has moved into the providers.

### Update each leaf component

Each leaf (`ThemeToggle`, `ThemeLabel`, `CartIcon`, `ProductCard`) reads what it needs directly via `useContext`. None of them should receive theme or cart values via props anymore.

### Remove the drilling

`Layout`, `Page`, `Header`, `Footer` should no longer accept or forward any theme/cart props. If a component ends up with zero props, that is correct.

### Part 2 is done when

- The app behaves identically to Part 1 (same toggle, same cart count).
- No component receives a prop only to forward it.
- `App.tsx` does not call `useState` for theme or cart.
- `git diff part-1-prop-drilling..part-2-use-context` cleanly shows the refactor.

Commit and push to `part-2-use-context`.

---

## Stretch goals (optional)

Do these on a third branch `part-3-stretch` if you finish early.

- **Custom hooks with guards.** Write `useTheme()` and `useCart()` hooks that wrap `useContext` and `throw new Error("useTheme must be used inside ThemeProvider")` if the context is missing. Replace every `useContext(...)` call with these hooks.
- **`removeFromCart`.** Add it to `CartContext` and use it in a small `<CartDrawer />` component that lives somewhere deep in the tree.
- **Persist the cart.** Have `CartProvider` read/write `cart` to `localStorage`.
- **`UserContext`.** Add a third context with `{ name }` so `Header` can render `Hello, <name>`.

---

## Grading

| Criterion                                                                | Weight |
| ------------------------------------------------------------------------ | ------ |
| Part 1 builds and runs; toggle and cart work                             | 25%    |
| Part 1 actually drills props through `Layout` and `Page`                 | 15%    |
| Part 1 components have explicit TypeScript prop types                    | 10%    |
| Part 2 builds and runs; behavior matches Part 1                          | 25%    |
| Part 2 has zero forwarding-only props; `App.tsx` no longer holds state   | 15%    |
| Both branches are pushed and the Part 2 diff shows only the refactor     | 10%    |

Stretch goals are extra credit.
