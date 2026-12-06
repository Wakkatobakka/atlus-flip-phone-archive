"use strict";
const images = window.WakkaAssets.images;
const site = "./";
const github = "https://github.com/Wakkatobakka/";
const histories = site + "bridges-before-you-played-them/";
const atlusArchive = site + "atlus-flip-phone-archive/";
const omni = github + "Omni-Player/releases";
const apple = github + "Apple-Bridge/releases";
const guide = github + "Omni-Player/blob/main/GAME_GUIDE.md";
const channel = "https://www.youtube.com/@MegaCollegedropout";

const games = {
  dirge: {title:"Dirge of Cerberus: Lost Episode", platform:"DoJa", status:"Public bridge", image:"dirge", position:"center 47%", install:github+"Dirge-Bridge/releases/tag/v0.3.8", label:"Get Dirge Bridge", history:histories+"stories/dirge/index.html",
    intro:"The flip-phone Final Fantasy VII game that started Omni Player.",
    storyTitle:"The first bridge",
    story:"This started with getting Vincent onto my phone. The work on sound, aim and controls eventually made its way into Omni Player. The standalone bridge now imports the complete English game ZIP on Android.",
    credits:"English patch and preservation work by TurquoiseHammer, Yuvi, Odysseus, Shinra Archaeology, and the Keitai preservation community."},
  snow: {title:"Final Fantasy VII Snowboarding", platform:"DoJa", status:"Public bridge", image:"snow", position:"center 64%", install:github+"FFVII-Snowboarding-Bridge", label:"Get Snowboarding Bridge", history:histories+"stories/ffvii-snowboarding/",
    intro:"Cloud’s flip-phone downhill run, back on Android.",
    storyTitle:"Cloud was upside down",
    story:"The first time the rider showed up, I was looking out from inside Cloud’s chest. Once Cloud fit on the screen, he and the entire course were upside down. The bridge history follows the fixes and how the original keypad changed the way the game felt to play."},
  kh: {title:"Kingdom Hearts coded", platform:"DoJa", status:"In development", image:"kh", position:"center 43%",
    intro:"The original DoCoMo game running on Android, from the first reveal to Wonderland.",
    storyTitle:"From the reveal to Wonderland",
    story:"The first video shows the game running on Android. The follow-up picks up in Wonderland, where the boxes got the better of me. The Android bridge and English text are still works in progress.",
    credits:"Original DoCoMo game recovery by Yuvi. The bridge footage shows work-in-progress English translation."},
  franken: {title:"Resident Evil: Genesis", platform:"BREW", status:"In Omni Player", image:"franken", position:"center 24%", install:omni, label:"Get Omni Player", history:histories+"stories/resident-evil-genesis/index.html",
    intro:"I got flip-phone Resident Evil running. Then I let AI play it.",
    storyTitle:"The Frankenphone experiment",
    story:"Genesis was already running on Android when I tried giving AI a turn. The video follows that experiment. The game itself is in Omni Player, and the bridge history goes back to the early work getting Jill through the mansion."},
  crash: {title:"Chokkan Crash Bandicoot", platform:"DoJa", status:"In Omni Player", image:"crash", install:omni, label:"Get Omni Player", intro:"A tilt-controlled Crash Bandicoot game made for Japanese flip phones."},
  deadshot: {title:"Devil May Cry: DeadShot", platform:"DoJa", status:"Public bridge", image:"deadshot", install:github+"DeadShot-Bridge", label:"Get DeadShot Bridge", intro:"Dante’s flip-phone outing, with a standalone Android bridge."},
  rush: {title:"Mega Man: Rush Marine", platform:"BREW", status:"Public bridge", image:"rush", install:github+"Rush-Marine-Bridge", label:"Get Rush Marine Bridge", intro:"Mega Man’s underwater BREW game on Android."},
  re4: {title:"Resident Evil 4", platform:"Zeebo", status:"In Omni Player", image:"re4", install:omni, label:"Get Omni Player", history:histories+"stories/re4-zeebo/", intro:"The Zeebo edition led to one of my favorite bugs. Leon’s gun and knife showed up. Leon took his time."},
  blue: {title:"Blue Dragon", platform:"Xbox 360", status:"Prototype", image:"blue", intro:"An early re:Blue Android test. The project stalled when the files got too big to move around reliably."},
  aigis: {title:"Persona 3 Aigis: The First Mission", platform:"Windows", status:"Private test", image:"aigis", atlusRecord:"persona-3-aigis", intro:"A private Android test of G-MODE’s PC release of the feature-phone game."},
  dds: {title:"Digital Devil Saga: A’s TEST Server", platform:"Windows", status:"Private test", image:"dds", atlusRecord:"dds-as-test-server", intro:"A private Android test of G-MODE’s PC release of the feature-phone game."},
  bioshock: {title:"BioShock 3D", platform:"BREW", status:"In Omni Player", image:"bioshock", install:omni, label:"Get Omni Player", intro:"Getting the keypad-phone BioShock running got my phone hot enough to break out a baby thermometer."},
  mgs: {title:"Metal Gear Solid Mobile", platform:"BREW", status:"In Omni Player", image:"mgs", install:omni, label:"Get Omni Player", intro:"Snake’s BREW outing on Android."},
  silent: {title:"Silent Hill: The Escape", platform:"iPhone", status:"In Apple Bridge", image:"silent", install:apple, label:"Get Apple Bridge", intro:"The original iPhone Silent Hill running on Android."},
  mass: {title:"Mass Effect Galaxy", platform:"iPhone", status:"In Apple Bridge", image:"mass", install:apple, label:"Get Apple Bridge", intro:"Jacob’s worst vacation, back on a phone."}
};

const videos = [
  {game:"dirge", title:"The FFVII game that started Omni Player", type:"Trailers", id:"hhzvpXt2kao", short:true, image:"dirge"},
  {game:"snow", title:"One More Runnnnnn", type:"Trailers", id:"Se1uP3ZUs40", short:true, image:"snow"},
  {game:"kh", title:"The original DoCoMo game reveal", type:"Trailers", id:"dPZ6zoHT-WA", image:"kh"},
  {game:"kh", title:"We made it to Wonderland!", type:"Recovery updates", id:"4jylYPDnLgI", image:"wonderland"},
  {game:"franken", title:"I let AI play flip-phone Resident Evil", type:"Experiments", id:"xKuoBfHXNCY", short:true, image:"franken"},
  {game:"crash", title:"There’s a Bandicoot in my phone!", type:"Trailers", id:"AcMB9PCj3J0", short:true, image:"crash"},
  {game:"deadshot", title:"DeadShot and the skull hiding in 84 KB", type:"Trailers", id:"9F-HklxoYas", short:true, image:"deadshot"},
  {game:"aigis", title:"Persona 3 Aigis on my phone?!", type:"Recovery updates", id:"YUXIU2nGb9s", short:true, image:"aigis"},
  {game:"dds", title:"Digital Devil Saga’s phone game on Android", type:"Recovery updates", id:"BEQvQ-I0n0c", short:true, image:"dds"},
  {game:"blue", title:"Blue Dragon on Android", type:"Experiments", id:"TnFL-oFwJQY", image:"blue"},
  {game:"bioshock", title:"BioShock 3D and the baby thermometer", type:"Experiments", id:"lL1UvIxH71g", short:true, image:"bioshock"},
  {game:"re4", title:"Where’s Leon?", type:"Recovery updates", id:"YiLV4_EZxNs", short:true, image:"re4"},
  {game:"mgs", title:"Getting Metal Gear Solid Mobile running", type:"Recovery updates", id:"g0zmNJ3liw0", short:true, image:"mgs"},
  {game:"silent", title:"Original iPhone gameplay", type:"Gameplay", id:"sPquqyoINBo", short:true, image:"silent"},
  {game:"mass", title:"Jacob’s worst vacation", type:"Gameplay", id:"I2JLGskwcUw", short:true, image:"mass"}
];

const hybridData=window.WakkaAssets;
videos.push(...hybridData.videos);
for(const [, ,id,url] of hybridData.bridges) {
  const v=videos.find(v=>v.id===id);
  if(v?.game)games[v.game].install=url;
}
const archiveLinks = [
  ["DoJa","Japanese i-appli games","doja-archive/"],
  ["Qualcomm BREW","Carrier games for keypad phones","qualcomm-brew-archive/"],
  ["J2ME","Java games for keypad phones","j2me-archive/"],
  ["Zeebo","Tectoy’s download-only console","zeebo-archive/"],
  ["ExEn","In-Fusio’s early phone games","exen-game-archive/"],
  ["N-Gage","Nokia’s game deck and mobile service","ngage-archive/"]
];

const main = document.querySelector("#main");
const link = (url, label, style = "") => `<a class="btn ${style}" href="${url}">${label}</a>`;
const external = (url, label, style = "") => `<a class="btn ${style}" href="${url}" target="_blank" rel="noopener">${label}</a>`;
const gameUrl = slug => `#game/${slug}`;
const videoUrl = video => `https://www.youtube.com/${video.short ? "shorts/" : "watch?v="}${video.id}`;
const gameEntries = Object.entries(games);
const image = (key, position = "center", eager = false) => `<img src="${images[key]}" alt="" style="--position:${position}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
const tag = status => `<span class="tag ${status.includes("test") || status === "In development" ? "test" : status === "Prototype" ? "prototype" : ""}">${status}</span>`;
const filmTrigger=(video,title=video.title)=>tuneById.has(video.id)
  ? `<button type="button" class="film-button" data-film="${video.id}">${title}</button>`
  : `<a href="${videoUrl(video)}" target="_blank" rel="noopener">${title}</a>`;
const videoLink=(video,position,eager=false)=>{
  const local=tuneById.has(video.id);
  const body=image(video.image,position,eager)+'<span class="play" aria-hidden="true"><span class="play-icon"></span></span>';
  return local
    ? `<button type="button" class="photo film-button" data-film="${video.id}" aria-label="Play ${tuneById.get(video.id).title}">${body}</button>`
    : `<a class="photo" href="${videoUrl(video)}" aria-label="Watch ${video.title} on YouTube" target="_blank" rel="noopener">${body}</a>`;
};
const videoCard=video=>{
  const g=games[video.game];
  const detail=g?`<a href="${gameUrl(video.game)}">${g.title}</a>`:`<p>${video.series}</p>`;
  const info=g?g.platform:video.status;
  return `<article class="card">${videoLink(video,video.image===g?.image?g.position:"center")}
  <div class="card-copy"><p class="meta">${video.type} · ${info}</p><h3>${filmTrigger(video)}</h3>${detail}</div></article>`;
};
const feature = (video, title, cta, position) => `
  <figure class="feature">
    ${videoLink(video, position, true)}
    <figcaption><div><p class="meta">${title}</p><div class="feature-title">${games[video.game].title}</div></div>${cta}</figcaption>
  </figure>`;

function homeCard(slug, title, label, description) {
  const game = games[slug];
  return `<article class="card">
    <a class="card-link" href="${gameUrl(slug)}">
      <div class="photo">${image(game.image, game.position)}</div>
      <div class="card-copy">
        <p class="meta">${label}</p>
        <h3>${title}</h3>
        <p>${description}</p>
        <span class="card-label">Open game page</span>
      </div>
    </a>
  </article>`;
}

function renderHome() {
  main.innerHTML = `
    <section class="hero" aria-labelledby="page-title">
      <div>
        <p class="eyebrow">Game preservation on Android</p>
        <h1 id="page-title"><span>I get weird</span> <span>old phone games</span> <span>running on</span> <span class="accent">modern Android.</span></h1>
        <p class="lede">I’m Wakka. I bring back flip-phone games, early iPhone oddities, and whatever else I fall into. Then I record what happens.</p>
        <div class="actions">${link("#games","Find a game","lime")}${link(omni,"Get Omni Player")}</div>
      </div>
      ${tvMarkup()}
    </section>
