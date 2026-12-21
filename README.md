# Bolte Bolte — টেস্ট ভার্সন

বাংলা ও হিন্দি ভাষাভাষীদের জন্য বলে বলে ইংরেজি শেখার অ্যাপ (প্রাইভেট টেস্ট)।

**খুলুন:** https://raja2025-tech.github.io/boltebolte/
**অ্যাডমিন পোর্টাল:** https://raja2025-tech.github.io/boltebolte/#admin (শুধু অ্যাডমিন ইমেইলে)

## Firebase সেটআপ (একবার, ~১০ মিনিট)
1. https://console.firebase.google.com → **Add project** (যেমন `boltebolte`)।
2. **Build → Authentication → Get started → Sign-in method → Google → Enable**।
3. Authentication → **Settings → Authorized domains → Add domain** → `raja2025-tech.github.io`।
4. **Build → Firestore Database → Create database** (Production mode, region `asia-south1` Mumbai)।
5. Firestore → **Rules** → `firestore.rules` ফাইলের লেখা পেস্ট করো, নিজের ইমেইল বসিয়ে **Publish**।
6. Project settings → **Your apps → Web (</>)** → app রেজিস্টার করো → `firebaseConfig` মানগুলো `firebase-config.js`-এ বসাও, `BB_ADMINS`-এ নিজের ইমেইল দাও → commit।

7. (AI সঙ্গীর জন্য, ঐচ্ছিক) **Build → AI Logic → Get started → Gemini Developer API** চালু করো। না করলে "কথা বলো" অ্যাপের নিজস্ব প্র্যাকটিস সঙ্গী দিয়ে চলবে।

Firebase কনফিগ না বসানো পর্যন্ত অ্যাপ সাইন-ইন ছাড়া চলে, অগ্রগতি শুধু ফোনে থাকে।

## কী কী সেভ হয়
নাম, ইমেইল, শেখার অগ্রগতি, অ্যাপে কাটানো সময় (শুধু সক্রিয় থাকলে), কতবার খুলেছেন, ডিভাইসের ধরন, আর টেস্টারের নিজে পাঠানো মতামত।
