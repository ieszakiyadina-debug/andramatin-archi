const proyek = [
  {
    id:"eh", nomor:"01", nama:"EH House", luas:390, tahun:2014, lokasi:"Bandung", jenis:"Hunian",
    foto:"https://image-cdn.hypb.st/https%3A/hypebeast.com/image/2018/10/eh-house-andramatin-indonesia-3.jpg?cbr=1&q=90",
    kredit:"Foto: Mario Wibowo / Hypebeast",
    sumber:"https://www.archdaily.com/904721/eh-house-andramatin",
    ringkas:"Vila akhir pekan tiga kamar tidur di kawasan perbukitan Bandung. Bangunan dikelilingi pepohonan pinus, lebih tertutup ke arah jalan, dan terbuka melalui bidang kaca ke arah lereng serta pemandangan kota.",
    penjelasan:"EH House dirancang sebagai vila akhir pekan untuk seorang ibu dan anak-anaknya. Area berkumpul dihubungkan dengan balkon terbuka. Penggunaan atap sirap kayu, interior kayu jati, dan balkon kayu ulin merespons iklim Bandung yang sejuk. Perbedaan level lantai membantu membedakan tingkat privasi; area tidur dan servis berada di lantai bawah, sementara ruang keluarga, makan, area baca mezzanine, dan balkon berada di lantai atas.",
    pendek:"Vila akhir pekan di lereng Bandung dengan balkon terbuka dan fasad kaca."
  },
  {
    id:"vida", nomor:"02", nama:"Vida Bekasi Marketing Office", luas:1563, tahun:2014, lokasi:"Bantargebang", jenis:"Institusional",
    foto:"https://snoopy.archdaily.com/images/archdaily/media/images/5c1a/83ed/08a5/e516/a300/0a3c/slideshow/_WP_9403-Edit-2.jpg?1545241562=&format=webp&height=580&width=640",
    kredit:"Foto: Mario Wibowo / ArchDaily",
    sumber:"https://www.archdaily.com/908049/vida-bekasi-marketing-office-andramatin",
    ringkas:"Galeri pemasaran dan pusat informasi yang menjadi gerbang menuju kawasan pengembangan Vida Bekasi.",
    penjelasan:"Vida Bekasi Marketing Office berfungsi sebagai gerbang dan pusat informasi bagi kawasan Vida Bekasi. Bangunan ditempatkan untuk mengarahkan pengunjung menuju area pengembangan. Jejak bangunan yang dibuat lebih ringkas, ruang terbuka di lantai dasar, dan bidang kaca membantu menghadirkan cahaya matahari, aliran udara, serta pantulan vegetasi. Tampilan putih yang sederhana menjadi karakter visual utamanya.",
    pendek:"Bangunan informasi kawasan dengan tampilan putih, kaca, dan ruang terbuka."
  },
  {
    id:"ih", nomor:"03", nama:"IH Residence", luas:1950, tahun:2015, lokasi:"Bandung", jenis:"Hunian",
    foto:"https://images.adsttc.com/media/images/5e8f/3626/b357/65ca/ec00/0231/large_jpg/_WP_9828-Edit.jpg",
    kredit:"Foto: Mario Wibowo / ArchDaily",
    sumber:"https://www.archdaily.com/937317/ih-residence-andramatin",
    ringkas:"Rumah keluarga di lahan memanjang dan berkontur di Bandung, dengan massa bangunan utama yang terpisah dari batas tapak.",
    penjelasan:"IH Residence menanggapi tapak yang memanjang dan menanjak dari selatan ke utara. Massa utama ditempatkan di tengah tapak dan tidak menempel pada dinding batas, sehingga memungkinkan ventilasi silang. Teras, balkon, kolam, serta fasad kaca membantu mengurangi kesan berat massa bangunan dan membawa lanskap ke dalam ruang. Atap lebar juga merespons curah hujan Bandung dan mengurangi paparan matahari langsung.",
    pendek:"Hunian di tapak berkontur dengan massa memanjang, kolam, dan atap lebar."
  },
  {
    id:"aw", nomor:"04", nama:"AW Residence", luas:812, tahun:2017, lokasi:"Jakarta", jenis:"Hunian",
    foto:"https://www.andramatin.com/wp-content/uploads/2019/03/AW-Residence-01.jpg",
    kredit:"Foto: Mario Wibowo / ANDRAMATIN",
    sumber:"https://www.archdaily.com/910286/aw-residence-andramatin",
    ringkas:"Rumah di persimpangan lingkungan perkotaan, menggunakan bata hitam sebagai kulit bangunan dan penyaring dari kondisi jalan.",
    penjelasan:"AW Residence berada di lingkungan yang ramai dan dikelilingi pepohonan tinggi. Kulit bata berwarna hitam membantu meredam kebisingan jalan, membatasi pandangan dari luar, dan menyaring sinar matahari. Area semi-basement digunakan untuk fungsi servis, sedangkan lantai dasar menampung ruang publik dengan denah terbuka, teras besar, dan kolam. Sirkulasi rumah mengitari pohon baobab hingga menuju kamar tidur dan teras atap hijau.",
    pendek:"Hunian urban dengan kulit bata hitam, teras, kolam, dan sirkulasi mengitari pohon."
  },
  {
    id:"binus", nomor:"05", nama:"Binus School Bekasi", luas:1500, tahun:2018, lokasi:"Bantargebang", jenis:"Pendidikan",
    foto:"https://www.andramatin.com/wp-content/uploads/2019/02/Binus-School-03.jpg",
    kredit:"Foto: dokumentasi proyek ANDRAMATIN",
    sumber:"https://www.archdaily.com/926279/binus-school-bekasi-andramatin",
    ringkas:"Kompleks pendidikan dengan susunan massa melingkar yang mengelilingi lanskap bagian dalam.",
    penjelasan:"Binus School Bekasi memiliki massa luar berbentuk melingkar yang menampung deretan ruang kelas, perpustakaan, ruang kuliah, dan taman atap. Massa persegi di bagian dalam menampung fasilitas publik seperti administrasi, ruang guru, arena olahraga, dan auditorium. Koridor melengkung menghubungkan ruang-ruang dan membuka pandangan ke lanskap tengah. Susunan ini membentuk area dalam yang lebih terlindungi dari suasana kawasan industri di sekitarnya.",
    pendek:"Kompleks sekolah berbentuk melingkar dengan koridor yang menghadap lanskap tengah."
  }
];

