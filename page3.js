document.addEventListener('DOMContentLoaded', function () {
  const btnCorrect = document.querySelectorAll('.answer-btn')[0]; // สุพรรษา
  const btnWrong = document.querySelectorAll('.answer-btn')[1];   // สุพรรณษา

  let scale = 1;

  btnCorrect.addEventListener('click', function () {
    window.location.href = 'page4.html';
  });

  btnWrong.addEventListener('click', function () {
    scale += 0.2;
    btnCorrect.style.transform = `scale(${scale})`;
    btnCorrect.style.transition = 'transform 0.3s';
    btnCorrect.focus();
  });
});