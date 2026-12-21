// ১) Firebase console → Project settings → General → "Your apps" → Web app (</>) → firebaseConfig
//    নিচের PASTE_... জায়গাগুলোতে নিজের মান বসাও।
window.BB_FIREBASE = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  storageBucket: "PASTE_PROJECT_ID.appspot.com",
  messagingSenderId: "PASTE_SENDER_ID",
  appId: "PASTE_APP_ID"
};

// ২) অ্যাডমিন — যে Google ইমেইল দিয়ে লগইন করলে অ্যাডমিন পোর্টাল খুলবে।
//    firestore.rules ফাইলেও একই ইমেইল বসাতে হবে।
window.BB_ADMINS = ["thetechachiever@gmail.com"];
