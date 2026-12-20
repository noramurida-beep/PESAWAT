
let posisiX = 0;
let posisiY = 0;

let sudut = 0;
let ukuran = 1;
let cermin = 1;
let kemiringan = 0;

function setup() {
    createCanvas(800, 550);
    textFont("Arial");
}

function draw() {
    background(230, 240, 250);

    // Judul program
    fill(30);
    noStroke();
    textSize(23);
    textAlign(CENTER);
    text("PESAWAT 2D - TRANSFORMASI GEOMETRI", width / 2, 35);

    // Titik tengah objek
    push();

    translate(width / 2 + posisiX, height / 2 + posisiY);
    rotate(sudut);
    scale(ukuran * cermin, ukuran);
    shearX(kemiringan);

    gambarPesawat();

    pop();

    // Petunjuk keyboard
    fill(30);
    textAlign(LEFT);
    textSize(14);

    text("W A S D : Menggerakkan pesawat", 20, 470);
    text("R : Memutar pesawat", 20, 490);
    text("+ / - : Memperbesar / Memperkecil", 20, 510);
    text("X : Pencerminan horizontal", 420, 470);
    text("H : Efek kemiringan", 420, 490);
    text("SPACE : Reset posisi", 420, 510);
}

function gambarPesawat() {
    stroke(20, 50, 90);
    strokeWeight(2);

    // Badan pesawat (persegi panjang)
    fill(50, 140, 220);
    rect(-65, -12, 110, 24);

    // Hidung pesawat (segitiga)
    fill(230, 70, 60);
    triangle(45, -12, 45, 12, 78, 0);

    // Sayap utama (segitiga)
    fill(30, 100, 180);
    triangle(-25, -12, 15, -12, -5, -75);

    triangle(-25, 12, 15, 12, -5, 75);

    // Sayap belakang
    fill(40, 120, 190);
    triangle(-60, -12, -35, -12, -55, -38);

    triangle(-60, 12, -35, 12, -55, 38);

    // Ekor pesawat
    fill(230, 70, 60);
    triangle(-65, -12, -65, 12, -82, 0);

    // Jendela pesawat
    noStroke();
    fill(255);
    circle(20, 0, 10);
    circle(0, 0, 10);
    circle(-20, 0, 10);
}

function keyPressed() {

    // Translasi
    if (key === 'w' || key === 'W') {
        posisiY -= 15;
    }

    if (key === 's' || key === 'S') {
        posisiY += 15;
    }

    if (key === 'a' || key === 'A') {
        posisiX -= 15;
    }

    if (key === 'd' || key === 'D') {
        posisiX += 15;
    }

    // Rotasi
    if (key === 'r' || key === 'R') {
        sudut += PI / 12;
    }

    // Scaling
    if (key === '+' || key === '=') {
        ukuran += 0.1;
    }

    if (key === '-') {
        ukuran = max(0.2, ukuran - 0.1);
    }

    // Reflection / pencerminan horizontal
    if (key === 'x' || key === 'X') {
        cermin *= -1;
    }

    // Shearing / kemiringan
    if (key === 'h' || key === 'H') {
        kemiringan = kemiringan === 0 ? 0.35 : 0;
    }

    // Reset
    if (key === ' ') {
        posisiX = 0;
        posisiY = 0;
        sudut = 0;
        ukuran = 1;
        cermin = 1;
        kemiringan = 0;
    }
}