<section class="playthrough-preview" aria-labelledby="playthrough-preview-title" data-playthrough-preview>
  <div class="playthrough-preview-copy">
    <h2 id="playthrough-preview-title">Wakka’s Playthroughs</h2>
    <p>My latest checkpoints across Omni Player and Apple Bridge.</p>
    <a class="text-link" href="./playthroughs/">Read my checkpoints <span aria-hidden="true">↗</span></a>
  </div>
  <div class="playthrough-preview-meter">
    <h3>The Big Picture</h3>
    <div class="playthrough-preview-figures" data-overview-figures hidden>
      <div class="playthrough-preview-donut">
        <svg viewBox="0 0 160 160" role="img" aria-label="Progress breakdown" data-overview-chart>
          <circle cx="80" cy="80" r="65" fill="none" stroke="#263e57" stroke-width="13"></circle>
          <g transform="rotate(-90 80 80)"></g>
        </svg>
        <div class="playthrough-preview-total"><strong data-overview-count="total"></strong><span>Tracked editions</span></div>
      </div>
      <dl class="playthrough-preview-stats">
        <div data-progress-stage="active"><dt>Underway</dt><dd data-overview-count="active"></dd></div>
        <div data-progress-stage="finished"><dt>Story finished+</dt><dd data-overview-count="finished"></dd></div>
        <div data-progress-stage="unrecorded"><dt>Unrecorded</dt><dd data-overview-count="unrecorded"></dd></div>
      </dl>
    </div>
    <p class="playthrough-preview-status" role="status" data-overview-status>See the playthrough log for published totals.</p>
  </div>
