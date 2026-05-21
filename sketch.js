const LARGEUR = 800;
const HAUTEUR = 600;

let nemo,
  doris,
  mr_ray,
  gurgle,
  algue1,
  algue2,
  algue3,
  algue4,
  algue5,
  bulles1,
  bulles2 = null;
let tailleBulles1 = 1;
let tailleBulles2 = 1;

let x1 = -250;
let x2 = -100;
let x3 = 900;
let x4 = 950;
let x5 = 250;
let x6 = 10;

let ySM = 0;
let y1 = 350;
let y2 = 200;
let y3 = 50;
let y4 = 450;
let y5 = 500;
let y6 = 400;

function setup() {
  createCanvas(LARGEUR, HAUTEUR);
  nemo = loadImage("nemo.png");
  doris = loadImage("doris.png");
  mr_ray = loadImage("mr_ray.png");
  gurgle = loadImage("gurgle.png");
  algue1 = loadImage("algue1.png");
  algue2 = loadImage("algue2.png");
  algue3 = loadImage("algue3.png");
  algue4 = loadImage("algue4.png");
  algue5 = loadImage("algue5.png");
  bulles1 = loadImage("bulles1.png");
  bulles2 = loadImage("bulles2.png");
}

function draw() {
  background("#4169E1");

  push();
  tint(255, 127);
  image(algue3, -50, 350, 250, 250);
  image(algue1, -55, 460, 300.5, 207.5);
  image(algue2, 300, 450, 306, 204);
  image(algue3, 470, 400, 250, 250);
  image(algue4, 140, 450, 270, 180);
  image(algue5, 500, 470, 332.5, 187.5);
  pop();

  image(nemo, x1, y1, 200, 100);
  image(doris, x2, y2, 200, 113);
  x1 += 2.3;
  if (x1 > LARGEUR) {
    x1 = -200;
  }
  x2 += 2.5;
  if (x2 > LARGEUR) {
    x2 = -200;
  }

  push();
  translate(0, ySM);
  stroke("#b22222");
  strokeWeight(4);
  fill("#ffcc00");
  ellipse(400, 300, 200, 100);
  fill("#bde0fe");
  circle(360, 300, 30);
  circle(400, 300, 30);
  circle(440, 300, 30);

  fill("#b22222");
  triangle(490, 300, 520, 280, 520, 320);

  fill("#ff6600");
  ellipse(530, 300, 15, 30);
  ellipse(530, 300, 30, 15);

  fill("#ff9900");
  rect(400, 250, 40, 20, 5);
  fill("#444");
  rect(405, 230, 10, 20);
  fill("#87CEFA");
  circle(410, 215, 10);
  pop();

  if (keyIsDown(UP_ARROW)) {
    ySM -= 3;
  }
  if (keyIsDown(DOWN_ARROW)) {
    ySM += 3;
  }
  ySM = constrain(ySM, -205, 245);

  image(mr_ray, x3, y3, 170, 170);
  image(gurgle, x4, y4, 198, 111);
  x3 -= 2.1;
  if (x3 < -200) {
    x3 = LARGEUR + 200;
  }
  x4 -= 2.7;
  if (x4 < -198) {
    x4 = LARGEUR + 198;
  }

  push();
  translate(x5, y5);
  scale(tailleBulles1);
  image(bulles1, 0, 0, 244.8, 163.2);
  y5 -= 3;
  tailleBulles1 += 0.005;
  if (y5 < -100 * tailleBulles1) {
    y5 = HAUTEUR + 163.2;
    x5 = random(-50, 700);
    tailleBulles1 = 1;
  }
  pop();

  push();
  translate(x6, y6);
  scale(tailleBulles2);
  image(bulles2, 0, 0, 225, 222.75);
  y6 -= 2.8;
  tailleBulles2 += 0.005;
  if (y6 < -100 * tailleBulles2) {
    y6 = HAUTEUR + 222.75;
    x6 = random(-50, 700);
    tailleBulles2 = 1;
  }
  pop();

  textStyle(BOLD);
  fill("white");
  textSize(20);
  text("Nancy Kouassi", 650, 590);
}