const fmt = n => n.toLocaleString("id-ID");
const grid = document.getElementById("project-grid");

grid.innerHTML = proyek.map((p,i)=>`
  <button class="project-card ${i===0?"selected":""}" type="button" data-project="${p.id}">
    <img src="${p.foto}" alt="Dokumentasi ${p.nama}" loading="lazy" onerror="this.style.opacity='.15';this.alt='Foto tidak dapat dimuat. Buka sumber dokumentasi.'">
    <div class="card-info">
      <div class="card-meta"><span>${p.nomor} / ${p.jenis.toUpperCase()}</span><span>${p.tahun}</span></div>
      <h3>${p.nama}</h3>
      <p>${p.pendek}</p>
    </div>
  </button>`).join("");

function tampilkanProyek(id){
  const p=proyek.find(x=>x.id===id); if(!p)return;
  document.querySelectorAll(".project-card").forEach(c=>c.classList.toggle("selected",c.dataset.project===id));
  const img=document.getElementById("detail-image");
  img.src=p.foto; img.alt=`Dokumentasi ${p.nama}`;
  img.onerror=()=>{img.style.opacity=".15";};
  document.getElementById("detail-category").textContent=`PROYEK ${p.nomor} / ${p.jenis.toUpperCase()}`;
  document.getElementById("detail-name").textContent=p.nama;
  document.getElementById("detail-description").textContent=p.penjelasan;
  document.getElementById("detail-facts").innerHTML=`
    <div class="fact"><span>LUAS BANGUNAN</span><strong>${fmt(p.luas)} m²</strong></div>
    <div class="fact"><span>TAHUN</span><strong>${p.tahun}</strong></div>
    <div class="fact"><span>LOKASI</span><strong>${p.lokasi}</strong></div>
    <div class="fact"><span>JENIS BANGUNAN</span><strong>${p.jenis}</strong></div>`;
  document.getElementById("detail-source").href=p.sumber;
  document.getElementById("detail-credit").textContent=p.kredit;
}
grid.addEventListener("click",e=>{
  const card=e.target.closest(".project-card"); if(card)tampilkanProyek(card.dataset.project);
});
tampilkanProyek("eh");

document.getElementById("area-chart").innerHTML=proyek.map(p=>`
  <div class="bar-row"><span class="bar-name">${p.nama}</span><div class="bar-track"><div class="bar-fill" style="width:${p.luas/1950*100}%"></div></div><span class="bar-value">${fmt(p.luas)}</span></div>
`).join("");

const tahun=[2014,2015,2016,2017,2018];
document.getElementById("year-chart").innerHTML=tahun.map(y=>{
  const n=proyek.filter(p=>p.tahun===y).length;
  return `<div class="year-col"><b>${n}</b><i style="height:${Math.max(3,n/2*70)}%"></i><span>${y}</span></div>`;
}).join("");

const stage=document.querySelector(".orbit-stage");
const viewNames={home:["01 / 05","BERANDA"],about:["02 / 05","TENTANG"],projects:["03 / 05","PROYEK"],insights:["04 / 05","DATA & ANALISIS"],contact:["05 / 05","SUMBER & METODE"]};
let current="home";
function bukaTampilan(view){
  if(!viewNames[view])return;
  current=view;
  document.querySelectorAll(".view").forEach(el=>el.classList.toggle("active",el.id===`view-${view}`));
  document.querySelectorAll("[data-view]").forEach(el=>el.classList.toggle("active",el.dataset.view===view));
  document.getElementById("panel-index").textContent=viewNames[view][0];
  document.getElementById("panel-label").textContent=viewNames[view][1];
  stage.classList.toggle("rotating",view!=="home");
  stage.style.setProperty("--spin",`${-Object.keys(viewNames).indexOf(view)*72}deg`);
  if(view==="home")stage.classList.remove("rotating");
}
document.querySelectorAll("[data-view]").forEach(btn=>{
  btn.addEventListener("click",e=>{
    e.preventDefault();
    bukaTampilan(btn.dataset.view);
  });
});
