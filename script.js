function openLetter() {
  document.querySelector('.envelope').style.display = 'none';
  document.getElementById('message').classList.remove('hidden');
}

function showGame() {
  document.getElementById('message').style.display = 'none';
  document.getElementById('game').classList.remove('hidden');
  startGame();
}

function startGame() {
  const canvas = document.getElementById('heartGame');
  const ctx = canvas.getContext('2d');
  let score = 0;
  let heartX = 0, heartY = 0;
  function drawHeart(x, y) {
    ctx.font = "30px Arial";
    ctx.fillText("💖", x, y);
  }
  function placeHeart() {
    heartX = Math.random() * (canvas.width - 40) + 20;
    heartY = Math.random() * (canvas.height - 40) + 20;
  }
  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawHeart(heartX, heartY);
  }
  canvas.addEventListener('click', function(e) {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (x > heartX - 20 && x < heartX + 30 && y > heartY - 20 && y < heartY + 30) {
      score++;
      placeHeart();
      if (score >= 5) {
        alert("Yay! You caught enough hearts 💕\nI Love You! 💖");
        clearInterval(interval);
      }
    }
  });
  placeHeart();
  const interval = setInterval(loop, 800);
}
