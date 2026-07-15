let tasks = [];

  function addTask() {
    let input = document.getElementById("taskInput");
    let text = input.value.trim();

    if (text === "") {
      return; 
    }

  
    tasks.push({ text: text, done: false });

    input.value = ""; 
    showTasks(); 
  }

  function toggleDone(index) {
    tasks[index].done = !tasks[index].done;
    showTasks();
  }

  function deleteTask(index) {
    tasks.splice(index, 1); 
    showTasks();
  }

  function showTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = ""; 

    for (let i = 0; i < tasks.length; i++) {
      let task = tasks[i];

      let taskDiv = document.createElement("div");
      taskDiv.className = "task" + (task.done ? " done" : "");

      taskDiv.innerHTML = `
        <input type="checkbox" ${task.done ? "checked" : ""} onchange="toggleDone(${i})">
        <span>${task.text}</span>
        <button class="delete-btn" onclick="deleteTask(${i})">✕</button>
      `;

      list.appendChild(taskDiv);
    }
  }