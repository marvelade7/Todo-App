const tasks = localStorage['tasks'] ? JSON.parse(localStorage.getItem('tasks')) : [];

const userInput = document.getElementById("userInput");
const createBtn = document.getElementById("createBtn");
const date = document.getElementById("date");

date.innerHTML = new Date().toDateString();

const newTask = () => {
    userInput.style.display = "block";
    createBtn.style.display = "none";
};

// let id = 0;
const saveTask = () => {
    let title = document.getElementById("title").value;
    let note = document.getElementById("note").value;
    let dateCreated = new Date().toLocaleDateString()
    let timeCreated = new Date().toLocaleTimeString()
    let eachTask = {
        id: tasks.length + 1 ,
        title,
        note,
        timeCreated,
        dateCreated,
    };

    if (title === "" || note === "") {
        alert("Pls fill in all required inputs!!!");
    } else {
        tasks.push(eachTask);
        localStorage.setItem('tasks', JSON.stringify(tasks))
        console.log(tasks);
        displayTasks()
    }
};

function displayTasks() {
        document.getElementById('display').innerHTML = ''

    // tasks.map((task, index) => console.log(task))
    for (let i = 0; i < tasks.length; i++) {
        document.getElementById('display').innerHTML += `
            <div class="display-task border border-black py-3 px-4 my-3 rounded-4 shadow-sm">
                <div class="task d-flex align-items-start justify-content-between">
                    <div class='d-flex align-items-start gap-2'>
                        <p class="m-0 fs-5">✅</p>
                        <div class='w-100'>
                            <p class="title fs-5 fw-semibold m-0">${tasks[i].title}</p>
                            <p class="note fs-6 my-2">${tasks[i].note} </p>
                            
                            <div class='time-div d-flex gap-3 mt-5 justify-content-between'>
                                <p class='m-0'><i>Time: ${tasks[i].timeCreated}</i></p>
                                <p class='m-0'><i>Date Created: ${tasks[i].dateCreated}</i></p>
                            </div>
                        </div>
                    </div>
                    <div class='action d-flex align-items-center gap-3'>
                        <p>edit</p>
                        <p>delete</p>
                    </div>
                </div>
            </div>
        `
        // document.getElementById('display').style.display = 'block'
        userInput.style.display = "none";
        document.getElementById("title").value = ''
        document.getElementById("note").value = ''
        createBtn.style.display = "block";
    }

}

displayTasks()