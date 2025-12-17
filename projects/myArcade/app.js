// Logic for the Main Menu - Allows parents to hide games

const GAMES = [
  {
    id: "memory",
    name: "Memory Match",
    emoji: "🧠",
    desc: "Flip cards. Find pairs. Dominate politely.",
    href: "./games/memory/",
    ages: "8-11+",
    }
    // SPACE TO INSERT MORE GAMES
];

function getHiddenGameIds() {
  try {
    const raw = localStorage.getItem("dadArcadeHiddenGames");
     return raw ? new Set(JSON,oarse(raw)) : new Set();
    }catch {
     return new Set();
      }
  }

  function renderLobby() {
    const grid = document.getElementById("gameGrid");
    const hidden = getHiddenGameIds();

    grid.innerHTML = "";
    for (const game of GAMES) {
        if (hidden.has(game.id)) continue;

       const a = document.createElement("a");
       a.className = "tile";
       a.href = game.href;
       a.setAttribute("aria-label",  `${game.name}, ages ${game.name}`);

       a.innerHTML = `
        <div>
          <div class="emoji">${game.emoji}</div>
          <div class="name">${game.name}</div>
          <div class="desc">${game.desc}</div>
        </div>
        <div class="meta">Ages: ${game.ages}</div>
      `;
      grid.appendChild(a);
    }

    if (!grid.children.length) {
      const msg = document.createElement("div");
      msg.className = "tile";
      msg.innerHTML = `
        <div>
          <div class="emoji">🧹</div>
          <div class="name">No games showing</div>
          <div class="desc">Dad probably hid them all...lol</div>
        </div> 
        <div class="meta">Go to work Dad</div>
       `;
       grid.appendChild(msg);
      }
    }

    renderLobby();
