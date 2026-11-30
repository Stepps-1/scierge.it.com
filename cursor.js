(function() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  var outer = document.getElementById('cursor-outer');
  var inner = document.getElementById('cursor-inner');
  if (!outer || !inner) return;

  var interactiveSelector = 'a, button, input, select, textarea, [role="button"], .pkg-card, .service-card, .exp-card, .cal-day, .tl-row, .add-btn, .cal-nav-btn, .note-chip, .note-chip-del, .channel-card, .faq-item, .value-card, .team-card, .why-item, .right-card, .info-item, .pkg-select-card, .stepper-btn';
  var mouseX = 0;
  var mouseY = 0;
  var outerX = 0;
  var outerY = 0;
  var innerX = 0;
  var innerY = 0;
  var frame = 0;
  var active = false;

  function render() {
    var outerDx = mouseX - outerX;
    var outerDy = mouseY - outerY;
    var innerDx = mouseX - innerX;
    var innerDy = mouseY - innerY;

    outerX += outerDx * 0.15;
    outerY += outerDy * 0.15;
    innerX += innerDx * 0.25;
    innerY += innerDy * 0.25;
    setPosition(outer, outerX, outerY);
    setPosition(inner, innerX, innerY);

    if (Math.abs(outerDx) + Math.abs(outerDy) + Math.abs(innerDx) + Math.abs(innerDy) > 0.5) {
      frame = window.requestAnimationFrame(render);
    } else {
      outerX = innerX = mouseX;
      outerY = innerY = mouseY;
      frame = 0;
    }
  }

  function setPosition(element, x, y) {
    element.style.setProperty('left', x + 'px', 'important');
    element.style.setProperty('top', y + 'px', 'important');
  }

  function handleMove(event) {
    mouseX = event.clientX;
    mouseY = event.clientY;

    if (!active) {
      outerX = innerX = mouseX;
      outerY = innerY = mouseY;
      setPosition(outer, mouseX, mouseY);
      setPosition(inner, mouseX, mouseY);
      active = true;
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
  document.addEventListener('mousemove', handleMove, { passive: true });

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
