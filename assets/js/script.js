// ===== REVEAL ANIMATION =====
const reveals = document.querySelectorAll('.section, .card-car, .service-box, .testi');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
});

reveals.forEach(el => observer.observe(el));


// ===== TESTIMONI SYSTEM =====
let data = JSON.parse(localStorage.getItem("testimoni")) || [
  { nama: "Andi", pesan: "Pelayanan cepat" },
  { nama: "Rina", pesan: "Driver ramah" },
  { nama: "Budi", pesan: "Recommended" }
];

function render() {
  const box = document.getElementById("testimoni-list");
  if (!box) return; // safety
  box.innerHTML = "";
  data.forEach(t => {
    box.innerHTML += `
      <div class="testimoni-card">
        "${t.pesan}"<br>
        <b>- ${t.nama}</b>
      </div>
    `;
  });
}

function addTestimoni() {
  const nama = document.getElementById("nama").value;
  const pesan = document.getElementById("pesan").value;

  if (!nama || !pesan) return alert("Lengkapi dulu");

  data.push({ nama, pesan });
  localStorage.setItem("testimoni", JSON.stringify(data));
  render();
}

render();


// ===== PARALLAX HERO =====
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero');
  if (hero) {
    hero.style.backgroundPositionY = window.scrollY * 0.4 + 'px';
  }
});


// ===== FAQ TOGGLE =====
document.querySelectorAll(".faq-item").forEach(item => {
  item.addEventListener("click", () => {
    item.classList.toggle("active");
  });
});
