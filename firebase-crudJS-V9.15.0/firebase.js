// // Import the functions you need from the SDKs you need
// import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.2/firebase-app.js";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries
// import { getFirestore, collection, getDocs, onSnapshot, addDoc, deleteDoc, doc, getDoc, updateDoc} from "https://www.gstatic.com/firebasejs/9.6.2/firebase-firestore.js";

// // Your web app's Firebase configuration
// const firebaseConfig = {
//   // Put you credentials here
//   apiKey: "AIzaSyCpESVhXbb9ibccg71BolnhOCmGfI4eYjg",
//   authDomain: "fbdb-2022-c7cc8.firebaseapp.com",
//   databaseURL: "https://fbdb-2022-c7cc8-default-rtdb.firebaseio.com",
//   projectId: "fbdb-2022-c7cc8",
//   storageBucket: "fbdb-2022-c7cc8.appspot.com",
//   messagingSenderId: "505067610029",
//   appId: "1:505067610029:web:2fc9a11327a820119c8b24"
// };

// // Initialize Firebase
// export const app = initializeApp(firebaseConfig);

// export const db = getFirestore();

/**
 * Save a New Task in Firestore
 * @param {string} title the title of the Task
 * @param {string} description the description of the Task
 */
export const saveTask = (title, description) =>
  addDoc(collection(db, "tasks"), { title, description });

export const onGetTasks = (callback) =>
  onSnapshot(collection(db, "tasks"), callback);

/**
 *
 * @param {string} id Task ID
 */
export const deleteTask = (id) => deleteDoc(doc(db, "tasks", id));

export const getTask = (id) => getDoc(doc(db, "tasks", id));

export const updateTask = (id, newFields) =>
  updateDoc(doc(db, "tasks", id), newFields);

export const getTasks = () => getDocs(collection(db, "tasks"));
