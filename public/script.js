const API = "http://localhost:3000/tasks";

let tasks = [];

async function loadTasks() {
    const response = await fetch(API);
    tasks = await response.json();
    showTasks(tasks);
}

function showTasks(list) {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    let completed = 0;

    list.forEach(task => {

        if (task.completed) completed++;

        taskList.innerHTML += `
            <li class="task">

                <span class="${task.completed ? "done" : ""}">
                    ${task.title}
                </span>

                <div class="buttons">

                    <button class="complete"
                        onclick="toggleTask(${task.id}, ${task.completed})">
                        ${task.completed ? "Undo" : "Done"}
                    </button>

                    <button class="edit"
                        onclick="editTask(${task.id})">
                        Edit
                    </button>

                    <button class="delete"
                        onclick="deleteTask(${task.id})">
                        Delete
                    </button>

                </div>

            </li>
        `;
    });

    document.getElementById("totalTasks").textContent = list.length;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("pendingTasks").textContent = list.length - completed;
}

async function addTask() {

    const input = document.getElementById("taskInput");

    if(input.value.trim() === "") return;

    await fetch(API,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            title:input.value
        })
    });

    input.value="";

    loadTasks();

}

async function deleteTask(id){

    if(!confirm("Delete this task?")) return;

    await fetch(`${API}/${id}`,{
        method:"DELETE"
    });

    loadTasks();

}

async function toggleTask(id,current){

    await fetch(`${API}/${id}`,{
        method:"PUT",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            completed:!current
        })
    });

    loadTasks();

}

async function editTask(id){

    const task=tasks.find(t=>t.id===id);

    const title=prompt("Edit Task",task.title);

    if(title===null) return;

    await fetch(`${API}/${id}`,{

        method:"PUT",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            title:title
        })

    });

    loadTasks();

}

function searchTask(){

    const keyword=document
    .getElementById("searchInput")
    .value
    .toLowerCase();

    const filtered=tasks.filter(task=>
        task.title.toLowerCase().includes(keyword)
    );

    showTasks(filtered);

}

loadTasks();