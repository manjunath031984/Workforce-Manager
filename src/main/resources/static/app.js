const API_URL = "http://localhost:8080/api/employees";

window.onload = loadEmployees;

// Load Employees
function loadEmployees(){

    fetch(API_URL)
        .then(response => response.json())
        .then(data => {

            let rows="";

            data.forEach(emp=>{

                rows += `
                <tr>

                    <td>${emp.id}</td>
                    <td>${emp.name}</td>
                    <td>${emp.department}</td>
                    <td>${emp.salary}</td>

                    <td>

                    <button class="btn btn-warning btn-sm"
                    onclick="editEmployee(${emp.id},'${emp.name}','${emp.department}',${emp.salary})">
                    Edit
                    </button>

                    <button class="btn btn-danger btn-sm"
                    onclick="deleteEmployee(${emp.id})">
                    Delete
                    </button>

                    </td>

                </tr>
                `;

            });

            document.getElementById("employeeTable").innerHTML=rows;

        });

}

// Save Employee
function saveEmployee(){

    const employee={

        name:document.getElementById("name").value,
        department:document.getElementById("department").value,
        salary:Number(document.getElementById("salary").value)

    };

    fetch(API_URL,{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify(employee)

    })
    .then(()=>{

        clearForm();
        loadEmployees();

    });

}

// Edit Employee
function editEmployee(id,name,department,salary){

    document.getElementById("employeeId").value=id;
    document.getElementById("name").value=name;
    document.getElementById("department").value=department;
    document.getElementById("salary").value=salary;

}

// Update Employee
function updateEmployee(){

    const id=document.getElementById("employeeId").value;

    const employee={

        name:document.getElementById("name").value,
        department:document.getElementById("department").value,
        salary:Number(document.getElementById("salary").value)

    };

    fetch(API_URL+"/"+id,{

        method:"PUT",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify(employee)

    })
    .then(()=>{

        clearForm();
        loadEmployees();

    });

}

// Delete Employee
function deleteEmployee(id){

    if(confirm("Delete this employee?")){

        fetch(API_URL+"/"+id,{

            method:"DELETE"

        })
        .then(()=>loadEmployees());

    }

}

// Clear Form
function clearForm(){

    document.getElementById("employeeId").value="";
    document.getElementById("name").value="";
    document.getElementById("department").value="";
    document.getElementById("salary").value="";

}