// Update names, team information, photos and WhatsApp contact in this file.
const CLUB = {
  manager: "Club Manager",
  coach: "Head Coach",
  whatsapp: "23234692027", // Sierra Leone country code + number, digits only
  teams: [
    {id:"u10",name:"Under 10",age:"Players up to 10 years",coach:"To be added",training:"Saturday, 4:00 PM",squad:"To be added",about:"Our youngest players build their football foundations through ball control, passing, movement and fun.",photo:"under1211.jpeg"},
    {id:"u12",name:"Under 12",age:"Players up to 12 years",coach:"To be added",training:"Saturday, 4:00 PM",squad:"To be added",about:"Players develop teamwork, confidence and match skills while learning to play for one another.",photo:"u12-2.jpg"},
    {id:"u15",name:"Under 15",age:"Players up to 15 years",coach:"To be added",training:"Saturday, 4:00 PM",squad:"To be added",about:"A stage for developing technique, tactical understanding and competitive match experience.",photo:"under15.jpeg"},
    {id:"u17",name:"Under 17",age:"Players up to 17 years",coach:"To be added",training:"Saturday, 4:00 PM",squad:"To be added",about:"Our senior youth group focuses on performance, discipline and preparing players for their next step.",photo:"team-2.jpg"}
  ],
  gallery: [
    ["team-1.jpg","Sowa FC players together before a match"],
    ["team-2.jpg","Sowa FC team photo"],
    ["teamtal.jpeg","Sowa FC players during a team talk"],
    ["u12-1.jpg","Under 12 team and coaches"],
    ["u12-2.jpg","Under 12 match day"],
    ["manager.jpg","Sowa FC manager"],
    ["coach.jpg","Sowa FC coach"]
  ]
};

const $ = selector => document.querySelector(selector);
$("#mName").textContent = CLUB.manager;
$("#cName").textContent = CLUB.coach;
$("#year").textContent = new Date().getFullYear();

// Age-group tabs
const tabs = $("#tabs");
const panel = $("#panel");
CLUB.teams.forEach((team,index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = team.name;
  button.id = `tab-${team.id}`;
  button.setAttribute("role","tab");
  button.setAttribute("aria-controls","panel");
  button.setAttribute("aria-selected",String(index===0));
  button.tabIndex = index===0 ? 0 : -1;
  button.addEventListener("click",()=>showTeam(index));
  button.addEventListener("keydown",event=>{
    if(event.key==="ArrowRight" || event.key==="ArrowLeft"){
      event.preventDefault();
      const next=(index+(event.key==="ArrowRight"?1:-1)+CLUB.teams.length)%CLUB.teams.length;
      tabs.children[next].focus();
      showTeam(next);
    }
  });
  tabs.append(button);
});

function showTeam(index){
  const team=CLUB.teams[index];
  [...tabs.children].forEach((button,i)=>{
    button.setAttribute("aria-selected",String(i===index));
    button.tabIndex=i===index?0:-1;
  });
  panel.innerHTML="";
  const copy=document.createElement("div");
  copy.className="team-copy";
  const kicker=document.createElement("p");
  kicker.className="team-kicker";
  kicker.textContent="SOWA FC • YOUTH DEVELOPMENT";
  const title=document.createElement("h3");
  title.textContent=team.name;
  const about=document.createElement("p");
  about.textContent=team.about;
  const facts=document.createElement("div");
  facts.className="facts";
  [["AGE GROUP",team.age],["COACH",team.coach],["TRAINING",team.training],["SQUAD SIZE",team.squad]].forEach(([label,value])=>{
    const item=document.createElement("div");
    const span=document.createElement("span");
    span.textContent=label;
    const strong=document.createElement("b");
    strong.textContent=value;
    item.append(span,strong);
    facts.append(item);
  });
  copy.append(kicker,title,about,facts);
  panel.append(copy);
  if(team.photo){
    const photo=document.createElement("img");
    photo.src=team.photo;
    photo.alt=`${team.name} team`;
    photo.onerror=()=>{photo.replaceWith(makePlaceholder());};
    panel.append(photo);
  }else panel.append(makePlaceholder());
}
function makePlaceholder(){
  const placeholder=document.createElement("div");
  placeholder.className="team-placeholder";
  placeholder.textContent="SFC";
  placeholder.setAttribute("aria-label","Sowa FC");
  return placeholder;
}
showTeam(0);

// Gallery and accessible lightbox
const grid=$("#grid"), lightbox=$("#lb"), lightboxImage=lightbox.querySelector("img");
CLUB.gallery.forEach(([src,alt])=>{
  const button=document.createElement("button");
  button.type="button";
  button.setAttribute("aria-label",`Enlarge: ${alt}`);
  const img=document.createElement("img");
  img.src=src; img.alt=alt; img.loading="lazy";
  img.onerror=()=>button.remove();
  button.append(img);
  button.addEventListener("click",()=>{
    lightboxImage.src=src;
    lightboxImage.alt=alt;
    lightbox.hidden=false;
    $("body");
    lightbox.querySelector("button").focus();
  });
  grid.append(button);
});
function closeLightbox(){lightbox.hidden=true;lightboxImage.src="";}
lightbox.addEventListener("click",event=>{if(event.target===lightbox || event.target.closest(".lightbox-close"))closeLightbox();});
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&!lightbox.hidden)closeLightbox();});

// Responsive navigation
const menuButton=$(".menu-btn"), nav=$("#main-nav");
menuButton.addEventListener("click",()=>{
  const isOpen=nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded",String(isOpen));
  menuButton.setAttribute("aria-label",isOpen?"Close navigation":"Open navigation");
});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded","false");
  menuButton.setAttribute("aria-label","Open navigation");
}));

// Trial enquiry: opens a pre-filled WhatsApp message.
$("#form").addEventListener("submit",event=>{
  event.preventDefault();
  const form=event.currentTarget;
  if(!form.reportValidity())return;
  const data=new FormData(form);
  const message=`Hello Sowa FC, I would like to enquire about a trial for ${data.get("player")} (${data.get("age")}). Parent/guardian phone: ${data.get("phone")}.`;
  const status=$("#msg");
  if(!CLUB.whatsapp){
    status.textContent="Please contact the club directly to submit your enquiry.";
    return;
  }
  const url=`https://wa.me/${CLUB.whatsapp}?text=${encodeURIComponent(message)}`;
  const opened=window.open(url,"_blank","noopener,noreferrer");
  status.textContent=opened?"Your WhatsApp enquiry is ready. Please press Send in WhatsApp.":"Allow pop-ups to open WhatsApp, or contact the club directly.";
  if(opened)form.reset();
});
