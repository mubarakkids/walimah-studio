const invitationKey="walimah-invitations";
const selectedKey="walimah-selected";
const visitorsKey="walimah-visitors";
const guestbookKey="walimah-rsvp-default";

function get(key,fallback){try{return JSON.parse(localStorage.getItem(key)||JSON.stringify(fallback));}catch{return fallback}}
const invitations=get(invitationKey,[]);
const selectedId=localStorage.getItem(selectedKey);

const rows=document.getElementById("invitationRows");
rows.textContent="";
if(!invitations.length){
  rows.innerHTML='<p>Belum ada undangan. <a href="./">Buat undangan pertama</a>.</p>';
}else{
  invitations.forEach((item,index)=>{
    const row=document.createElement("div");
    row.className="invitation-row";
    const active=item.active!==false;
    row.innerHTML='<div><strong></strong><br><small></small></div><button class="toggle '+(active?"":"off")+'"></button><button class="button secondary open-editor">Edit</button>';
    row.querySelector("strong").textContent=item.title||item.bride+" & "+item.groom;
    row.querySelector("small").textContent=active?"Aktif":"Tidak aktif";
    const toggle=row.querySelector(".toggle");
    toggle.textContent=active?"Nonaktifkan":"Aktifkan";
    toggle.addEventListener("click",()=>{
      item.active=!active;
      invitations[index]=item;
      localStorage.setItem(invitationKey,JSON.stringify(invitations));
      location.reload();
    });
    row.querySelector(".open-editor").addEventListener("click",()=>{
      localStorage.setItem(selectedKey,item.id);
      location.href="./";
    });
    rows.append(row);
  });
}

const templateGrid=document.getElementById("templateGrid");
[
  ["sage","Sage Garden"],["blush","Blush Rose"],["navy","Midnight Gold"]
].forEach(([theme,name])=>{
  const button=document.createElement("button");
  button.type="button";
  button.className="template-card";
  button.innerHTML='<span class="template-preview '+theme+'"></span><strong>'+name+'</strong>';
  button.addEventListener("click",()=>location.href="./");
  templateGrid.append(button);
});

document.getElementById("activeCount").textContent=invitations.filter(x=>x.active!==false).length;
document.getElementById("visitorCount").textContent=get(visitorsKey,[]).length;
const rsvp=Object.keys(localStorage).filter(k=>k.startsWith("walimah-rsvp")).flatMap(k=>get(k,[]));
document.getElementById("attendingCount").textContent=rsvp.filter(x=>x.attendance==="hadir").length;
document.getElementById("guestbookCount").textContent=rsvp.filter(x=>x.message).length;
