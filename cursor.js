(function() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  var outer = document.getElementById('cursor-outer');
  var inner = document.getElementById('cursor-inner');
  if (!outer || !inner) return;

  var interactiveSelector = 'a, button, input, select, textarea, [role="button"], .pkg-card, .service-card, .exp-card, .cal-day, .tl-row, .add-btn, .cal-nav-btn, .note-chip, .note-chip-del, .channel-card, .faq-item, .value-card, .team-card, .why-item, .right-card, .info-item, .pkg-select-card, .stepper-btn';
  var pointerX = 0;
  var pointerY = 0;
  var frame = 0;
  var active = false;

  function render() {
    frame = 0;
    setPosition(outer, pointerX, pointerY);
    setPosition(inner, pointerX, pointerY);
  }

  function setPosition(element, x, y) {
    element.style.setProperty('left', x + 'px', 'important');
    element.style.setProperty('top', y + 'px', 'important');
  }

  function handleMove(event) {
    if (event.pointerType === 'touch') return;
    pointerX = event.clientX;
    pointerY = event.clientY;

    if (!active) {
      active = true;
      setPosition(outer, pointerX, pointerY);
      setPosition(inner, pointerX, pointerY);
      document.body.classList.add('cursor-visible');
    }

    if (!frame) frame = window.requestAnimationFrame(render);
  }

  function closestInteractive(target) {
    return target && typeof target.closest === 'function'
      ? target.closest(interactiveSelector)
      : null;
  }

  function reset() {
    active = false;
    document.body.classList.remove('cursor-visible', 'cursor-hover', 'cursor-click');
    if (frame) window.cancelAnimationFrame(frame);
    frame = 0;
  }

  document.addEventListener('pointermove', handleMove, { passive: true });

  document.addEventListener('pointerover', function(event) {
    if (closestInteractive(event.target)) document.body.classList.add('cursor-hover');
  });

  document.addEventListener('pointerout', function(event) {
    var from = closestInteractive(event.target);
    var to = closestInteractive(event.relatedTarget);
    if (from && from !== to) document.body.classList.remove('cursor-hover');
    if (!event.relatedTarget) reset();
  });

  document.addEventListener('pointerdown', function(event) {
    if (event.button === 0) document.body.classList.add('cursor-click');
  });
  document.addEventListener('pointerup', function() {
    document.body.classList.remove('cursor-click');
  });
  document.addEventListener('pointercancel', reset);
  window.addEventListener('blur', reset);
})();
