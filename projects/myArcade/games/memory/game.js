// Javascript for Memory Game

const EMOJIS = ["🐶","🐱","🦊","🐼","🐸","🦄","🐙","🐝","🦁","🐧","🐯","🦋"]
const PAIRS = 8; // TWEAK LATER (6 FOR EASIER, 10+ FOR HARDER)

const boardEl = document.getElementById("board");
const movesEl = document.getElementById("moves");
const pairsEl = document.getElementById("pairs");
const totalPairsEl = document.getElementById("totalPairs");
const winEl = document.getElementById("win");

const resetBtn = document.getElementById("resetBtn");
const playAgainBtn = document.getElementById("playAgainBtn");

let deck = [];
let first = null;
let lock = false;
let moves = 0;
let pairs = 0;

function shuffle(arr) {
  for (let i = arr.length -1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildDeck() {
 const chosen = shuffle([...EMOJIS]).slice(0, PAIRS);
 deck = shuffle([...chosen, ...chosen]).map((emoji, idx) => ({
   id: idx;
   emoji,
   matched: false,
 }));
 totalPairsEl.textContent = String(PAIRS);
}

function render() {
  boardEl.innerHTML = "";
  for (const card of deck) {
    const btn = document.createElement("button");
    btn.className = "card hidden";
    btn.setAttribute("type", "button");
    btn.setAttribute("aria-label", "Memory card");
    btn.dataset.id = String(card.id);
    btn.textContent = card.emoji;

    if (card.matched) {
      btn.classList.remove("hidden");
      btn.classList.add("revealed");
      btn.disabled = true;
    }

    btn.addEventListener("click", onCardClick);
    boardEl.appendChild(btn);
  }

  movesEl.textContent = String(moves);
  pairsEl.textContent = String(pairs);
}

function reveal(btn, card) {
  btn.classList.remove("hidden");
  btn.classList.add('revealed");
  btn.disabled = true;
}


function hide(btn) {
  btn.classList.add("hidden");
  btn.classList.remove("revealed");
  btn.disabled = false;
}

function getCardById(id) {
  return deck.find(c => c.id === id);
}

function onCardClick(e) {
  if (lock) return;
 

  const btn = e.currentTarget;
  const id = Number(btn.dataset.id);
  const card = getCardById(id);
  if (!card || card.matched) return;

  reveal(btn, card);

  if (!first) {
    first = { btn, card };
    return;
  }

  moves += 1;

  if (first.card.emoji === card.emoji) {
    // MATCH
    first.card.matched = true;
    card.matched = true;
    pairs += 1;
    first = null;

    if (pairs === PAIRS) {
      winEl.hidden = false;
    }
    render(); // REFRESH COUNTERS & DISABLE MATCHED
    return;
  }

  // NOT A MATCH
  lock = true;
  const second = { btn, card };

  setTimeout(() => {
    hide(first.btn);
    hide(second.btn);
    first = null;
    lock = false;
    render();
  }, 650);

  render();
}

function resetGame() {
  winEl.hidden = true;
  first = null;
  lock = false;
  moves = 0;
  pairs = 0;
  buildDeck();
  render();
}

resetBtn.addEventListener("click", resetGame);
playAgainBtn.addEventListener("click", resetGame);

resetGame();
