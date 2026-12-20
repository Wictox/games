// =====================================================================
//  THIS IS THE ONLY FILE YOU NEED TO EDIT.
//  Change the words between the quotes "like this". Keep the commas.
// =====================================================================

const SITE = {
  // Big title at the top of the page
  title: "MY GAMES",
  // Short line under the title
  tagline: "Free indie games. Download, play, have fun!",
  // Your name as shown at the bottom of the page
  author: "Wictox",

  // Your GitHub user name (the part after github.com/)
  githubUser: "Wictox",
  // The repository that holds your website AND your game releases
  githubRepo: "games",

  // Your GoatCounter code: if your dashboard is mygames.goatcounter.com,
  // the code is "mygames". Leave "" until you have signed up.
  goatcounter: "wictox",
};

// ---------------------------------------------------------------------
//  Your games. Copy one { ... } block to add another game.
//
//  id        : short name, no spaces (used for counting)
//  tagPrefix : every GitHub release for this game starts with this,
//              e.g. "skyrun-v1.0", "skyrun-v1.1". The stats page adds up
//              downloads from all of them.
//  releaseTag: the release people should download right now.
//  downloads : one button per platform.
//      file  = the file name you uploaded to that GitHub release, OR
//      url   = any full link (for example an itch.io or Play Store page,
//              or a "play in browser" version later on).
// ---------------------------------------------------------------------
const GAMES = [
  {
    id: "game-one",
    title: "Game One",
    description: "Write one or two sentences about your game here. What do you do? Why is it fun?",
    cover: "images/game-one.png",
    tagPrefix: "game-one-",
    releaseTag: "game-one-v1.0",
    downloads: [
      { platform: "Windows", file: "GameOne-Windows.zip" },
      // Later, for mobile, add a line like one of these:
      // { platform: "Android", file: "GameOne.apk" },
      // { platform: "Play in browser", url: "https://example.com/play" },
    ],
  },
  {
    id: "game-two",
    title: "Game Two",
    description: "Another game. Delete this whole block if you only have one game.",
    cover: "images/game-two.png",
    tagPrefix: "game-two-",
    releaseTag: "game-two-v1.0",
    downloads: [
      { platform: "Windows", file: "GameTwo-Windows.zip" },
    ],
  },
];
