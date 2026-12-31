
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

window.addEventListener("load",()=>{
  setTimeout(()=>$("#loader").classList.add("hide"),600);
});

document.documentElement.classList.add("reveal-ready");

const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
},{
  threshold:0.01,
  rootMargin:"0px 0px 28% 0px"
});

$$(".reveal").forEach((el,index)=>{
  el.style.transitionDelay = `${Math.min(index % 3, 2) * 70}ms`;
  observer.observe(el);
});

// Safety: never leave content invisible if observer/browser behaves oddly.
setTimeout(()=>{
  $$(".reveal").forEach(el=>{
    const r = el.getBoundingClientRect();
    if(r.top < innerHeight * 1.35) el.classList.add("visible");
  });
},700);

const START = new Date("2026-08-16T00:00:00-04:00");

function updateCounter(){
  const now = new Date();
  const diff = Math.max(0, now - START);

  const boliviaOffset = 4 * 3600000;
  const today = new Date(now.getTime() - boliviaOffset);
  const anniversary = new Date(START.getTime() - boliviaOffset);
  let months = (today.getUTCFullYear()-anniversary.getUTCFullYear())*12 + today.getUTCMonth()-anniversary.getUTCMonth();
  if(today.getUTCDate() < anniversary.getUTCDate()) months--;
  months = Math.max(0, months);

  const totalDays = Math.floor(diff / 86400000);
  const hours = Math.floor((diff / 3600000) % 24);
  const minutes = Math.floor((diff / 60000) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  $("#months").textContent = months;
  $("#days").textContent = totalDays;
  $("#hours").textContent = hours;
  $("#minutes").textContent = minutes;
  $("#seconds").textContent = seconds;
}

updateCounter();
setInterval(updateCounter, 1000);

console.log("Joel + Noelia 💚");
console.log("while (together) { createMemories(); }");


// UNIQUE LOVE EXPERIENCE
const loveTranslations = [
  "Te amo","I love you","Je t’aime","Ti amo","Ich liebe dich","Eu te amo",
  "愛してる","사랑해","我爱你","Я тебя люблю","Σ’ αγαπώ","Seni seviyorum",
  "Ik hou van jou","Jag älskar dig","Jeg elsker deg","Jeg elsker dig",
  "Te iubesc","Kocham cię","Miluji tě","Milujem ťa","Szeretlek","Volim te",
  "Ljubim te","T’estimo","Maite zaitut","Quérote","Tá grá agam duit",
  "Ik hâld fan dy","Mahal kita","Aku cinta kamu","Saya cintakan awak",
  "ฉันรักคุณ","Tôi yêu bạn","Anh yêu em","Em yêu anh","أحبك","אני אוהב אותך",
  "دوستت دارم","मैं तुमसे प्यार करता हूँ","আমি তোমাকে ভালোবাসি","நான் உன்னை காதலிக்கிறேன்",
  "నేను నిన్ను ప్రేమిస్తున్నాను","ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ","ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു",
  "Nakupenda","Ngiyakuthanda","Ndinokuda","Ek het jou lief","Aroha ahau ki a koe",
  "Ou te alofa ia te oe","Ua aloha wau iā ‘oe","Mi amas vin","Volim te",
  "Te sakam","Обичам те","Я тебе кохаю","Aš tave myliu","Es tevi mīlu","Ma armastan sind",
  "Rakastan sinua","Ég elska þig","Inħobbok","T’estimo","Ti voglio bene",
  "Eu amo você","Amo-te","Aloha wau iā ʻoe","Kuv hlub koj","Wo ai ni",
  "Saranghae","Aishiteru","Te quiero","Te adoro","Mon amour","My love","Amore mio",
  "Meu amor","Mi amor","Mahal","Habibi","Ya habibi","Любовь моя","Meine Liebe",
  "Mijn lief","Min kärlek","Moja miłość","Lásko moje","Dragostea mea","Canım",
  "Sevgilim","Agapi mou","Mo chroí","Cariad","Mio amore","Meu bem","Mi vida",
  "Corazón","Tesoro","Darling","Sweetheart","Forever us","Always you"
];

const cloud = document.getElementById("loveCloud");
if (cloud) {
  loveTranslations.forEach((word,i)=>{
    const span = document.createElement("span");
    span.className = "love-word";
    span.textContent = word;
    span.style.setProperty("--floatDur", `${4 + (i % 5) * .6}s`);
    span.style.setProperty("--floatDelay", `${-(i % 7) * .35}s`);
    cloud.appendChild(span);
  });
}

const unlockBtn = document.getElementById("unlockLetter");
const keyInput = document.getElementById("letterKey");
const letterReveal = document.getElementById("letterReveal");
const letterEnvelope = document.getElementById("letterEnvelope");
const keyError = document.getElementById("keyError");
const vaultCard = document.querySelector(".vault-card");

function unlockLetter(){
  if(!keyInput) return;
  const value = keyInput.value.trim().toUpperCase();
  if(value === "TEAMO16JN"){
    keyError.textContent = "";
    letterReveal.classList.add("open");
    setTimeout(()=>letterEnvelope.classList.add("opened"),250);
    setTimeout(()=>letterReveal.scrollIntoView({behavior:"smooth",block:"start"}),450);
    keyInput.blur();
  } else {
    keyError.textContent = "Esa no es nuestra clave 💚";
    vaultCard.classList.remove("shake");
    void vaultCard.offsetWidth;
    vaultCard.classList.add("shake");
  }
}
if(unlockBtn) unlockBtn.addEventListener("click", unlockLetter);
if(keyInput) keyInput.addEventListener("keydown", e=>{
  if(e.key === "Enter") unlockLetter();
});


// YOUTUBE METADATA CARDS
document.querySelectorAll(".music-card[data-youtube]").forEach(card=>{
  const id = card.dataset.youtube;
  const fallback = card.dataset.fallbackTitle || "Nuestra canción";
  const titleEl = card.querySelector(".youtube-title");
  const channelEl = card.querySelector(".youtube-channel");

  fetch(`https://noembed.com/embed?url=https://www.youtube.com/watch?v=${id}`)
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(meta => {
      if(meta.title) titleEl.textContent = meta.title;
      else titleEl.textContent = fallback;
      if(meta.author_name) channelEl.textContent = meta.author_name;
    })
    .catch(()=>{
      titleEl.textContent = fallback;
      channelEl.textContent = "";
    });
});

// Add gentle parallax only to capable devices.
if(matchMedia("(pointer:fine) and (min-width:769px)").matches){
  const parallaxImages = document.querySelectorAll(
    ".story-photo img,.hands-feature img,.symbol-photo img"
  );
  addEventListener("scroll",()=>{
    const vh = innerHeight;
    parallaxImages.forEach(img=>{
      const box = img.getBoundingClientRect();
      if(box.bottom > 0 && box.top < vh){
        const delta = (box.top + box.height/2 - vh/2) / vh;
        img.style.transform = `scale(1.025) translateY(${delta * -10}px)`;
      }
    });
  },{passive:true});
}
