const apiUrl = 'http://localhost:8080/api/students';

    /*--------displayData Function------*/
    function displayData() {
        fetch(apiUrl)
        .then(response => response.json())
        .then(students => {
            var columns = [{ title: "id" }, { title: "name" }, { title: "gender" }, { title: "phone" },{title:"address"} { title: "option" }];
            var data = [];
            var option='';
            students.forEach(student => {
                option = "<input type='button' class='btn btn-info' value='Edit' data-bs-toggle='modal' data-bs-target='#myModal' onclick='editData(" + student.id + ")'> | <input type='button' class='btn btn-danger' value='Delete' onclick='deleteData(" + student.id + ")'>";
                data.push([student.id, student.name, student.gender, student.phone,student.address ,option]);
            });
            console.log(data);
            $('#table_id').DataTable({
                destroy : true,
                data: data,
                columns: columns
            });
        })
        .catch(error => console.error('Error:', error));
    }

    /*-------Query Load------*/
    $(document).ready(function () {
        displayData();

    });

    /*------AddNew Button--------*/
    $("#btnadd").click(function() {
       $("#name").val("");
       $("#gender").val("");
       $("#phone").val("");
       $("#address").val("");
       $("#btnsave").text("Insert");
    });


    /*-------Save Button--------*/
     $("#btnsave").click(function() {
        const name = $("#name").val();
        const gender = $("#gender").val();
        const phone = $("#phone").val();
        const address = $("#address").val();
        if($("#btnsave").text()=="Insert"){
            //Insert
            fetch(apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ student, type, price }),
            })
            .then(response => response.json())
            .then(data => {
                Swal.fire({ title: "Insert Success", icon: "success"});
                displayData();
                $('#myModal').modal('hide');
            })
            .catch(error => console.error('Error:', error));
        }else{
            //Update
            fetch(apiUrl + "/" + student_id, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
               body: JSON.stringify({student_id, name, gender, phone,address }),
            })
            .then(response => response.json())
            .then(data => {
             Swal.fire({ title: "Update Success", icon: "success"});
                displayData();
                $('#myModal').modal('hide');
            })
            .catch(error => console.error('Error:', error));
        }

    });

    var student_id;
    /*--------edit button-------*/
    function editData(id){
         $("#btnsave").text("Update");
         student_id = id;
         fetch(apiUrl + "/" + id)
         .then(response => response.json())
         .then(data => {

$("#name").val(data.name);
$("#gender").val(data.gender);
$("#phone").val(data.phone);
$("#address").val(data.address);

         })
         .catch(error => console.error('Error:', error));
    }

    /*------btndelete--------*/
    function deleteData(id){
       Swal.fire({
                   title: 'Do you want to remove?',
                   showDenyButton: true,
                   confirmButtonText: 'Yes',
                   denyButtonText: 'No',
                   icon: "question",
        }).then((result) => {
          if (result.isConfirmed) {
                fetch(apiUrl + "/" + id, {
                       method: 'DELETE',
                       headers: {
                           'Content-Type': 'application/json',
                       },
                       body: JSON.stringify({ id }),
                })
                   .then(response => response.json())
                   .then(data => {
                      Swal.fire({ title: data.status, icon: "success"});
                       displayData();
                   })
                   .catch(error => console.error('Error:', error));
          } else if (result.isDenied) {
                Swal.fire('Data are not removed', '', 'info')
          }
       })
    }

