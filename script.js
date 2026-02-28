const tasks = localStorage["tasks"]
    ? JSON.parse(localStorage.getItem("tasks"))
    : [];

const userInput = document.getElementById("userInput");
const createBtn = document.getElementById("createBtn");
const saveTaskBtn = document.getElementById("saveTaskBtn");
const date = document.getElementById("date");
const totalTasks = document.getElementById("totalTasks");

totalTasks.innerHTML = `<b>Total Tasks: ${tasks.length}</b>`;
date.innerHTML = new Date().toDateString();

let taskToDelete = null;

function showSearchBar() {
    const searchInput = document.querySelector("#searchBar input");
    document.getElementById("searchBar").style.display = "flex";
    searchInput.focus();
    userInput.style.display = "none";
    createBtn.style.display = "block";
    searchInput.focus();
}

function closeSearchBar() {
    document.getElementById("searchBar").style.display = "none";
}

const newTask = () => {
    userInput.style.display = "block";
    createBtn.style.display = "none";
    document.getElementById("searchBar").style.display = "none";
};

// let id = 0;
const saveTask = () => {
    let title = document.getElementById("title").value;
    let note = document.getElementById("note").value;
    let dateCreated = new Date().toLocaleDateString();
    let timeCreated = new Date().toLocaleTimeString();

    let eachTask = {
        id: tasks.length + 1,
        title,
        note,
        timeCreated,
        dateCreated,
    };

    if (title === "" || note === "") {
            document.getElementById('errorMsg').style.display = 'block'
        setTimeout(() => {
            document.getElementById('errorMsg').style.display = 'none'
        }, 2000);
    } else {
        // document.getElementById('errorMsg').style.display = 'none'
        if (saveTaskBtn.innerText === "Save Task") {
            tasks.push(eachTask);
            localStorage.setItem("tasks", JSON.stringify(tasks));
        } else {
            found.title = title;
            found.note = note;
            localStorage.setItem("tasks", JSON.stringify(tasks));
        }

        totalTasks.innerHTML = `<b>Total Tasks: ${tasks.length}</b>`;
        // console.log(tasks);
        displayTasks();
    }
};

let found = {};
function displayTasks() {
    document.getElementById("display").innerHTML = "";

    // tasks.map((task, index) => console.log(task))
    for (let i = tasks.length - 1; i >= 0; i--) {
        document.getElementById("display").innerHTML += `
            <div onclick='seeMore(${i})' id='task-${i}' class="display-task border border-black py-3 px-4 my-3 rounded-4 ">
                <div class="task d-flex align-items-start justify-content-between">
                    <div class='d-flex align-items-start gap-2'>
                        <i style='cursor: pointer;' onclick='checkTask()' id='unchecked' class="fs-5 text-success bi bi-check-circle"></i>
                        <i style='cursor: pointer;' onclick='' id='checked' class="fs-5 text-success bi bi-check-circle-fill"></i>
                        <div class='w-100'>
                            <p class="title fs-5 fw-semibold m-0">${tasks[i].title}</p>
                            <p class="note fs-6 my-2">${tasks[i].note} </p>
                            <span class="more-indicator">▼</span>
                            
                            <div class='time-div d-flex gap-3 mt-5 justify-content-between'>
                                
                            <p id='editDate' class='m-0'> <i class="bi bi-calendar"></i> <i>Date Created: ${tasks[i].dateCreated}</i></p>
                            <p id='editTime' class='m-0'> <i class="bi bi-clock"></i> <i>Time: ${tasks[i].timeCreated}</i></p>
                            </div>
                        </div>
                    </div>
                    <div class='action d-flex align-items-center gap-3'>
                        <i style='cursor: pointer;' onclick='editTask(${i})' class="fs-5 bi bi-pencil-fill"></i>
                        <i style='cursor: pointer;' onclick='event.stopPropagation(); openDeleteModal(${i})' class="fs-5 bi bi-trash3-fill"></i>
                    </div>
                </div>
            </div>
        `;
        // document.getElementById('display').style.display = 'block'
        userInput.style.display = "none";
        document.getElementById("title").value = "";
        document.getElementById("note").value = "";
        createBtn.style.display = "block";
    }
}

