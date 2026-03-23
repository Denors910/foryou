document.addEventListener("DOMContentLoaded", () => {

  const yesBtn = document.querySelector('.js-yes-btn');
  const noBtn = document.querySelector('.js-no-btn');
  const questionContainer = document.querySelector('.question-container');
  const resultContainer = document.querySelector('.result-container');

  // YES BUTTON
  yesBtn.addEventListener('click', () => {
    questionContainer.style.display = 'none';
    resultContainer.style.display = 'block';
  });

  function moveNoButton() {
    const btnRect = noBtn.getBoundingClientRect();

    const maxX = window.innerWidth - btnRect.width;
    const maxY = window.innerHeight - btnRect.height;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    // move OUT of layout cleanly
    noBtn.style.position = "fixed";
    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
  }

  noBtn.addEventListener('mouseenter', moveNoButton);
  noBtn.addEventListener('click', moveNoButton);

});
const yesBtn = document.querySelector('.yes-btn');
const resultContainer = document.querySelector('.result-container');

yesBtn.addEventListener('click', () => {
  resultContainer.classList.add('show'); // trigger animation
});