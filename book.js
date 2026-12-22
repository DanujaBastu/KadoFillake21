// Isi src dengan lokasi foto saat fotonya sudah tersedia.
const memories = [
  { label: "Tahun pertama", src: "foto/kenangan-1.jpeg", alt: "Kenangan ulang tahun pertama kita" },
  { label: "Tahun kedua", src: "foto/kenangan-2.jpeg", alt: "Kenangan ulang tahun kedua kita" },
  { label: "Tahun ketiga", src: "foto/kenangan-3.jpeg", alt: "Kenangan ulang tahun ketiga kita" }
];
// Taruh foto di folder foto/ dengan nama di bawah. Labelnya boleh kamu ganti.
const photosByChapter = {
  ucapan: [
    { label: "Hari kamu", src: "foto/ucapan-1.jpeg", alt: "Foto pertama untuk ucapan ulang tahunmu" },
    { label: "Favoritku", src: "foto/ucapan-2.jpeg", alt: "Foto kedua untuk ucapan ulang tahunmu" },
    { label: "Kita berdua", src: "foto/ucapan-3.jpeg", alt: "Foto ketiga untuk ucapan ulang tahunmu" }
  ],
  kenangan: memories,
  harapan: [
    { label: "Aku dan kamu", src: "foto/harapan-1.jpeg", alt: "Foto kenangan kita berdua" },
    { label: "Hal-hal kecil", src: "foto/harapan-2.jpeg", alt: "Momen kecil kita bersama" },
    { label: "Sama kamu", src: "foto/harapan-3.jpeg", alt: "Salah satu kenangan favorit kita" }
  ],
  kado: [
    { label: "Senyummu", src: "foto/kado-1.jpeg", alt: "Foto kenangan untuk ulang tahunmu" },
    { label: "Hari spesialmu", src: "foto/kado-2.jpeg", alt: "Momen kita di hari istimewa" },
    { label: "Untukmu", src: "foto/kado-3.jpeg", alt: "Kenangan untuk hadiah ulang tahunmu" }
  ]
};
const chapters = [
  {id:"sampul", name:"Sampul"},
  {id:"ucapan", name:"Ucapan", title:"Selamat ulang tahun, <em>sayang.</em>", caption:"Untuk orang favoritku", paragraphs:[
    "Hari ini aku mau kamu tahu satu hal sederhana. Aku senang banget kamu lahir, dan aku senang bisa kenal kamu sedekat ini.",
    "Semoga di umur barumu ada banyak alasan buat ketawa, waktu buat istirahat, dan keberanian buat nyoba hal yang dari dulu kamu pengin. Love U More than infinity.  "]},
  {id:"kenangan", name:"Kenangan", title:"Ultah Bareng kita yang Ke<em>3</em>", paragraphs:[
    "Ini ulang tahun ketiga yang kita rayain bareng. Dari semua hal yang berubah sejak tahun pertama, aku masih sama senengnya tiap bisa bilang “selamat ulang tahun” ke kamu.",
    "Kalau lihat foto-foto ini, kamu paling inget apa, sayang? Nanti kita lihat bareng ya. Kamu cerita versi kamu, aku cerita versi aku."]},
  {id:"harapan", name:"Harapan", title:"Untuk ulang tahun <em>berikutnya.</em>", caption:"Pelan-pelan, sama kamu", paragraphs:[
    "Aku pengin kita makin sabar dengerin cerita satu sama lain. Makin gampang bilang kangen, makin sabar kalau lagi capek, dan makin sering ketawa sampai lupa tadi ngetawain apa.",
    "Semoga tahun depan, waktu kamu nambah umur lagi, aku masih kebagian tugas yang ini. Nyiapin kejutan kecil, terus deg-degan nunggu kamu buka."]},
  {id:"kado", name:"Kado", title:"Oh iya, <em>sayang…</em>", paragraphs:[
    "Makasih yaa buat kado ulang tahunnya yang kecepetan dua hari itu. Jujur, aku penasaran banget wkwk.",
    "Terus soal kado kamu… aku minta maaf banget yaa. Nanti pas kita ketemu aja aku kasih kadonya, ya?"]}
];
const surprise = {
  title: "Hehe, <em>bercanda sayang.</em>",
  paragraphs: [
    "Kamu ngasih kado dua hari lebih awal, masa aku nyuruh kamu nunggu sampai kita ketemu sih? Wkwk.",
    "Kadonya udah aku siapin sayangg. kayaknya belum sampe sii, sabar yaa"
  ]
};
const byId = id => document.getElementById(id);
const cover = byId("cover"), reader = byId("reader"), nav = byId("page-nav");
const art = byId("art-leaf"), pageText = byId("text-leaf");
const spread = reader.querySelector(".spread");
const sheet = spread.querySelector(".sheet");
const floralArt = '<canvas width="640" height="540" aria-hidden="true"></canvas>';
let page = -1, giftStatus = "", openingTimer;
let giftRevealed = false;
const lowMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const music = byId("music");
const soundButton = byId("sound");
let musicPausedByReader = false;
music.volume = 0.4;

