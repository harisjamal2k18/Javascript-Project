document.getElementById("bio").addEventListener("click", function(){

var name = document.getElementById("name").value;
var clas = document.getElementById("class").value;
var sec = document.getElementById("sec").value;

db.collection("users").add({
    first: name,
    last: clas,
    born: sec
})
    .then((docRef) => {
        console.log("Document written with ID: ", docRef.id);
        var name = document.getElementById("nam").value= "";
        var clas = document.getElementById("class").value= "";
        var sec = document.getElementById("sec").value= "";
    })
    .catch((error) => {
        console.error("Error adding document: ", error);
    });
})
// To Render All Value From Firestore Dtabase
// var tabla = document.getElementById("tabla");
// db.collection("users").get().then((querySnapshot) => {
//     tabla.innerHTML = "";
//     querySnapshot.forEach((doc) => {
//         console.log(`${doc.id} => ${doc.data()}`);
//         tabla.innerHTML +=`
//         <tr>
//         <th scope="row">${doc.id}</th>
//         <td>${doc.data().first}</td>
//         <td>${doc.data().last}</td>
//         <td>${doc.data().born}</td>
//       </tr>
//         `
//     });
// });

var tabla = document.getElementById("tabla");
db.collection("users").onSnapshot((querySnapshot) => {
    tabla.innerHTML = "";
    querySnapshot.forEach((doc) => {
        console.log(`${doc.id} => ${doc.data()}`);
        tabla.innerHTML +=`
        <tr>
        <th scope="row">${doc.id}</th>
        <td>${doc.data().first}</td>
        <td>${doc.data().last}</td>
        <td>${doc.data().born}</td>
        <td><button class="btn btn-warning" id="editbtn" onclick="editFunc('${doc.id}'),'${doc.data().first}','${doc.data().last}','${doc.data().born}'">Edit</button></td>
        <td><button type="button" class="btn btn-danger" id="delbtn" onclick="delFunc('${doc.id}')" >Delete</button></td>
      </tr>
        `
    });
});


var c = document.getElementById("delbtn");
console.log(c);
function delFunc(id){
db.collection("users").doc(id).delete().then(() => {
    console.log("Document successfully deleted!");
}).catch((error) => {
    console.error("Error removing document: ", error);
});
}


// for Editing

// function editFunc(id, name, first, last, born){

// var name = document.getElementById("name").value;
// var clas = document.getElementById("class").value;
// var sec = document.getElementById("sec").value;

// var buttn = document.getElementById("bttn").innerHTML = "Edit";
// buttn.onclick = function(){
//     var washingtonRef = db.collection("users").doc("id");
    
//     var name = document.getElementById("name").value;
//     var clas = document.getElementById("class").value;
//     var sec = document.getElementById("sec").value;
    
// // Set the "capital" field of the city 'DC'
// return washingtonRef.update({
//     first: name,
//     last: clas,
//     born: sec
// })
// .then(() => {
//     console.log("Document successfully updated!");
//     buttn.innerHTML = "DDDDD"
// })
// .catch((error) => {
//     // The document probably doesn't exist.
//     console.error("Error updating document: ", error);
// });
// }
// }