const canvas = document.getElementById("snakeCanvas");
const ctx = canvas.getContext("2d");
const parent = document.querySelector(".intro-section");

const img = new Image();

let SEGMENT_SIZE;
let SEGMENT_COUNT;
let segments = [];
let flattening = false;
const bottomOffset = 50; // overlap amount
const extraLength = 600 * (parent.clientWidth / 1300); // how far past right border before flattening

// resize canvas & setup snake
function resizeCanvas() {
  canvas.width = parent.clientWidth;
  canvas.height = parent.clientHeight;

  SEGMENT_SIZE = canvas.height / 2.6; // fat segments
  SEGMENT_COUNT = Math.ceil(canvas.width / (SEGMENT_SIZE * 0.8)) + 20; // enough to fill + extra

  segments = Array.from({ length: SEGMENT_COUNT }, (_, i) => ({
    x: -i * (SEGMENT_SIZE * 0.8),
    y: canvas.height - SEGMENT_SIZE - bottomOffset - 300
  }));
}


resizeCanvas();

// animate snake
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const t = Date.now() / 180;

  if (!flattening) {
    // move head
    segments[0].x += SEGMENT_SIZE / 10; 
    segments[0].y = canvas.height - SEGMENT_SIZE - bottomOffset + Math.sin(t) * (SEGMENT_SIZE * 0.2) - 100;

    // trigger flattening if head goes past right border + extra length
    if (segments[0].x + SEGMENT_SIZE >= canvas.width + extraLength) {
      flattening = true;
    }
  }

  // follow-the-leader or flatten
  for (let i = segments.length - 1; i > 0; i--) {
    if (!flattening) {
      segments[i].x += (segments[i - 1].x - segments[i].x) * 0.25;
      segments[i].y += (segments[i - 1].y - segments[i].y) * 0.25;
    } else {
      const targetY = canvas.height - SEGMENT_SIZE - bottomOffset - 120;
      segments[i].y += (targetY - segments[i].y) * 0.2;
    }
  }

  // flatten head
  if (flattening) {
    const targetY = canvas.height - SEGMENT_SIZE - bottomOffset;
    segments[0].y += (targetY - segments[0].y) * 0.2;
  }

  // draw snake
  for (const s of segments) {
    ctx.drawImage(img, s.x, s.y, SEGMENT_SIZE, SEGMENT_SIZE * 1.5);
  }

  requestAnimationFrame(animate);
}

img.onload = animate;
img.src = "./assets/bin4.svg";