</section>
    <section class="section" aria-labelledby="workbench">
      <div class="section-head"><h2 id="workbench">From the workbench</h2>${link("#watch","Browse videos")}</div>
      <div class="grid">
        ${homeCard("snow","One more run","Public bridge · DoJa","Cloud’s flip-phone snowboarding game. Yes, that one.")}
        ${homeCard("kh","Kingdom Hearts coded","In development · DoJa","From the first reveal to yelling at boxes in Wonderland.")}
        ${homeCard("franken","Frankenphone","Experiment · BREW","Flip-phone Resident Evil runs on Android. So I gave AI a turn.")}
      </div>
      <aside class="atlus-home-link" aria-label="Atlus Flip-Phone Archive">
        <p><strong>Atlus Flip-Phone Archive</strong><span>Persona, MegaTen, and the games Atlus made for Japanese phones.</span></p>
        ${link(atlusArchive, "Explore the archive")}
      </aside>
    </section>
    <section class="section" aria-labelledby="get-playing">
      <div class="section-head"><h2 id="get-playing">Get playing</h2></div>
      <p class="download-guide"><a href="#games">Find your game</a> first. For public releases, its page points you to the right app and the original files you’ll need.</p>
      <div class="mini-grid">
        <article class="mini"><h3>Omni Player</h3><p>Play supported flip-phone, N-Gage, Zeebo, Zune HD, and select iPhone games in one Android app.</p>${link(omni,"Get Omni Player","lime")}</article>
        <article class="mini"><h3>Apple Bridge</h3><p>The dedicated Android player for original iPhone games, including DOOM II RPG and Phoenix Wright: Ace Attorney.</p>${link(apple,"Get Apple Bridge")}</article>
      </div>
      <p class="count" style="margin-top:14px"><a class="btn link" href="./playthroughs/?collection=ios">My iPhone checkpoints</a></p>
    </section>${projectsMarkup()}`;
  setupTV();
  mountTracker();
}

const siteCatalogSnapshot={"version":"0.6.1","games":[{"id":"age-of-empires-ii-mobile","title":"Age of Empires II Mobile","platforms":["ExEn"],"edition":"English · V01.00.50","files":"`Age-of-Empires-II-Mobile_ExEn_EN.exn`","source":"[Choose ExEn download](https://www.myabandonware.com/game/age-of-empires-ii-mobile-wh8)","sourceStatus":"The listed edition and 128,048-byte size match the saved Omni original.","instructions":"Choose the ExEn download, then Load Game → select the EXN. Omni prepares ExEn platform support on first use; connect once, then reuse its offline cache.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-age-of-empires-ii-mobile"},{"id":"age-of-empires-iii","title":"Age of Empires III","platforms":["J2ME"],"edition":"English · Nokia 128×128 · v1.0.2","files":"`Age of empires_3.jar`","source":"[Download JAR](https://archive.org/download/HugeJavaMobileGameDump/Huge%20Java%20Mobile%20Game%20Dump%20%28mastiwap%20dir%203%20-%20nokia%29.zip/Nokia%20Games%2F128x128_s40%2FStrategy%2FAge%20of%20empires_3.jar)","sourceStatus":"The source file matches the saved Omni original.","instructions":"Load the matching standalone JAR. Other handset editions are not interchangeable.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-age-of-empires-iii"},{"id":"ashen","title":"Ashen","platforms":["N-Gage"],"edition":"Classic N-Gage edition","files":"`Ashen.rar`","source":"[Download RAR](https://archive.org/download/ngagecrackedgamescollection/N-Gage%20cracked%20games%20collection.rar/N-Gage%20cracked%20games%20collection%2FAshen.rar)","sourceStatus":"The source file matches the saved Omni original.","instructions":"Extract `Ashen.rar` from the outer collection, then load that game archive intact. Omni prepares the required platform support automatically.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-ashen"},{"id":"assassins-creed-altairs-chronicles","title":"Assassin’s Creed: Altaïr’s Chronicles","platforms":["iPhone"],"edition":"Altaïr’s Chronicles 1.3.3 (iPhone)","files":"`Assassin's.Creed.Altaïr's.Chronicles v1.3.3.ipa`","source":"[Download original IPA](https://archive.org/download/ios-ipa-collection/Assassin%27s.Creed.Altai%CC%88r%27s.Chronicles%20v1.3.3.ipa) · [View source page](https://archive.org/details/ios-ipa-collection)","instructions":"In Omni, tap `Load Game` and select the complete original IPA. If it came in split archive parts, extract them into one IPA first.","guideUrl":"https://github.com/Wakkatobakka/Apple-Bridge/blob/main/GAME_GUIDE.md#assassins-creed-altairs-chronicles"},{"id":"baldur-s-gate","title":"Baldur's Gate","platforms":["J2ME"],"edition":"Sorrent · English · v1.0.0 · 176×208","files":"`BaldursGate-176.jar` · 163,195 bytes","source":"[Download matching JAR](https://archive.org/download/HugeJavaMobileGameDump/Huge%20Java%20Mobile%20Game%20Dump%20%28mastiwap%20dir%204%29.zip/Samsung%20Games%2FSamsung%20%28240x320%29%20Jar%20Games%2FBaldurs_Gate-j2me-samsung-%28240x320%29%20-%20Mastiwap.Com.jar)","sourceStatus":"The archive JAR matches the saved Omni original byte for byte. Its archive filename includes Samsung 240×320.","instructions":"Load the linked JAR directly. Omni accepts this file with its archive filename.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-baldur-s-gate"},{"id":"banjo-kazooie-grunty-s-revenge-missions","title":"Banjo-Kazooie: Grunty’s Revenge Missions","platforms":["ExEn"],"edition":"English","files":"`Banjo-Kazooie-Grunty-s-Revenge-Missions_ExEn_EN.exn`","source":"[Choose ExEn download](https://www.myabandonware.com/game/banjo-kazooie-grunty-s-revenge-missions-yz7)","sourceStatus":"The listed edition and 128,380-byte size match the saved Omni original.","instructions":"Select the ExEn version, not J2ME. Load the EXN; ExEn platform setup is automatic on first use, with offline reuse afterward.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-banjo-kazooie-grunty-s-revenge-missions"},{"id":"biohazard-the-episodes","title":"Biohazard: The Episodes","platforms":["DoJa"],"edition":"Japanese · offline edition","files":"`Biohazard_The_Episodes_doja.zip` · **Offline** variant","source":"[Keitai World Launcher entry](https://wakkatobakka.github.io/doja-archive/games/biohazard-the-episodes--76526ae6/index.html)","sourceStatus":"In Keitai World Launcher, select `Biohazard The Episodes`.","instructions":"Use **Offline**. Keep its JAR, JAM and scratchpad together in the ZIP.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-biohazard-the-episodes"},{"id":"bioshock-3d","title":"BioShock 3D","platforms":["BREW"],"edition":"English · 176 BREW build","files":"`BioShock3D_176.rar` (same file as the saved `BioShock3D_BREW(1).rar`)","source":"[Download RAR](https://archive.org/download/qualcomm-brew-games/Qualcomm%20BREW%20Games.zip/brew2010%2FBioShock3D_176.rar)","sourceStatus":"The source file matches the saved Omni original.","instructions":"Select `BioShock3D_176.rar` intact in `Load Game`.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-bioshock-3d"},{"id":"bounce-boing-voyage","title":"Bounce Boing Voyage","platforms":["N-Gage 2.0"],"edition":"Nokia 5320 compatibility profile","files":"`Bounce.Boing.Voyage.n-gage`","source":"[Download .n-gage](https://archive.org/download/Dance.Fabulous.nGage/N-Gage%202.0/Games/Full/Bounce.Boing.Voyage.n-gage)","sourceStatus":"The source file matches the saved Omni original.","instructions":"Select the full `.n-gage` package directly in Load Game. Omni prepares the required platform support automatically; use the Full collection rather than its Trial downloads.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-bounce-boing-voyage"},{"id":"brothers-in-arms","title":"Brothers in Arms","platforms":["BREW"],"edition":"240-screen BREW edition","files":"`BIA240.rar`","source":"[Download RAR](https://archive.org/download/qualcomm-brew-games/Qualcomm%20BREW%20Games.zip/brew2010%2FBIA240.rar)","sourceStatus":"The source file matches the saved Omni original.","instructions":"Find `brew2010/BIA240.rar` in the collection. Keep the game archive intact; Load Game → select it. The separately supplied BIA176 edition is not the recorded input for this bridge.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-brothers-in-arms"},{"id":"call-of-duty-zombies","title":"Call of Duty: Zombies","platforms":["iPhone"],"edition":"1.3.0","files":"`Call of Duty Zombies 1.3.0.ipa`","source":"[Download original IPA](https://archive.org/download/ios-ipa-collection/Call%20of%20Duty%20Zombies%201.3.0.ipa) · [View source page](https://archive.org/details/ios-ipa-collection)","instructions":"In Omni, tap Load Game and select the complete original IPA.","guideUrl":"https://github.com/Wakkatobakka/Apple-Bridge/blob/main/GAME_GUIDE.md#call-of-duty-zombies"},{"id":"castlevania-puzzle-encore-of-the-night","title":"Castlevania Puzzle: Encore of the Night","platforms":["iPhone"],"edition":"v1.0.10 / iOS 3.0","files":"`Castlevania_Puzzle__Encore_of_the_Night_1.0.10_ios_3.0.ipa`","source":"[Download original IPA](https://archive.org/download/Castlevania_Puzzle__Encore_of_the_Night_1.0.10_ios_3.0/Castlevania_Puzzle__Encore_of_the_Night_1.0.10_ios_3.0.ipa) · [View source page](https://archive.org/details/Castlevania_Puzzle__Encore_of_the_Night_1.0.10_ios_3.0)","instructions":"In Omni, tap `Load Game` and select the complete original IPA. If it came in split archive parts, extract them into one IPA first.","guideUrl":"https://github.com/Wakkatobakka/Apple-Bridge/blob/main/GAME_GUIDE.md#castlevania-puzzle-encore-of-the-night"},{"id":"chaos-rings","title":"Chaos Rings","platforms":["iPhone"],"edition":"v1.1.0 / iOS 3.0","files":"`ChaosRings_v1.1.0_os30.ipa`","source":"[Download original IPA](https://archive.org/download/ios_3_ipa/ChaosRings_v1.1.0_os30.ipa) · [View source page](https://archive.org/details/ios_3_ipa)","instructions":"In Omni, tap `Load Game` and select the complete original IPA. If it came in split archive parts, extract them into one IPA first.","guideUrl":"https://github.com/Wakkatobakka/Apple-Bridge/blob/main/GAME_GUIDE.md#chaos-rings"},{"id":"chokkan-crash","title":"Chokkan Crash","platforms":["DoJa"],"edition":"Japanese","files":"`Chokkan_Crash_Bandicoot_doja.zip` · **Original** variant","source":"[Keitai World Launcher entry](https://wakkatobakka.github.io/doja-archive/games/chokkan-crash-bandicoot--881af37b/index.html)","sourceStatus":"In Keitai World Launcher, select `Chokkan Crash Bandicoot`.","instructions":"Use **Original** and load the complete DoJa ZIP.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-chokkan-crash"},{"id":"contra-4-redux","title":"Contra 4 Redux","platforms":["BREW"],"edition":"English","files":"`Contra-4_BREW_EN.zip`","source":"[Choose English BREW download](https://www.myabandonware.com/game/contra-4-wdz)","sourceStatus":"The current My Abandonware BREW download matches the original `Contra-4_BREW_EN.zip` from the saved download history byte for byte.","instructions":"Under **BREW version**, download the English game file and load the complete ZIP intact.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-contra-4-redux"},{"id":"crash-bandicoot","title":"Crash Bandicoot","platforms":["ExEn"],"edition":"English · original v1.9","files":"`Crash-Bandicoot_ExEn_EN.exn`","source":"[Choose ExEn download](https://www.myabandonware.com/game/crash-bandicoot-yy7)","sourceStatus":"The listed edition and 110,536-byte size match the saved Omni original.","instructions":"Choose the ExEn download, then Load Game → select the EXN. Omni prepares ExEn platform support on first use; connect once, then reuse its offline cache.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-crash-bandicoot"},{"id":"crash-nitro-kart","title":"Crash Nitro Kart","platforms":["N-Gage"],"edition":"Classic N-Gage edition","files":"`Crash Nitro Kart.rar`","source":"[Download RAR](https://archive.org/download/ngagecrackedgamescollection/N-Gage%20cracked%20games%20collection.rar/N-Gage%20cracked%20games%20collection%2FCrash%20Nitro%20Kart.rar)","sourceStatus":"The source file matches the saved Omni original.","instructions":"Extract the named game archive from the outer collection and load it intact. This is the classic N-Gage game; Crash Bandicoot Nitro Kart 3D for N-Gage 2.0 is a different release.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-crash-nitro-kart"},{"id":"ddr-sa","title":"DDR SA","platforms":["J2ME"],"edition":"Original v0.4 · boxon · 2006","files":"`DDRSA.jar`","source":"[Download JAR from boxon](https://kumisuke.jp/boxon/gamessa/ddrsa/DDRSA.jar)","sourceStatus":"The source file matches the saved Omni original.","instructions":"Load the original `DDRSA.jar`. Omni supplies the original Ni-hao! starter-song content automatically and includes the separately identified Night Shift and Pocket Circuit bridge compositions. No separate starter-song setup is required.","credits":"boxon created the original game; TAM Music Factory supplied the original sample MIDI. Wakka's bridge restoration and added compositions are identified separately.","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-ddr-sa"},{"id":"dead-rising","title":"Dead Rising","platforms":["J2ME"],"edition":"v1.0.1 · 176×208","files":"`DeadRising.jar` · 311,535 bytes","source":"[Choose 2 MB J2ME bundle](https://www.myabandonware.com/game/dead-rising-wc4)","sourceStatus":"The bundle’s `(a2).jar` matches the saved Omni original byte for byte.","instructions":"Under **J2ME version**, choose the English **v1.0.1** download listed at **2 MB**. Extract `Dead Rising (2008)(Capcom Interactive, Inc.)(v1.0.1)(a2).jar` and select that JAR in `Load Game`.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-dead-rising"},{"id":"dead-space","title":"Dead Space","platforms":["iPhone"],"edition":"1.0.3 / iOS 3.0","files":"`Dead_Space_v1.0.3_os30.ipa`","source":"[Download original IPA](https://archive.org/download/ios_3_ipa/Dead_Space_v1.0.3_os30.ipa) · [View source page](https://archive.org/details/ios_3_ipa)","instructions":"In Omni, tap `Load Game` and select the complete original IPA. If it came in split archive parts, extract them into one IPA first.","guideUrl":"https://github.com/Wakkatobakka/Apple-Bridge/blob/main/GAME_GUIDE.md#dead-space"},{"id":"deadshot","title":"DeadShot","platforms":["DoJa"],"edition":"English · Devil May Cry: DeadShot","files":"`Devil_May_Cry_Deadshot_doja.zip`","source":"[Keitai World Launcher entry](https://wakkatobakka.github.io/doja-archive/games/devil-may-cry-deadshot--ae689f62/index.html)","sourceStatus":"In Keitai World Launcher, select `Devil May Cry Deadshot`.","instructions":"Load the whole ZIP with JAR, JAM and scratchpad.","credits":"[Individual bridge notes and credits](https://github.com/Wakkatobakka/DeadShot-Bridge)","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-deadshot"},{"id":"devil-may-cry-4-refrain","title":"Devil May Cry 4: Refrain","platforms":["iPhone"],"edition":"1.05.01 / iOS 4.1","files":"`Devil_May_Cry_4_refrain_1.05.01_ios_4.1.ipa`","source":"[Download original IPA](https://archive.org/download/Devil_May_Cry_4_refrain_1.05.01_ios_4.1/Devil_May_Cry_4_refrain_1.05.01_ios_4.1.ipa) · [View source page](https://archive.org/details/Devil_May_Cry_4_refrain_1.05.01_ios_4.1)","instructions":"In Omni, tap `Load Game` and select the complete original IPA. If it came in split archive parts, extract them into one IPA first.","guideUrl":"https://github.com/Wakkatobakka/Apple-Bridge/blob/main/GAME_GUIDE.md#devil-may-cry-4-refrain"},{"id":"digital-devil-story-megami-tensei","title":"Digital Devil Story: Megami Tensei","platforms":["J2ME"],"edition":"English","files":"`Digital-Devil-Story-Megami-Tensei_J2ME_EN.jar`","source":"[Choose English J2ME](https://www.myabandonware.com/game/digital-devil-story-megami-tensei-9sz)","sourceStatus":"The listed edition and 183,416-byte size match the saved Omni original.","instructions":"Choose the 179 KB English J2ME download. Load the JAR directly.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-digital-devil-story-megami-tensei"},{"id":"dirge-of-cerberus-lost-episode","title":"Dirge of Cerberus: Lost Episode","platforms":["DoJa"],"edition":"English patch · complete English 1.0 package","files":"Complete English 1.0 package with game JAR, JAM, scratchpad and all 15 SD chapter JARs.","source":"[Keitai World Launcher entry](https://wakkatobakka.github.io/doja-archive/games/final-fantasy-7-dirge-of-cerberus-lost-episode--d29675e2/index.html)","sourceStatus":"In Keitai World Launcher, select `[ENGLISH PATCH] Final Fantasy 7 - Dirge of Cerberus - Lost Episode`.","instructions":"Get the **English Patch** game download and its **SD Card Data**. Keep the game files and all chapters in one ZIP for Omni. If the SD data comes separately, place the chapter JARs in an `sd/` folder in the ZIP. Load the complete ZIP in Omni.","credits":"[Individual bridge notes and credits](https://github.com/Wakkatobakka/Dirge-Bridge)","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-dirge-of-cerberus-lost-episode"},{"id":"doom-ii-rpg","title":"DOOM II RPG","platforms":["BREW","iPhone"],"edition":"BREW · English · LG AX830 / iPhone edition","files":"`d2rp.zip` (BREW) or `Doom 2 RPG.ipa` (iPhone).","source":"[Download BREW ZIP](https://archive.org/download/qualcomm-brew-games/Qualcomm%20BREW%20Games.zip/brew2018%2Fd2rp.zip) · [Download iPhone IPA](https://archive.org/download/Doom2RPG/Doom%202%20RPG.ipa)","sourceStatus":"The BREW ZIP matches the saved Omni original. The iPhone IPA is listed in the Doom 2 RPG archive.","instructions":"Find `brew2018/d2rp.zip` in the collection. Keep the game archive intact; Load Game → select it. For iPhone, load the complete IPA. Each edition keeps its own saves.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-doom-ii-rpg"},{"id":"doom-resurrection","title":"Doom Resurrection","platforms":["iPhone"],"edition":"v1.0.1 / iOS 2.2.1","files":"`Resurrection_v1.0.1_os221.ipa`","source":"[Download original IPA](https://archive.org/download/ios_2_ipa/Resurrection_v1.0.1_os221.ipa) · [View source page](https://archive.org/details/ios_2_ipa)","instructions":"In Omni, tap `Load Game` and select the complete original IPA. If it came in split archive parts, extract them into one IPA first.","guideUrl":"https://github.com/Wakkatobakka/Apple-Bridge/blob/main/GAME_GUIDE.md#doom-resurrection"},{"id":"doom-rpg","title":"DOOM RPG","platforms":["BREW"],"edition":"English","files":"`doomrpg.zip`","source":"[Download ZIP](https://archive.org/download/doomrpg_brew/doomrpg.zip)","sourceStatus":"The source file matches the saved Omni original.","instructions":"Choose BREW, not J2ME. Load the original ZIP intact.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-doom-rpg"},{"id":"doraemon-gadget-rush","title":"Doraemon Gadget Rush","platforms":["iPhone"],"edition":"1.0.1","files":"`Doraemon Gadget Rush 1.0.1.ipa`","source":"[Download original IPA](https://archive.org/download/ios-ipa-collection/Doraemon%20Gadget%20Rush%201.0.1.ipa) · [View source page](https://archive.org/details/ios-ipa-collection)","instructions":"In Omni, tap Load Game and select the complete original IPA.","guideUrl":"https://github.com/Wakkatobakka/Apple-Bridge/blob/main/GAME_GUIDE.md#doraemon-gadget-rush"},{"id":"dragon-island","title":"Dragon Island","platforms":["BREW"],"edition":"English · Macrospace v1.0.2 · 240×320","files":"`DragonIsland_320.rar`","source":"[Download RAR](https://archive.org/download/qualcomm-brew-games/Qualcomm%20BREW%20Games.zip/brew2010%2FDragonIsland_320.rar)","sourceStatus":"The source file matches the saved Omni original.","instructions":"Find `brew2010/DragonIsland_320.rar` in the collection. Keep the game archive intact; Load Game → select it.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-dragon-island"},{"id":"dragon-sword","title":"Dragon Sword","platforms":["BREW"],"edition":"English · v1.0.0 · 240×320","files":"`DragonSword.rar`","source":"[Download RAR](https://archive.org/download/qualcomm-brew-games/Qualcomm%20BREW%20Games.zip/brew2010%2FDragonSword.rar)","sourceStatus":"The source file matches the saved Omni original.","instructions":"Find `brew2010/DragonSword.rar` in the collection. Keep the game archive intact; Load Game → select it.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-dragon-sword"},{"id":"driv3r","title":"Driv3r","platforms":["BREW"],"edition":"BREW edition","files":"`Driv3r.rar`","source":"[Download RAR](https://archive.org/download/qualcomm-brew-games/Qualcomm%20BREW%20Games.zip/brew2010%2FDriv3r.rar)","sourceStatus":"The source file matches the saved Omni original.","instructions":"Find `brew2010/Driv3r.rar` in the collection. Keep the game archive intact; Load Game → select it.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-driv3r"},{"id":"duke-nukem-3d","title":"Duke Nukem 3D","platforms":["BREW"],"edition":"BREW edition","files":"`DukeNukem3D_114.rar`","source":"[Download RAR](https://archive.org/download/qualcomm-brew-games/Qualcomm%20BREW%20Games.zip/brew2010%2FDukeNukem3D_114.rar)","sourceStatus":"The source file matches the saved Omni original.","instructions":"Find `brew2010/DukeNukem3D_114.rar` in the collection. Keep the game archive intact; Load Game → select it. This entry is BREW; an ExEn Duke download is a different edition.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-duke-nukem-3d"},{"id":"dungeon-hunter-ii","title":"Dungeon Hunter II","platforms":["iPhone"],"edition":"1.0.0","files":"`Dungeon Hunter 2 1.0.0.ipa`","source":"[Download original IPA](https://archive.org/download/ios-ipa-collection/Dungeon%20Hunter%202%201.0.0.ipa) · [View source page](https://archive.org/details/ios-ipa-collection)","instructions":"In Omni, tap Load Game and select the complete original IPA.","guideUrl":"https://github.com/Wakkatobakka/Apple-Bridge/blob/main/GAME_GUIDE.md#dungeon-hunter-ii"},{"id":"earthworm-jim-special-edition","title":"Earthworm Jim: Special Edition","platforms":["BREW"],"edition":"English","files":"`Earthworm-Jim-Special-Edition_BREW_EN.zip`","source":"[Choose English BREW download](https://www.myabandonware.com/game/earthworm-jim-special-edition-wa0)","sourceStatus":"The current My Abandonware BREW download matches the saved Omni original byte for byte.","instructions":"Under **BREW version**, download the English game file and load the complete ZIP intact. `Earthworm Jim.jar` is the separate Java edition.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-earthworm-jim-special-edition"},{"id":"final-fantasy-vii-snowboarding","title":"Final Fantasy VII: Snowboarding","platforms":["DoJa"],"edition":"English · offline edition","files":"English-patched **Offline** download containing `game-offline-english.jar`, `game-offline-english.jam` and `game-offline-english.sp`.","source":"[Keitai World Launcher entry](https://wakkatobakka.github.io/doja-archive/games/final-fantasy-7-snowboarding--9d7097ec/index.html)","sourceStatus":"In Keitai World Launcher, select `[ENGLISH PATCH] Final Fantasy VII Snowboarding`.","instructions":"Choose the English Patch entry’s **Offline** variant. Keep all three files together and load the ZIP.","credits":"[Individual bridge notes and credits](https://github.com/Wakkatobakka/FFVII-Snowboarding-Bridge)","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-final-fantasy-vii-snowboarding"},{"id":"flappy-bird","title":"Flappy Bird","platforms":["iPhone"],"edition":"v1.2 / iOS 6.0","files":"`FlappyBird 1.2.ipa`","source":"[Download original IPA](https://archive.org/download/ios-ipa-collection/FlappyBird%201.2.ipa) · [View source page](https://archive.org/details/ios-ipa-collection)","instructions":"In Omni, tap `Load Game` and select the complete original IPA. If it came in split archive parts, extract them into one IPA first.","guideUrl":"https://github.com/Wakkatobakka/Apple-Bridge/blob/main/GAME_GUIDE.md#flappy-bird"},{"id":"garou-mark-of-the-wolves","title":"GAROU: Mark of the Wolves","platforms":["iPhone"],"edition":"v1.0 / iOS 7.0","files":"`GAROU MARK OF THE WOLVES 1.0.ipa`","source":"[Download original IPA](https://archive.org/download/ios-ipa-collection/GAROU%20MARK%20OF%20THE%20WOLVES%201.0.ipa) · [View source page](https://archive.org/details/ios-ipa-collection)","instructions":"In Omni, tap `Load Game` and select the complete original IPA. If it came in split archive parts, extract them into one IPA first.","guideUrl":"https://github.com/Wakkatobakka/Apple-Bridge/blob/main/GAME_GUIDE.md#garou-mark-of-the-wolves"},{"id":"god-of-war-betrayal","title":"God of War: Betrayal","platforms":["J2ME"],"edition":"Nokia 352×416 · v1.4.58 · English, French, Spanish, German, Italian, Portuguese","files":"`God of War - Betrayal [1.4.58] [LockedRes] [352x416] [En,Fr,Es,De,It,Pt].jar` inside `God of War - Betrayal.zip`.","source":"[Download multi-edition ZIP](https://archive.org/download/j2me-hipnosis/God%20of%20War%20-%20Betrayal.zip)","sourceStatus":"The source file matches the saved Omni original.","instructions":"The ZIP contains multiple handset versions. Extract the named 352×416 v1.4.58 JAR and select that JAR in Load Game.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-god-of-war-betrayal"},{"id":"gta-vice-city","title":"GTA Vice City","platforms":["iPhone"],"edition":"1.3 / iOS 4.3","files":"`Grand Theft Auto Vice City 1.3.ipa`","source":"[Download original IPA](https://archive.org/download/ios-ipa-collection/Grand%20Theft%20Auto%20Vice%20City%201.3.ipa) · [View source page](https://archive.org/details/ios-ipa-collection)","instructions":"In Omni, tap `Load Game` and select the complete original IPA. If it came in split archive parts, extract them into one IPA first.","guideUrl":"https://github.com/Wakkatobakka/Apple-Bridge/blob/main/GAME_GUIDE.md#gta-vice-city"},{"id":"hexic","title":"Hexic","platforms":["Zune HD"],"edition":"Zune HD","files":"`Hexic_Zune_EN.zip`","source":"Use your matching original Zune HD ZIP.","instructions":"In Omni, tap `Load Game` and select the intact ZIP.","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-hexic"},{"id":"infinity-blade-ii","title":"Infinity Blade II","platforms":["iPhone"],"edition":"9059.4 / iOS 3.2","files":"`Infinity Blade II 9059.4.ipa`","source":"[Download original IPA](https://archive.org/download/ios-ipa-collection/Infinity%20Blade%20II%209059.4.ipa) · [View source page](https://archive.org/details/ios-ipa-collection)","instructions":"In Omni, tap `Load Game` and select the complete original IPA. If it came in split archive parts, extract them into one IPA first.","guideUrl":"https://github.com/Wakkatobakka/Apple-Bridge/blob/main/GAME_GUIDE.md#infinity-blade-ii"},{"id":"kingdom-hearts-v-cast","title":"Kingdom Hearts V CAST","platforms":["BREW"],"edition":"English · recovered chapters","files":"`khvc_original.zip`","source":"[Download ZIP from Drive](https://drive.usercontent.google.com/download?id=15vA80gl_MJCKEUyAm8aFytDU8vwz0KiM&export=download)","sourceStatus":"The source file matches the saved Omni original.","instructions":"Use the fuller original archive, including the Swerve engine, descriptor and chapter data. The separate engine-only ZIP or smaller Chapter 1 download is not an equivalent complete input.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-kingdom-hearts-v-cast"},{"id":"lost-in-blue-mobile","title":"Lost in Blue Mobile","platforms":["DoJa"],"edition":"Japanese · Marina & Riku · Patched","files":"`Lost_in_Blue_Mobile_-_Marina___Riku-hen_doja.7z` · **Patched** variant","source":"[Keitai World Launcher entry](https://wakkatobakka.github.io/doja-archive/games/lost-in-blue-mobile-marina-riku-hen--a9ceb499/index.html)","sourceStatus":"In Keitai World Launcher, select `Lost in Blue Mobile - Marina & Riku-hen`.","instructions":"Use the **Patched** variant. Keep the JAR, JAM and scratchpad together. Load the complete 7z from the launcher, or keep the Patched folder’s files together in a ZIP.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-lost-in-blue-mobile"},{"id":"mass-effect-galaxy","title":"Mass Effect Galaxy","platforms":["iPhone"],"edition":"v1.1 / iOS 2.2.1 · English text","files":"`Mass_Effect_Galaxy_1.1_ios_2.2.1.ipa`","source":"[Download original IPA](https://archive.org/download/Mass_Effect_Galaxy_1.1_ios_2.2.1/Mass_Effect_Galaxy_1.1_ios_2.2.1.ipa) · [View source page](https://archive.org/details/Mass_Effect_Galaxy_1.1_ios_2.2.1)","instructions":"In Omni, tap `Load Game` and select the complete original IPA. If it came in split archive parts, extract them into one IPA first.","guideUrl":"https://github.com/Wakkatobakka/Apple-Bridge/blob/main/GAME_GUIDE.md#mass-effect-galaxy"},{"id":"mass-effect-infiltrator","title":"Mass Effect Infiltrator","platforms":["iPhone"],"edition":"1.0.1 / iOS 3.0","files":"`ME_Infiltrator_v1.0.1_os30.ipa`","source":"[Download original IPA](https://archive.org/download/ios_3_ipa/ME_Infiltrator_v1.0.1_os30.ipa) · [View source page](https://archive.org/details/ios_3_ipa)","instructions":"In Omni, tap `Load Game` and select the complete original IPA. If it came in split archive parts, extract them into one IPA first.","guideUrl":"https://github.com/Wakkatobakka/Apple-Bridge/blob/main/GAME_GUIDE.md#mass-effect-infiltrator"},{"id":"mega-man-rush-marine","title":"Mega Man: Rush Marine","platforms":["BREW"],"edition":"English · v1.1.11","files":"`Mega-Man-Rush-Marine_BREW_EN_Capcom-1111.zip`","source":"[Choose BREW 1.1.11](https://www.myabandonware.com/game/mega-man-rush-marine-vw9)","sourceStatus":"The listed edition and 202,374-byte size match the saved Omni original.","instructions":"Choose English BREW **1.1.11** (198 KB on the source page). Load the complete ZIP.","credits":"[Individual bridge notes and credits](https://github.com/Wakkatobakka/Rush-Marine-Bridge)","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-mega-man-rush-marine"},{"id":"metal-gear-solid-mobile","title":"Metal Gear Solid Mobile","platforms":["BREW"],"edition":"English · US full game","files":"`mgsmobile_us_full_unsigned.zip`","source":"[Download US BREW ZIP](https://archive.org/download/mgsmobile_us_full_unsigned/mgsmobile_us_full_unsigned.zip)","sourceStatus":"The source ZIP matches the saved US full-game BREW original.","instructions":"Keep the complete US BREW ZIP intact and select it in `Load Game`.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-metal-gear-solid-mobile"},{"id":"metal-gear-solid-touch","title":"Metal Gear Solid Touch","platforms":["iPhone"],"edition":"v1.0.0 / iOS 2.0","files":"`Metal Gear Solid Touch (US) (V1.0.0) (iOS2.0).ipa`","source":"[Download original IPA](https://archive.org/download/1-metal-gean-solid-touch/Metal%20Gear%20Solid%20Touch%20%28US%29%20%28V1.0.0%29%20%28iOS2.0%29.ipa) · [View source page](https://archive.org/details/1-metal-gean-solid-touch)","instructions":"In Omni, tap `Load Game` and select the complete original IPA. If it came in split archive parts, extract them into one IPA first.","guideUrl":"https://github.com/Wakkatobakka/Apple-Bridge/blob/main/GAME_GUIDE.md#metal-gear-solid-touch"},{"id":"mirrors-edge","title":"Mirror’s Edge","platforms":["iPhone"],"edition":"1.4.72","files":"`Mirror's Edge 1.4.72.ipa`","source":"[Download original IPA](https://archive.org/download/ios-ipa-collection/Mirror%27s%20Edge%201.4.72.ipa) · [View source page](https://archive.org/details/ios-ipa-collection)","instructions":"In Omni, tap Load Game and select the complete original IPA.","guideUrl":"https://github.com/Wakkatobakka/Apple-Bridge/blob/main/GAME_GUIDE.md#mirrors-edge"},{"id":"monster-hunter-i","title":"Monster Hunter i","platforms":["DoJa"],"edition":"English patch and Japanese · one title with two language editions","files":"`ENGLISH_PATCH__Monster_Hunter_i_for_SH_doja.zip` for English or `Monster_Hunter_i_for_SH_doja.zip` for Japanese.","source":"[Keitai World Launcher entry](https://wakkatobakka.github.io/doja-archive/games/monster-hunter-i-for-sh--c05e73b0/index.html)","sourceStatus":"In Keitai World Launcher, select `[ENGLISH PATCH] Monster Hunter i for SH` or `Monster Hunter i for SH`.","instructions":"For English, choose the **English Patch** entry. For Japanese, use the **Sideloadable** variant. Load the complete DoJa archive. Omni groups the two editions under one game.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-monster-hunter-i"},{"id":"monster-hunter-dynamic-hunting","title":"Monster Hunter: Dynamic Hunting","platforms":["iPhone"],"edition":"1.03.00 / iOS 4.1","files":"`MONSTER HUNTER Dynamic Hunting 1.03.ipa`","source":"[Download original IPA](https://archive.org/download/ios-ipa-collection/MONSTER%20HUNTER%20Dynamic%20Hunting%201.03.ipa) · [View source page](https://archive.org/details/ios-ipa-collection)","instructions":"In Omni, tap `Load Game` and select the complete original IPA. If it came in split archive parts, extract them into one IPA first.","guideUrl":"https://github.com/Wakkatobakka/Apple-Bridge/blob/main/GAME_GUIDE.md#monster-hunter-dynamic-hunting"},{"id":"mushihimesama-gaiden","title":"Mushihimesama Gaiden","platforms":["DoJa"],"edition":"DoJa · Japanese","files":"`Mushihimesama_Gaiden_doja.zip`","source":"[Keitai World Launcher entry](https://wakkatobakka.github.io/doja-archive/games/mushihimesama-gaiden--aa7c5a9c/index.html)","instructions":"Find the Japanese Mushihimesama Gaiden entry in Keitai World Launcher. Import the complete DoJa ZIP.","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-mushihimesama-gaiden"},{"id":"mutant-alert","title":"Mutant Alert","platforms":["ExEn"],"edition":"English · v1.2","files":"`Mutant-Alert_ExEn_EN.exn`","source":"[Choose ExEn download](https://www.myabandonware.com/game/mutant-alert-yym)","sourceStatus":"The listed edition and 127,928-byte size match the saved Omni original.","instructions":"Choose the ExEn download, then Load Game → select the EXN. Omni prepares ExEn platform support on first use; connect once, then reuse its offline cache.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-mutant-alert"},{"id":"nova-hd","title":"N.O.V.A. HD","platforms":["iPhone"],"edition":"N.O.V.A. HD 1.0.7 (iPad / iOS 3.2)","files":"`N.O.V.A. - Near Orbit Vanguard Alliance HD 1.0.7.ipa`","source":"[Download original IPA](https://archive.org/download/ios-ipa-collection/N.O.V.A.%20-%20Near%20Orbit%20Vanguard%20Alliance%20HD%201.0.7.ipa) · [View source page](https://archive.org/details/ios-ipa-collection)","instructions":"In Omni, tap `Load Game` and select the complete original IPA. If it came in split archive parts, extract them into one IPA first.","guideUrl":"https://github.com/Wakkatobakka/Apple-Bridge/blob/main/GAME_GUIDE.md#nova-hd"},{"id":"need-for-speed-carbon","title":"Need for Speed Carbon","platforms":["Zeebo","BREW"],"edition":"Portuguese (Brazil) · Domine a Cidade","files":"`Need For Speed - Carbon - Domine a Cidade.zip`","source":"[Download Zeebo ZIP](https://archive.org/download/zeebo-arquivista/Need%20For%20Speed%20-%20Carbon%20-%20Domine%20a%20Cidade.zip)","sourceStatus":"The archive’s published checksum matches the saved Omni original.","instructions":"Load the matching complete Zeebo/BREW archive. PC, console, Android and J2ME editions are different inputs.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-need-for-speed-carbon"},{"id":"nowhere","title":"Nowhere","platforms":["J2ME"],"edition":"English · Sony Ericsson K790 · v01.00.05","files":"`Nowhere_J2ME_EN_v010005-Sony-Ericsson-K790.jar`","source":"[Choose Sony Ericsson K790](https://www.myabandonware.com/game/nowhere-w3p)","sourceStatus":"The listed edition and 199,672-byte size match the saved Omni original.","instructions":"Choose **Sony Ericsson K790** under English **v01.00.05** (195 KB). Load the JAR directly.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-nowhere"},{"id":"orcs-elves-ii","title":"Orcs & Elves II","platforms":["BREW"],"edition":"English · v7.0.41","files":"`oe2.zip` (same file as `Orcs-Elves-II_BREW_EN_Electronic-Arts-7041.zip`)","source":"[Download BREW ZIP](https://archive.org/download/qualcomm-brew-games/Qualcomm%20BREW%20Games.zip/brew2018%2Foe2.zip)","sourceStatus":"The source file matches the saved Omni original.","instructions":"Load the complete BREW ZIP.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-orcs-elves-ii"},{"id":"phoenix-wright-ace-attorney","title":"Phoenix Wright: Ace Attorney","platforms":["iPhone"],"edition":"1.0","files":"`Phoenix Wright Ace Attorney iphone 1.0.ipa`","source":"[Download original IPA](https://archive.org/download/ios-ipa-collection/Phoenix%20Wright%20Ace%20Attorney%20iphone%201.0.ipa) · [View source page](https://archive.org/details/ios-ipa-collection)","instructions":"In Omni, tap Load Game and select the complete original IPA.","guideUrl":"https://github.com/Wakkatobakka/Apple-Bridge/blob/main/GAME_GUIDE.md#phoenix-wright-ace-attorney"},{"id":"pocket-kingdom-own-the-world","title":"Pocket Kingdom: Own the World","platforms":["N-Gage"],"edition":"USA / Europe · English, French, German, Spanish, Italian · 08.11.2004","files":"`Pocket-Kingdom-Own-the-World_N-Gage_EN-FR-DE-ES-IT_USA-Europe-EnFrDeEsIt-08112004.zip`","source":"[Choose USA/Europe 08.11.2004](https://www.myabandonware.com/game/pocket-kingdom-own-the-world-ms1)","sourceStatus":"The listed edition and 11,193,539-byte size match the saved Omni original.","instructions":"Choose the USA/Europe 08.11.2004 N-Gage download matching the named ZIP, then load it intact. The separately listed Review Kit packages are different downloads.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-pocket-kingdom-own-the-world"},{"id":"predators","title":"Predators","platforms":["iPhone"],"edition":"1.0","files":"`Predators 1.0.ipa`","source":"[Download original IPA](https://archive.org/download/ios-ipa-collection/Predators%201.0.ipa) · [View source page](https://archive.org/details/ios-ipa-collection)","instructions":"In Omni, tap Load Game and select the complete original IPA.","guideUrl":"https://github.com/Wakkatobakka/Apple-Bridge/blob/main/GAME_GUIDE.md#predators"},{"id":"prey-invasion","title":"Prey Invasion","platforms":["iPhone"],"edition":"Prey Invasion 1.0 (iPhone OS 2.1)","files":"`Prey_Invasion_1.0_ios_2.1.ipa`","source":"[Download original IPA](https://archive.org/download/Prey_Invasion_1.0_ios_2.1/Prey_Invasion_1.0_ios_2.1.ipa) · [View source page](https://archive.org/details/Prey_Invasion_1.0_ios_2.1)","instructions":"In Omni, tap `Load Game` and select the complete original IPA. If it came in split archive parts, extract them into one IPA first.","guideUrl":"https://github.com/Wakkatobakka/Apple-Bridge/blob/main/GAME_GUIDE.md#prey-invasion"},{"id":"quake-ii","title":"Quake II","platforms":["Zeebo","BREW"],"edition":"Portuguese (Brazil)","files":"`Quake 2.zip`","source":"[Download Zeebo ZIP](https://archive.org/download/zeebo-arquivista/Quake%202.zip)","sourceStatus":"The archive’s published checksum matches the saved Omni original.","instructions":"Use the Zeebo/BREW original, not the PC, console or Java game. Keep the original ZIP intact.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-quake-ii"},{"id":"rage-hd","title":"Rage HD","platforms":["iPhone"],"edition":"1.21","files":"`Rage HD 1.21.ipa`","source":"[Download original IPA](https://archive.org/download/ios-ipa-collection/Rage%20HD%201.21.ipa) · [View source page](https://archive.org/details/ios-ipa-collection)","instructions":"In Omni, tap Load Game and select the complete original IPA.","guideUrl":"https://github.com/Wakkatobakka/Apple-Bridge/blob/main/GAME_GUIDE.md#rage-hd"},{"id":"ratchet-clank-going-mobile","title":"Ratchet & Clank: Going Mobile","platforms":["J2ME"],"edition":"English · v1.0.10","files":"`Ratchet-Clank-Going-Mobile_J2ME_EN_v1010.jar` · 247,872 bytes","source":"[Choose first v1.0.10](https://www.myabandonware.com/game/ratchet-clank-going-mobile-wvd)","sourceStatus":"The listed edition and 247,872-byte size match the saved Omni original.","instructions":"Choose the **first** English v1.0.10 (242 KB) entry. The second v1.0.10 is 247,925 bytes. Load the 247,872-byte JAR directly.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-ratchet-clank-going-mobile"},{"id":"resident-evil-4","title":"Resident Evil 4","platforms":["Zeebo","BREW"],"edition":"Spanish / Portuguese","files":"`Resident-Evil-4-Mobile-Edition_Zeebo_ES-PT.zip`","source":"[Choose Zeebo download](https://www.myabandonware.com/game/resident-evil-4-mobile-edition-t3v)","sourceStatus":"The listed edition and 3,921,407-byte size match the saved Omni original.","instructions":"Choose the **Zeebo** download at the linked source and load that ZIP intact.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-resident-evil-4"},{"id":"resident-evil-degeneration","title":"Resident Evil: Degeneration","platforms":["N-Gage 2.0"],"edition":"Nokia 5320 compatibility profile","files":"`Resident.Evil.Degeneration.n-gage`","source":"[Download .n-gage](https://archive.org/download/Dance.Fabulous.nGage/N-Gage%202.0/Games/Full/Resident.Evil.Degeneration.n-gage)","sourceStatus":"The archive’s published checksum matches the saved Omni original.","instructions":"Load the matching full `.n-gage` package directly. Omni prepares the required platform support automatically. A J2ME Resident Evil: Degeneration JAR is a different edition.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-resident-evil-degeneration"},{"id":"resident-evil-genesis","title":"Resident Evil: Genesis","platforms":["BREW"],"edition":"English","files":"`REGenesis.rar`","source":"[Download RAR](https://archive.org/download/qualcomm-brew-games/Qualcomm%20BREW%20Games.zip/brew2010%2FREGenesis.rar)","sourceStatus":"The source file matches the saved Omni original.","instructions":"Load `REGenesis.rar` intact. The collection’s `ResidentEvil.rar` is a separate package.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-resident-evil-genesis"},{"id":"resident-evil-uprising","title":"Resident Evil: Uprising","platforms":["J2ME"],"edition":"Glu Mobile · v1.0.0 · English · 240×320","files":"`residentev_3lwb4anw.jar` · 853,715 bytes","source":"[Choose Phoneky JAR](https://mobile.phoneky.com/games/?s=download&id=j4j23480)","sourceStatus":"The Phoneky download matches the saved Omni original byte for byte.","instructions":"On Phoneky, tap “Download Game,” then “Alternative Download Link” when the download box opens. Close any full-page ad and load the downloaded JAR directly in Omni.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-resident-evil-uprising"},{"id":"rockman-great-adventure-on-5-islands","title":"Rockman: Great Adventure on 5 Islands","platforms":["DoJa"],"edition":"English patch · Localized","files":"`ENGLISH_PATCH-Localized__Rockman_DASH__Great_Adventure_on_5_Islands_doja.zip`","source":"[Keitai World Launcher entry](https://wakkatobakka.github.io/doja-archive/games/rockman-dash-great-adventure-on-5-islands--ad429f85/index.html)","sourceStatus":"In Keitai World Launcher, select `[ENGLISH PATCH-Localized] Rockman DASH, Great Adventure on 5 Islands`.","instructions":"Choose **English Patch, Localized**. Keep the complete DoJa package together and load the ZIP.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-rockman-great-adventure-on-5-islands"},{"id":"rolling-with-katamari","title":"Rolling with Katamari","platforms":["BREW"],"edition":"English","files":"`Katamari.rar`","source":"[Download BREW RAR](https://archive.org/download/qualcomm-brew-games/Qualcomm%20BREW%20Games.zip/brew2010%2FKatamari.rar)","sourceStatus":"The three game files required by Omni match the release’s import fingerprints.","instructions":"Load `Katamari.rar` intact. This bridge still has a known early progression blocker.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-rolling-with-katamari"},{"id":"samurai-ii-vengeance","title":"Samurai II: Vengeance","platforms":["iPhone"],"edition":"Samurai II 1.0.1 (iOS 3.2)","files":"`Samurai2 1.0.1.ipa`","source":"[Download original IPA](https://archive.org/download/ios-ipa-collection/Samurai2%201.0.1.ipa) · [View source page](https://archive.org/details/ios-ipa-collection)","instructions":"In Omni, tap `Load Game` and select the complete original IPA. If it came in split archive parts, extract them into one IPA first.","guideUrl":"https://github.com/Wakkatobakka/Apple-Bridge/blob/main/GAME_GUIDE.md#samurai-ii-vengeance"},{"id":"silent-hill-orphan","title":"Silent Hill: Orphan","platforms":["J2ME"],"edition":"240×320 · six original languages","files":"`silenthill.jar` (the supplied copy was named `silenthill.jar.zip`).","source":"[Get silenthill.jar](https://www.mediafire.com/file/27xqe2zxd01caj5/silenthill.jar/file)","sourceStatus":"This is the recorded original download page. Its listed JAR size matches the saved original. The download itself was unavailable for a fresh file check.","instructions":"Load silenthill.jar. If your copy is named silenthill.jar.zip, it is already the Java archive: rename it to silenthill.jar, rather than extracting all of its internal files.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-silent-hill-orphan"},{"id":"silent-hill-the-escape","title":"Silent Hill: The Escape","platforms":["iPhone"],"edition":"iOS 1.0.0 / iPhone OS 2.0","files":"`SilentHillTheEscape.ipa`","source":"[Download original IPA](https://archive.org/download/SilentHillTheEscape/SilentHillTheEscape.ipa) · [View source page](https://archive.org/details/SilentHillTheEscape)","instructions":"In Omni, tap `Load Game` and select the complete original IPA. If it came in split archive parts, extract them into one IPA first.","guideUrl":"https://github.com/Wakkatobakka/Apple-Bridge/blob/main/GAME_GUIDE.md#silent-hill-the-escape"},{"id":"sonic-jump","title":"Sonic Jump","platforms":["DoJa"],"edition":"English patch","files":"`ENGLISH_PATCH__Sonic_Jump_doja.zip`","source":"[Keitai World Launcher entry](https://wakkatobakka.github.io/doja-archive/games/sonic-jump--48b3c9a0/index.html)","sourceStatus":"In Keitai World Launcher, select `[ENGLISH PATCH] Sonic Jump`.","instructions":"Use the **English Patch** entry and load the entire DoJa ZIP.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-sonic-jump"},{"id":"sonic-n","title":"Sonic N","platforms":["N-Gage"],"edition":"Classic N-Gage edition","files":"`SonicN.rar`","source":"[Download RAR](https://archive.org/download/ngagecrackedgamescollection/N-Gage%20cracked%20games%20collection.rar/N-Gage%20cracked%20games%20collection%2FSonicN.rar)","sourceStatus":"The source file matches the saved Omni original.","instructions":"Extract `SonicN.rar` from the outer collection, then load that game archive intact. Omni prepares the required platform support automatically.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-sonic-n"},{"id":"south-park","title":"South Park","platforms":["ExEn"],"edition":"English · 13 original minigames","files":"`South-Park_ExEn_EN.exn`","source":"[Choose ExEn download](https://www.myabandonware.com/game/south-park-yyu)","sourceStatus":"The listed edition and 130,816-byte size match the saved Omni original.","instructions":"Choose the ExEn download, then Load Game → select the EXN. Omni prepares ExEn platform support on first use; connect once, then reuse its offline cache.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-south-park"},{"id":"space-battle-2","title":"Space Battle 2","platforms":["Zune HD"],"edition":"Zune HD · English","files":"`Space Battle 2.zcp`","source":"Use your matching original Space Battle 2 ZCP.","instructions":"In Omni, tap `Load Game` and select the intact ZCP.","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-space-battle-2"},{"id":"space-miner-space-ore-bust","title":"Space Miner: Space Ore Bust","platforms":["iPhone"],"edition":"1.2.0","files":"`Space Miner Space Ore Bust 1.2.0.ipa`","source":"[Download original IPA](https://archive.org/download/ios-ipa-collection/Space%20Miner%20Space%20Ore%20Bust%201.2.0.ipa) · [View source page](https://archive.org/details/ios-ipa-collection)","instructions":"In Omni, tap Load Game and select the complete original IPA.","guideUrl":"https://github.com/Wakkatobakka/Apple-Bridge/blob/main/GAME_GUIDE.md#space-miner-space-ore-bust"},{"id":"spider-man-2-3d","title":"Spider-Man 2 3D","platforms":["BREW"],"edition":"English · NY Rooftops","files":"`Spider-Man-2-3D-NY-Rooftops_BREW_EN.zip`","source":"[Choose BREW NY Rooftops](https://www.myabandonware.com/game/spider-man-2-3d-ny-rooftops-y7x)","sourceStatus":"The listed edition and 288,174-byte size match the saved Omni original.","instructions":"Choose BREW and load the complete ZIP.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-spider-man-2-3d"},{"id":"spider-man-doc-ock","title":"Spider-Man: Doc Ock","platforms":["J2ME"],"edition":"Spider-Man VS Doc Ock · Sony Pictures · v6.2.20","files":"`spider - Mastiwap.Com.jar`","source":"[Download JAR](https://archive.org/download/HugeJavaMobileGameDump/Huge%20Java%20Mobile%20Game%20Dump%20%28mastiwap%20dir%201%29.zip/_2A_2ASpecial%20Games%20Collection%2F1111%20Java%20Games%2FSpider-man%20VS%20Doc%20Ock%2Fspider%20-%20Mastiwap.Com.jar)","sourceStatus":"The source file matches the saved Omni original.","instructions":"Load the matching standalone JAR.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-spider-man-doc-ock"},{"id":"spider-man-total-mayhem","title":"Spider-Man: Total Mayhem","platforms":["iPhone"],"edition":"1.0.0 / iOS 3.0","files":"`Spider-Man Total Mayhem 1.0.0.ipa`","source":"[Download original IPA](https://archive.org/download/ios-ipa-collection/Spider-Man%20Total%20Mayhem%201.0.0.ipa) · [View source page](https://archive.org/details/ios-ipa-collection)","instructions":"In Omni, tap `Load Game` and select the complete original IPA. If it came in split archive parts, extract them into one IPA first.","guideUrl":"https://github.com/Wakkatobakka/Apple-Bridge/blob/main/GAME_GUIDE.md#spider-man-total-mayhem"},{"id":"star-wars-the-force-unleashed","title":"Star Wars: The Force Unleashed","platforms":["N-Gage 2.0"],"edition":"Nokia 5320 compatibility profile","files":"`Star.Wars.The.Force.Unleashed.n-gage`","source":"[Download .n-gage](https://archive.org/download/Dance.Fabulous.nGage/N-Gage%202.0/Games/Full/Star.Wars.The.Force.Unleashed.n-gage)","sourceStatus":"The source file matches the saved Omni original.","instructions":"Load the full `.n-gage` package directly. Omni prepares the required platform support automatically; J2ME, PC and console releases are different inputs.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-star-wars-the-force-unleashed"},{"id":"street-fighter-iv","title":"Street Fighter IV","platforms":["iPhone"],"edition":"1.00.06","files":"`STREET FIGHTER IV 1.00.06.ipa`","source":"[Download original IPA](https://archive.org/download/ios-ipa-collection/STREET%20FIGHTER%20IV%201.00.06.ipa) · [View source page](https://archive.org/details/ios-ipa-collection)","instructions":"In Omni, tap Load Game and select the complete original IPA.","guideUrl":"https://github.com/Wakkatobakka/Apple-Bridge/blob/main/GAME_GUIDE.md#street-fighter-iv"},{"id":"tap-tap-revenge-2","title":"Tap Tap Revenge 2","platforms":["iPhone"],"edition":"2.1.1","files":"`Tap Tap Revenge 2 2.1.1.ipa`","source":"[Download original IPA](https://archive.org/download/ios-ipa-collection/Tap%20Tap%20Revenge%202%202.1.1.ipa) · [View source page](https://archive.org/details/ios-ipa-collection)","instructions":"In Omni, tap Load Game and select the complete original IPA.","guideUrl":"https://github.com/Wakkatobakka/Apple-Bridge/blob/main/GAME_GUIDE.md#tap-tap-revenge-2"},{"id":"techwars","title":"TechWars","platforms":["N-Gage"],"edition":"Supported Symbian / classic N-Gage package","files":"`TechWars.rar`","source":"[Download RAR](https://archive.org/download/ngagecrackedgamescollection/N-Gage%20cracked%20games%20collection.rar/N-Gage%20cracked%20games%20collection%2FTechWars.rar)","sourceStatus":"The source file matches the saved Omni original.","instructions":"Extract `TechWars.rar` from the outer collection and load that game archive intact. Omni handles its compatibility preparation automatically.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-techwars"},{"id":"the-elder-scrolls-iv-oblivion","title":"The Elder Scrolls IV: Oblivion","platforms":["J2ME"],"edition":"English · v1.0.10 · 240×320","files":"`the_elder_scrolls_oblivion_240x320-17026.jar`","source":"[Download JAR](https://archive.org/download/oblivionmobile_202003/the_elder_scrolls_oblivion_240x320-17026.jar)","sourceStatus":"The source file matches the saved Omni original.","instructions":"Load the supported original English JAR. Omni applies the restored menu music and combat sounds automatically; players do not need to find or assemble a Chinese audio-donor package.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-the-elder-scrolls-iv-oblivion"},{"id":"the-elder-scrolls-travels-shadowkey","title":"The Elder Scrolls Travels: Shadowkey","platforms":["N-Gage"],"edition":"Classic N-Gage edition","files":"`The Elder Scrolls Travels - Shadowkey.rar`","source":"[Download RAR](https://archive.org/download/ngagecrackedgamescollection/N-Gage%20cracked%20games%20collection.rar/N-Gage%20cracked%20games%20collection%2FThe%20Elder%20Scrolls%20Travels%20-%20Shadowkey.rar)","sourceStatus":"The source file matches the saved Omni original.","instructions":"Extract the named game archive from the outer collection, then load it intact. Omni prepares the required platform support automatically. Oblivion's J2ME JAR is a separate game.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-the-elder-scrolls-travels-shadowkey"},{"id":"the-sims-2-pets","title":"The Sims 2: Pets","platforms":["J2ME"],"edition":"v4.4.44","files":"`The_Sims_2 _-_Pets - Mastiwap.Com.jar`","source":"[Download JAR](https://archive.org/download/HugeJavaMobileGameDump/Huge%20Java%20Mobile%20Game%20Dump%20%28mastiwap%20dir%202%29.zip/Mobile_Games%2FNokia%20Games%2FNokia_S60V5%2F452%20Games%20N95%208Gb%2FThe_Sims_2%20_-_Pets%20-%20Mastiwap.Com.jar)","sourceStatus":"The source file matches the saved Omni original.","instructions":"Load the matching standalone JAR.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-the-sims-2-pets"},{"id":"the-witcher-crimson-trail","title":"The Witcher: Crimson Trail","platforms":["J2ME"],"edition":"Nokia N73 · v1.0.0","files":"`The-Witcher-Crimson-Trail_J2ME_EN_v100-Nokia-N73.jar` · 267,557 bytes","source":"[Choose Nokia N73](https://www.myabandonware.com/game/the-witcher-crimson-trail-vgp)","sourceStatus":"The listed edition and 267,557-byte size match the saved Omni original.","instructions":"Choose **Nokia N73, v1.0.0** (261 KB). The listing and filename say English. Omni labels its matching saved JAR Russian. Choose by handset, version and file size.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-the-witcher-crimson-trail"},{"id":"wolfenstein-rpg","title":"Wolfenstein RPG","platforms":["BREW"],"edition":"English · v7.1.32","files":"`Wolfenstein-RPG_BREW_EN_Electronic-Arts-7132-7132.zip`","source":"[Choose BREW 7.1.32](https://www.myabandonware.com/game/wolfenstein-rpg-vf8)","sourceStatus":"The listed edition and 2,180,903-byte size match the saved Omni original.","instructions":"Choose BREW, not J2ME, and keep the complete ZIP intact.","credits":"","guideUrl":"https://github.com/Wakkatobakka/Omni-Player/blob/main/GAME_GUIDE.md#game-wolfenstein-rpg"},{"id":"zenonia","title":"Zenonia","platforms":["iPhone"],"edition":"1.7 / iOS 3.0","files":"`Zenonia_v1.7_os30.ipa`","source":"[Download original IPA](https://archive.org/download/ios_3_ipa/Zenonia_v1.7_os30.ipa) · [View source page](https://archive.org/details/ios_3_ipa)","instructions":"In Omni, tap `Load Game` and select the complete original IPA. If it came in split archive parts, extract them into one IPA first.","guideUrl":"https://github.com/Wakkatobakka/Apple-Bridge/blob/main/GAME_GUIDE.md#zenonia"},{"id":"zombie-infection","title":"Zombie Infection","platforms":["iPhone"],"edition":"v1.0.0 / iOS 2.2.1","files":"`Zombie_Infection_1.0.0_ios_2.2.1.ipa`","source":"[Download original IPA](https://archive.org/download/Zombie_Infection_1.0.0_ios_2.2.1/Zombie_Infection_1.0.0_ios_2.2.1.ipa) · [View source page](https://archive.org/details/Zombie_Infection_1.0.0_ios_2.2.1)","instructions":"In Omni, tap `Load Game` and select the complete original IPA. If it came in split archive parts, extract them into one IPA first.","guideUrl":"https://github.com/Wakkatobakka/Apple-Bridge/blob/main/GAME_GUIDE.md#zombie-infection"}]};
let publicRoster=siteCatalogSnapshot.games;
const rosterUrl="./assets/omni-catalog.json";
const catalogPages={
  'dirge-of-cerberus-lost-episode':'dirge','final-fantasy-vii-snowboarding':'snow','resident-evil-genesis':'franken','chokkan-crash':'crash','deadshot':'deadshot','mega-man-rush-marine':'rush','resident-evil-4':'re4','bioshock-3d':'bioshock','metal-gear-solid-mobile':'mgs','silent-hill-the-escape':'silent','mass-effect-galaxy':'mass'
};
const lastPublished={"summary":{"total":93,"active":91,"finished":2,"unrecorded":0,"counts":{"unrecorded":0,"not-started":0,"opening":73,"in-progress":18,"story-finished":1,"fully-completed":1}},"day":"2026-12-05"};
let pendingOverview;
function mountTracker(){
  const root=main.querySelector('[data-playthrough-preview]');
  if(!root)return;
  const figures=root.querySelector('[data-overview-figures]');
  const status=root.querySelector('[data-overview-status]');
  function draw(summary) {
    window.GameLogOverview.render(root,summary);
    for (const row of figures.querySelectorAll('[data-progress-stage]')) {
      row.hidden = summary[row.dataset.progressStage] === 0;
    }
    figures.hidden=false;
  }
  draw(lastPublished.summary);
  status.textContent='Saved checkpoint totals · '+lastPublished.day;
  if(!pendingOverview)pendingOverview=window.GameLogOverview.loadPublishedCatalog().then(c=>window.GameLogCore.summarize(c.games)).finally(()=>{pendingOverview=null});
  pendingOverview.then(summary=>{if(root.isConnected){draw(summary);status.hidden=true;}}).catch(()=>{});
}
function el(tagName,content,cls){
  const node=document.createElement(tagName);if(content!=null)node.textContent=content;if(cls)node.className=cls;return node;
}
function safeLink(url,caption,cls){
  const anchor=el('a',caption,cls);
  try{const u=new URL(url);if(u.protocol==='https:')anchor.href=u.href;}catch{}
  return anchor;
}
function rosterActions(row){
  const sect=el('section',null,'section roster-info');
  sect.append(el('h2','Files & setup'));
  const fields=el('dl');
  for(const [name,value] of [['Edition',row.edition],['Game files',row.files],['Source',row.source],['Source notes',row.sourceStatus],['Load in Omni',row.instructions],['Credits',row.credits]]){
    if(!value)continue;
    fields.append(el('dt',name));
    const dd=el('dd');let end=0;
    for(const match of value.matchAll(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)|`([^`]+)`/g)){
      dd.append(value.slice(end,match.index),match[3]!==undefined?el('code',match[3]):safeLink(match[2],match[1]));end=match.index+match[0].length;
    }
    dd.append(value.slice(end));fields.append(dd);
  }
  sect.append(fields);
  if(row.id==='ddr-sa')sect.insertAdjacentHTML('beforeend',"\u003cdl>\n  \u003cdiv class=\"ddr-track-packs\">\n    \u003cdt>Optional track packs\u003c/dt>\n    \u003cdd>\n      \u003cul>\n        \u003cli>\u003ca href=\"./assets/DDR_SA_Expansion_01_v1.0.zip\" download>Expansion 01 (.zip)\u003c/a>\n          \u003cspan>Bit Parade, Golden Hour, Magnet Crush, and Redline Relay\u003c/span>\n        \u003c/li>\n        \u003cli>\u003ca href=\"./assets/DDR_SA_Side_B_Voltage_Track_Pack_v1.0.zip\" download>Side B / Voltage (.zip)\u003c/a>\n          \u003cspan>Side B at 2 AM and Voltage Breaker\u003c/span>\n        \u003c/li>\n      \u003c/ul>\n      \u003cp>Open DDR SA in Omni Player, tap \u003cstrong>Import ZIP\u003c/strong>, and choose the downloaded pack.\u003c/p>\n    \u003c/dd>\n  \u003c/div>\n\u003c/dl>");
  sect.append(safeLink(row.guideUrl,'Open the game guide','btn'));
  return sect;
}
function publicGamePage(row){
  const feature=catalogPages[row.id];
  if(feature){renderGame(feature);}
  else{
    main.replaceChildren();
    const head=el('section',null,'page-head');
    head.append(el('p',row.platforms.join(' / '),'eyebrow'));
    const h=el('h1',row.title);h.id='page-title';head.append(h);
    const actions=el('div',null,'actions');actions.innerHTML=link('#games','All games')+link(omni,'Get Omni Player','lime');head.append(actions);main.append(head);
  }
  main.append(rosterActions(row));
}
function fullGameFinder(){
  main.innerHTML=`<section class="page-head"><h1 id="page-title">Find a game</h1><p>Browse supported games, standalone bridges, and projects featured on Wakka TV.</p></section>
    <div class="search-row"><label>Search games<input id="game-search" type="search" placeholder="Search by title, edition, or filename"></label><label>Platform<select id="platform"></select></label></div>
    <p class="count" role="status" id="game-count"></p><ul class="results" id="game-results"></ul><div class="catalog-note">${link(guide,'Full Omni game guide')}</div>`;
  const search=main.querySelector('#game-search'),platform=main.querySelector('#platform'),list=main.querySelector('#game-results'),count=main.querySelector('#game-count');
  function updateOptions(){
    const active=platform.value;
    const platforms=[...new Set([...publicRoster.flatMap(g=>g.platforms),...gameEntries.map(([,g])=>g.platform)])].sort();
    platform.replaceChildren(new Option('All platforms',''),...platforms.map(p=>new Option(p,p)));platform.value=platforms.includes(active)?active:'';
  }
  function refresh(){
    const present=new Set(publicRoster.map(g=>catalogPages[g.id]).filter(Boolean));
    const rows=publicRoster.map(row=>{
      const g=games[catalogPages[row.id]];return {title:g?.title||row.title,platforms:row.platforms,status:g?.status||'In Omni Player',url:'#game-'+row.id,extra:[row.title,row.files,row.edition].join(' ')};
    });
    for(const [slug,g] of gameEntries)if(!present.has(slug))rows.push({title:g.title,platforms:[g.platform],status:g.status,url:gameUrl(slug),extra:''});
    const q=search.value.trim().toLowerCase();
    const hits=rows.filter(g=>(!platform.value||g.platforms.includes(platform.value))&&[g.title,g.extra,...g.platforms].join(' ').toLowerCase().includes(q)).sort((a,b)=>a.title.localeCompare(b.title));
    list.replaceChildren(...hits.map(g=>{
      const li=el('li'),a=el('a',null,'result'),label=el('span');a.href=g.url;label.append(el('strong',g.title),el('span',g.platforms.join(' / '),'meta'));
      a.append(label);
      if (g.status !== 'In Omni Player') {
        const badge = g.status === 'Public bridge' ? 'Standalone' : g.status;
        const tone = /test|development|Prototype/.test(g.status) ? 'tag test' : 'tag';
        a.append(el('span', badge, tone));
      }
      li.append(a);return li;
    }));
    count.textContent=hits.length?hits.length+(hits.length===1?' catalog entry':' catalog entries'):'No matches. Try another title or platform.';
  }
  updateOptions();refresh();
  search.oninput=refresh;platform.onchange=refresh;
  getRoster().then(()=>{if(list.isConnected){updateOptions();refresh();}});
}
let pendingRoster;
function getRoster(){
  if(!pendingRoster)pendingRoster=fetch(rosterUrl,{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error();return r.json();}).then(d=>{
    if(Array.isArray(d.games)&&d.games.every(g=>typeof g.id==='string'&&typeof g.title==='string'&&Array.isArray(g.platforms)))publicRoster=d.games;
  }).catch(()=>{}).finally(()=>{pendingRoster=null});
  return pendingRoster;
}

function renderGame(slug) {
  const game = games[slug];
  const matches = videos.filter(video => video.game === slug);
  const first = matches[0];
  const visual = first
    ? feature(first,tuneById.has(first.id) ? "Wakka TV" : first.type === "Trailers" ? "Watch the trailer" : "On YouTube",tuneById.has(first.id) ? `<button type="button" class="btn link" data-film="${first.id}">Play film</button>` : external(videoUrl(first),"Watch video","link"),game.position)
    : `<figure class="feature"><div class="photo">${image(game.image,game.position,true)}</div></figure>`;
  const install = game.install ? link(game.install,game.label,"lime") : "";
  const archiveEntry = game.atlusRecord ? link(atlusArchive + "#game/" + game.atlusRecord, "Read the original phone-game record") : "";
  const historyAction = game.history && !game.story ? link(game.history,"Read the bridge history") : "";
  const gameActions = install + archiveEntry + historyAction;
  const story = game.story ? `<article>
      <h2>${game.storyTitle}</h2><p>${game.story}</p>
      ${game.history ? link(game.history,"Read the bridge history","link") : ""}
    </article>` : "";
  const credit = game.credits ? `<p>${game.credits}</p>` : "";
  const more = matches.slice(1);
  main.innerHTML = `
    <section class="detail">
      <div class="detail-back">${link("#games","All games","link")}</div>
      <div class="detail-top">
        <div><p class="eyebrow">${game.platform}</p>
          <h1 id="page-title">${game.title}</h1>
          ${tag(game.status)}
          <p class="lede">${game.intro}</p>
          ${gameActions ? `<div class="actions">${gameActions}</div>` : ""}
        </div>
        ${visual}
      </div>
    </section>
    ${story || game.install || credit ? `
      <section class="section story">
        ${story}
        <aside class="mini"><h3>${game.install ? "Playing on Android" : "Credits"}</h3>
          ${game.install ? "<p>Use the original game files with the Android app. The project link above has the supported edition and setup details.</p>" : ""}
          ${credit}
        </aside>
      </section>` : ""}
    ${more.length ? `<section class="section"><div class="section-head"><h2>More videos</h2></div><div class="grid">${more.map(videoCard).join("")}</div></section>` : ""}`;
}

function renderArchives() {
  main.innerHTML = `
    <section class="page-head"><h1 id="page-title">Archives</h1><p>Browse original platform catalogs and the stories behind the Android bridges.</p></section>
    <article class="atlus-feature" aria-labelledby="atlus-feature-title">
      <div>
        <h2 id="atlus-feature-title"><span>Atlus</span> Flip-Phone Archive</h2>
        <p>Follow Persona, MegaTen, and Etrian Odyssey through Japan’s flip-phone era. See what came out, what survives, and what you can still play today.</p>
        <a class="btn atlus-open" href="${atlusArchive}">Explore the archive</a>
      </div>
      <nav class="atlus-entry-panel" aria-labelledby="atlus-entry-title">
        <h3 id="atlus-entry-title">Start here</h3>
        <ul>
          <li><a href="${atlusArchive}#game/persona-2-lost-memories">Persona 2: Lost Memories</a></li>
          <li><a href="${atlusArchive}#game/smt-if-hazama-chapter">Shin Megami Tensei if…: Hazama Chapter</a></li>
          <li><a href="${atlusArchive}#g-mode">Official G-MODE rereleases</a></li>
        </ul>
      </nav>
    </article>
    <div class="grid archive-grid">
      ${archiveLinks.map(([title,desc,path]) => `<article class="mini"><h3>${title}</h3><p>${desc}</p>${link(site+path,"Browse "+title)}</article>`).join("")}
    </div>
    <section class="section mini-grid">
      <article class="mini"><h3>Bridges Before You Played Them</h3><p>Build histories, screenshots, and the receipts behind the fixes.</p>${link(histories,"Read the histories")}</article>
      <article class="mini"><h3>Wakka’s Playthroughs</h3><p>Checkpoints from Omni Player and Apple Bridge.</p>${link(site+"playthroughs/","Read the playthroughs")}</article>
    </section>`;
}

const channels = [
  ["dirge","Dirge","The game that started Omni","dirge-screen","hhzvpXt2kao","One More Fight"],
  ["snow","Snowboarding","Public bridge · DoJa","snow-art","Se1uP3ZUs40","One More Run"],
  ["rush","Rush Marine","Public bridge · BREW","rush-hero","rush","Have You Seen This Dog?"],
  ["deadshot","DeadShot","Public bridge · DoJa","deadshot","9F-HklxoYas","The Skull Hiding in 84 KB"],
  ["kh","KH coded","Recovery in progress · DoJa","kh-screen","4jylYPDnLgI","Next Stop, Wonderland"],
  ["franken","Frankenphone","Experiment · BREW","franken-art","xKuoBfHXNCY","Frankenphone"],
  ["blue","re:Blue","Private tech demo","blue","TnFL-oFwJQY","re:Blue on Android"]
].map(([game,short,caption,poster,id,title])=>({game,short,caption,poster,id,title}));
const tuneById = new Map(channels.map(c=>[c.id,c]));
const theater = document.querySelector("#cinema");
let selectedChannel = 0;
let returnFocus = null;
let displayOnTV = false;
let screenPlayer = null;

function getMovie(slug){return "assets/wakka-tv/"+slug+".mp4";}
function newPlayer(c) {
  const v=document.createElement("video");
  v.controls=true; v.playsInline=true; v.preload="metadata";
  v.setAttribute("aria-label",c.title); v.poster=images[c.poster]; v.src=getMovie(c.game);
  return v;
}
function disposePlayer() {
  if(!screenPlayer) return;
  screenPlayer.pause();
  screenPlayer.removeAttribute("src");
  screenPlayer.load();
  screenPlayer.remove();
  screenPlayer=null;
}
function begin(v) { v.play().catch(() => {}); }
function openCinema(c, fromTV=false) {
  returnFocus=document.activeElement;
  displayOnTV=fromTV;
  let resume=true;
  if(fromTV && screenPlayer) resume=!screenPlayer.paused;
  else { disposePlayer(); screenPlayer=newPlayer(c); }
  document.querySelector("#film-name").textContent=c.title;
  document.querySelector("#film-status").textContent=games[c.game].platform+" · "+games[c.game].status;
  document.querySelector("#cinema-game").href=gameUrl(c.game);
  document.querySelector("#cinema-screen").replaceChildren(screenPlayer);
  theater.showModal();
  if(resume) begin(screenPlayer);
}
theater.querySelector(".close-film").addEventListener("click",()=>theater.close());
theater.addEventListener("click",e=>{
  if(e.target!==theater) return;
  const r=theater.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)theater.close();
});
theater.addEventListener("close",()=>{
  const glass=document.querySelector("#tv-glass");
  if(displayOnTV && glass && screenPlayer) {
    const resume=!screenPlayer.paused;
    glass.replaceChildren(screenPlayer);
    if(resume) begin(screenPlayer);
  } else disposePlayer();
  displayOnTV=false;
  if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});
  returnFocus=null;
});
document.querySelector("#cinema-game").addEventListener("click",()=>{displayOnTV=false;theater.close()});
function tvMarkup() {
  return `<figure class="tv-unit" aria-label="Wakka TV">
    <div class="tv-housing">
      <div class="tv-front"><div class="tv-glass" id="tv-glass"></div>
        <div class="tv-hardware"><div class="grille" aria-hidden="true"></div><button id="tv-dial" class="tv-knob" type="button" title="Tune to the next channel" aria-label="Tune to the next channel"></button><span class="engraving" aria-hidden="true">TUNE</span><div class="grille" aria-hidden="true"></div></div>
      </div>
      <div class="tv-base"><span class="tv-brand">Wakka TV</span><label>Channel <select id="tv-selector">${channels.map((c,i)=>`<option value="${i}">${String(i+1).padStart(2,"0")} / ${c.short}</option>`).join("")}</select></label></div>
    </div>
    <figcaption class="tv-caption"><div aria-live="polite"><p id="tv-label" class="meta"></p><strong id="tv-title"></strong></div><div class="tv-caption-actions"><button type="button" class="tv-expand" id="tv-expand" hidden>Expand player</button><a class="btn link" id="tv-game">Game page</a></div></figcaption>
  </figure>`;
}
function setupTV() {
  const selector=document.querySelector("#tv-selector");
  const dial=document.querySelector("#tv-dial");
  const glass=document.querySelector("#tv-glass");
  const expand=document.querySelector("#tv-expand");
  function tune(i) {
    disposePlayer();
    selectedChannel=i; selector.selectedIndex=i;
    const c=channels[i];
    const number=String(i+1).padStart(2,"0");
    document.querySelector("#tv-title").textContent=games[c.game].title;
    document.querySelector("#tv-label").textContent=c.caption;
    document.querySelector("#tv-game").href=gameUrl(c.game);
    dial.style.setProperty("--angle",(i*44+20)+"deg");
    expand.hidden=true;
    glass.innerHTML=`<button type="button" class="tv-start" aria-label="Play ${c.title}"><img src="${images[c.poster]}" alt=""><span class="tv-osd">CH ${number}</span><span class="tv-play-hint"><i aria-hidden="true"></i>${c.title}</span></button>`;
    glass.querySelector("button").addEventListener("click",()=>{
      screenPlayer=newPlayer(c);
      glass.replaceChildren(screenPlayer);
      expand.hidden=false; begin(screenPlayer); screenPlayer.focus();
    });
  }
  dial.addEventListener("click",()=>tune((selectedChannel+1)%channels.length));
  selector.addEventListener("change",()=>tune(selector.selectedIndex));
  expand.addEventListener("click",()=>openCinema(channels[selectedChannel],true));
  tune(selectedChannel);
}

function projectsMarkup() {
  const bridgeIds=["dirge","deadshot","snow","rush"];
  return `<section class="section" aria-labelledby="bridges"><div class="section-head"><h2 id="bridges" tabindex="-1">Standalone bridges</h2></div>
    <p class="project-note">Install a single game as its own Android app. Bring your original game files and import them on your phone.</p>
    <div class="bridge-row">${bridgeIds.map(slug=>{const g=games[slug];return `<article class="bridge-tile"><p class="meta">${g.platform}</p><h3><a href="${gameUrl(slug)}">${g.title}</a></h3>${link(g.install,"Download & setup")}</article>`}).join("")}</div>
  </section>
  <section class="section related-projects">
    <div><h2 id="tools" tabindex="-1">Tools I built</h2><div class="tool-list">${hybridData.tools.map(([name,desc,url])=>`<a href="${url}"><strong>${name}</strong><small>${desc}</small></a>`).join("")}</div></div>
    <article class="ripple-box"><p class="meta">The living archive</p><h2 id="ripple" tabindex="-1">RIPPLE</h2><p>Cosmic horror, weird humor, and occasional kindness. A fictional world told through incident reports, correspondence, and stories, written by Wakka with AI.</p><div class="actions">${link(site+"ripple/","Read the records")}${link(site+"ripple/records/the-bound.html","The Bound","link")}</div></article>
  </section>
  <section class="section"><h2 id="site-about" tabindex="-1">About Wakka</h2><p class="lede">I build and test these bridges on my phone with heavy AI assistance. The game pages and guides credit the people who recovered, translated, and kept the originals playable.</p><div class="actions">${link(site+"devlog/","Wakka’s dev log")}${link(histories,"Bridge histories")}</div></section>`;
}
function showGuide() {
  const types=["All videos","Trailers","Recovery updates","Experiments","Gameplay","Player updates"];
  main.innerHTML=`<section class="page-head watch-heading"><h1 id="page-title">Watch</h1><p>Trailers, gameplay, and the attempts that got weird along the way.</p></section>
  <div class="watch-search"><label class="sr" for="watch-query">Search videos and games</label><input type="search" id="watch-query" placeholder="Search videos and games"></div>
  <div class="filters" role="group" aria-label="Filter by video type">${types.map((t,i)=>`<button type="button" class="btn" aria-pressed="${i===0}">${t}</button>`).join("")}</div>
  <p class="count" id="watch-count" role="status"></p><div class="grid watch-grid" id="guide-cards"></div>
  <div class="catalog-note">${external(channel,"All uploads on YouTube")}</div>`;
  let type=types[0];
  const query=document.querySelector("#watch-query");
  const buttons=[...main.querySelectorAll(".filters button")];
  function refresh() {
    const q=query.value.toLowerCase().trim();
    const hits=videos.filter(v=>(type===types[0]||v.type===type)&&[v.title,games[v.game]?.title,v.series,v.original].filter(Boolean).join(" ").toLowerCase().includes(q));
    document.querySelector("#guide-cards").innerHTML=hits.map(videoCard).join("");
    document.querySelector("#watch-count").textContent=hits.length?hits.length+(hits.length===1?" video":" videos"):"No matching videos. Try another search or category.";
    buttons.forEach(b=>b.setAttribute("aria-pressed",b.textContent===type));
  }
  query.addEventListener("input",refresh);
  buttons.forEach(b=>b.addEventListener("click",()=>{type=b.textContent;refresh()}));
  refresh();
}
const menu=document.querySelector(".project-menu");
document.addEventListener("click",e=>{
  if(!menu.contains(e.target)||e.target.closest(".project-links a"))menu.open=false;
  const btn=e.target.closest("[data-film]");
  if(btn && tuneById.has(btn.dataset.film))openCinema(tuneById.get(btn.dataset.film));
});
menu.addEventListener("keydown",e=>{if(e.key==="Escape"){menu.open=false;menu.querySelector("summary").focus()}});

const routes = {home:renderHome,watch:showGuide,games:fullGameFinder,archives:renderArchives};
function navigate(moveFocus = false) {
  const hash = location.hash.slice(1);
  if (hash === "main" && main.querySelector("#page-title")) return;
  const [route,slug] = hash.split("/");
  const isGame = route === "game" && Object.hasOwn(games,slug);
  const legacyGame=hash.startsWith("game-") ? hash.slice(5) : null;
  const page = isGame || legacyGame ? "games" : Object.hasOwn(routes,route) ? route : "home";
  displayOnTV=false;
  if (theater.open) theater.close();
  disposePlayer();
  menu.open=false;
  const legacySections={omni:"get-playing",play:"get-playing","apple-bridge":"get-playing",histories:"workbench",about:"site-about"};
  const section=["bridges","tools","ripple"].includes(route)?route:Object.hasOwn(legacySections,route)?legacySections[route]:null;
  if (legacyGame) {
    const row=publicRoster.find(g=>g.id===legacyGame);
    if(row)publicGamePage(row);
    else {
      fullGameFinder();
      getRoster().then(()=>{const found=publicRoster.find(g=>g.id===legacyGame);if(found&&location.hash==="#game-"+legacyGame)publicGamePage(found);});
    }
  } else if(isGame){
    renderGame(slug);
    const row=publicRoster.find(g=>catalogPages[g.id]===slug);
    if(row)main.append(rosterActions(row));
  }
  else routes[page]();
  document.querySelectorAll("[data-nav]").forEach(anchor => {
    if (anchor.dataset.nav === page) anchor.setAttribute("aria-current","page");
    else anchor.removeAttribute("aria-current");
  });
  const heading = document.querySelector("#page-title");
  document.title = page === "home" ? "Wakkatobakka · Old phone games on Android" : heading.textContent + " · Wakkatobakka";
  if(section) {
    const target=document.getElementById(section);
    target.focus({preventScroll:true});target.scrollIntoView({block:"start"});return;
  }
  if (moveFocus) {
    heading.tabIndex = -1;
    heading.focus({preventScroll:true});
    window.scrollTo(0,0);
  }
}
window.addEventListener("hashchange",() => navigate(true));
document.querySelector(".skip").addEventListener("click",event => {
  event.preventDefault();
  main.focus();
});
navigate();
