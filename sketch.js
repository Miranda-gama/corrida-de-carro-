let car;
let road;
let obstacles = [];
let carSpeed = 5;
let gameOver = false;

function setup() {
  createCanvas(400, 600);
  road = new Road();
  car = new Car();
}

function draw() {
  background(220);

  // Desenha a estrada
  road.show();

  // Verifica se o jogo acabou
  if (gameOver) {
    textSize(32);
    textAlign(CENTER);
    fill(0);
    text("GAME OVER", width / 2, height / 2);
    return;
  }

  // Atualiza e desenha o carro
  car.update();
  car.show();

  // Cria e move os obstáculos
  if (frameCount % 60 === 0) {
    obstacles.push(new Obstacle());
  }

  // Atualiza e desenha os obstáculos
  for (let i = obstacles.length - 1; i >= 0; i--) {
    obstacles[i].update();
    obstacles[i].show();

    // Verifica colisão
    if (obstacles[i].hits(car)) {
      gameOver = true;
    }

    // Remove obstáculos que saíram da tela
    if (obstacles[i].offscreen()) {
      obstacles.splice(i, 1);
    }
  }
}

// Controla o movimento do carro
function keyPressed() {
  if (keyCode === LEFT_ARROW) {
    car.move(-carSpeed);  // Move o carro para a esquerda
  } else if (keyCode === RIGHT_ARROW) {
    car.move(carSpeed);  // Move o carro para a direita
  }
}

// Classe da estrada
class Road {
  constructor() {
    this.x1 = width / 4;
    this.x2 = width * 3 / 4;
    this.width = this.x2 - this.x1;
  }

  show() {
    fill(100);
    noStroke();
    rect(this.x1, 0, this.width, height);
    stroke(255);
    line(width / 2, 0, width / 2, height);  // Faixa central
  }
}

// Classe do carro
class Car {
  constructor() {
    this.x = width / 2;
    this.y = height - 60;
    this.width = 30;
    this.height = 50;
    this.speed = 5;
  }

  move(step) {
    this.x += step;
    // Limita o movimento do carro dentro da estrada
    this.x = constrain(this.x, width / 4, width * 3 / 4 - this.width);
  }

  update() {
    // Poderia adicionar mais lógica aqui, como aceleração ou outros efeitos.
  }

  show() {
    fill(255, 0, 0);
    noStroke();
    rect(this.x, this.y, this.width, this.height);
  }
}

// Classe do obstáculo
class Obstacle {
  constructor() {
    this.x = random(width / 4, width * 3 / 4 - 30);
    this.y = 0;
    this.width = 30;
    this.height = 50;
    this.speed = 4;
  }

  update() {
    this.y += this.speed;
  }

  show() {
    fill(0, 0, 255);
    noStroke();
    rect(this.x, this.y, this.width, this.height);
  }

  offscreen() {
    return this.y > height;
  }

  hits(car) {
    // Verifica se há colisão entre o carro e o obstáculo
    if (
      car.x < this.x + this.width &&
      car.x + car.width > this.x &&
      car.y < this.y + this.height &&
      car.y + car.height > this.y
    ) {
      return true;
    }
    return false;
  }
}
