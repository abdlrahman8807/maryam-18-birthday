let particles = [];

function setup() {
    createCanvas(windowWidth, windowHeight);
    for (let i = 0; i < 50; i++) {
        particles.push(new HeartParticle());
    }
}

function draw() {
    clear();
    for (let p of particles) {
        p.update();
        p.show();
    }
}

class HeartParticle {
    constructor() {
        this.pos = createVector(random(width), random(height));
        this.vel = createVector(random(-1, 1), random(-1, 1));
        this.acc = createVector();
        this.size = random(5, 12);
        this.maxSpeed = 3;
    }

    update() {
        let mouse = createVector(mouseX, mouseY);
        let force = p5.Vector.sub(mouse, this.pos);
        let distance = force.mag();
        if (distance < 250) {
            force.setMag(0.2);
            this.acc.add(force);
        } else {
            this.acc.add(p5.Vector.random2D().mult(0.01));
        }

        this.vel.add(this.acc);
        this.vel.limit(this.maxSpeed);
        this.pos.add(this.vel);
        this.acc.mult(0);

        if (this.pos.x < 0) this.pos.x = width;
        if (this.pos.x > width) this.pos.x = 0;
        if (this.pos.y < 0) this.pos.y = height;
        if (this.pos.y > height) this.pos.y = 0;
    }

    show() {
        fill(0, 255, 65, 180);
        noStroke();
        push();
        translate(this.pos.x, this.pos.y);
        beginShape();
        // رسم القلب هندسياً بدقة
        for (let a = 0; a < TWO_PI; a += 0.1) {
            let r = this.size / 10;
            let x = 16 * pow(sin(a), 3);
            let y = -(13 * cos(a) - 5 * cos(2 * a) - 2 * cos(3 * a) - cos(4 * a));
            vertex(x * r, y * r);
        }
        endShape(CLOSE);
        pop();
    }
}

// الوظائف الأساسية
const message = 'System.out.print("Happy 18th Birthday, Maryam!");';
let i = 0;
function typeMessage() {
    if (i < message.length) {
        document.querySelector(".typing-text").innerHTML += message.charAt(i);
        i++;
        setTimeout(typeMessage, 60);
    }
}

function updateDays() {
    const birthDate = new Date("2008-01-10T00:00:00");
    const diff = new Date() - birthDate;
    document.getElementById("days").innerText = Math.floor(diff / (1000 * 60 * 60 * 24));
}

function showSecret() {
    document.getElementById("overlay").style.display = "flex";
    const msg = "كل سنة وأنتي طيبة يصحبتي، دي الهدية الوحيدة اللي قدرت أعملها أتمني تكون عجبتك ومختلفة عن باقي الهدايا.. وفي الأخر يارب تكون سنة سعيدة وجميلة عليكي يفنانة 🤍";
    let j = 0;
    const target = document.getElementById("secret-text");
    target.innerHTML = "";
    function typeSecret() {
        if (j < msg.length) { target.innerHTML += msg.charAt(j); j++; setTimeout(typeSecret, 50); }
    }
    typeSecret();
}

function closeSecret() { document.getElementById("overlay").style.display = "none"; }
function windowResized() { resizeCanvas(windowWidth, windowHeight); }
window.onload = () => { typeMessage(); updateDays(); };