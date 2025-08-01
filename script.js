const button = document.querySelector('.animated-button');

button.addEventListener('mouseenter', () => {
  // Get the viewport size
  const windowWidth = window.innerWidth;
  const windowHeight = window.innerHeight;

  // Random position within bounds
  const randomX = Math.random() * (windowWidth - button.offsetWidth);
  const randomY = Math.random() * (windowHeight - button.offsetHeight);

  // Move the button
  button.style.left = `${randomX}px`;
  button.style.top = `${randomY}px`;
});
