const dbRef = firebase.database().ref();
const listShowsRef = dbRef.child('list_shows');
const tbody = document.getElementsByTagName("tbody")[0];
const submitButton = document.getElementsByClassName("submit")[0];
const OTTName = document.getElementsByClassName("OTT_name")[0];
const showName = document.getElementsByClassName('show_name')[0];
const saveEditedDataButton = document.getElementsByClassName("save_edited_data")[0];
const editedOTTName = document.getElementsByClassName("edit_OTT_name")[0];
const editedShowName = document.getElementsByClassName("edit_show_name")[0];
const editedKey = document.getElementsByClassName("edit_key")[0];
 listShowsRef.on("child_added", snap => {
     tbody.innerHTML +=  `<tr data-id=` + snap.key + `> 
                    <td>` + snap.val().OTT + `</td>
                    <td>` + snap.val().show + `</td>
                    <td>
                        <a href="#editOTTModal" class="edit" data-toggle="modal">
                            <i class="material-icons edit_icon" data-toggle="tooltip" title="Edit">&#xE254;</i>
                        </a>
                        <a href="#deleteOTTModal" class="delete" data-toggle="modal">
                            <i class="material-icons delete_icon" data-toggle="tooltip" title="Delete">&#xE872;</i>
                        </a>
                    </td>
                </tr>`;
 });
 $(document).ready(function () {
     submitButton.addEventListener("click", function () {
         const OTT_name = OTTName.value;
         const show_name = showName.value;
         const new_data = {
             OTT: OTT_name,
             show: show_name
         }
         listShowsRef.push(new_data, function () {
             console.log("new data added");
         });
         OTTName.value = "";
         showName.value = "";
     });
     saveEditedDataButton.addEventListener("click", function () {
         var edited_OTT_name = editedOTTName.value;
         var edited_show_name = editedShowName.value;
         var edited_key = editedKey.value;
         const editedData = {
             OTT: edited_OTT_name,
             show: edited_show_name
         }
         var listShowRef = dbRef.child('list_shows/' + edited_key).update(editedData);

     })
 })
 document.addEventListener('click', function(e){
    if(e.target.className.includes("edit_icon")){
     var key = e.target.parentElement.parentElement.parentElement.getAttribute("data-id");
      var listShowRef = dbRef.child('list_shows/' + key);
     listShowRef.on("value", snap => {
         editedOTTName.value = snap.val().OTT;
         editedShowName.value = snap.val().show;
         editedKey.value = snap.key;
     }) 
    }
    /* console.log(e.target.className); */
    
    if(e.target.className.includes("delete_icon")){
      var delete_key = e.target.parentElement.parentElement.parentElement.getAttribute("data-id");
       var listShowRef = dbRef.child('list_shows/' + delete_key).remove();
       var element = e.target.parentElement.parentElement.parentElement.style.display = "none";
    } 
});