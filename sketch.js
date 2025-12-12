let X = 30;
let Y = 10;
let ellipseSize = 30;

function setup() {
  createCanvas(1500, 800);
  colorMode(HSB);
  
}

function draw() {
  background(220);

  let time = frameCount * 0.05;
  for (let y = 10; y < 1000; y += Y) {
    let hue = 180 + 180 * sin(map(y, 10, 1000, 0, TWO_PI) + time);
    fill(hue, 100, 100);
    for (let x = 30; x < 1800; x += X) {
      let offsetY = sin(time + x * 0.01 + y * 0.005) * 10;
      ellipse(x, y + offsetY, ellipseSize);
    }
  }
}