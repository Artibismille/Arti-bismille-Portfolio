const TO="artibismille7744@gmail.com";
document.getElementById("resume-btn").onclick=async()=>{
const note=document.getElementById("resume-note");
try{const r=await fetch("resume.pdf",{method:"HEAD"});if(!r.ok)throw 0;
const a=document.createElement("a");a.href="resume.pdf";a.download="Arti-Bismille-Resume.pdf";a.click();note.textContent=""}
catch{note.textContent="The resume PDF isn’t available yet. Please email me for a copy."}
};
const menu=document.querySelector(".menu"),links=document.getElementById("links"),form=document.querySelector("form"),status=document.getElementById("status"),button=form.querySelector("button");
menu.onclick=()=>menu.setAttribute("aria-expanded",links.classList.toggle("open"));
links.onclick=()=>{links.classList.remove("open");menu.setAttribute("aria-expanded","false")};
if(TO)button.textContent="Open email draft";
form.onsubmit=async e=>{
e.preventDefault();
const d=new FormData(form),text=d.get("message")+"\n\nFrom: "+d.get("name")+" ("+d.get("email")+")";
if(TO){location.href="mailto:"+TO+"?subject=Portfolio%20enquiry&body="+encodeURIComponent(text);status.textContent="Send the draft from your email app to deliver it.";return}
try{await navigator.clipboard.writeText(text);status.textContent="Message copied, not sent. Direct sending isn’t set up yet."}
catch{status.textContent="Not sent. Direct sending isn’t set up yet, so please copy your message."}
};
const navLinks=[...links.children];
const seen=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)navLinks.forEach(a=>a.hash==="#"+x.target.id?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current"))}),{rootMargin:"-40% 0px -55%"});
document.querySelectorAll("section").forEach(s=>seen.observe(s));
