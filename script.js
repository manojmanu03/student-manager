// const apiUrl = "https://ca3e78ea1dddbf974b5b.free.beeceptor.com/api/users";
let currentEditId = null; // Tracks whether we are adding (null) or editing (student.id)

window.addEventListener("DOMContentLoaded", handleListing);

function handleFormSubmission(event) {
    event.preventDefault();

    const user = {
        name: event.target.studentName.value,
        phone: event.target.studentPhone.value,
        address: event.target.studentAddress.value
    };

    if (currentEditId) {
        // Update existing student
        axios
            .put(`${apiUrl}/${currentEditId}`, user)
            .then(res => {
                console.log("Updated:", res.data);
                resetFormState(event.target);
                handleListing();
            })
            .catch(err => {
                console.error("Error updating student:", err);
            });
    } else {
        // Create new student
        axios
            .post(apiUrl, user)
            .then(res => {
                console.log("Added:", res.data);
                event.target.reset();
                handleListing();
            })
            .catch(err => {
                console.error("Error adding student:", err);
            });
    }
}

function handleListing() {
    axios
        .get(apiUrl)
        .then(res => {
            const num=document.getElementById("numbers");
            num.innerHTML=res.data.length;
            const users = res.data;
            const listElement = document.getElementById("addedStudents");
            listElement.innerHTML = "";

            users.forEach(student => {
                if (!student.name && !student.phone && !student.address) return;

                const li = document.createElement("li");
                li.textContent = `${student.name} - ${student.phone} (${student.address}) `;

                // Edit button
                const editBtn = document.createElement("button");
                editBtn.textContent = "Edit";
                editBtn.onclick = () => handleEdit(student);

                // Delete button
                const deleteBtn = document.createElement("button");
                deleteBtn.textContent = "Delete";
                deleteBtn.onclick = () => handleDelete(student.id);

                li.appendChild(editBtn);
                li.appendChild(deleteBtn);
                listElement.appendChild(li);
            });
        })
        .catch(err => {
            console.error("Could not fetch student records:", err);
        });
}

function handleEdit(student) {
    // Populate the form inputs with the selected student's data
    document.getElementById("studentName").value = student.name;
    document.getElementById("studentPhone").value = student.phone;
    document.getElementById("studentAddress").value = student.address;

    // Store the ID and update the submit button label
    currentEditId = student.id;
    document.querySelector("form button").textContent = "Update";
}

function handleDelete(id) {
    axios
        .delete(`${apiUrl}/${id}`)
        .then(() => {
            console.log("Deleted student:", id);
            // If the user deleted the record currently being edited, reset the form
            if (currentEditId === id) {
                resetFormState(document.querySelector("form"));
            }
            handleListing();
        })
        .catch(err => {
            console.error("Error deleting student:", err);
        });
}

function resetFormState(form) {
    form.reset();
    currentEditId = null;
    form.querySelector("button").textContent = "Add";
}
