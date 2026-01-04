import { getFirestore, collection, getDocs, onSnapshot, addDoc, deleteDoc, doc, getDoc, updateDoc,  } from 
"https://www.gstatic.com/firebasejs/9.15.0/firebase-firestore.js";

const db = getFirestore();

const taskForm = document.getElementById("task-form");
const tasksContainer = document.getElementById("tasks-container");

const saveTask = (title, description) =>
  addDoc(collection(db, "tasks"), { title, description });

const onGetTasks = (callback) =>
  onSnapshot(collection(db, "tasks"), callback);

const deleteTask = (id) => deleteDoc(doc(db, "tasks", id));
const getTask = (id) => getDoc(doc(db, "tasks", id));
const updateTask = (id, newFields) =>
  updateDoc(doc(db, "tasks", id), newFields);
const getTasks = () => getDocs(collection(db, "tasks"));

// firebase.js above all ///////////////////////
let editStatus = false;
let id = "";

window.addEventListener("DOMContentLoaded", async (e) => {
  onGetTasks((querySnapshot) => {
    tasksContainer.innerHTML = "";
    querySnapshot.forEach((doc) => {
      tasksContainer.innerHTML += `
    <tr>
      <td id="sno">${doc.data().title}</td>
      <td id="nam">${doc.data().description}</td>
      <td id="del"><button class="btn btn-danger btn-delete"  data-id="${doc.id}">🗑 Delete</button></td>
      <td id="edt"><button class="btn btn-warning btn-edit" data-id="${doc.id}">🖉 Edit</button></td>
    </tr>
`
    });

    const btnsDelete = tasksContainer.querySelectorAll(".btn-delete");
    btnsDelete.forEach((btn) =>
      btn.addEventListener("click", async ({ target: { dataset } }) => {
        try {
          await deleteTask(dataset.id);
        } catch (error) {
          console.log(error);
        }
      })
    );

    const btnsEdit = tasksContainer.querySelectorAll(".btn-edit");
    btnsEdit.forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        try {
          const doc = await getTask(e.target.dataset.id);
          // const task = doc.data();
          taskForm["task-title"].value = doc.data().title;
          taskForm["task-description"].value = doc.data().description;

          editStatus = true;
          id = doc.id;
          taskForm["btn-task-form"].innerText = "Update";
        } catch (error) {
          console.log(error);
        }
      });
    });
  });
});

taskForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = taskForm["task-title"];
  const description = taskForm["task-description"];

  try {
    if (!editStatus) {
      await saveTask(title.value, description.value);
    } else {
      await updateTask(id, {
        title: title.value,
        description: description.value,
      });

      editStatus = false;
      id = "";
      taskForm["btn-task-form"].innerText = "Save";
    }

    taskForm.reset();
    title.focus();
  } catch (error) {
    console.log(error);
  }
});
