const textSize = document.querySelector("#text-size");
if (textSize) {
  const storageKey = "plotwist-text-size";
  const sizes = [...textSize.options].map((option) => option.value);
  let savedSize;
  try {
    savedSize = localStorage.getItem(storageKey);
  } catch {
    // The control still works when browser storage is unavailable.
  }
  if (sizes.includes(savedSize)) {
    textSize.value = savedSize;
    document.documentElement.dataset.textSize = savedSize;
  }
  textSize.closest(".reading-settings").hidden = false;
  textSize.addEventListener("change", () => {
    const size = textSize.value;
    document.documentElement.dataset.textSize = size;
    try {
      localStorage.setItem(storageKey, size);
    } catch {
      // The selected size still applies on this page.
    }
  });
}

const quiz = document.querySelector("#quiz");
if (quiz) {
  const key = [{"id":"fps","correct":0,"why":"FPS counts how many frames are displayed per second."},{"id":"coop","correct":1,"why":"Co-op means players work together toward a goal."},{"id":"captions","correct":2,"why":"Subtitles display spoken dialogue as text."}];
  const result = document.querySelector("#quiz-result");
  quiz.addEventListener("submit", (event) => {
    event.preventDefault();
    const responses = new FormData(quiz);
    let score = 0;
    const feedback = document.createElement("ul");
    for (const question of key) {
      const correct = Number(responses.get(question.id)) === question.correct;
      if (correct) score++;
      const item = document.createElement("li");
      item.textContent = (correct ? "Correct. " : "Review. ") + question.why;
      feedback.append(item);
    }
    const summary = document.createElement("p");
    summary.textContent = "Score: " + score + " out of " + key.length;
    result.replaceChildren(summary, feedback);
    result.focus();
  });
  quiz.addEventListener("reset", () => result.replaceChildren());
}

const poll = document.querySelector("#poll");
if (poll) {
  const options = ["Solo campaigns","Co-op with friends","Competitive multiplayer"];
  const result = document.querySelector("#poll-result");
  const storageKey = "plotwist-playstyle";
  function showVote(vote) {
    const radio = poll.elements.style[vote];
    radio.checked = true;
    result.textContent = "Your vote: " + options[vote] + ". You can change it anytime.";
  }
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved !== null && Object.hasOwn(options, saved)) showVote(saved);
  } catch {
    result.textContent = "This browser blocks saved votes.";
  }
  poll.addEventListener("submit", (event) => {
    event.preventDefault();
    const vote = new FormData(poll).get("style");
    try {
      localStorage.setItem(storageKey, vote);
      showVote(vote);
    } catch {
      result.textContent = "Vote selected for this visit: " + options[vote] + ".";
    }
  });
  document.querySelector("#clear-vote").addEventListener("click", () => {
    try {
      localStorage.removeItem(storageKey);
      poll.reset();
      result.textContent = "Vote cleared.";
    } catch {
      poll.reset();
      result.textContent = "Selection cleared. Browser storage is unavailable.";
    }
  });
}

const start = document.querySelector("#start");
if (start) {
  const tiles = [...document.querySelectorAll(".tile")];
  const status = document.querySelector("#game-status");
  const reset = document.querySelector("#reset-game");
  let pattern = [];
  let position = 0;
  let accepting = false;
  let run = 0;
  const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  function enableTiles(enabled) {
    accepting = enabled;
    for (const tile of tiles) tile.setAttribute("aria-disabled", String(!enabled));
  }

  start.addEventListener("click", async () => {
    const currentRun = ++run;
    position = 0;
    enableTiles(false);
    start.disabled = true;
    pattern.push(Math.floor(Math.random() * tiles.length));
    status.textContent = "Round " + pattern.length + ". Watch the pattern.";
    for (const index of pattern) {
      await pause(520);
      if (run !== currentRun) return;
      const tile = tiles[index];
      tile.classList.add("active");
      status.textContent = "Watch: tile " + tile.dataset.tile;
      await pause(850);
      if (run !== currentRun) return;
      tile.classList.remove("active");
    }
    status.textContent = "Your turn. Repeat the pattern. There is no time limit.";
    enableTiles(true);
    tiles[0].focus();
  });

  tiles.forEach((tile, index) => tile.addEventListener("click", () => {
    if (!accepting) return;
    if (pattern[position] !== index) {
      enableTiles(false);
      status.textContent = "Pattern missed. You reached round " + pattern.length + ". Try again.";
      pattern = [];
    } else {
      position++;
      if (position < pattern.length) {
        status.textContent = "Correct. Choose the next tile.";
        return;
      }
      enableTiles(false);
      status.textContent = "Round complete. Start the next round when ready.";
    }
    start.disabled = false;
    start.focus();
  }));

  reset.addEventListener("click", () => {
    run++;
    pattern = [];
    enableTiles(false);
    for (const tile of tiles) tile.classList.remove("active");
    start.disabled = false;
    status.textContent = "Game reset. Ready to play.";
    start.focus();
  });
}
