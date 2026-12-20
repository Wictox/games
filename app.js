// Builds the game list on the main page. You do not need to edit this file.
"use strict";

document.title = SITE.title;
document.getElementById("site-title").textContent = SITE.title;
document.getElementById("tagline").textContent = SITE.tagline;
document.getElementById("author").textContent = SITE.author;
document.getElementById("year").textContent = new Date().getFullYear();

// Count one "download" event in GoatCounter (if it is set up).
function countDownload(game, d) {
  if (window.goatcounter && window.goatcounter.count) {
    window.goatcounter.count({
      path: "download/" + game.id + "/" + d.platform.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      title: game.title + " (" + d.platform + ")",
      event: true,
    });
  }
}

function placeholder(cover, title) {
  cover.textContent = "";
  const ph = document.createElement("div");
  ph.className = "placeholder";
  ph.textContent = title;
  cover.appendChild(ph);
}

const list = document.getElementById("games");
GAMES.forEach(function (game) {
  const card = document.createElement("article");
  card.className = "card";

  const cover = document.createElement("div");
  cover.className = "cover";
  const src = safeCover(game.cover);
  if (src) {
    const img = document.createElement("img");
    img.src = src;
    img.alt = game.title + " screenshot";
    img.addEventListener("error", function () { placeholder(cover, game.title); });
    cover.appendChild(img);
  } else {
    placeholder(cover, game.title);
  }

  const body = document.createElement("div");
  body.className = "body";
  const h2 = document.createElement("h2");
  h2.textContent = game.title;
  const p = document.createElement("p");
  p.className = "desc";
  p.textContent = game.description;
  const buttons = document.createElement("div");
  buttons.className = "buttons";

  game.downloads.forEach(function (d) {
    const href = downloadUrl(game, d);
    if (!href) return; // skip anything that is not a safe https link
    const a = document.createElement("a");
    a.className = "btn";
    a.href = href;
    a.rel = "noopener noreferrer";
    a.textContent = (d.url ? "\u25B6 " : "\u2B07 ") + d.platform;
    if (d.url) a.target = "_blank";
    a.addEventListener("click", function () { countDownload(game, d); });
    buttons.appendChild(a);
  });

  body.append(h2, p, buttons);
  card.append(cover, body);
  list.appendChild(card);
});

loadVisitorCounter();
