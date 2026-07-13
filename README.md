# Kindling Collective — starter site

React + React Router (`react-router-dom`) + plain JS, built with Vite.

## Run it

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## Structure

```
src/
  App.jsx              routes: / /about /contact /sponsor
  components/
    Layout.jsx          Navbar + <Outlet /> + Footer, shared on every page
    Navbar.jsx          NavLink-driven nav (edit the LINKS array to add/remove pages)
    Hero.jsx            the hero section — swap copy + the "pin card" stats here
    Footer.jsx
  pages/
    Home.jsx, About.jsx, Contact.jsx, Sponsor.jsx
  index.css             all design tokens (colors, fonts) live at the top as CSS variables
```

## Where to make it yours

- **Colors/fonts**: edit the `:root` variables at the top of `src/index.css`.
- **Nav links**: edit the `LINKS` array in `src/components/Navbar.jsx`.
- **Hero text/image**: edit `src/components/Hero.jsx`. To use a real photo instead of the
  pinned stat cards, replace the `.hero-art` block with an `<img>` tag.
- **Org name**: search for "Kindling Collective" across the `src/` folder and replace.
- **Contact form**: `src/pages/Contact.jsx` currently just logs to the console on submit —
  wire `handleSubmit` up to your backend or a form service (e.g. Formspree, Getform).

## Adding a new page

1. Create `src/pages/YourPage.jsx`.
2. Add a `<Route path="/yourpage" element={<YourPage />} />` in `src/App.jsx`.
3. Add `{ to: '/yourpage', label: 'Your Page' }` to the `LINKS` array in `Navbar.jsx`.
