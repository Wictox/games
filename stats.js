// Builds the stats page. You do not need to edit this file.
"use strict";

const statusEl = document.getElementById("status");

const vis = document.getElementById("visitors");
if (SITE.goatcounter && /^[a-z0-9-]+$/.test(SITE.goatcounter)) {
  const url = "https://" + SITE.goatcounter + ".goatcounter.com";
  vis.textContent = "Visitor numbers and download-button clicks are on your GoatCounter dashboard: ";
  const a = document.createElement("a");
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.textContent = url.replace("https://", "");
  vis.appendChild(a);
} else {
  vis.textContent = "Add your GoatCounter code in games.js to start counting visitors.";
}

function row(tbody, cells, cls) {
  const tr = document.createElement("tr");
  if (cls) tr.className = cls;
  cells.forEach(function (c, i) {
    const td = document.createElement("td");
    td.textContent = String(c);
    if (i === cells.length - 1) td.className = "num";
    tr.appendChild(td);
  });
  tbody.appendChild(tr);
}

async function loadReleases() {
  if (!/^[A-Za-z0-9._-]+$/.test(SITE.githubUser) || !/^[A-Za-z0-9._-]+$/.test(SITE.githubRepo)) {
    throw new Error("Check githubUser and githubRepo in games.js.");
  }
  const all = [];
  for (let page = 1; page <= 10; page++) {
    const res = await fetch("https://api.github.com/repos/" + SITE.githubUser + "/" +
      SITE.githubRepo + "/releases?per_page=100&page=" + page, { credentials: "omit", referrerPolicy: "no-referrer" });
    if (res.status === 403 || res.status === 429) throw new Error("GitHub says: too many requests. Wait an hour and reload.");
    if (!res.ok) throw new Error("Could not read releases (" + res.status + "). Check githubUser and githubRepo in games.js.");
    const batch = await res.json();
    if (!Array.isArray(batch)) throw new Error("Unexpected answer from GitHub.");
    all.push.apply(all, batch);
    if (batch.length < 100) break;
  }
  return all;
}

loadReleases().then(function (releases) {
  const perGame = {};
  GAMES.forEach(function (g) { perGame[g.id] = 0; });
  let other = 0, total = 0;
  const fileBody = document.querySelector("#per-file tbody");

  releases.forEach(function (rel) {
    const tag = String(rel.tag_name || "");
    const game = GAMES.find(function (g) { return tag.indexOf(g.tagPrefix) === 0; });
    (rel.assets || []).forEach(function (a) {
      const n = Number(a.download_count) || 0;
      total += n;
      if (game) perGame[game.id] += n; else other += n;
      row(fileBody, [tag, String(a.name || ""), n.toLocaleString()]);
    });
  });

  const gameBody = document.querySelector("#per-game tbody");
  GAMES.forEach(function (g) { row(gameBody, [g.title, perGame[g.id].toLocaleString()]); });
  if (other) row(gameBody, ["Other releases", other.toLocaleString()]);
  row(gameBody, ["Total", total.toLocaleString()], "total");

  document.getElementById("per-game").hidden = false;
  document.getElementById("per-file").hidden = false;
  document.getElementById("per-file-title").hidden = false;
  statusEl.textContent = releases.length
    ? "Updated " + new Date().toLocaleString() + ". Reload the page to refresh."
    : "No releases found yet. Upload your first game as a GitHub release.";
}).catch(function (e) {
  statusEl.className = "error";
  statusEl.textContent = e.message;
});
