// Simple Habit Tracker (Frontend Only)

const form = document.querySelector("form");
const habitInput = document.getElementById("habit");
const habitList = document.querySelector(".list-group");

let habits = JSON.parse(localStorage.getItem("habits")) || [];

// Render habits on page load
renderHabits();

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const habitName = habitInput.value.trim();
  if (habitName === "") return;

  const newHabit = {
    id: Date.now(),
    name: habitName
  };

  habits.push(newHabit);
  habitInput.value = "";

  saveHabits();
  renderHabits();
});

function renderHabits() {
  habitList.innerHTML = "";

  habits.forEach(habit => {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";

    li.innerHTML = `
      <span><strong>${habit.name}</strong></span>
      <button class="btn btn-sm btn-danger" onclick="deleteHabit(${habit.id})">Delete</button>
    `;

    habitList.appendChild(li);
  });
}

function deleteHabit(id) {
  habits = habits.filter(h => h.id !== id);
  saveHabits();
  renderHabits();
}

function saveHabits() {
  localStorage.setItem("habits", JSON.stringify(habits));
}