const STATUS_URL = "https://muj-dc-bot.onrender.com/api/status.json";
const TEAM_URL = "https://muj-dc-bot.onrender.com/api/team.jsoun";

async function loadStatus() {
    try {
        const res = await fetch(STATUS_URL);
        const data = await res.json();

        const statusEl = document.getElementById("server-status");
        const playersEl = document.getElementById("server-players");
        const dcEl = document.getElementById("discord-online");

        if (data.online) {
            statusEl.textContent = "🟢 Online";
            statusEl.style.color = "#22c55e";
            playersEl.textContent = `${data.players} / ${data.max}`;
        } else {
            statusEl.textContent = "🔴 Offline";
            statusEl.style.color = "#ef4444";
            playersEl.textContent = "0 / 48";
        }

        dcEl.textContent = data.dcOnline ?? 0;
    } catch (err) {
        console.error("Chyba při načítání stavu:", err);
    }
}

async function loadTeam() {
    const grid = document.getElementById("team-grid");
    try {
        const res = await fetch(TEAM_URL);
        const members = await res.json();

        if (!members || members.length === 0) {
            grid.innerHTML = "<p>Žádní členové A-Teamu nenalezeni.</p>";
            return;
        }

        grid.innerHTML = members.map(m => {
            const role = m[0] || "Člen AT";
            const name = m[1] || "Neznámý";
            const tag = m[2] || "";
            const avatar = m[3] || "https://discordapp.com";

            return `
                <div class="team-card">
                    <img src="${avatar}" alt="${name}" class="team-avatar" onerror="this.src='https://discordapp.com'">
                    <div class="team-name">${name}</div>
                    <div class="team-role">>> ${role}</div>
                    <div class="team-tag">${tag}</div>
                </div>
            `;
        }).join("");
    } catch (err) {
        grid.innerHTML = "<p>Nepodařilo se načíst A-Team.</p>";
        console.error("Chyba při načítání A-Teamu:", err);
    }
}

loadStatus();
loadTeam();
setInterval(loadStatus, 30000);