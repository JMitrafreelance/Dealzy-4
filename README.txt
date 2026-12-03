DEALZY FRONTEND — QUICK START

1. Unzip the project folder.
2. Open index.html in a modern browser. For best results, run with VS Code Live Server.
3. Admin login:
   Username: Admin
   Password: Admin12-
4. Open the Admin dashboard from the top-right link, or go to login.html.
5. Add, edit or delete products in the dashboard. Product changes are stored in this browser's localStorage and appear on the storefront in the same browser.

FILES
- index.html       Storefront
- styles.css      Responsive styling for storefront and admin pages
- app.js          Hero slider, product cards and demo bag counter
- login.html      Admin login page
- login.js        Demo login logic
- admin.html      Product management dashboard
- admin.js        Add/edit/delete product logic

IMPORTANT LIMITATIONS
This is a frontend-only demonstration. The username and password are visible in client-side JavaScript and are NOT secure authentication. Product data is stored only in the current browser (localStorage), not in a shared database. Do not deploy this as a production admin system. For a real store, add a backend API, database, server-side password hashing, sessions, validation and authorization.

Images are loaded from Unsplash URLs and require an internet connection. You can replace image URLs from the admin dashboard.
