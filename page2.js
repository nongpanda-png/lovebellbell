document.addEventListener('DOMContentLoaded', function() {
  const noBtn = document.querySelector('.btn.no');
  const goBtn = document.querySelector('.btn.go');
  let scale = 1;

  noBtn.addEventListener('click', () => {
    scale += 0.2;
    goBtn.style.transform = `scale(${scale})`;
    goBtn.style.transition = 'transform 0.3s';
  });

  goBtn.addEventListener('click', () => {
    window.location.href = 'page3.html';
  });
});