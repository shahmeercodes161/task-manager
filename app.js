console.log("javascript");

let task = document.getElementById("text_add");
let add_btn = document.getElementById("addBtn");
let list_task = document.getElementById("taskList");

let tasks = [];

add_btn.addEventListener("click", function () {
    let text_task = task.value;

    if (text_task === "") {
        alert("please fill task first");
        return;
    }


    tasks.push(text_task);


    let li = document.createElement("li");
    li.innerText = text_task;

    
    let delBtn = document.createElement("button");
    delBtn.innerText = "Delete";

    delBtn.addEventListener("click", function () {
        li.remove();
    });

    li.appendChild(delBtn);
    list_task.appendChild(li);

    task.value = "";
    localStorage.setItem("tasks", JSON.stringify(tasks));
});


