import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBQ6Syh7pRZYBefte2C5tp3FxxSshQoF78",
  authDomain: "peters-portfolio-b1a6c.firebaseapp.com",
  projectId: "peters-portfolio-b1a6c",
  storageBucket: "peters-portfolio-b1a6c.appspot.com",
  messagingSenderId: "1045170182764",
  appId: "1:1045170182764:web:fe7d6436c1be255cde5649",
  measurementId: "G-CK9ZNESWHV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);