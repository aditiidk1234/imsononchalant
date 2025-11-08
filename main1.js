function goNext(){
  window.location.href="letter.html";
}

function goSurp() {
  window.location.href="surprise.html";
}

let hearts = [];

function setup() {
  let canvas = createCanvas(windowWidth, windowHeight);
  canvas.position(0, 0);
  canvas.style('z-index', '0');
  canvas.style('position', 'fixed');
  canvas.style('pointer-events', 'none');

  noLoop();
  noStroke();
  generateHearts();
}

function generateHearts() {
  for (let i = 0; i < 100; i++) {
    hearts.push({
      x: random(width),
      y: random(height),
      size: random(4, 9), 
      glow: random(25, 35)
    });
  }
}

function draw() {
  clear();

  for (let h of hearts) {
    for (let g = 2; g > 0; g--) {
      fill(255, 255, 255, h.glow / (g * 2.5));
      drawHeart(h.x, h.y, h.size + g * 2);
    }

    fill(255, 255, 255, 180);
    drawHeart(h.x, h.y, h.size);
  }
}

function drawHeart(x, y, s) {
  beginShape();
  vertex(x, y);
  bezierVertex(x - s / 2, y - s / 2, x - s, y + s / 3, x, y + s);
  bezierVertex(x + s, y + s / 3, x + s / 2, y - s / 2, x, y);
  endShape(CLOSE);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  hearts = [];
  generateHearts();
  redraw();
}
