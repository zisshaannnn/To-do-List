// Grab elements we need from the page
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Runs when "Add" button is clicked
function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please type a task first!");
    return;
  }

  // Create a new list item
  const li = document.createElement("li");

  // Create a span to hold the task text
  const span = document.createElement("span");
  span.textContent = taskText;

  // Clicking the text toggles "done" (strikethrough)
  span.addEventListener("click", () => {
    li.classList.toggle("done");
  });

  // Create a delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete-btn");
  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  // Put span and delete button inside the list item
  li.appendChild(span);
  li.appendChild(deleteBtn);

  // Add the list item to the list
  taskList.appendChild(li);

  // Clear the input box
  taskInput.value = "";
}

// Allow pressing "Enter" to add a task too
taskInput.addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    addTask();
  }
});
