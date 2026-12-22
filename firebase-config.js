// ১) Firebase console → Project settings → General → "Your apps" → Web app (</>) → firebaseConfig
//    নিচের PASTE_... জায়গাগুলোতে নিজের মান বসাও।
window.BB_FIREBASE = {
  apiKey: "AIzaSyBYcswrWMJuY4omKBoTzAyyD7VUtfNxkW4",
  authDomain: "boltebolte-2027.firebaseapp.com",
  projectId: "boltebolte-2027",
  storageBucket: "boltebolte-2027.firebasestorage.app",
  messagingSenderId: "927279614122",
  appId: "1:927279614122:web:19980f0394fa4cb40728d3"
};

// ২) অ্যাডমিন — যে Google ইমেইল দিয়ে লগইন করলে অ্যাডমিন পোর্টাল খুলবে।
//    firestore.rules ফাইলেও একই ইমেইল বসাতে হবে।
window.BB_ADMINS = ["thetechachiever@gmail.com"];

// ৩) App Check — reCAPTCHA Enterprise-এর site key (গোপন নয়)। AI চালাতে এটা লাগবে।
window.BB_APPCHECK = "6LeY9E0uAAAAADxnPTNlThKler344Bc3XYoCvFAU";
