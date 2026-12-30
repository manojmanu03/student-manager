const apiUrl = "https://ca7d0af86f193282c272.free.beeceptor.com/api/users";
let editid = null;

function updateCounter() {
	const count = document.querySelectorAll("#ul .users").length;
	document.getElementById('numbers').innerHTML = count;
}

window.addEventListener("DOMContentLoaded", () => {
	axios.get(apiUrl)
		.then(res => {
			res.data.forEach(user => {
				displayUsers(user);
			});
			updateCounter();
		})
		.catch(err => {
			console.log(err);
		});
});

function displayUsers(user) {
	const ul = document.getElementById('ul');
	const li = document.createElement('li');
	li.id = user.id;
	li.className = "users";
	li.textContent = `${user.name} ${user.phone} ${user.address} `;

	//edit
	const editbtn = document.createElement("button");
	editbtn.className = "editbtn";
	editbtn.textContent = "Edit";
    //delete button 
	const deletebtn = document.createElement("button");
	deletebtn.className = "deletebtn";
	deletebtn.textContent = "Delete";

	editbtn.addEventListener("click", function () {
		document.querySelectorAll(".deletebtn").forEach(btn => btn.disabled = false);

		document.getElementById("studentName").value = user.name;
		document.getElementById("studentPhone").value = user.phone;
		document.getElementById('studentAddress').value = user.address;
		editid = user.id;
		deletebtn.disabled = true;
	});

	// Delete button click
	deletebtn.addEventListener("click", function () {
		deletebtn.disabled = true;
		axios.delete(`${apiUrl}/${user.id}`)
			.then(() => {
				li.remove();
				updateCounter();
			})
			.catch(err => {
				deletebtn.disabled = false;
				console.log(err);
			});
	});

	li.append(editbtn, deletebtn);
	ul.appendChild(li);
}

function handleFormSubmission(event) {
	event.preventDefault();
	const user = {
		name: document.getElementById("studentName").value,
		phone: document.getElementById('studentPhone').value,
		address: document.getElementById("studentAddress").value
	};

	if (editid) {
		axios.put(`${apiUrl}/${editid}`, user)
			.then(() => {
				document.getElementById(editid).remove();
				displayUsers({ id: editid, ...user });
				editid = null;
				event.target.reset();
			})
			.catch(err => {
				console.log(err);
			});
	} else {
		axios.post(apiUrl, user)
			.then((res) => {
				displayUsers(res.data);
				updateCounter();
				event.target.reset();
			})
			.catch(err => {
				console.log(err);
			});
	}
}

window.handleFormSubmission = handleFormSubmission;
