/*
  All site content lives here. Add a song = add one object.
  a / b   : the song's colour pair (jacket + accent + background tint)
  NOTE    : keep a, b and ink at 4.5:1 or better (a, b against #051631 dark text; ink as text on the dark bg)
  ink     : readable accent on dark bg (use the lighter colour if one is #552B9D)
  jacket  : CSS-only cover. pattern = split | letter | block | disc | checker | chevron | stripes | grid | slash | rings | rays | zig
            text = giant word on the cover
            image = optional path to your own square artwork, e.g. 'assets/jackets/katsune.png'. When set, it replaces the CSS cover (pattern/text are ignored)
  chips   : tech / tags, shown as difficulty-style chips
  detail  : chart info panel. info = [label, value] stat plates, body = paragraphs,
            links = [{ label, href }] (opens in a new tab). Empty arrays are simply not shown.
            list   = { label, items: [[name, tagline, optional href]] } short rows for lesser games
            stats  = optional live stat card from a plain-text gist (KEY: value lines)
            widget = optional live Discord widget, loaded on click (needs widgets enabled on the server)
            blocks = optional rich content, rendered in order after Notes. Each is { type, ... }:
              { type:'banner',  image, alt?, caption?, height?:'short'|'tall' }   full-width image band
              { type:'heading', text }                                            section heading (same style as "Notes")
              { type:'sub',     text }                                            subheading
              { type:'text',    paras:[...] }                                     paragraphs
              { type:'media',   image, alt?, caption?, side:'left'|'right', paras:[...] }   image beside text
              { type:'quote',   text, cite? }
              { type:'gallery', images:[{ src, alt?, caption? }] }
              { type:'divider' }
              { type:'markdown', src }                                            renders a .md file from this repo (e.g. content/ethics.md)
              { type:'section', name }                                            place a built-in section here: info | notes | stats | list | widget | links
              { type:'message' }                                                  gist-backed Messages loader (see messages.js)
            Text in blocks supports **bold**, *italic* and [label](https://link). Author these in editor.html.
*/
const SONGS = [
  {
    id: "about-me",
    title: "About me",
    sub: "I make things. I do things. I like things.",
    chips: ["Profile", "Creating", "Gaming"],
    a: "#57E1E6",
    b: "#F395F6",
    ink: "#94E649",
    jacket: { pattern: "letter", text: "ABOUT", image: "assets/jackets/about-me.png" },
    detail: {
      info: [
        ["Name", "etan"],
        ["Also known as", "etangaming123 / etangamingxyz"],
        ["Class", "Rhythm game casual, Python coder"],
        ["Base", "Sydney, Australia"],
        ["Build", "Jack of all trades, master of none"],
      ],
      body: ["Refollowing His path since 2026-10-29.", "\“You are the light of the world—like a city on a hilltop that cannot be hidden.\" - Matthew 5:14  (NLT)", "I'm etan, etangaming123, etangamingxyz, \"the rafisol pfp\", or whatever you know me as."],
      links: [
        { label: "GitHub", href: "https://github.com/etangaming123" },
      ],
      blocks: [
        {
          type: "banner",
          image: "assets/uploads/rafisolbannerstatic.png",
          alt: "rafisol",
          caption: "rafisol",
          height: "short",
        },
        {
          type: "text",
          paras: ["Amateur coder: I make Python projects and upload some of them to GitHub.", "Content creator: sometimes I post gaming videos. You may have seen me playing maimai.", "\"Gamer\": hence the \"gaming\" in etangaming123. Casual on rhythm games, stacker (Tetris), and some other random games on Steam."],
        },
        { type: "divider" },
        {
          type: "text",
          paras: ["...by the way, it's etan, or ETAN, not Etan, eTan, or any other capitalisation style. It's either all lowercase, or all uppercase."],
        },
        { type: "divider" },
        {
          type: "text",
          paras: ["If you want to contact me directly, you can do so via email.", "Before sending me anything, please be straightforward, address me by name (etan), and respect my inbox. DO NOT EVEN CONSIDER sending me emails if you are a LLM / Spam Bot / Scammer / \"we saw ur website and would like to promote...\" / etc.", "A hello is fine.", ">> me [at] etangaming [dot] xyz <<"],
        },
      ],
    },
  },
  {
    id: "personal",
    title: "Personal",
    sub: "Who I am, more like.",
    chips: ["Personal", "Sleepless", "What?"],
    a: "#DDAACC",
    b: "#BB88EE",
    ink: "#DDAACC",
    jacket: { pattern: "letter", text: "ABOUT", image: "assets/jackets/personal.png" },
    detail: {
      info: [
        ["Character", "Mizuki Akiyama"],
        ["From the hit game", "Project SEKAI"],
        ["Professional at", "Procrastinating"],
        ["Self Deprication", "at its finest"],
      ],
      body: ["she just like me fr"],
      links: [
        { label: "The more personal site", href: "https://etan.etangaming.xyz/" },
        { label: "The old site (bootstrap)", href: "https://bootstrap.etangaming.xyz/" },
        { label: "The even older site", href: "https://legacy.etangaming.xyz/" },
      ],
      blocks: [
        {
          type: "banner",
          image: "assets/uploads/mizuki_2024.png",
          alt: "mizuki (2024 birthday card)",
          caption: "mizuki (2024 birthday card)",
          height: "short",
        },
        { type: "divider" },
        {
          type: "text",
          paras: ["maybe kangel, ame... nah i'm not a larp", "I'm not really known on the internet for anything in particular, just a person who posts random stuff online. Content creation or poorly made code.", "irl i'm just some chud who talks about rhythm games, project sekai, needy streamer overload... if i even talk, that is. otherwise i'm just rotting at the arcade playing maimai with miku merch (shirt and handbag cuz why not)."],
        },
        { type: "divider" },
        {
          type: "banner",
          image: "assets/uploads/mizuki_mafu5.png",
          alt: "mizuki (wanted to say it in person)",
          caption: "mizuki (wanted to say it in person)",
          height: "short",
        },
        {
          type: "text",
          paras: ["while i do relate to her on some aspects, i wouldn't call myself a kin (not really). and i wouldn't call myself the no 1 fan either, just some chud behind the screen liking anime girls.", "but i do can't help but say \"she just like me fr...\"", "image unrelated - i'm not gonna run away from everything!! right?"],
        },
        {
          type: "banner",
          image: "assets/uploads/gomen.png",
          alt: "mizuki (it's all over)",
          caption: "mizuki (it's all over)",
          height: "short",
        },
      ],
    },
  },
  {
    id: "xac",
    title: "Xac",
    sub: "A close friend of mine <3",
    chips: ["platonic", "friendship", "close"],
    a: "#BB88EE",
    b: "#DDAACC",
    ink: "#BB88EE",
    jacket: { pattern: "checker", text: "XAC", image: "assets/uploads/rui.png" },
    detail: {
      info: [
        ["First Seen", "5th August, 2025"],
        ["First Added", "22nd Feburary, 2026"],
        ["I swear", "It's platonic"],
        ["started from", "maimaiでらっくす"],
      ],
      body: ["\"im gonna mix ur concrete\""],
      blocks: [
        { type: "divider" },
        {
          type: "text",
          paras: ["it's a very close friendship between 2 guys. there's no romantic stuff going on, we have boundaries you know", "we met from funny arcade game, but didn't really talk much until 22 feb 2026, where he added me on insta. kinda lit!", "from then, i made hurstville lurkers, he, along with a few others, was brought along to help, so yeah.", "beside the arcade, we've both had [redacted] and [redacted], and pushed each other on to keep on going, so... 🥺🥺🥺"],
        },
        {
          type: "banner",
          image: "assets/uploads/mizurui.png",
          alt: "mizuki and rui",
          caption: "mizuki and rui",
          height: "short",
        },
        { type: "heading", text: "about him" },
        {
          type: "text",
          paras: ["he's cool.", "he plays maimai, draws stuff, uhhhhhhh", "check out his web yo (that's defo not my domain name btw 😁😁😁"],
        },
      ],
      links: [
        { label: "xac's website", href: "https://xac69.etangaming.xyz" },
        { label: "also go check out hvl", href: "https://hvl.etangaming.xyz" },
      ],
    },
  },
  {
    id: "ethics",
    title: "Ethics",
    sub: "Rules I (at least try to) follow.",
    chips: ["Personal", "Honest", "Kind"],
    a: "#B8DB7E",
    b: "#57E1E6",
    ink: "#B8DB7E",
    jacket: { pattern: "stripes", text: "ETHICS", image: "assets/uploads/ethics.png" },
    detail: {
      info: [
        ["Why", "A rough past"],
        ["Status", "Trying my best"],
        ["Copying", "yeah copy it sure"],
        ["elaboration?", "if you know you know"],
      ],
      blocks: [
        { type: "markdown", src: "content/ethics.md" },
      ],
      body: [],
      links: [
        {
          label: "View as markdown",
          href: "https://github.com/etangaming123/etangaming123.github.io/blob/main/content/ethics.md",
        },
      ],
    },
  },
  {
    id: "dni-list",
    title: "DNI List",
    sub: "\"Do Not Interact\" list.",
    chips: ["bro idek", "im just petty"],
    a: "#E46883",
    b: "#FAE85A",
    ink: "#E46883",
    jacket: { pattern: "slash", text: "DNI" },
    detail: {
      info: [
        ["What", "sorry dude i dont feel like dealing w u"],
        ["Where", "github gist"],
      ],
      blocks: [
        { type: "heading", text: "DNI List" },
        {
          type: "markdown",
          src: "https://gist.githubusercontent.com/etangaming123/719329cb7348bbbbb22e2389e63c4ef1/raw",
        },
        { type: "heading", text: "DNI Definition" },
        {
          type: "text",
          paras: ["In my case, DNI means you cannot:", "> send me direct messages", "> engage in conversation (i.e replies) - you will be ignored at best", "> \"mutual\" me (friend request, follow / follow back, etc.)", "You can still, of course:", "> \"like\" or save my content", "> repost"],
        },
      ],
      body: ["I have a different definition of \"Do Not Interact\".", "I understand how people aren't bothered reading a whole list just to know if they can like a post or not.", "Right below the list is my definitions of what's interacting and what isn't - so, in the rare case you're on this list, or if you want to know what my definition of \"DNI\" is, go ahead.", "I have the right to change this list at any time."],
      links: [
        {
          label: "View on Gist",
          href: "https://gist.github.com/etangaming123/719329cb7348bbbbb22e2389e63c4ef1",
        },
      ],
    },
  },
  {
    id: "games",
    title: "Games",
    sub: "My name has \"gaming\" dude",
    chips: ["Rhythm", "Casual", "Niche"],
    a: "#57E1E6",
    b: "#F395F6",
    ink: "#FFBB00",
    jacket: { pattern: "checker", text: "GAMES", image: "assets/jackets/games.png" },
    detail: {
      info: [
        ["Main", "maimai DX"],
        ["Cabinet", "Arcade"],
      ],
      body: ["I LOVE maimai. for more than the game, I've met a whole bunch of cool people at my local arcade :)", "I also play a whole other variety of games - mainly rhythm games, but also some sick (cool) games like Denshattack!", "There's also story games, like The NOexistenceN of you AND me, NEEDY STREAMER OVERLOAD... uh that's pretty much it. No she is NOT like me.", "Roblox is my guilty pleasure. The platform is buns, but some games, like Super Bomb Survival, and REDLINER, are actually kinda cool.", "And I play Minecraft with a close friend <3 (hi!)"],
      list: {
        label: "Other games",
        items: [
          ["TETR.IO", "I stack blocks, sometimes.", "https://ch.tetr.io/u/bug"],
          ["Denshattack!", "DENSHATTACK!!!"],
          ["Project SEKAI", "bum rhythm game"],
          ["Arcaea", "finger [Content Deleted]"],
          ["Phigros", "Phigros"],
        ],
      },
      stats: {
        label: "maimai DX stats",
        url: "https://gist.githubusercontent.com/etangaming123/43e1c2ee943cca54945b0e018823ccfb/raw/",
      },
      links: [
        { label: "Steam", href: "https://steamcommunity.com/id/etangaming123" },
        { label: "TETR.IO", href: "https://ch.tetr.io/u/bug" },
        { label: "Roblox", href: "https://www.roblox.com/users/332642702/profile" },
      ],
      blocks: [],
    },
  },
  {
    id: "social-media",
    title: "Social media",
    sub: "Cooked upload schedule.",
    chips: ["Links", "Procrastination"],
    a: "#E46883",
    b: "#FAE85A",
    ink: "#81FCFD",
    jacket: { pattern: "chevron", text: "SOCIAL", image: "assets/jackets/social-media.png" },
    detail: {
      info: [
        ["Main handle", "@etangaming123"],
        ["Alternative", "@etangamingxyz"],
        ["Upload schedule", "Cooked"],
      ],
      body: ["when i post the maimai"],
      links: [
        { label: "YouTube", href: "https://youtube.com/@etangaming123" },
        { label: "TikTok", href: "https://tiktok.com/@etangaming123" },
        { label: "Instagram", href: "https://instagram.com/etangamingxyz" },
      ],
      blocks: [],
    },
  },
  {
    id: "pgp",
    title: "PGP key",
    sub: "Encrypt me something, or something",
    chips: ["encryption", "verification", "scary"],
    a: "#57E1E6",
    b: "#DDAACC",
    ink: "#57E1E6",
    jacket: { pattern: "grid", text: "PGP" },
    detail: {
      info: [
        ["User ID", "etan <me@etangaming.xyz>"],
        ["Key", "RSA 3072"],
        ["Created", "2026-12-06"],
        ["Expires", "2029-12-05"],
        ["Fingerprint", "258F 7570 6880 0084 CF03  4EFA 093A 098A 735E 51BF"],
      ],
      body: ["Use this to encrypt mail to me or check something was actually signed by me. Compare the fingerprint before trusting it."],
      links: [
        { label: "Download pgp.asc", href: "pgp.asc" },
      ],
      blocks: [
        {
          type: "code",
          text: "-----BEGIN PGP PUBLIC KEY BLOCK-----\n\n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\npi9pC2K4jpcl\n=Er+v\n-----END PGP PUBLIC KEY BLOCK-----",
          caption: "pgp.asc",
        },
      ],
    },
  },
  {
    id: "messages",
    title: "Messages",
    sub: "You've got mail!",
    chips: ["Mail", "Gists", "Hello?"],
    a: "#F395F6",
    b: "#FBD796",
    ink: "#FBD796",
    jacket: { pattern: "rings", text: "MAIL" },
    detail: {
      info: [
        ["Used for", "Sending you stuff"],
        ["Powered by", "GitHub gists"],
        ["You need", "A message ID"],
      ],
      blocks: [
        {
          type: "text",
          paras: [],
        },
        { type: "message" },
      ],
      body: ["have fun :)"],
      links: [],
    },
  },
  {
    id: "hurstville-lurkers",
    title: "Hurstville Lurkers",
    sub: "Discord server - for local community, rhythm games, and a mix of both.",
    chips: ["Community", "Local", "Lurkers"],
    a: "#BB88EE",
    b: "#FFBB00",
    ink: "#DDAACC",
    jacket: { pattern: "block", text: "LURK", image: "assets/jackets/hurstville-lurkers.png" },
    detail: {
      info: [
        ["Platform", "Discord"],
        ["Where", "Hurstville, NSW"],
        ["Topics", "Hurstville + rhythm games"],
      ],
      body: ["Your one stop for Hurstville & Rhythm Games.", "Hurstville Lurkers is a Discord server / community, formerly for those who go to Hurstville often, now focusing more on Rhythm Games and their audience!", "Meet up with friends in Hurstville, or somewhere else! Find others who play rhythm games, like maimai or Project SEKAI!", "icon by xqcz.orbit, banner by vikorium"],
      links: [
        { label: "Join the server", href: "https://discord.gg/2HTKBdp25w" },
        { label: "HVL webpage", href: "https://hvl.etangaming.xyz" },
        { label: "hvlbot source", href: "https://github.com/etangaming123/hvlbot" },
      ],
      widget: { type: "discord", id: "1477464211981603040", invite: "https://discord.gg/hurstville" },
      blocks: [
        { type: "divider" },
        {
          type: "banner",
          image: "assets/uploads/hvl.gif",
          alt: "hurstville lurkers banner (drawn by vikorium)",
          caption: "hurstville lurkers banner (drawn by vikorium)",
          height: "tall",
        },
      ],
    },
  },
  {
    id: "etan-bot",
    title: "etan bot",
    sub: "Open source Discord bot that has a bunch of features.",
    chips: ["Discord", "Python", "Online-ish"],
    a: "#A56BEA",
    b: "#c5fb31",
    ink: "#57E1E6",
    jacket: { pattern: "grid", text: "BOT", image: "assets/jackets/etan-bot.png" },
    detail: {
      info: [
        ["Platform", "Discord"],
        ["Language", "Python"],
        ["Source", "Open"],
        ["Works", "Almost everywhere on Discord"],
      ],
      body: ["A funny Discord bot you add to your account and use almost anywhere in Discord. Profile picture by Shoebill Studios.", "Fun commands: 8ball, coinflip, predictions and more.", "\"Useful\" commands: a URL cleaner, so messy links get cleaned up and stop tracing back to you.", "Cosmetic commands: a profile editor. Write an about me, add your social links, send it to your friends."],
      links: [
        {
          label: "Add to Discord",
          href: "https://discord.com/oauth2/authorize?client_id=1505906056222605352",
        },
        { label: "Website", href: "https://etanbot.etangaming.xyz" },
        { label: "GitHub", href: "https://github.com/etangaming123/etanbot" },
        { label: "Report an issue", href: "https://github.com/etangaming123/etanbot/issues" },
      ],
      blocks: [],
    },
  },
  {
    id: "automatic-link-cleaner",
    title: "Automatic link cleaner",
    sub: "Cleans and fixes links in Discord messages.",
    chips: ["Links", "Embeds", "?tracker=somecode"],
    a: "#6B7BFF",
    b: "#9B6BFF",
    ink: "#FF6B6B",
    jacket: { pattern: "slash", text: "CLEAN", image: "assets/jackets/automatic-link-cleaner.png" },
    detail: {
      info: [
        ["Platform", "Discord"],
        ["Language", "Python"],
        ["Does", "Cleans + fixes links"],
        ["Side effects", "Cleaner chats"],
      ],
      body: ["A Discord bot that automatically cleans links in messages.", "Strips the tracking junk and fixes broken embeds, so what lands in chat is the link and nothing else.", "Also has optional settings for posting embed links (e.g fixupx, oginstagram, etc.)"],
      links: [
        { label: "Website", href: "https://alc.etangaming.xyz" },
        { label: "GitHub", href: "https://github.com/etangaming123/automaticlinkcleaner" },
      ],
      blocks: [],
    },
  },
  {
    id: "circle-chiffon",
    title: "CiRCLE Chiffon",
    sub: "Yet another maimai DX NET Discord Bot.",
    chips: ["maimai DX NET", "Discord"],
    a: "#FBD796",
    b: "#B8DB7E",
    ink: "#57E1E6",
    jacket: { pattern: "disc", text: "CIRCLE", image: "assets/jackets/circle-chiffon.png" },
    detail: {
      info: [
        ["Game", "maimai DX NET"],
        ["Platform", "Discord"],
        ["Language", "Python"],
        ["Aka", "mai bot 2.0"],
      ],
      body: ["Yet another maimai DX NET Discord bot. Think of it as a homemade mimi xd / mai bot 2.0.", "A Discord bot for maimai DX NET, SEGA's web service for the arcade rhythm game maimai DX. Link your SEGA ID account and view your profile, recent plays, best 50, CiRCLE (team), etc. (or just use other bots lmfao)", "Open source and self-hostable, so you can use CiRCLE Chiffon without giving away your SEGA ID details to others!"],
      links: [
        { label: "Website", href: "https://cc.etangaming.xyz" },
        { label: "GitHub", href: "https://github.com/etangaming123/circlechiffon" },
      ],
      blocks: [],
    },
  },
  {
    id: "rafisol",
    title: "Rafisol",
    sub: "",
    chips: ["discord", "moderation", "experimental"],
    a: "#F395F6",
    b: "#57E1E6",
    ink: "#57E1E6",
    jacket: { pattern: "letter", text: "NEW", image: "assets/jackets/about-me.png" },
    detail: {
      info: [
        ["USE AT YOUR OWN RISK", "Highky Experimental"],
        ["Use cases", "Multipurpose"],
      ],
      body: ["A multipurpose Discord server bot, built for moderation, logging, etc.", "It's new, so expect rough edges."],
      blocks: [],
      links: [
        { label: "Website", href: "https://rafisol.etangaming.xyz/" },
        {
          label: "Add to Discord",
          href: "https://discord.com/oauth2/authorize?client_id=1563324610106236938",
        },
      ],
    },
  },
  {
    id: "nightcord",
    title: "Nightcord",
    sub: "Parody of Discord.",
    chips: ["Messaging", "Web App"],
    a: "#B06CC4",
    b: "#DDAACC",
    ink: "#CCAA88",
    jacket: { pattern: "rays", text: "NIGHT", image: "assets/jackets/nightcord.png" },
    detail: {
      info: [
        ["Type", "Web app"],
        ["Language", "JavaScript"],
        ["Hosting", "Self-hostable"],
        ["Inspired by", "Discord (lovingly)"],
      ],
      body: ["A web-based messaging app, built for selfhosting. A parody of Discord.", "Made for friends, an alternative to Discord for when it isn't available for whatever reason."],
      links: [
        { label: "Website", href: "https://nightcord.etangaming.xyz" },
        { label: "GitHub", href: "https://github.com/etangaming123/nightcord" },
      ],
      blocks: [],
    },
  },
  {
    id: "katsune",
    title: "Katsune",
    sub: "Discord bot made for neo1996's place.",
    chips: ["Discord", "Python", "Cats?"],
    a: "#FF4D4D",
    b: "#FF8A5A",
    ink: "#FF6B6B",
    jacket: { pattern: "zig", text: "KATSUNE", image: "assets/jackets/katsune.png" },
    detail: {
      info: [
        ["Platform", "Discord"],
        ["Language", "Python"],
        ["Made for", "neo1996's place"],
      ],
      body: ["The Discord bot for neo1996's place!", "The very first Discord bot I made, with a ton of features dedicated to Catulus' Discord server!", "It's old, and its code is not that well written, but I'm still proud of it - how far I've come since then."],
      links: [
        { label: "GitHub", href: "https://github.com/etangaming123/katsune" },
        { label: "Report an issue", href: "https://github.com/etangaming123/katsune/issues" },
        { label: "neo1996's place", href: "https://discord.gg/T3UD5xaQVZ" },
      ],
      blocks: [],
    },
  },
];
