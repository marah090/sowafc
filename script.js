// ====== EDIT YOUR CLUB DETAILS HERE ======
const CLUB = {
  manager: "Club Manager",   // put the manager's real name
  coach: "Head Coach",       // put the coach's real name
  teams: [
    { id: "u10", name: "Under 10", ages: "Players up to 10 years", coach: "To be added", days: "Friday&Saturday, 4:00 PM", squad: "To be added", about: "Our youngest players learn ball control, passing and the joy of the game.", photo: "/under1211.jpeg" },
    { id: "u12", name: "Under 12", ages: "Players up to 12 years", coach: "To be added", days: "Friday&Saturday, 4:00 PM", squad: "To be added", about: "Players build teamwork and match skills. Seen here at Carlton Stadium on match day.", photo: "/u12-2.jpg" },
    { id: "u15", name: "Under 15", ages: "Players up to 15 years", coach: "To be added", days: "Friday&Saturday, 4:00 PM", squad: "To be added", about: "Tactics, fitness and competitive matches in community tournaments.", photo: "/under15.jpeg" },
    { id: "u17", name: "Under 17", ages: "Players up to 17 years", coach: "To be added", days: "Friday&Saturday, 4:00 PM", squad: "To be added", about: "Our senior youth side, preparing players for the next level.", photo: "/team-2.jpg" }
  ],
  gallery: [
    ["/team-1.jpg","Team "],
    ["/team-2.jpg","Team "],
    ["/teamtal.jpeg","Team Talk"],
    ["/team-1.jpg", "Sowa FC players arm in arm before a match"],
    ["/team-2.jpg", "Sowa FC squad with staff at the inter-area community sport day"],
    ["/u12-1.jpg", "Under 12 team and coaches at Carlton Stadium"],
    ["/u12-2.jpg", "Under 12 match day at Carlton Stadium"],
    ["/manager.jpg", "Sowa FC manager with a trophy"],
    ["/coach.jpg", "Sowa FC coach with a whistle"]

  ]
};
// =========================================

const $ = s => document.querySelector(s);
$("#mName").textContent = CLUB.manager;
$("#cName").textContent = CLUB.coach;

// Team tabs
const tabs = $("#tabs"), panel = $("#panel");
CLUB.teams.forEach((t, i) => {
  const b = document.createElement("button");
  b.textContent = t.name; b.role = "tab"; b.id = "tab-" + t.id;
  b.onclick = () => show(i);
  tabs.append(b);
});
function show(i) {
  const t = CLUB.teams[i];
  [...tabs.children].forEach((b, j) => b.setAttribute("aria-selected", j === i));
  panel.className = "panel" + (t.photo ? "" : " no-photo");
  panel.innerHTML = `<div><h3>${t.name}</h3><p>${t.about}</p>
    <ul class="facts"><li><span>Age</span><b>${t.ages}</b></li><li><span>Coach</span><b>${t.coach}</b></li>
    <li><span>Training</span><b>${t.days}</b></li><li><span>Squad size</span><b>${t.squad}</b></li></ul></div>
    ${t.photo ? `<img src="${t.photo}" alt="${t.name} team photo">` : ""}`;
}
show(0);

// Gallery + lightbox
const grid = $("#grid"), lb = $("#lb"), lbImg = lb.querySelector("img");
CLUB.gallery.forEach(([src, alt]) => {
  const b = document.createElement("button");
  b.innerHTML = `<img src="${src}" alt="${alt}" loading="lazy">`;
  b.onclick = () => { lbImg.src = src; lbImg.alt = alt; lb.hidden = false; };
  grid.append(b);
});
lb.onclick = () => lb.hidden = true;
addEventListener("keydown", e => { if (e.key === "Escape") lb.hidden = true; });

// Mobile menu
const mb = document.querySelector(".menu-btn"), links = $("#links");
mb.onclick = () => mb.setAttribute("aria-expanded", links.classList.toggle("open"));
links.onclick = () => { links.classList.remove("open"); mb.setAttribute("aria-expanded", false); };

// Join form (opens WhatsApp; set your club number, digits only with country code)
const CLUB_WHATSAPP = "23234692027";
$("#form").onsubmit = e => {
  e.preventDefault();
  const f = new FormData(e.target), msg = $("#msg");
  if (!f.get("player").trim() || !f.get("age") || !f.get("phone").trim()) {
    msg.textContent = "Please fill in the player name, age group and phone number."; return;
  }
  const text = `Hello Sowa FC, I would like a trial for ${f.get("player")} (${f.get("age")}). Phone: ${f.get("phone")}`;
  if (CLUB_WHATSAPP) window.open(`https://wa.me/${CLUB_WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank");
  msg.textContent = "Thank you. Your request is ready and the club will contact you.";
  e.target.reset();
};
