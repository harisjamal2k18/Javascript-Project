import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail, signOut, onAuthStateChanged }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
// Initialize Firebase
// import {firebaseConfig} from '/config.js';
const firebaseConfig = {
  apiKey: "AIzaSyCxdnyyN6s8gzISIhmEU9LpXLzeXh1cjHM",
  authDomain: "fb-june2024.firebaseapp.com",
  databaseURL: "https://fb-june2024-default-rtdb.firebaseio.com",
  projectId: "fb-june2024",
  storageBucket: "fb-june2024.appspot.com",
  messagingSenderId: "160080813553",
  appId: "1:160080813553:web:f7557c64b1e35a78267850",
  measurementId: "G-8KXWKMW1CT"
};
const app = initializeApp(firebaseConfig);
// import { firebaseConfig } from "./config.js";
// const firebaseApp = firebase.initializeApp(firebaseConfig);
// const auth = firebase.auth();
const signoutBtn = document.querySelector('#signoutbtn');
signoutBtn.addEventListener('click', () => {
  const auth = getAuth(app);
  signOut(auth)
    .then(() => {
      console.log('User signed out successfully');
      location.href = "index.html";
    })
    .catch((error) => {
      alert('Error signing out: ', error);
    });
});

// var a = document.getElementById("inUsr");
// var b = document.getElementById("loginBtn");
// // var b = document.querySelector('.loginbtn');
// var c = document.getElementById("helloID");

document.getElementById("helloID").innerHTML=localStorage.getItem("id");

