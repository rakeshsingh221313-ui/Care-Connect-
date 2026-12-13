
importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyBh95bpah2GN69skOHg6LI4C6mL-A9WoXU",
  authDomain: "care-connect-7354d.firebaseapp.com",
  projectId: "care-connect-7354d",
  storageBucket: "care-connect-7354d.firebasestorage.app",
  messagingSenderId: "542031577722",
  appId: "1:542031577722:web:c7117433608c72e749b1c3"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "GharSeva Connect";
  const options = {
    body: payload.notification?.body || "You have a new notification.",
    icon: "Img-20261213-wa0000.jpg"
  };

  self.registration.showNotification(title, options);
});
