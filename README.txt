HOTEL MENU DESK - har hotel ka alag website (multi-hotel)

SETUP (ek baar, free Spark plan kaafi hai)
1. console.firebase.google.com par naya project banayiye.
2. Build > Authentication > Sign-in method: "Google" aur "Anonymous" dono Enable karein.
3. Build > Firestore Database > Create database (production mode).
4. Computer par:  npm i -g firebase-tools  ->  firebase login  ->  firebase init hosting
   (existing project chuniye, public folder: .  |  single-page app: No  |  firestore.rules ko overwrite NA karein)
   Agar poochhe to "web app register" karein (init.js ke liye zaroori).
5. firebase deploy --only hosting,firestore
6. Authentication > Settings > Authorized domains mein aapka <project>.web.app already hota hai.

SECRET CODE
Sabhi owners ke liye ek hi code hai: firestore.rules file mein likha hai (server par check hota hai,
app ya website ke code mein nahi). Alag-alag Gmail ek hi code se register karke apna alag hotel
aur alag link paate hain. Ek Gmail ka ek hi hotel. Wahi Gmail baad mein bina code ke seedha owner banta hai.
Code badalna ho to firestore.rules mein badal kar:  firebase deploy --only firestore

LINKS
Customer link: Owner > Settings mein dikhta hai. Table QR bhi usi hotel ke hote hain.
Ek hotel ka data doosre hotel mein nahi dikhta.

DHYAN
- Dish photo aur UPI QR chhote karke save hote hain (Firestore document 1 MB tak). Lagbhag 30 photos tak theek.
- Paise ka status (paid) abhi app se set hota hai. Bahut zyada suraksha chahiye to Cloud Functions baad mein jodein.
