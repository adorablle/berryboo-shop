/* Berryboo — formulir komplain: validasi, pratinjau foto, lalu buka WhatsApp dengan pesan terisi */
(function(){
  const form=document.getElementById("complaint-form");if(!form)return;
  const input=document.getElementById("complaint-photos"),box=document.getElementById("photo-previews"),err=document.getElementById("complaint-error");
  const WA="6281230894442",MAX=3,MAX_MB=8;
  let urls=[];
  const showErr=m=>{err.textContent=m;err.hidden=!m;};
  const dateInput=form.elements.date;if(dateInput)dateInput.max=new Date().toISOString().slice(0,10);
  input.addEventListener("change",()=>{
    urls.forEach(u=>URL.revokeObjectURL(u));urls=[];box.innerHTML="";showErr("");
    let files=[...input.files];
    if(files.length>MAX){showErr("Maksimal "+MAX+" foto. Hanya "+MAX+" foto pertama yang ditampilkan.");files=files.slice(0,MAX);}
    const big=files.find(f=>f.size>MAX_MB*1024*1024);
    if(big){showErr("Ukuran foto maksimal "+MAX_MB+" MB per file.");input.value="";return;}
    files.forEach(f=>{const u=URL.createObjectURL(f);urls.push(u);const fig=document.createElement("figure");const im=document.createElement("img");im.src=u;im.alt="Pratinjau "+f.name;const cap=document.createElement("figcaption");cap.textContent=f.name;fig.append(im,cap);box.appendChild(fig);});
  });
  form.addEventListener("submit",e=>{
    e.preventDefault();showErr("");
    const f=form.elements,v=n=>(f[n].value||"").trim();
    if(!v("name")||!v("phone")||!f.type.value||!v("date")||!v("detail")){showErr("Mohon lengkapi nama, nomor WhatsApp, jenis komplain, tanggal terima, dan penjelasan masalahnya.");return;}
    if(v("phone").replace(/\D/g,"").length<9){showErr("Nomor WhatsApp tampaknya belum lengkap.");return;}
    const n=input.files.length;
    const lines=["Halo Berryboo, saya ingin menyampaikan komplain.","",
      "Nama: "+v("name"),"No. WhatsApp: "+v("phone"),
      "No. pesanan: "+(v("orderNo")||"-"),
      "Jenis komplain: "+f.type.value,
      "Tanggal diterima: "+v("date"),
      "","Masalah:",v("detail"),"",
      n?("Saya akan melampirkan "+Math.min(n,MAX)+" foto bukti di chat ini."):"Saya belum melampirkan foto bukti.",
      "Mohon bantuannya. Terima kasih."];
    window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(lines.join("\n")),"_blank","noopener");
    if(typeof showToast==="function")showToast("WhatsApp dibuka. Lampirkan foto lalu tekan Kirim ♡");
  });
})();
