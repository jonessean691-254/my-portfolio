// --------------------
// Mobile nav toggle
// --------------------
const hamburger = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle("active");
  navLinks.classList.toggle('open');
});

// --------------------
// Smooth scroll
// --------------------
function scrollToSection(id){
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({behavior:'smooth', block:'start'});
}

// --------------------
// Button ripple + glow
// --------------------
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.ripple-btn');
  if (!btn) return;

  const rect = btn.getBoundingClientRect();
  const dot = document.createElement('span');
  dot.className = 'ripple-dot';
  dot.style.left = (e.clientX - rect.left) + 'px';
  dot.style.top = (e.clientY - rect.top) + 'px';
  btn.appendChild(dot);
  setTimeout(() => dot.remove(), 650);

  btn.animate([{boxShadow:'0 6px 18px rgba(255,122,0,0.25)'},{boxShadow:'0 10px 30px rgba(255,122,0,0.35)'}], {duration:300, fill:'forwards'});
});

// --------------------
// Reveal animation
// --------------------
const revealItems = document.querySelectorAll('.section, .card');
function revealOnScroll(){
  const vh = window.innerHeight;
  revealItems.forEach(item=>{
    if (item.getBoundingClientRect().top < vh - 80) item.classList.add('active');
  });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// --------------------
// MODAL PREVIEW SYSTEM
// --------------------
const previewModal = document.getElementById('previewModal');
const previewTitle = document.getElementById('previewTitle');
const previewImageWrap = document.getElementById('previewImageWrap');
const previewImage = document.getElementById('previewImage');
const previewIframeWrap = document.getElementById('previewIframeWrap');
const previewIframe = document.getElementById('previewIframe');
const closePreview = document.querySelector('.close-preview');
const prevSlideBtn = document.getElementById('prevSlide');
const nextSlideBtn = document.getElementById('nextSlide');

let currentSlides = [];
let slideIndex = 0;


// --------------------
// 🔥 REAL WORKING PROJECTS
// --------------------
const PROJECTS = {
  graphicsModal: [
    "images/graphics.png",
    "images/flowers.png"
  ],
  osModal: [
    "images/OS Installation.png"
  ],
  networkModal: [
    "images/Bus topology.png",
    "images/star topology.png"
  ],

  // REAL HTML WORK PREVIEW
  checkboxesModal: [
    { type: "iframe", src: "projects/checkboxes.html" }
  ],
  tablesModal: [
    { type: "iframe", src: "projects/tables.html" }
  ],
  formsModal: [
    { type: "iframe", src: "projects/forms.html" }
  ]
};

// open modal
document.querySelectorAll('[data-project]').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const key = btn.dataset.project;
    openProjectModal(key);
  });
});

function openProjectModal(key){
  if (!PROJECTS[key]) return;

  currentSlides = PROJECTS[key];
  slideIndex = 0;

  previewTitle.innerText = (key.replace(/([A-Z])/g," $1").replace("Modal","")).toUpperCase();

  showProjectSlide();
  previewModal.style.display = "flex";
  previewModal.setAttribute("aria-hidden","false");
}

// show correct slide
function showProjectSlide(){
  const item = currentSlides[slideIndex];

  previewImageWrap.hidden = true;
  previewIframeWrap.hidden = true;
  previewImage.src = "";
  previewIframe.src = "";

  if (typeof item === "string"){
    previewImageWrap.hidden = false;
    previewImage.src = item;
  }
  else if (item.type === "iframe"){
    previewIframeWrap.hidden = false;
    previewIframe.src = item.src;
  }
}

// navigation
prevSlideBtn.addEventListener('click', ()=>{
  slideIndex = (slideIndex - 1 + currentSlides.length) % currentSlides.length;
  showProjectSlide();
});
nextSlideBtn.addEventListener('click', ()=>{
  slideIndex = (slideIndex + 1) % currentSlides.length;
  showProjectSlide();
});

// close modal
function closeModal(){
  previewModal.style.display = "none";
  previewImage.src = "";
  previewIframe.src = "";
}
closePreview.addEventListener('click', closeModal);
previewModal.addEventListener('click', (e)=>{ if(e.target===previewModal) closeModal(); });

const canvas = document.getElementById('contactParticles');
if (canvas){
  const ctx = canvas.getContext('2d');

  function resizeCanvas(){ 
      canvas.width = canvas.offsetWidth; 
      canvas.height = canvas.offsetHeight; 
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const particles = [];
  const count = Math.max(18, Math.floor(window.innerWidth / 60));

  for(let i=0;i<count;i++){
    particles.push({
      x: Math.random()*canvas.width,
      y: Math.random()*canvas.height,
      r: Math.random()*2+0.6,
      dx: (Math.random()-0.5)*0.4,
      dy: (Math.random()-0.5)*0.4
    });
  }

  function render(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particles.forEach(p=>{
      p.x += p.dx;
      p.y += p.dy;
      if(p.x<0||p.x>canvas.width) p.dx *= -1;
      if(p.y<0||p.y>canvas.height) p.dy *= -1;

      ctx.beginPath();
      ctx.fillStyle = 'rgba(255,122,0,0.08)';
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fill();
    });

    for(let i=0;i<particles.length;i++){
      for(let j=i+1;j<particles.length;j++){
        const dx=particles[i].x-particles[j].x;
        const dy=particles[i].y-particles[j].y;
        const dist=Math.sqrt(dx*dx+dy*dy);
        if(dist<140){
          ctx.beginPath();
          ctx.strokeStyle = `rgba(255,122,0,${1-dist/140})`;
          ctx.lineWidth=1;
          ctx.moveTo(particles[i].x,particles[i].y);
          ctx.lineTo(particles[j].x,particles[j].y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(render);
  }
  render();
}


// CURSOR FOLLOW GLOW ON CARDS
document.querySelectorAll('.skill-card, .project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

