import confetti from 'canvas-confetti';

/**
 * Trigger an elegant shower of pastel flower petals and antique gold sparkles
 */
export const triggerPetalShower = () => {
  const duration = 2.5 * 1000;
  const animationEnd = Date.now() + duration;

  // Pastel Divine Elegance palette: blush pink, peach, ivory-yellow, mint, sky blue, soft lavender, antique gold
  const petalColors = ['#F8DDE3', '#F9DCC4', '#FFF0BF', '#DDEFE2', '#DCECF7', '#EAE0F5', '#C69B50'];

  const frame = () => {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.7 },
      colors: petalColors,
      ticks: 200,
      gravity: 0.7,
      scalar: 1.2,
      shapes: ['circle'],
    });

    confetti({
      particleCount: 4,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.7 },
      colors: petalColors,
      ticks: 200,
      gravity: 0.7,
      scalar: 1.2,
      shapes: ['circle'],
    });

    if (Date.now() < animationEnd) {
      requestAnimationFrame(frame);
    }
  };

  frame();
};
