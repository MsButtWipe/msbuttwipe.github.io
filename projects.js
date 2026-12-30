// Every project on the site is listed here. This is the only file to edit when adding one.
//
// A download turns into a working button once the project has:
//   repo     the project's public GitHub repository, such as "MsButtWipe/my-project"
//   version  the release it comes from. "1.0.0" means the release tagged v1.0.0
// and the download has:
//   file     the exact name of the file in that release, with {v} where the version goes
// Until then it shows as "Not out yet", or "No downloads yet" on the home page.
//
// When a newer release has the same files, the buttons move to it by themselves.
// version is what visitors get if GitHub can't be asked, so update it now and then.

// play is for a version that runs in the browser: its address, and the notes under its button.

// credits are a name, its address, and the words before and after the name.

// image is the project's own icon, a file in the icons folder.
// Without one, icon picks a drawing from icons.js by name.

// Categories show on the home page in this order. Add a new name here to add one.
// A category with no projects stays hidden.
const CATEGORIES = [
  { name: "Definitive Editions", about: "Games I've reworked for the devices people use now." },
  { name: "Tools", about: "Things for modding and making." },
];

// The words at the top of the home page.
const INTRO = {
  title: "MsButtWipe's Projects",
  text: "I want to make the most convenient versions of games and different tools, so I'm hosting them all here. Enjoy.",
};

