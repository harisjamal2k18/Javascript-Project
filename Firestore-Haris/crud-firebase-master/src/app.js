// Initialize Cloud Firestore through Firebase
firebase.initializeApp({
    apiKey: "AIzaSyCpESVhXbb9ibccg71BolnhOCmGfI4eYjg",
    authDomain: "fbdb-2022-c7cc8.firebaseapp.com",
    databaseURL: "https://fbdb-2022-c7cc8-default-rtdb.firebaseio.com",
    projectId: "fbdb-2022-c7cc8",
    storageBucket: "fbdb-2022-c7cc8.appspot.com",
    messagingSenderId: "505067610029",
    appId: "1:505067610029:web:2fc9a11327a820119c8b24"
});

var db = firebase.firestore();

//Agregar documentos de manera dinamica
//las variables sno y name son las que se reconoce del id en index.html
//Las variables que se encuentran en db.collection name y career, son los campos de la base de datos de firestore.

//funcion guardar, cuando se hace clic en guardar() se ejecuta el sgt codigo
function addData() {
    var sno = document.getElementById('sno').value;
    var name = document.getElementById('name').value;

    db.collection("users").add({
        SNo: sno,
        Name: name,
    })
        .then(function (docRef) {
            console.log("Document written with ID: ", docRef.id);
            //reiniciar los inputs. Una vez que se guarda, lo limpie.
            document.getElementById('sno').value = '';
            document.getElementById('name').value = '';
        })
        .catch(function (error) {
            console.error("Error adding document: ", error);
        });
}

//leer datos
var tabla = document.getElementById('tabla');

db.collection("users").onSnapshot((querySnapshot) => {
    //tabla para limpiar
    tabla.innerHTML = '';
    querySnapshot.forEach((doc) => {
        console.log(`${doc.id} => ${doc.data().name}`);
        tabla.innerHTML +=
            `
        <tr>
            <td scope="row">${doc.id}</td>
            <td>${doc.data().SNo}</td>
            <td>${doc.data().Name}</td>
            <td><button class="btn btn-danger" onclick="eliminar('${doc.id}')"><i class="fa fa-trash"></i></button></td>
            <td><button class="btn btn-warning" onclick="editar('${doc.id}','${doc.data().SNo}','${doc.data().Name}')"><i class="fa fa-edit"></i></button></td>
        </tr>
        `
    });
});

//borrar documentos
function eliminar(id) {
    db.collection("users").doc(id).delete().then(function () {
        console.log("Document successfully deleted!");
    }).catch(function (error) {
        console.error("Error removing documnent: ", error);
    });
}

//editar documentos
//se le pasa el id de cada documento para que le reconozca
//variables id,sno,name donde se almacenara el id,name, carrer

function editar(id,SNo,Name){
//pasar los id del html de cada input los que estan en ' '
    document.getElementById('sno').value = SNo;
    document.getElementById('name').value = Name;
    //cambiar el boton guardar por editar
    var boton = document.getElementById('boton');
    boton.innerHTML ='Editar';
    //despues de hacer click en editar se ejecuta ls sgt funcion
    
    boton.onclick = function(){
        var sno = document.getElementById('sno').value;
        var name = document.getElementById('name').value;
        
        var actualizar = db.collection("users").doc(id);
        
        return actualizar.update({
            SNo: sno,
            Name: name,
        })
            .then(function () {
                console.log("Document successfully updated!");
                boton.innerHTML ='Submit!';
                document.getElementById('sno').value = '';
            document.getElementById('name').value = '';
            })
            .catch(function (error) {
                // The document probably doesn't exist.
                console.error("Error updating document: ", error);
            });
    }
    }

