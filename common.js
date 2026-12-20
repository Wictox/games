// Shared helpers. You do not need to edit this file.
"use strict";

// Only allow links that start with https:// (blocks javascript: and other tricks).
function safeHttpsUrl(u) {
  try {
    const url = new URL(u, location.href);
    return url.protocol === "https:" ? url.href : null;
  } catch (e) {
    return null;
  }
}

// Build the download link for one button.
function downloadUrl(game, d) {
  if (d.url) return safeHttpsUrl(d.url);
  if (!/^[A-Za-z0-9._-]+$/.test(SITE.githubUser) || !/^[A-Za-z0-9._-]+$/.test(SITE.githubRepo)) return null;
  return "https://github.com/" + SITE.githubUser + "/" + SITE.githubRepo +
         "/releases/download/" + encodeURIComponent(game.releaseTag) + "/" + encodeURIComponent(d.file);
}

// Cover pictures must be inside the site (images/...), never from another website.
function safeCover(path) {
  return typeof path === "string" && /^images\/[A-Za-z0-9._\/-]+$/.test(path) && path.indexOf("..") === -1 ? path : null;
}

// Load the GoatCounter visitor counter, pinned to an exact version.
// The "integrity" fingerprint makes the browser refuse the script if anyone changes it.
function loadVisitorCounter() {
  if (!SITE.goatcounter || !/^[a-z0-9-]+$/.test(SITE.goatcounter)) return;
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.v4.js";
  s.integrity = "sha384-nRw6qfbWyJha9LhsOtSb2YJDyZdKvvCFh0fJYlkquSFjUxp9FVNugbfy8q1jdxI+";
  s.crossOrigin = "anonymous";
  s.setAttribute("data-goatcounter", "https://" + SITE.goatcounter + ".goatcounter.com/count");
  document.body.appendChild(s);
}
