// Snowfall Animation
const snowfallContainer = document.querySelector('.snowfall');

function createSnowflake() {
  const snowflake = document.createElement('div');
  snowflake.innerHTML = '❄';
  snowflake.classList.add('snowflake');
  snowflake.style.left = `${Math.random() * 100}vw`; // Random horizontal position
  snowflake.style.animationDuration = `${Math.random() * 5 + 5}s`; // Slower speed (5-10 seconds)
  snowflake.style.opacity = Math.random() * 0.8 + 0.2; // Clearer opacity (0.2 to 1)
  snowfallContainer.appendChild(snowflake);

  // Remove snowflake after it falls
  setTimeout(() => {
    snowflake.remove();
  }, 10000); // Remove after 10 seconds (matches the slowest animation)
}

// Create snowflakes continuously
setInterval(createSnowflake, 500); // Create a new snowflake every 500ms (slower rate)