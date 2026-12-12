# Session 40 – React Router & Installing a Project with Vite

Rebuilt from the **iNSTANT FULL-ON-SW** recording *"session-40_2026-11-18_React router&Install project with vite"*.

## What the session covered
1. **Pages in the CRA app** – `About/AboutPage.js` (Navbar + Details), `Download/DownloadPage.js` (Navbar + Contact); rendering a page directly from `index.js` first.
2. **React Router** – `npm i react-router` / `react-router-dom@7`, then in `index.js`:
   ```js
   const ahmed = createBrowserRouter([{ path: "/", element: <App/> }, { path: "/about", element: <AboutPage/> }])
   root.render(<RouterProvider router={ahmed}/>)
   ```
   and replacing `<a href>` with `<NavLink to="/about">` in the Navbar.
3. **Vite** – `npm create vite@latest instantvite37` (React + JavaScript), `npm install`, `npm run dev`, the structure (`index.html` → `src/main.jsx` → `App.jsx`).
4. **Tailwind CSS v4 with Vite** – `npm install tailwindcss @tailwindcss/vite`, add `tailwindcss()` to `vite.config.js`, `@import "tailwindcss";` in `index.css`.
5. Converting the earlier Tailwind "School Clinic" page into components: `Header`, `School`, `Touch`, `About`, `Footer` + a **Flowbite** navbar, then adding React Router to the Vite project.

## Project
Vite + Tailwind v4 + React Router: Home (`/`), About (`/about`) and Download/Contact (`/download`) pages sharing the Navbar and Footer, with `NavLink` active styles and a 404 route.

```bash
npm install
npm run dev
```
