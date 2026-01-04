import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword  } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getDatabase, set, ref } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";
// Initialize Firebase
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

document.getElementById("signupForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPassword").value;
    try {
        const userCredential = await createUserWithEmailAndPassword(auth,email, password);
        const userId = userCredential.user.uid;
        const username = document.getElementById("signupUsername").value;
        const database = getDatabase(app);
        await set(ref(database, "users/" + userId),{
            username,
            email,
            password
        })
          .then(() => {
            // Data saved successfully!
          })    
          .catch((error) => {
            // The write failed...
          });
        alert("User registered successfully!");
        console.log("User registered successfully!");
        window.location.href = 'page2.html';
            } catch (error) {
                console.error("Error signing up:", error.message);
            }
        });

        // Login
        document.getElementById("loginForm").addEventListener("submit", async (e) => {
            e.preventDefault();
            const email = document.getElementById("loginEmail").value;
            const password = document.getElementById("loginPassword").value;
            try {
                await signInWithEmailAndPassword(auth, email, password);
                alert("User logged in successfully!");
                console.log("User logged in successfully!");
                alert("User logged in successfully!");
                window.location.href = 'page2.html';
            } catch (error) {
                console.error("Error logging in:", error.message);
                alert("Wrong ID or Password");
            }
        });