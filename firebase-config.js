// GitHub Pages par hosting ho to yahan apna Firebase config paste karein
// (Firebase console > Project settings > Your apps > Web app > Config).
// Firebase Hosting par ye file khali chhod sakte hain.
window.FIREBASE_CONFIG = {
  apiKey: "", authDomain: "", projectId: "", appId: ""
};
if (window.firebase && !firebase.apps.length && FIREBASE_CONFIG.apiKey) firebase.initializeApp(FIREBASE_CONFIG);
