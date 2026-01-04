import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail,signOut , onAuthStateChanged  }
    from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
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
const auth = getAuth(app);

// const firebaseApp = firebase.initializeApp(firebaseConfig);
// const auth = firebase.auth();
const db = getFirestore();
const signupForm = document.querySelector('.registration.form');
const loginForm = document.querySelector('.login.form');
const forgotForm=document.querySelector('.forgot.form');
const container=document.querySelector('.container');
const signupBtn = document.querySelector('.signupbtn');
const anchors = document.querySelectorAll('a');
anchors.forEach(anchor => {
  anchor.addEventListener('click', () => {
    const id = anchor.id;
    switch(id){
    case 'loginLabel':
        signupForm.style.display = 'none';
        loginForm.style.display = 'block';
        forgotForm.style.display = 'none';
        break;
      case 'signupLabel':
        signupForm.style.display = 'block';
        loginForm.style.display = 'none';
        forgotForm.style.display = 'none';
        break;
      case 'forgotLabel':
        signupForm.style.display = 'none';
        loginForm.style.display = 'none';
        forgotForm.style.display = 'block';
        break;
    }
  });
});
signupBtn.addEventListener('click', () => {
  const name = document.querySelector('#name').value;
  const username = document.querySelector('#username').value;
  const email = document.querySelector('#email').value.trim();
  const password = document.querySelector('#password').value;
  createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      const user = userCredential.user;
      const uid = user.uid;

      const db = getFirestore();
      addDoc(collection(db, "users"),{
        name: name,
        username: username,
        email: email,
        password: password
    });
        // user.sendEmailVerification()
        let fgPass = document.getElementById("fp");
        fgPass.addEventListener('click', function () {
            let email = document.getElementById("loginEmail");

        const auth = getAuth();
        sendPasswordResetEmail(auth, email.value)
        .then(() => {
          alert('Verification email sent. Please check your inbox and verify your email before signing in.');
        })
        .catch((error) => {
          alert('Error sending verification email: ' + error.message);
        })
      });
        console.log('User data saved to Firestore');
        signupForm.style.display = 'none';
        loginForm.style.display = 'block';
        forgotForm.style.display = 'none';
    })
    .catch((error) => {
      alert('Error signing up: '+error.message);
    });
});
const loginBtn = document.querySelector('.loginbtn');
loginBtn.addEventListener('click', () => {
  const email = document.querySelector('#inUsr').value.trim();
  const password = document.querySelector('#inPass').value;
  signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      console.log('User logged in:', userCredential.user);
      alert("Login Successfully");
      location.href = ("signout.html");
      // Redirect or perform other actions after login
  })
  .catch(error => {
      console.error('Login error:', error.message);
      alert("Login ID or Password Wrong");
  });
});
const forgotBtn=document.querySelector('.forgotbtn');
forgotBtn.addEventListener('click', () => {
  const emailForReset = document.querySelector('#forgotinp').value.trim();
 if (emailForReset.length>0) {
   auth.sendPasswordResetEmail(emailForReset)
 .then(() => {
   alert('Password reset email sent. Please check your inbox to reset your password.');
        signupForm.style.display = 'none';
        loginForm.style.display = 'block';
        forgotForm.style.display = 'none';
    })
    .catch((error) => {
    alert('Error sending password reset email: ' + error.message);
  });
  }
});

// local storage
document.getElementById("loginBtn").addEventListener("click", loginID);

function loginID()
{
  var LogID = document.getElementById("inUsr").value;
  localStorage.setItem("id", LogID);
  return false;
}