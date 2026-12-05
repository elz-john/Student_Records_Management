let students = [];

// Get students from LocalStorage
if (localStorage.getItem("students")) {

    students = JSON.parse(localStorage.getItem("students"));

    displayStudentList();
}


// Add / Update Student
studentform.addEventListener("submit", (event) => {

    event.preventDefault();

    // Get values from input
    const studentidinput = studentid.value;
    const studentnameinput = studentname.value;
    const courseinput = course.value;

    // Check all fields
    if (studentidinput && studentnameinput && courseinput) {

        const editindex = editstatus.value;

        // Add new student
        if (editindex == "") {

            students.push({
                studentid: studentidinput,
                name: studentnameinput,
                course: courseinput
            });

        }

        // Update student
        else {

            students[editindex] = {
                studentid: studentidinput,
                name: studentnameinput,
                course: courseinput
            };

            editstatus.value = "";
        }

        // Store in LocalStorage
        localStorage.setItem(
            "students",
            JSON.stringify(students)
        );

        // Reset form
        studentform.reset();

        // Display updated list
        displayStudentList();

    }

    else {

        alert("Please fill the form completely");

    }

});


// Display students
function displayStudentList() {

    tablebody.innerHTML = "";

    students.forEach((item, index) => {

        tablebody.innerHTML += `

            <tr>

                <td>${index + 1}</td>

                <td>${item.studentid}</td>

                <td>${item.name}</td>

                <td>${item.course}</td>

                <td>

                    <button
                        class="btn btn-warning"
                        onclick="editStudent(${index})">
                        Edit
                    </button>

                    <button
                        class="btn btn-danger"
                        onclick="deleteStudent(${index})">
                        Delete
                    </button>

                </td>

            </tr>

        `;

    });

}


// Edit student
function editStudent(studentindex) {

    const studentdetails = students[studentindex];

    studentid.value = studentdetails.studentid;

    studentname.value = studentdetails.name;

    course.value = studentdetails.course;

    editstatus.value = studentindex;

}


// Delete student
function deleteStudent(studentindex) {

    if (confirm("Are you sure you want to delete this student?")) {

        students.splice(studentindex, 1);

        // Update LocalStorage
        localStorage.setItem(
            "students",
            JSON.stringify(students)
        );

        // Display updated list
        displayStudentList();

    }

}