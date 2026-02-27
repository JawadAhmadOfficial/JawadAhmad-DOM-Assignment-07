// ===== Elements =====
const input = document.getElementById("itemInput");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const list = document.getElementById("itemList");
const counter = document.getElementById("counter");

// ===== Update Counter =====
function updateCounter() {
  counter.textContent = `Total Items: ${list.children.length}`;
}

// ===== Task 1 & 2: Add Item =====
addBtn.addEventListener("click", function () {
  // Prevent empty item
  if (input.value === "") {
    alert("Item cannot be empty");
    return;
  }

  // Create new list item
  const li = document.createElement("li");
  li.textContent = input.value;

  // Append to list
  list.appendChild(li);

  // Clear input
  input.value = "";

  updateCounter();
});

// ===== Task 3 & 4: Event Delegation =====
list.addEventListener("click", function (e) {
  // Remove item on single click
  if (e.target.tagName === "LI") {
    e.target.remove();
    updateCounter();
  }
});

list.addEventListener("dblclick", function (e) {
  // Toggle completed class
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("completed");
  }
});

// ===== Task 5: Clear All =====
clearBtn.addEventListener("click", function () {
  list.innerHTML = "";
  updateCounter();
});
