const c = document.getElementById("myCanvas");
const canvasHeight = c.height;
const canvasWidth = c.width;
const ctx = c.getContext("2d");

let circle_x = 160;
let circle_y = 60;
let radius = 20;
let xSpeed = 20;
let ySpeed = 20;
let ground_x = 100;
let ground_y = 500;
let ground_height = 5;
let brickArray = [];
let count = 0;

function getRandomArbitrary(min, max) {
  return min + Math.floor(Math.random() * (max - min));
}

class Brick {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.width = 50;
    this.height = 50;
    brickArray.push(this);
    this.visible = true;
  }

  drawBrick() {
    ctx.fillStyle = "lightgreen";
    ctx.fillRect(this.x, this.y, this.width, this.height);
  }

  touchingBall(ballX, ballY) {
    return (
      ballX >= this.x - radius &&
      ballX <= this.x + this.width + radius &&
      ballY <= this.y + this.height + radius &&
      ballY >= this.y - radius
    );
  }
}

function createRandomBricks(
  numBricks,
  brickWidth,
  brickHeight,
  canvasWidth,
  canvasHeight
) {
  let brickArray = [];
  let maxTry = 1000;
  for (let i = 0; i < numBricks; i++) {
    let tryCount = 0;
    let valid = false;
    let bx, by;
    while (!valid && tryCount < maxTry) {
      bx = Math.floor(Math.random() * (canvasWidth - brickWidth));
      by = Math.floor(Math.random() * (canvasHeight - brickHeight - 100)) + 40;
      valid = true;
      for (let brick of brickArray) {
        if (
          Math.abs(brick.x - bx) < brickWidth &&
          Math.abs(brick.y - by) < brickHeight
        ) {
          valid = false;
          break;
        }
      }
      tryCount++;
    }
    brickArray.push({ x: bx, y: by });
    new Brick(bx, by);
  }
}

createRandomBricks(10, 50, 50, canvasWidth, canvasHeight);

c.addEventListener("mousemove", (e) => {
  ground_x = e.clientX;
});

function drawCircle() {
  brickArray.forEach((brick) => {
    if (brick.visible && brick.touchingBall(circle_x, circle_y)) {
      count++;
      console.log(count);
      brick.visible = false;

      if (circle_y >= brick.y + brick.height) {
        ySpeed *= -1;
      } else if (circle_y <= brick.y) {
        ySpeed *= -1;
      } else if (circle_x <= brick.x) {
        xSpeed *= -1;
      } else if (circle_x >= brick.x + brick.width) {
        xSpeed *= -1;
      }

      if (count === 10) {
        alert(Finished);
        clearInterval(game);
      }
    }
  });

  if (
    circle_x >= ground_x - radius &&
    circle_x <= ground_x + 200 + radius &&
    circle_y >= ground_y - radius &&
    circle_y <= ground_y + radius
  ) {
    if (ySpeed > 0) {
      circle_y -= 50;
    } else {
      circle_y += 50;
    }
    ySpeed *= -1;
  }

  if (circle_x >= canvasWidth - radius) {
    xSpeed *= -1;
  }
  if (circle_x <= radius) {
    xSpeed *= -1;
  }
  if (circle_y <= radius) {
    ySpeed *= -1;
  }
  if (circle_y >= canvasHeight - radius) {
    ySpeed *= -1;
  }

  circle_x += xSpeed;
  circle_y += ySpeed;

  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  brickArray.forEach((brick) => {
    if (brick.visible) {
      brick.drawBrick();
    }
  });

  ctx.fillStyle = "orange";
  ctx.fillRect(ground_x, ground_y, 200, ground_height);

  ctx.beginPath();
  ctx.arc(circle_x, circle_y, radius, 0, 2 * Math.PI);
  ctx.stroke();
  ctx.fillStyle = "yellow";
  ctx.fill();
}

let game = setInterval(drawCircle, 25);
