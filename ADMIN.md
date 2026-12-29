# VELMORA admin

Needs Node.js 22.13 or newer. No packages to install.

1. In this folder run:  node server.js
2. The first run prints the admin password once. Shop: http://localhost:8000  Admin: http://localhost:8000/admin
3. Change the password:  node server.js set-password "your-new-long-password"  then restart.

Always open the shop through this server. Opening the HTML files directly shows the old built-in product list.

## Going live
- Use a Node host with a persistent disk (GitHub Pages or plain static hosting will not work).
- Set NODE_ENV=production (secure cookie) and serve over HTTPS. Set DATA_DIR to the persistent disk.
- Set ADMIN_PASSWORD for the first run.
- Back up the data folder: it holds the database and uploaded photos. Never upload an empty one over it.
- seed.json only fills a brand-new database; editing it later changes nothing.
