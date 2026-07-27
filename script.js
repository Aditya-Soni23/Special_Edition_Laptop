(() => {
  "use strict";

  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

  function initialiseAnimation() {
    const hero = document.querySelector(".hero");
    const closedLaptop = document.querySelector(".closed");
    const openScene = document.querySelector(".scene-open");
    const openLaptop = document.querySelector(".open");
    const layers = document.querySelector(".scene-layers");
    const layerImage = document.querySelector(".layer-image");
    const ringA = document.querySelector(".ring-a");
    const ringB = document.querySelector(".ring-b");

    // Do not let a partial page, preview, or future markup change crash all scripts.
    if (![hero, closedLaptop, openScene, openLaptop, layers, layerImage, ringA, ringB].every(Boolean)) {
      console.warn("Diamond animations were skipped because required scene elements are missing.");
      return;
    }

    const updateFrame = () => {
      const scrollTop = window.scrollY;
      const viewportHeight = window.innerHeight;
      const heroProgress = clamp(scrollTop / Math.max(hero.offsetHeight - viewportHeight, 1), 0, 1);
      const openProgress = clamp((scrollTop - openScene.offsetTop + viewportHeight * 0.25) / Math.max(openScene.offsetHeight - viewportHeight, 1), 0, 1);
      const layerProgress = clamp((scrollTop - layers.offsetTop + viewportHeight * 0.2) / Math.max(layers.offsetHeight - viewportHeight, 1), 0, 1);

      closedLaptop.style.transform = `translateX(-50%) translateY(${heroProgress * -120}px) rotateX(${13 - heroProgress * 17}deg) rotateZ(${-3 + heroProgress * 4}deg) scale(${1 + heroProgress * 0.15})`;
      closedLaptop.style.opacity = String(1 - heroProgress * 1.5);
      openLaptop.style.transform = `rotateX(${13 - openProgress * 13}deg) rotateY(${-9 + openProgress * 9}deg) scale(${0.72 + openProgress * 0.43}) translateY(${70 - openProgress * 70}px)`;
      layerImage.style.transform = `rotateX(${8 - layerProgress * 8}deg) rotateZ(${-2 + layerProgress * 2}deg) scale(${0.72 + layerProgress * 0.3}) translateY(${80 - layerProgress * 80}px)`;
      ringA.style.transform = `rotateX(65deg) rotateZ(${scrollTop * 0.018}deg) scale(${1 + layerProgress * 0.25})`;
      ringB.style.transform = `rotateX(65deg) rotateZ(${-scrollTop * 0.028}deg) scale(${1 + layerProgress * 0.5})`;
    };

    let animationFrame;
    const requestUpdate = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(updateFrame);
    };

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    document.addEventListener("pointermove", (event) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 10;
      const y = (event.clientY / window.innerHeight - 0.5) * 6;
      document.querySelectorAll(".laptop").forEach((laptop) => { laptop.style.marginLeft = `${x}px`; });
      layerImage.style.marginLeft = `${x}px`;
      layerImage.style.marginTop = `${y}px`;
    });

    updateFrame();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialiseAnimation, { once: true });
  } else {
    initialiseAnimation();
  }
})();
