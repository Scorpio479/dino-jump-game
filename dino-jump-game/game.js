const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let dino = { x: 50, y: 200, width: 40, height: 40, vy: 0, jump: -12, gravity: 0.6, onGround: true };
let obstacles = [];
let obstacleTimer = 0;
let obstacleInterval = 1500;
let speed = 6;
let score = 0;

function reset() {
  dino.y = 200;
  dino.vy = 0;
  dino.onGround = true;
  obstacles = [];
  obstacleTimer = 0;
  score = 0;
  speed = 6;
}

function spawnObstacle() {
  const height = 20 + Math.random() * 30;
  obstacles.push({ x: canvas.width, y: canvas.height - height, width: 20, height });
}

function update(delta) {
  dino.vy += dino.gravity;
  dino.y += dino.vy;

  if(dino.y + dino.height > canvas.height) {
    dino.y = canvas.height - dino.height;
    dino.vy = 0;
    dino.onGround = true;
  }

  obstacleTimer += delta;
  if(obstacleTimer > obstacleInterval) {
    spawnObstacle();
    obstacleTimer = 0;
  }

  for(let i=0;i<obstacles.length;i++){
    obstacles[i].x -= speed;
    if(obstacles[i].x + obstacles[i].width < 0){
      obstacles.splice(i,1);
      i--;
      score++;
      speed += 0.1;
    }
  }

  for(const obs of obstacles){
    if(dino.x < obs.x + obs.width && dino.x + dino.width > obs.x &&
       dino.y < obs.y + obs.height && dino.y + dino.height > obs.y){
      reset();
    }
  }
}

function draw(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle = "#22aaff";
  ctx.fillRect(dino.x,dino.y,dino.width,dino.height);
  ctx.fillStyle = "#aa2222";
  obstacles.forEach(obs => ctx.fillRect(obs.x, obs.y, obs.width, obs.height));
  ctx.fillStyle = "#000";
  ctx.font = "20px Arial";
  ctx.fillText("Score: "+score, 10, 30);
}

let lastTime = 0;
function loop(timestamp){
  let delta = timestamp - lastTime;
  lastTime = timestamp;
  update(delta);
  draw();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

window.addEventListener("keydown", e => {
  if(e.code === "Space" || e.code === "ArrowUp"){
    if(dino.onGround){
      dino.vy = dino.jump;
      dino.onGround = false;
    }
  }
});
