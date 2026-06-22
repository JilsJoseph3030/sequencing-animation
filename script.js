function animateShape(shape, newClass, duration) {
  return new Promise((resolve) => {
    shape.className = "shape " + newClass;
    setTimeout(resolve, duration);
  });
}

async function runSequence() {
  const shape = document.querySelector('.shape');

  // Shape morphs
  await animateShape(shape, 'circle', 1200);
  await animateShape(shape, 'square', 1200);
  await animateShape(shape, 'triangle', 1200);

  // Big animations
  await animateShape(shape, 'move-right', 1200);
  await animateShape(shape, 'move-down', 1200);
  await animateShape(shape, 'rotate', 1200);
  await animateShape(shape, 'scale-up', 1200);
  await animateShape(shape, 'swirl', 1500);
  await animateShape(shape, 'fade-out', 1200);
}

document.getElementById('startBtn').addEventListener('click', runSequence);
