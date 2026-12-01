const quizForm = document.querySelector("#quiz-form");
const quizResult = document.querySelector("#quiz-result");
const questions = [
  { name: "ai", answer: "verify", explanation: "Check AI claims against a trusted source." },
  { name: "cloud", answer: "sync", explanation: "A synced deletion can be reflected on other devices." },
  { name: "web", answer: "js", explanation: "JavaScript reads your answers and updates this page." }
];

quizForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const answers = new FormData(quizForm);
  const feedback = document.createElement("ul");
  let score = 0;

  for (const question of questions) {
    const correct = answers.get(question.name) === question.answer;
    if (correct) score++;
    const item = document.createElement("li");
    item.textContent = (correct ? "Correct. " : "Review this. ") + question.explanation;
    feedback.append(item);
  }

  const summary = document.createElement("p");
  summary.textContent = "Score: " + score + " out of " + questions.length;
  quizResult.replaceChildren(summary, feedback);
  quizResult.focus();
});

quizForm.addEventListener("reset", () => quizResult.replaceChildren());

const reflectionForm = document.querySelector("#reflection-form");
const reflection = document.querySelector("#reflection");
const reflectionStatus = document.querySelector("#reflection-status");
const storageKey = "techforward-reflection";

try {
  reflection.value = localStorage.getItem(storageKey) ?? "";
} catch {
  reflectionStatus.textContent = "Reflection storage is unavailable in this browser.";
}

reflection.addEventListener("input", () => reflection.setCustomValidity(""));

reflectionForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = reflection.value.trim();
  if (!text) {
    reflection.setCustomValidity("Enter a reflection before saving.");
    reflection.reportValidity();
    return;
  }

  try {
    localStorage.setItem(storageKey, text);
    reflection.value = text;
    reflectionStatus.textContent = "Reflection saved in this browser.";
  } catch {
    reflectionStatus.textContent = "The browser could not save this reflection. You can still copy your text.";
  }
});

document.querySelector("#clear-reflection").addEventListener("click", () => {
  try {
    localStorage.removeItem(storageKey);
    reflection.value = "";
    reflection.setCustomValidity("");
    reflectionStatus.textContent = "Reflection cleared.";
  } catch {
    reflectionStatus.textContent = "The browser could not clear the saved reflection.";
  }
});