const PROJECTS = [
  {
    id: "super-mario-bros",
    image: "icons/super-mario-bros.png",
    name: "Super Mario Bros Definitive Edition",
    category: "Definitive Editions",
    repo: "MsButtWipe/Super-Mario-Bros-Definitive-Edition",
    version: "1.2.0",
    intro: "Super Mario Bros. Remastered with more ways to play it, on more devices.",
    needs: "You need your own original SMB1 NES ROM to play. It isn't included.",
    play: {
      url: "https://msbuttwipe.github.io/Super-Mario-Bros-Definitive-Edition/",
      notes: [
        "Nothing to install. You need your own Super Mario Bros. ROM file, which stays in your browser. The first start downloads about 50 MB.",
        "It works with mouse, keyboard, controller and touch. Your progress is saved in the browser you play in, unless you sign in to an account.",
      ],
    },
    downloads: [
      { system: "Windows", name: "Windows Installer", file: "SMB-Definitive-Edition-{v}-Windows-Setup.exe" },
      { system: "Windows", name: "Windows Portable", file: "SMB-Definitive-Edition-{v}-Windows-Portable.zip" },
      { system: "macOS", name: "macOS Installer", file: "SMB-Definitive-Edition-{v}-macOS.dmg" },
      { system: "macOS", name: "macOS Portable", file: "SMB-Definitive-Edition-{v}-macOS-Portable.zip" },
      { system: "Linux", name: "Linux Installer", file: "SMB-Definitive-Edition-{v}-Linux.run" },
      { system: "Linux", name: "Linux Portable", file: "SMB-Definitive-Edition-{v}-Linux-Portable.tar.gz" },
      { system: "Android", name: "Android", file: "SMB-Definitive-Edition-{v}-Android.apk" },
      { system: "iOS", name: "iOS", note: "Xcode project, needs a Mac", file: "SMB-Definitive-Edition-{v}-iOS-Xcode.zip" },
    ],
    install: [
      "Windows: open the installer. If Windows warns about an unknown publisher, choose More info, then Run anyway.",
      "macOS: open the file and drag the game to Applications. The first time, you may have to allow it in System Settings, under Privacy & Security.",
      "Linux: run sh followed by the file's name in a terminal, or mark the file as executable and open it.",
      "Android: open the file and allow installing from your browser.",
      "Portable versions: unpack the file anywhere and open the game from that folder. Your saves stay there too. On a Mac, follow READ ME.txt first.",
      "iOS: this is an Xcode project, so making an app out of it needs a Mac. There's a note inside.",
    ],
    features: [
      "Super Mario Bros. 35: 35 players, and the last one standing wins. Play alone, online or over Wi-Fi/LAN",
      "Portal Mario: the games with a portal gun, plus the nine portal levels of mari0",
      "All Night Nippon with Story, Challenges, Marathon and Race",
      "Race: up to 8 players and computer players through any level",
      "Online play with a short code",
      "Local multiplayer for up to 8 players: taking turns, co-op and VS",
      "Player profiles, each with its own saves, settings, mods and account",
      "Optional accounts that sync your saves, your achievements and your list of mods",
      "Your import on your other devices, through your own Google Drive or the same Wi-Fi/LAN",
      "Optional spin jump, ground pound and portal gun",
      "GameBanana mods inside the game, which can download in the background",
      "27 modifiers in the pause menu once you finish every level of a game, such as infinite lives, moon gravity and flipped levels",
      "Another character at any time, from the pause menu",
      "Mouse, keyboard, controller and touch controls",
      "Updates inside the game",
    ],
    credits: [
      ["Super Mario Bros. Remastered", "https://github.com/JHDev2006/Super-Mario-Bros.-Remastered-Public", "Built with", "by JHDev2006 and its contributors, who aren't connected to this edition."],
      ["mari0", "https://github.com/Stabyourself/mari0", "Portal Mario's levels, logo and portals come from", "by Maurice Guégan (Stabyourself), under the MIT License."],
    ],
  },
  {
    id: "super-mario-bros-2",
    image: "icons/super-mario-bros-2.png",
    name: "Super Mario Bros 2 Definitive Edition",
    category: "Definitive Editions",
    repo: "MsButtWipe/Super-Mario-Bros-2-Definitive-Edition",
    paused: "Downloads are paused for now.", // Remove this line to turn the downloads back on
    version: "1.0.0",
    intro: "The original Super Mario Bros. 2 in widescreen, in three styles, with co-op and online play.",
    needs: "You need your own Super Mario Bros. 2 (USA) NES ROM to play. It isn't included.",
    play: {
      url: "https://msbuttwipe.github.io/Super-Mario-Bros-2-Definitive-Edition/",
      notes: [
        "Nothing to install. You need your own Super Mario Bros. 2 (USA) ROM file, which stays in your browser. The first start downloads about 25 MB.",
        "It works with mouse, keyboard and touch. Your progress is saved in the browser you play in. The first seconds can be slow while the browser gets the game ready.",
      ],
    },
    downloads: [
      { system: "Windows", name: "Windows Installer", file: "SMB2-Definitive-Edition-{v}-Windows-Setup.exe" },
      { system: "Windows", name: "Windows Portable", file: "SMB2-Definitive-Edition-{v}-Windows-Portable.zip" },
      { system: "macOS", name: "macOS Installer", file: "SMB2-Definitive-Edition-{v}-macOS.dmg" },
      { system: "macOS", name: "macOS Portable", file: "SMB2-Definitive-Edition-{v}-macOS-Portable.zip" },
      { system: "Linux", name: "Linux Installer", file: "SMB2-Definitive-Edition-{v}-Linux.run" },
      { system: "Linux", name: "Linux Portable", file: "SMB2-Definitive-Edition-{v}-Linux-Portable.tar.gz" },
      { system: "Android", name: "Android", file: "SMB2-Definitive-Edition-{v}-Android.apk" },
      { system: "iOS", name: "iOS", note: "Has to be signed with your own Apple account", file: "SMB2-Definitive-Edition-{v}-iOS.ipa" },
    ],
    install: [
      "Windows: open the installer. If Windows warns about an unknown publisher, choose More info, then Run anyway.",
      "macOS: open the file and drag the game to Applications. The first time, you may have to allow it in System Settings, under Privacy & Security.",
      "Linux: run sh followed by the file's name in a terminal, or mark the file as executable and open it.",
      "Android: open the file and allow installing from your browser.",
      "Portable versions: unpack the file anywhere and open the game from that folder. Your saves stay there too.",
      "iOS: the app isn't signed, so you need a tool that signs it with your own Apple account to install it.",
    ],
    features: [
      "Three Game Styles: Classic, All-Stars and Advance, for the look, the music and the sounds",
      "Widescreen in every level",
      "Local multiplayer for up to 8 players, with split-screen",
      "Online play with a short code, or over Wi-Fi/LAN",
      "Story, Marathon, Race and the Yoshi Egg Hunt",
      "Five Ace Coins in every level",
      "Optional moves: Spin Jump, Air Twirl, Ground Pound, Wall Jump, Wall Slide and Dive",
      "Modifiers in the pause menu, including a portal gun",
      "Player profiles, each with its own saves and settings",
      "Optional accounts that sync your saves",
      "Mouse, keyboard, controller and touch controls",
      "12 languages",
      "Updates inside the game",
    ],
    credits: [
      ["SMB2 disassembly", "https://github.com/Xkeeper0/smb2", "Made with the help of the", "by Xkeeper0 and its contributors, who aren't connected to this edition."],
      ["Nescafe", "https://github.com/GunshipPenguin/nescafe", "The NES inside is", "by GunshipPenguin, under the MIT License."],
      ["mari0", "https://github.com/Stabyourself/mari0", "The portal gun comes from", "by Maurice Guégan (Stabyourself), under the MIT License."],
    ],
  },
];
