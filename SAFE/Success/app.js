var tblUsers = document.getElementById('tbl_users_list');
  var databaseRef = firebase.database().ref('users/');
  var rowIndex = 1;
  
  databaseRef.once('value', function(snapshot) {
    snapshot.forEach(function(childSnapshot) {
   var childKey = childSnapshot.key;
   var childData = childSnapshot.val();
   
   var row = tblUsers.insertRow(rowIndex);
   var cellId = row.insertCell(0);
   var cellName = row.insertCell(1);
   var cellClass = row.insertCell(2);

   cellId.appendChild(document.createTextNode(childKey));
   cellName.appendChild(document.createTextNode(childData.user_name));
   cellClass.appendChild(document.createTextNode(childData.class_name));
   
   rowIndex = rowIndex + 1;
    });
  });
   
  function save_user(){
   var user_name = document.getElementById('user_name').value;
   var class_name = document.getElementById('class').value;
   var inpt_id = document.getElementById("user_id").value;
  
   var uid = firebase.database().ref().child('users').push().key;
   
   var data = {
    // user_id: uid,
    // Above line can be used for key insted of below line
    inpt_id: inpt_id,
    user_name: user_name,
    class_name: class_name
   }
   
   var updates = {};
//    updates['/users/' + uid] = data; 
// Above line can be used for key insted of below line
updates['/users/' + inpt_id] = data;       
   firebase.database().ref().update(updates);
   
   alert('The user is created successfully!');
   reload_page();
  }
  
  function update_user(){
   var user_name = document.getElementById('user_name').value;
   var inpt_id = document.getElementById('user_id').value;
   var class_name = document.getElementById('class').value;

   var data = {
    // user_id: user_id,
    // Above line can be used for key insted of below line
    inpt_id: inpt_id,
    user_name: user_name,
    class_name: class_name
   }
   
   var updates = {};
//    updates['/users/' + user_id] = data;
// Above line can be used for key insted of below line
updates['/users/' + inpt_id] = data;
   firebase.database().ref().update(updates);
   
   alert('The user is updated successfully!');
   
   reload_page();
  }
  
  function delete_user(){
   var user_id = document.getElementById('user_id').value;
  
   firebase.database().ref().child('/users/' + user_id).remove();
   alert('The user is deleted successfully!');
   reload_page();
  }
  
  function reload_page(){
   window.location.reload();
  }
  
// delete all 
function delete_all(){
    // var delete_all = document.getElementById('delete_all').value;
   
    firebase.database().ref().remove();
    alert('All data is deleted successfully!');
    reload_page();
   }
   
   function reload_page(){
    window.location.reload();
   }

  
