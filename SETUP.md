# Turning on login (about 15 minutes, free Spark plan)

1. At console.firebase.google.com create a project, then add a Web app.
2. Copy its apiKey, authDomain, projectId and appId into js/firebase-config.js.
3. Authentication > Sign-in method: enable Email/Password and Google.
4. Firestore Database > Create database (production mode). Open Rules, paste firestore.rules, Publish.
5. Run the site from a web server, not by double-clicking: in this folder run `python -m http.server 8000`, then open http://localhost:8000
6. Before going live, add your domain under Authentication > Settings > Authorized domains.

Order status: Firestore > users > (user) > orders > set status to Processing, Shipped, Delivered or Cancelled.

Notes
- Mobile login stores a number-to-email lookup, so someone who knows a registered number could find its email. Numbers are not OTP-verified.
- Profile photos are shrunk and saved in Firestore.
- Orders placed while logged out are not added to an account.
- Update privacy.html to say that account data is stored in Google Firebase.
