// ==========================================
// VANILLA JS INTERACTIONS
// Showing off DOM manipulation and observers
// ==========================================

// 1. Custom Cursor Follower
const cursor = document.getElementById('cursor');

document.addEventListener('mousemove', (e) => {
  window.requestAnimationFrame(() => {
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;
  });
});

// 2. Hover states for Vanilla HTML elements
const initHoverStates = () => {
  const interactables = document.querySelectorAll('a, button, .brutal-btn');
  interactables.forEach(el => {
    // avoid duplication
    el.removeEventListener('mouseenter', handleEnter);
    el.removeEventListener('mouseleave', handleLeave);
    el.addEventListener('mouseenter', handleEnter);
    el.addEventListener('mouseleave', handleLeave);
  });
};
const handleEnter = () => cursor.classList.add('hover');
const handleLeave = () => cursor.classList.remove('hover');

initHoverStates();

// 3. Scroll Reveal Animation via IntersectionObserver
const revealElements = document.querySelectorAll('.reveal');
const observerOptions = { root: null, rootMargin: '0px', threshold: 0.15 };

const scrollObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, observerOptions);

revealElements.forEach(el => scrollObserver.observe(el));

// 4. Parallax / Tilt effect on the manifesto image
const imageContainer = document.querySelector('.image-container');
const image = document.getElementById('hero-img');

if (imageContainer && image) {
  imageContainer.addEventListener('mousemove', (e) => {
    const rect = imageContainer.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const posX = (x / rect.width) * 100;
    const posY = (y / rect.height) * 100;
    
    const moveX = 100 - posX;
    const moveY = 100 - posY;
    
    const clampedX = Math.max(30, Math.min(70, moveX));
    const clampedY = Math.max(30, Math.min(70, moveY));

    image.style.objectPosition = `${clampedX}% ${clampedY}%`;
  });

  imageContainer.addEventListener('mouseleave', () => {
    image.style.objectPosition = `50% 50%`;
  });
}

// 5. Magnetic Hover Effect
// Pulls `.magnetic` elements towards the cursor when hovered
window.initMagneticButtons = function() {
  const magnets = document.querySelectorAll('.magnetic');
  
  magnets.forEach((magnet) => {
    magnet.addEventListener('mousemove', (e) => {
      const position = magnet.getBoundingClientRect();
      const x = e.clientX - position.left - position.width / 2;
      const y = e.clientY - position.top - position.height / 2;
      
      // Scale translation down so it doesn't fly out of control
      magnet.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });

    magnet.addEventListener('mouseleave', () => {
      magnet.style.transform = 'translate(0px, 0px)';
    });
  });
};
window.initMagneticButtons();

// 6. Image Trail Effect on Mouse Move
// Spawns collection images when user moves mouse quickly over body/hero
const trailContainer = document.getElementById('image-trail-container');
const trailImages = [
  'https://images.unsplash.com/photo-1549298240-0d8e60513026?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1512413349830-ec6f3ab71e46?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=400'
];

let lastMousePosition = { x: 0, y: 0 };
let distance = 0;
let imageIndex = 0;
const DISTANCE_THRESHOLD = 150; // pixels to move before spawning next image

document.addEventListener('mousemove', (e) => {
  // Only trigger if we aren't hovering over a project card to avoid visual clutter
  if (e.target.closest('.project-card') || e.target.closest('.modal-content')) return;

  const dx = e.clientX - lastMousePosition.x;
  const dy = e.clientY - lastMousePosition.y;
  const currentDistance = Math.sqrt(dx * dx + dy * dy);
  
  distance += currentDistance;
  
  if (distance > DISTANCE_THRESHOLD) {
    distance = 0;
    spawnTrailImage(e.clientX, e.clientY);
  }
  
  lastMousePosition = { x: e.clientX, y: e.clientY };
});

function spawnTrailImage(x, y) {
  if (!trailContainer) return;
  
  const img = document.createElement('img');
  img.src = trailImages[imageIndex];
  img.className = 'trail-img';
  img.style.left = `${x}px`;
  img.style.top = `${y}px`;
  
  // Random slight rotation
  const rotation = (Math.random() - 0.5) * 20;
  
  trailContainer.appendChild(img);
  
  // Trigger animation after append
  requestAnimationFrame(() => {
    img.classList.add('active');
    img.style.transform = `translate(-50%, -50%) scale(1) rotate(${rotation}deg)`;
  });
  
  // Cleanup after transition
  setTimeout(() => {
    img.style.opacity = '0';
    img.style.transform = `translate(-50%, -50%) scale(0.8) rotate(${rotation}deg)`;
    setTimeout(() => {
      if (trailContainer.contains(img)) {
        trailContainer.removeChild(img);
      }
    }, 500);
  }, 800);
  
  imageIndex = (imageIndex + 1) % trailImages.length;
}
