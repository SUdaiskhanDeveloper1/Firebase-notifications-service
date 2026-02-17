importScripts(
  "https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js"
);
importScripts(
  "https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js"
);

const firebaseConfig = {
  apiKey: "AIzaSyDS1vQbGC9YQ8BvrVjpCEHPcgnE8VlXHNo",
  authDomain: "notifications-6787c.firebaseapp.com",
  projectId: "notifications-6787c",
  storageBucket: "notifications-6787c.firebasestorage.app",
  messagingSenderId: "1058492581958",
  appId: "1:1058492581958:web:7dd1f58edd22890b32e247",
  measurementId: "G-HVN5BS5MK9",
};

firebase.initializeApp(firebaseConfig);

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log("✅ Background FCM received:", payload);

  const notificationTitle = payload.notification?.title || "New Notification";
  const notificationOptions = {
    body: payload.notification?.body || "You have a new message.",
    icon: "/firebase-logo.png",
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
