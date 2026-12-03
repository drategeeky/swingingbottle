(() => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const logoCenter = document.getElementById("logoCenter");
  const bottleRig = document.getElementById("bottleRig");
  const waterRect = document.getElementById("waterRect");
  if (!logoCenter || !bottleRig || !waterRect) return;

  // Exact normalized coordinates of the golden pivot node inside 814x1068 artwork
  const NODE_X_RATIO = 0.0989;
  const NODE_Y_RATIO = 0.0758;

  // Center of symmetry of the bottle interior cavity in 814x1068 SVG space
  const WATER_PIVOT_X = 562;
  const WATER_PIVOT_Y = 793;

  // Resting angle of the bottle in the unrotated artwork (degrees right of straight down)
  const REST_ANGLE_DEG = 34.01;
  const MAX_SWING_DEG = 60;

  // Damped spring-pendulum parameters
  const STIFFNESS = 34;
  const DAMPING = 6.4;

  let currentAngle = 0;
  let targetAngle = 0;
  let velocity = 0;
  let lastTime = 0;
  let rafId = null;

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function applyRotation(angleFromDownDeg) {
    const cssRotateDeg = REST_ANGLE_DEG - angleFromDownDeg;
    bottleRig.style.transform = `rotate(${cssRotateDeg.toFixed(3)}deg)`;
    // Counter-rotate water by exact opposite angle so water surface stays always parallel to the ground
    waterRect.setAttribute(
      "transform",
      `rotate(${(-cssRotateDeg).toFixed(3)} ${WATER_PIVOT_X} ${WATER_PIVOT_Y})`
    );
  }

  function updateTargetFromPointer(clientX, clientY) {
    const rect = logoCenter.getBoundingClientRect();
    const pivotX = rect.left + rect.width * NODE_X_RATIO;
    const pivotY = rect.top + rect.height * NODE_Y_RATIO;

    const dx = clientX - pivotX;
    const dy = Math.max(clientY - pivotY, window.innerHeight * 0.22);

    const angleDeg = Math.atan2(dx, dy) * (180 / Math.PI);
    targetAngle = clamp(angleDeg, -MAX_SWING_DEG, MAX_SWING_DEG);
    startLoop();
  }

  function step(now) {
    if (!lastTime) lastTime = now;
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    const force = (targetAngle - currentAngle) * STIFFNESS;
    velocity += (force - velocity * DAMPING) * dt;
    currentAngle += velocity * dt;

    applyRotation(currentAngle);

    if (Math.abs(targetAngle - currentAngle) < 0.03 && Math.abs(velocity) < 0.03) {
      currentAngle = targetAngle;
      velocity = 0;
      applyRotation(currentAngle);
      rafId = null;
      lastTime = 0;
      return;
    }

    rafId = requestAnimationFrame(step);
  }

  function startLoop() {
    if (rafId === null) {
      lastTime = 0;
      rafId = requestAnimationFrame(step);
    }
  }

  function resetState() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    lastTime = 0;
    velocity = 0;
    currentAngle = 0;
    targetAngle = 0;
    applyRotation(0);
    if (document.activeElement && typeof document.activeElement.blur === "function") {
      document.activeElement.blur();
    }
  }

  function returnToZero() {
    targetAngle = 0;
    startLoop();
  }

  window.addEventListener("pointermove", (e) => {
    updateTargetFromPointer(e.clientX, e.clientY);
  });

  document.documentElement.addEventListener("mouseleave", returnToZero);
  document.documentElement.addEventListener("pointerleave", returnToZero);
  document.addEventListener("mouseleave", returnToZero);
  window.addEventListener("mouseout", (e) => {
    if (!e.relatedTarget && !e.toElement) {
      returnToZero();
    }
  });
  window.addEventListener("pointerout", (e) => {
    if (!e.relatedTarget) {
      returnToZero();
    }
  });
  window.addEventListener("blur", returnToZero);

  window.addEventListener("pagehide", resetState);
  window.addEventListener("pageshow", resetState);

  applyRotation(currentAngle);
})();
