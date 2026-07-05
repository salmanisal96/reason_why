// =============================================
//  EASTER EGG — Random Heart Messages
//  Ikon ❤️ berpindah-pindah posisi secara random!
// =============================================

const easterMessages = [
  // 💕 Sweet & Romantic
  "I love you.",
  "Lu tuh cantik banget, tau ga.",
  "You make everything better.",
  "Aku selalu pengen ada di dekat kamu.",
  "You're my favorite person.",
  "Kamu bikin duniaku lebih berwarna.",
  "I think about you more than I should.",
  "Senyum kamu obat mujarab buat aku (hehe).",
  "You're everything I didn't know I needed.",
  "Makasih udah hidup sejauh ini.",
  "I'd choose you every single time.",
  "Kamu yang paling lucu.",
  "Being with you feels like home.",
  "Lu tuh beneran spesial banget.",
  "You're the best part of my day.",
  "Sumpah aku ga bisa ngebayangin hidup tanpa kamu. Jujur alay, tapi fakta.",
  "I like you more than words can say.",
  "You make my heart do weird things.",
  "Sayang banget sama kamuuu.",
  "You're my person.",
  "Aku selalu happy kalo liat kamu ceria.",
  "You're the reason I smile for no reason.",
  "Kamu itu hadiah yang ga pernah aku minta tapi selalu aku syukuri, karena ga nyangka aja.",
  "I'm so glad you exist.",
  "Kamu udah cukup, lebih dari cukup.",
  "You deserve all the good things.",
  "Aku selalu bangga sama kamu.",
  "You're my safe place.",
  "Genggam tanganku selamanya ya.",

  // 🌿 Caring & Gentle
  "Drink water.",
  "Stop skipping meals.",
  "Udah mam belum bel?",
  "Jangan lupa istirahat.",
  "Please sleep before midnight.",
  "Kamu dah minum air hari ini?",
  "Don't overwork yourself.",
  "Makan yang bener ya sayangku.",
  "Take a deep breath. You're okay.",
  "Jangan lupa minum vitamin.",
  "Rest is productive too.",
  "Udah tidur cukup belum?",
  "Please eat your vegetables.",
  "Jangan skip sarapan cintaku.",
  "Your health matters more than anything.",
  "Belajar dulu, jangan scroll muluu.",
  "It's okay to slow down today.",
  "Jangan begadang muluu.",
  "Have you eaten yet? Go eat.",
  "Kamu boleh ngga oke. Tapi mam dulu.",
  "Tubuh kamu juga butuh istirahat.",
  "Screen time dikurangin dikit ya.",
  "Don't forget to breathe.",
  "Go drink water. Right now. I'll wait.",
  "Pelukin bantal buat aku kalo kamu capek.",

  // 😂 Playful & Funny
  "You're prettier than yesterday.",
  "Gembel wlee.",
  "Lu tuh lucu banget, nyebelin.",
  "I like your face. Keep it.",
  "You're kind of a big deal.",
  "Kalo kamu jual senyum, aku bangkrut duluan.",
  "You're my favorite distraction.",
  "Ngga ada yang lebih cute dari kamu. Data valid.",
  "If cuteness was a crime, you'd be sentenced.",
  "Kamu tuh apa siii, imut banget deh.",
  "Stop being so adorable, it's distracting.",
  "I googled 'cutest person' and your picture showed up.",
  "You're the reason WiFi was invented.",
  "Si jenong wkwkwk sayangnya aku.",
  "Your vibe is unmatched. Literally.",
  "Kamu bisa jadi karier aku — aku nggak bisa berhenti mikirin kamu.",
  "10/10 would fall in love again.",
  "You had me at 'halo'.",
  "Kamu tu kayak kentang goreng — aku selalu mau lagi. apalagi kentang goreng McD",
  "Honestly? You're too good for this world.",
  "I would follow you off a cliff. Romantically.",
  "Kamu tuh unik dar. Dan aku nggak bilang itu buat sopan.",
  "Satu hal yang selalu benar: kamu.",

  // 🌙 Late Night Vibes
  "Kalau kamu baca ini malem-malem, tidur.",
  "I hope your dreams are as sweet as you.",
  "Don't stay up too late thinking about things.",
  "Selamat tidur, mimpi yang indah.",
  "I wish I could tuck you in right now.",
  "The stars tonight remind me of you.",
  "Tidur yang nyenyak ya, besok ada aku.",
  "Close your eyes, tomorrow will be better.",
  "You deserve peaceful rest.",
  "Kalo ga bisa tidur, inget aja aku.",

  // ✨ Affirming & Uplifting
  "You're doing better than you think.",
  "Kamu kuat, bahkan di hari-hari yang susah.",
  "It's okay to not be okay.",
  "You are enough. You always have been.",
  "Kamu ga harus sempurna buat dicintai.",
  "Progress, not perfection.",
  "Kamu lebih berani dari yang kamu kira.",
  "Hard days don't last, but you do.",
  "Kamu boleh bangga sama diri sendiri.",
  "Your feelings are valid.",
  "Kamu udah jauh banget dari yang dulu. Itu luar biasa.",
  "You're not behind. You're on your own timeline.",
  "Satu langkah kecil tetap langkah.",
  "I believe in you, always.",
  "You'll figure it out. You always do.",
  "Nggak perlu buru-buru. Kamu punya waktu.",
  "Kamu dicintai lebih dari yang kamu tau. Jangan ragu sama aku",
  "Your existence is a blessing.",
  "Keep going. I'm cheering for you.",
  "Kamu lebih dari cukup.",

  // 🎀 Random Cute Ones
  "You smell nice. Probably.",
  "Aku kangen kamu padahal kamu di sini.",
  "If I had a flower for every time I thought of you, I'd have a garden.",
  "Kamu itu seharusnya rumah buat aku dan juga sebaliknya.",
  "I like the way you exist.",
  "kamu adalah salah satu hal yang ngga pernah bosen aku liat.",
  "You're the plot twist I needed.",
  "Kamu baik banget, sampai nggak masuk akal.",
  "Lucky doesn't even cover it — having you.",
  "Kamu tuh rare banget tau.",
  "Thank you for being you.",
  "Aku happy kalo kamu happy.",
  "You matter. A lot.",
  "Kamu alasan aku percaya hal-hal baik akan terus ada.",
];

