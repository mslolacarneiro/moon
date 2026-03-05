let phaseDay = 0;
const MOON_SIZE = 400;
const CYCLE_LENGTH = 30;

let moonShadow;

function setup() {
  createCanvas(800, 800);
  pixelDensity(1);
  textAlign(CENTER, CENTER);
  textSize(20);

  moonShadow = createGraphics(width, height);
}

function draw() {
  background(0);

  phaseDay += 0.05;
  if (phaseDay > CYCLE_LENGTH) phaseDay = 0;

  const centerX = width / 2;
  const centerY = height / 2 - 40;
  const phaseValue = phaseDay / CYCLE_LENGTH;

  moonShadow.clear();
  drawMoon(moonShadow, centerX, centerY, MOON_SIZE, phaseValue);
  image(moonShadow, 0, 0);

  drawPhaseText();
}

function drawMoon(pg, cx, cy, size, phaseValue) {
  const radius = size / 2;

  pg.loadPixels();

  const phaseAngle = phaseValue * TWO_PI;
  const lightDir = createVector(
    sin(phaseAngle),
    0,
    -cos(phaseAngle)
  ).normalize();

  for (let x = -radius; x < radius; x++) {
    for (let y = -radius; y < radius; y++) {

      const distSq = x * x + y * y;

      if (distSq <= radius * radius) {

        const z = sqrt(radius * radius - distSq);
        const normal = createVector(x, y, z).normalize();

        let brightness = normal.dot(lightDir);
        brightness = constrain(brightness, 0, 1);

        const noiseVal = noise((x + radius) * 0.02, (y + radius) * 0.02);
        const surfaceVariation = map(noiseVal, 0, 1, 0.6, 1);

        brightness *= surfaceVariation;

        const colorValue = brightness * 255;

        const px = floor(cx + x);
        const py = floor(cy + y);
        const index = (px + py * pg.width) * 4;

        pg.pixels[index]     = colorValue;
        pg.pixels[index + 1] = colorValue;
        pg.pixels[index + 2] = colorValue;
        pg.pixels[index + 3] = 255;
      }
    }
  }

  pg.updatePixels();
}

function drawPhaseText() {
  fill(255);
  noStroke();
  text(`Day: ${nf(phaseDay, 1, 1)}`, width / 2, height - 60);
  text(getPhaseName(phaseDay), width / 2, height - 30);
}

function getPhaseName(day) {
  if (day < 1) return "New Moon";
  if (day < 7.5) return "Waxing Crescent";
  if (day < 8.5) return "First Quarter";
  if (day < 15) return "Waxing Gibbous";
  if (day < 16) return "Full Moon";
  if (day < 22.5) return "Waning Gibbous";
  if (day < 23.5) return "Last Quarter";
  if (day < 29.5) return "Waning Crescent";
  return "Almost New Moon";
}