function syncMusicButton() {
  const playing = !music.paused && !music.error;
  soundButton.setAttribute("aria-pressed", String(playing));
  soundButton.querySelector("span").textContent = music.error ? "Musik tidak tersedia" : playing ? "Jeda musik" : "Putar musik";
  byId("sound-lines").setAttribute("d", playing ? "M16 8q4 4 0 8m3-11q7 7 0 14" : "m17 10 4 4m0-4-4 4");
}
for (const event of ["play", "pause", "error"]) music.addEventListener(event, syncMusicButton);
syncMusicButton();
soundButton.addEventListener("click", () => {
  musicPausedByReader = !music.paused;
  if (music.paused) music.play().catch(syncMusicButton);
  else music.pause();
});
function playBookMusic() {
  if (music.paused && !musicPausedByReader) music.play().catch(syncMusicButton);
}
function go(index) {
  if (index < 0 || index >= chapters.length) return;
  if (index > 0) playBookMusic();
  location.hash = chapters[index].id;
}
function openBook() {
  if (openingTimer) return;
  playBookMusic();
  cover.classList.add("opening");
  openingTimer=setTimeout(()=>{openingTimer=undefined;go(1)},lowMotion.matches?0:330);
}
byId("cover-open").onclick=openBook;
byId("open").onclick=openBook;
function turnPage(forward) {
  if (chapters[page].id === "kado" && forward !== giftRevealed) {
    location.hash = forward ? "kejutan" : "kado";
    return;
  }
  go(forward ? (page + 1) % chapters.length : page - 1);
}
spread.addEventListener("click", event => {
  if (event.target.closest("button, a") || window.getSelection()?.toString()) return;
  const bounds = spread.getBoundingClientRect();
  turnPage(event.clientX >= bounds.left + bounds.width / 2);
});
chapters.forEach((chapter,index)=>{
  const item=document.createElement("button");
  item.type="button";item.title=chapter.name;item.setAttribute("aria-label","Buka "+chapter.name);
  item.onclick=()=>go(index);nav.append(item);
});
function renderCollage(photos) {
  const stack=document.createElement("div");stack.className="photo-stack";
  photos.forEach((photo,index)=>{
    const card=document.createElement("div");card.className="polaroid";
    const placeholder=document.createElement("div");placeholder.className="photo-space";
    placeholder.setAttribute("aria-hidden","true");placeholder.textContent=["♡","✿","♡"][index];
    if (photo.src) {
      const img=new Image();img.alt=photo.alt;
      card.append(placeholder);
      img.onload=()=>placeholder.replaceWith(img);
      img.src=photo.src;
    } else card.append(placeholder);
    const caption=document.createElement("span");caption.className="photo-label";caption.textContent=photo.label;
    card.append(caption);stack.append(card);
  });
  art.append(stack);
}
function renderGiftChoices() {
  const options=document.createElement("div");options.className="gift-choice";
  const reply=document.createElement("p");reply.className="reply";reply.setAttribute("aria-live","polite");
  function choose(value) {
    giftStatus=value;
    for (const btn of options.children) btn.setAttribute("aria-pressed",String(btn.value===value));
    reply.textContent=value==="waiting"?"Aku menang balapan sama kurir wkwk. Sambil nunggu, peluk jauhnya dulu ya. Kalau paketnya datang, balik ke page ini, sayang.":value==="arrived"?"Sekarang boleh buka bungkusnya! Nanti kirimin aku foto kamu sama kadonya, ya. Aku mau simpan buat kenangan ulang tahun ketiga kita.":"";
  }
  for(const [value,label] of [["waiting","Belum sampai"],["arrived","Udah sampai!"]]) {
    const btn=document.createElement("button");btn.value=value;btn.textContent=label;
    btn.onclick=()=>choose(value);options.append(btn);
  }
  pageText.append(options,reply);choose(giftStatus);
}
function slidePages(from, to, forward) {
  spread.querySelector(".outgoing")?.remove();
  for (const animation of sheet.getAnimations()) animation.cancel();
  if (lowMotion.matches || to === 0) return;

  const direction = forward ? -1 : 1;
  const timing = { duration: 440, easing: "cubic-bezier(.22,.7,.2,1)" };
  if (from > 0) {
    const outgoing = sheet.cloneNode(true);
    outgoing.classList.add("outgoing");
    outgoing.inert = true;
    outgoing.querySelectorAll("[id]").forEach(element => element.removeAttribute("id"));
    spread.prepend(outgoing);
    const exit = outgoing.animate([
      { transform: "translateX(0)", opacity: 1 },
      { transform: `translateX(${direction * 30}%)`, opacity: 0.5 }
    ], timing);
    exit.onfinish = () => outgoing.remove();
  }
  sheet.animate([
    { transform: `translateX(${-direction * 100}%)`, boxShadow: "0 0 30px #49213055" },
    { transform: "translateX(0)", boxShadow: "0 0 0 transparent" }
  ], timing);
}
function render() {
  const reveal = location.hash === "#kejutan";
  const chapterId = reveal ? "kado" : location.hash.slice(1);
  const index = Math.max(0, chapters.findIndex(chapter => chapter.id === chapterId));
  if (index === page && reveal === giftRevealed) return;
  const initial = page === -1;
  if (!initial) slidePages(page, index, index === page ? reveal : index > page);
  page = index;
  giftRevealed = reveal;
  clearTimeout(openingTimer);openingTimer=undefined;
  cover.classList.remove("opening");
  const chapter=chapters[index];cover.hidden=index!==0;reader.hidden=index===0;
  Array.from(nav.children).forEach((btn,i)=>{if(i===index)btn.setAttribute("aria-current","page");else btn.removeAttribute("aria-current")});
  byId("counter").innerHTML=chapter.name+" <i></i> 0"+index+" / 04";
  document.title=chapter.name+" · Buku Kita";
  if(index>0) {
    if (initial) playBookMusic();
    art.replaceChildren();
    if(photosByChapter[chapter.id]) renderCollage(photosByChapter[chapter.id]);
    else {
      art.innerHTML=floralArt+'<div class="art-caption">'+chapter.caption+'</div>';
      drawBouquet(art.querySelector("canvas"),"paper");
    }
    const message = giftRevealed ? surprise : chapter;
    pageText.innerHTML = `
      <div class="chapter-id">HALAMAN 0${index} · ${chapter.name.toUpperCase()}</div>
      <h2 tabindex="-1">${message.title}</h2>
      ${message.paragraphs.map(text => `<p>${text}</p>`).join("")}`;
    if (giftRevealed) renderGiftChoices();
    byId("turn-hint").textContent = giftRevealed
      ? "Ketuk kiri untuk kembali, kanan untuk menutup buku"
      : "Ketuk kiri untuk kembali, kanan untuk lanjut";
  }
  if(!initial) {
    window.scrollTo(0,0);
    (index===0?byId("cover-open"):pageText.querySelector("h2")).focus({preventScroll:true});
  }
}
window.addEventListener("hashchange",render);
window.addEventListener("keydown",event=>{
  if(event.altKey||event.ctrlKey||event.metaKey)return;
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  if (page === 0) {
    if (event.key === "ArrowRight") openBook();
  } else turnPage(event.key === "ArrowRight");
});
render();