displayTasks();

// const deleteTask = (val) => {
//     tasks.splice(val, 1);
//     localStorage.setItem("tasks", JSON.stringify(tasks));
//     displayTasks();
//     totalTasks.innerHTML = `<b>Total Tasks: ${tasks.length}</b>`;
// };

const editTask = (val) => {
    // console.log(val);
    createBtn.style.display = "none";
    saveTaskBtn.innerHTML = `Edit Task`;
    userInput.style.display = "block";

    found = tasks.find((task, index) => index === val);
    // console.log(found);
    title.value = found.title;
    note.value = found.note;
};

const searchTasks = (e) => {
    const userInput = e.target.value;
    console.log(userInput);
    let searchResult = tasks.filter((task) =>
        task.title.toLowerCase().includes(userInput.toLowerCase()),
    );

    if (userInput === "") {
        displayTasks();
    } else {
        document.getElementById("display").innerHTML = "";
        for (let i = 0; i < searchResult.length; i++) {
            document.getElementById("display").innerHTML += `
            <div onclick='seeMore(${i})' id='task-${i}' class="display-task border border-black py-3 px-4 my-3 rounded-4 shadow-sm">
                <div class="task d-flex align-items-start justify-content-between">
                    <div class='d-flex align-items-start gap-2'>
                        <i style='cursor: pointer;' onclick='checkTask()' id='unchecked' class="fs-5 text-success bi bi-check-circle"></i>
                        <i style='cursor: pointer;' onclick='' id='checked' class="fs-5 text-success bi bi-check-circle-fill"></i>
                        <div class='w-100'>
                            <p class="title fs-5 fw-semibold m-0">${searchResult[i].title}</p>
                            <p class="note fs-6 my-2">${searchResult[i].note} </p>
                            <span class="more-indicator">▼</span>
                            
                            <div class='time-div d-flex gap-3 mt-5 justify-content-between'>
                                
                            <p id='editDate' class='m-0'> <i class="bi bi-calendar"></i> <i>Date Created: ${searchResult[i].dateCreated}</i></p>
                            <p id='editTime' class='m-0'> <i class="bi bi-clock"></i> <i>Time: ${searchResult[i].timeCreated}</i></p>
                            </div>
                        </div>
                    </div>
                    <div class='action d-flex align-items-center gap-3'>
                        <i style='cursor: pointer;' onclick='editTask(${i})' class="fs-5 bi bi-pencil-fill"></i>
                        <i style='cursor: pointer;' onclick='event.stopPropagation(); openDeleteModal(${i})' class="fs-5 bi bi-trash3-fill"></i>
                    </div>
                </div>
            </div>
        `;
        }
    }
};

function seeMore(val) {
    const displayMore = document.getElementById(`task-${val}`);
    const isOpen = displayMore.classList.contains("expand");

    document.querySelectorAll(".display-task").forEach((card) => {
        card.classList.remove("expand");
    });

    if (!isOpen) {
        displayMore.classList.add("expand");
    }
}

// const myModal = document.getElementById("myModal");
// const myInput = document.getElementById("myInput");

// myModal.addEventListener("shown.bs.modal", () => {
//     myInput.focus();
// });

function openDeleteModal(index) {

    taskToDelete = index;

    const modal = new bootstrap.Modal(
        document.getElementById('deleteModal')
    );

    modal.show();
}

function confirmDelete() {

    tasks.splice(taskToDelete, 1);
    localStorage.setItem('tasks', JSON.stringify(tasks))
    totalTasks.innerHTML = `<b>Total Tasks: ${tasks.length}</b>`;

    displayTasks(); 

    const modal = bootstrap.Modal.getInstance(
        document.getElementById('deleteModal')
    );

    modal.hide();
}