// =============================================
//  STATE
// =============================================
let easterQueue   = [];   // shuffled deck
let lastShown     = -1;   // prevent immediate repeat
let hintDismissed = false;
let popupIsOpen   = false;
let roamTimer     = null;  // interval handle

// =============================================
//  ROAMING LOGIC — button wanders around screen
// =============================================
const BTN_MARGIN = 70;   // px from each edge (so button stays fully visible)

function getRandomPos() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const x  = BTN_MARGIN + Math.random() * (vw - BTN_MARGIN * 2 - 150);
  const y  = BTN_MARGIN + Math.random() * (vh - BTN_MARGIN * 2 - 50);
  return { x: Math.round(x), y: Math.round(y) };
}

function moveButton(btn) {
  const { x, y } = getRandomPos();
  btn.style.left = x + "px";
  btn.style.top  = y + "px";
}

function startRoaming(btn) {
  // Initial position right after entrance animation
  setTimeout(() => {
    moveButton(btn);
  }, 2400); // slightly after entrance animation (1.5s delay + 0.8s duration + buffer)

  // Auto-wander every 4–7 seconds
  roamTimer = setInterval(() => {
    if (!popupIsOpen) moveButton(btn);
  }, getNextRoamDelay());
}

function getNextRoamDelay() {
  // 4000–7000 ms random interval
  return 4000 + Math.random() * 3000;
}

// Restart roam timer with fresh random delay
function rescheduleRoam(btn) {
  clearInterval(roamTimer);
  roamTimer = setInterval(() => {
    if (!popupIsOpen) moveButton(btn);
  }, getNextRoamDelay());
}


// =============================================
//  FISHER-YATES SHUFFLE
// =============================================
function shuffleDeck() {
  easterQueue = [...Array(easterMessages.length).keys()];
  for (let i = easterQueue.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [easterQueue[i], easterQueue[j]] = [easterQueue[j], easterQueue[i]];
  }
  // Make sure first card isn't same as the last shown from previous deck
  if (lastShown !== -1 && easterQueue[0] === lastShown) {
    const swap = Math.floor(Math.random() * (easterQueue.length - 1)) + 1;
    [easterQueue[0], easterQueue[swap]] = [easterQueue[swap], easterQueue[0]];
  }
}

function getNextMessage() {
  if (easterQueue.length === 0) shuffleDeck();
  const idx = easterQueue.shift();
  lastShown = idx;
  return easterMessages[idx];
}

// =============================================
//  MINI HEART BURST
// =============================================
function burstHearts(x, y) {
  const emojis = ["❤️", "💕", "💗", "💓", "🌸"];
  const count = 6;
  for (let i = 0; i < count; i++) {
    const el = document.createElement("div");
    el.className = "mini-heart";
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    const tx = (Math.random() - 0.5) * 80;
    el.style.setProperty("--tx", tx + "px");
    el.style.left = (x + (Math.random() - 0.5) * 30) + "px";
    el.style.top  = (y - 10) + "px";
    el.style.animationDelay = (Math.random() * 0.15) + "s";
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1100);
  }
}

// =============================================
//  SHOW / CLOSE
// =============================================
function showEasterMessage(event) {
  const overlay = document.getElementById("easterOverlay");
  const msgEl   = document.getElementById("easterMsg");
  const hint    = document.getElementById("easterHint");
  const btn     = document.getElementById("easterHeart");

  // Dismiss hint on first use
  if (!hintDismissed) {
    hintDismissed = true;
    hint.classList.add("hidden");
  }

  // Wiggle the button
  btn.classList.remove("wiggle");
  void btn.offsetWidth;
  btn.classList.add("wiggle");

  // Heart burst at button position
  const rect = btn.getBoundingClientRect();
  burstHearts(rect.left + rect.width / 2, rect.top);

  // ── Move to a new spot after being clicked (runaway effect)
  setTimeout(() => moveButton(btn), 350);
  rescheduleRoam(btn);

  if (popupIsOpen) {
    // Already open — cycle to next message with fade
    msgEl.classList.add("fading");
    setTimeout(() => {
      msgEl.textContent = getNextMessage();
      msgEl.classList.remove("fading");
    }, 200);
    return;
  }

  // Open popup
  msgEl.textContent = getNextMessage();
  overlay.classList.add("show");
  popupIsOpen = true;
}

function closeEasterMessage() {
  const overlay = document.getElementById("easterOverlay");
  overlay.classList.remove("show");
  popupIsOpen = false;
}

// Keyboard: Escape closes popup
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && popupIsOpen) closeEasterMessage();
});

// =============================================
//  INIT
// =============================================
// Place button off-screen first (it will animate in via CSS, then JS moves it)
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("easterHeart");
  // Start at a random position (will become visible after easterEntrance animation)
  const { x, y } = getRandomPos();
  btn.style.left = x + "px";
  btn.style.top  = y + "px";
  startRoaming(btn);
});

// Initialise the deck on load
shuffleDeck();
