const habitInput = document.getElementById("habitInput");
const addBtn = document.querySelector(".addBtn");
const habitList = document.getElementById("habitList");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const totalHabitsEl = document.getElementById("totalHabits");
const completedHabitsEl = document.getElementById("completedHabits");
const resetBtn = document.getElementById("resetBtn");
const commonHabitButtons = document.querySelectorAll(".common-habits button");
const quoteText = document.querySelector(".quote p");

let habits = JSON.parse(localStorage.getItem("habits")) || [];

function saveHabits() {
  localStorage.setItem("habits", JSON.stringify(habits));
}

function renderHabits() {
  habitList.innerHTML = "";
  habits.forEach((habit, index) => {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = habit.completed;
    checkbox.addEventListener("change", () => toggleHabit(index));

    const span = document.createElement("span");
    span.textContent = habit.name;
    if (habit.completed) {
      span.style.textDecoration = "line-through";
      span.style.color = "green";
    }

    const delBtn = document.createElement("button");
    delBtn.textContent = "❌";
    delBtn.style.marginLeft = "10px";
    delBtn.addEventListener("click", () => deleteHabit(index));

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(delBtn);
    habitList.appendChild(li);
  });

  updateProgress();
  saveHabits();
}

function addHabit(habitNameFromButton = "") {
  const habitName = habitNameFromButton || habitInput.value.trim();
  if (habitName === "") return;
  habits.push({ name: habitName, completed: false });
  habitInput.value = "";
  renderHabits();
}

function toggleHabit(index) {
  habits[index].completed = !habits[index].completed;
  renderHabits();
}

function deleteHabit(index) {
  habits.splice(index, 1);
  renderHabits();
}

function updateProgress() {
  const total = habits.length;
  const completed = habits.filter((h) => h.completed).length;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

  progressBar.style.width = percent + "%";
  progressText.textContent = `${percent}% complete`;
  totalHabitsEl.textContent = total;
  completedHabitsEl.textContent = completed;
}

function resetAll() {
  habits = [];
  renderHabits();
  localStorage.removeItem("habits");
}

addBtn.addEventListener("click", () => addHabit());
habitInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addHabit();
});
resetBtn.addEventListener("click", resetAll);

commonHabitButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    let habitName = btn.textContent.trim();
    // Emoji hatane ke liye regex
    habitName = habitName.replace(/^[^\w]+/, "").trim();
    addHabit(habitName);
  });
});

renderHabits();

const quotes = [
  "Success is the sum of small efforts repeated day in and day out.",
  "Discipline is choosing between what you want now and what you want most.",
  "A little progress each day adds up to big results.",
  "Your habits will decide your future.",
  "Take care of your body. It’s the only place you have to live.",
  "Consistency beats intensity.",
  "Don’t count the days, make the days count.",
  "The secret of your future is hidden in your daily routine.",
  "Small habits, when multiplied, create a big difference.",
  "Health is not about the weight you lose, but about the life you gain.",
];

function setQuoteOfTheDay() {
  const today = new Date();
  const dayIndex = today.getDate() % quotes.length;
  quoteText.textContent = `"${quotes[dayIndex]}"`;
}
setQuoteOfTheDay();
