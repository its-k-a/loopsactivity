// ============================================================
// 🔄 DYNAMIC LIST BUILDER — Loops + DOM Activity
// ============================================================
//
// WHAT YOU ALREADY KNOW:
//   ✅ Variables (let, const)
//   ✅ Functions
//   ✅ Template literals (`Hello ${name}`)
//   ✅ querySelector & addEventListener
//   ✅ Comparison & logical operators
//   ✅ if/else & switch
//   ✅ Loop syntax (for, while, for...of) ← from Day 1 notes
//
// YOUR MISSION:
//   Complete TODOs 1–8 (required) and 9–10 (bonus).
//   Each feature uses a DIFFERENT loop type.
//   Pattern: Select → Listen → Loop → Render
//

// ╔══════════════════════════════════════════════════════╗
// ║  FEATURE 1: Task List (for loop)                     ║
// ║  TODOs 1–3                                           ║
// ╚══════════════════════════════════════════════════════╝

// This array will store all the tasks the user adds.
const tasks = [];


const taskInput = document.querySelector("#task-input");
const addTaskBtn = document.querySelector("#add-task-btn");
const taskList = document.querySelector("#task-list");
const clearTaskBtn = document.querySelector("#clear-task-btn");


function renderTasks() {
    let html = "";
    for (let i = 0; i < tasks.length; i++) {
        html += `<div class = "list-item">
                    <span><span class = "num">${i + 1}.</span>${tasks[i]}</span>
                   </div>`
    }
    taskList.innerHTML = html;
    if (tasks.length === 0) {
        taskList.innerHTML = '<span class="placeholder">Your task will appear</span>';
    }

}

addTaskBtn.addEventListener("click", () => {
    const task = taskInput.value;
    if (task !== "") {
        task.push(task);
        taskInput.value = "";
        renderTasks();
    }
});

clearTaskBtn.addEventListener("click", () => {
    tasks.length = 0;
    renderTasks();
})


// ╔══════════════════════════════════════════════════════╗
// ║  FEATURE 2: Countdown Generator (while loop)         ║
// ║  TODOs 4–5                                           ║
// ╚══════════════════════════════════════════════════════╝


const countDownInput = document.querySelector("#countdown-input");
const countDownBtn = document.querySelector("#countdown-btn");
const countDownDisplay = document.querySelector("#countdown-display");


countDownBtn.addEventListener("click", () => {
    const countDownBtn = document.querySelector("#countdown-display");

    let num = Number(countDownBtn.value);

    let html = ""

    html += `<div class = "countdown-grid">`;

    while (num >= 1) {
        let color;

        if (num > 10) {
            color = "var(--purple)";
        } else if (num > 5) {
            color = "var(--blue)";
        } else if (num > 3) {
            color = "var(--yellow)";
        } else {
            color = "var(--red)";
        }
        html += `<div class="countdown-tile" style="background:${color}; color:var(--bg);">${num}</div>`

        num--;

        html += `</div>`;

        countDownDisplay.innerHTML = html;
    }
});

// ╔══════════════════════════════════════════════════════╗
// ║  FEATURE 3: Student Roster (for...of)                ║
// ║  TODOs 6–8                                           ║
// ╚══════════════════════════════════════════════════════╝


const students = ["Alice", "Bob", "Carlos", "Diana", "Ethan", "Fiona"];


const loadRosterBtn = document.querySelector("#load-roster-btn");
const rosterDisplay = document.querySelector("#roster-display");

loadRosterBtn.addEventListener("click", () => {

    // 1. Create a variable called html and set it to ""
    let html = "";

    // 2. Add the opening grid div
    html += '<div class="roster-grid">';

    // 3. FOR...OF loop
    for (const student of students) {

        // a. Get the first letter
        const initial = student[0];

        // b. Pick a background color
        const colors = ["var(--accent)", "var(--purple)", "var(--yellow)", "var(--red)", "var(--blue)"];
        const colorIndex = student.charCodeAt(0) % colors.length;
        const bgColor = colors[colorIndex];

        // c. Add a card
        html += `
      <div class="roster-card">
        <div class="avatar" style="background:${bgColor}; color:var(--bg);">${initial}</div>
        <div class="name">${student}</div>
        <div class="role">Student</div>
      </div>
    `;
    }

    // 4. Close the grid
    html += '</div>';

    // 5. Display it
    rosterDisplay.innerHTML = html;
});

// ╔══════════════════════════════════════════════════════╗
// ║  FEATURE 4 — BONUS: Filtered Emoji Gallery (forEach) ║
// ║  TODOs 9–10                                          ║
// ╚══════════════════════════════════════════════════════╝

// TODO 9: Create an array of objects called items.
//   Each object should have: { emoji: "...", name: "...", category: "..." }
//   Use categories: "food", "animal", "sport"
//   Include at least 9 items (3 per category). Example:
//
//   const items = [
//     { emoji: "🍕", name: "Pizza", category: "food" },
//     { emoji: "🍔", name: "Burger", category: "food" },
//     { emoji: "🌮", name: "Taco", category: "food" },
//     { emoji: "🐶", name: "Dog", category: "animal" },
//     { emoji: "🐱", name: "Cat", category: "animal" },
//     { emoji: "🐸", name: "Frog", category: "animal" },
//     { emoji: "⚽", name: "Soccer", category: "sport" },
//     { emoji: "🏀", name: "Basketball", category: "sport" },
//     { emoji: "🏈", name: "Football", category: "sport" },
//   ];


const galleryDisplay = document.querySelector("#gallery-display");
const filterBtn = document.querySelectorAll(".filter-btn");

// This function renders the gallery, filtered by category.
function renderGallery(filter) {
    // TODO 10: Use forEach to build the gallery HTML.
    //
    //   Step A: Create a variable called html set to ""
    //   Step B: Add: html += '<div class="roster-grid">';
    //
    //   Step C: Use items.forEach(function(item) { ... })
    //     Inside the forEach:
    //       - Check: if filter === "all" OR item.category === filter
    //         If true, add a card to html:
    //           `<div class="roster-card">
    //              <div style="font-size:2rem; margin-bottom:0.5rem;">${item.emoji}</div>
    //              <div class="name">${item.name}</div>
    //              <div class="role">${item.category}</div>
    //            </div>`
    //
    //   Step D: After forEach, close: html += '</div>';
    //   Step E: Set galleryDisplay.innerHTML = html


}

// This code handles the filter button clicks — already done for you!
filterBtn.forEach(function (btn) {
    btn.addEventListener("click", function () {
        // Remove "active" class from all buttons
        filterBtn.forEach(function (b) {
            b.classList.remove("active");
        });
        // Add "active" to the clicked button
        btn.classList.add("active");
        // Get the filter value from the data-filter attribute
        const filter = btn.getAttribute("data-filter");
        // Render the gallery with the selected filter
        renderGallery(filter);
    });
});

// Show all items when the page first loads
// (Will only work after you complete TODOs 9–10)
// renderGallery("all");