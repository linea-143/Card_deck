const container = document.getElementById('cardContainer');
const cards = document.querySelectorAll('.card');
let highestZIndex = 100;

cards.forEach(card => {
  // 3D Tilt Effect on Mouse Movements
  card.addEventListener('mousemove', (e) => {
    if (card.classList.contains('flipping')) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const rotateX = (-y / rect.height) * 12;
    const rotateY = (x / rect.width) * 12;

    const baseRot = card.style.getPropertyValue('--rot-angle') || '0deg';

    card.style.transform = `translate(-50%, -50%) rotate(${baseRot}) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  });

  card.addEventListener('mouseleave', () => {
    if (card.classList.contains('flipping')) return;
    card.style.transform = '';
  });

  // Click: Bring to front, rotate 360, and blur background cards
  card.addEventListener('click', (e) => {
    e.stopPropagation();

    const isAlreadySelected = card.classList.contains('selected');

    cards.forEach(c => c.classList.remove('selected'));

    if (!isAlreadySelected) {
      container.classList.add('has-selection');
      highestZIndex++;
      card.style.zIndex = highestZIndex;
      card.classList.add('selected');

      card.classList.remove('flipping');
      void card.offsetWidth; // Force CSS Reflow
      card.classList.add('flipping');

      setTimeout(() => {
        card.classList.remove('flipping');
      }, 1000);
    } else {
      container.classList.remove('has-selection');
    }
  });
});

// Deselect and clear blur when clicking background
document.addEventListener('click', () => {
  container.classList.remove('has-selection');
  cards.forEach(c => c.classList.remove('selected'));
});
