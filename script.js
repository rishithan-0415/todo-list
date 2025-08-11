// script.js

// Get references to input and button
const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");

// Add event listener to button
addBtn.addEventListener("click", () => {
  const taskText = input.value.trim();

  if (taskText !== "") {
    // Create a new list item
    const li = document.createElement("li");
    li.textContent = taskText;

    // Add click event to mark task as done
    li.addEventListener("click", () => {
      li.style.textDecoration = li.style.textDecoration === "line-through" ? "none" : "line-through";
    });

    // Add the task to the list
    todoList.appendChild(li);

    // Clear the input
    input.value = "";
  }
});
