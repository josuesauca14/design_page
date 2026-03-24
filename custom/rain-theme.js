(function () {
  var layerId = "buds-rain-layer";
  var footerId = "powered-by-footer";
  var panelId = "buds-control-panel";
  var dropCountDesktop = 18;
  var dropCountMobile = 9;
  var state = {
    enabled: true,
    speed: 1.45,
    density: 0.55,
    size: 0.82,
    opacity: 0.70
  };

  function randomBetween(min, max) {
    return Math.random() * (max - min) + min;
  }

  function buildLayer() {
    if (document.getElementById(layerId)) return;

    var layer = document.createElement("div");
    layer.id = layerId;
    layer.setAttribute("aria-hidden", "true");

    var count = window.innerWidth < 768 ? dropCountMobile : dropCountDesktop;

    for (var i = 0; i < count; i += 1) {
      var item = document.createElement("span");
      item.className = "bud-drop";

      var size = randomBetween(24, 40);
      var left = randomBetween(0, 100);
      var delay = randomBetween(-18, 0);
      var duration = randomBetween(15, 30);
      var drift = randomBetween(-45, 45);
      var rotate = randomBetween(-26, 26);
      var opacity = randomBetween(0.32, 0.64);

      item.dataset.baseSize = size.toFixed(2);
      item.dataset.baseDuration = duration.toFixed(2);
      item.dataset.baseOpacity = opacity.toFixed(2);

      item.style.left = left + "vw";
      item.style.setProperty("--bud-size", size + "px");
      item.style.animationDelay = delay + "s";
      item.style.animationDuration = duration + "s";
      item.style.setProperty("--drift", drift + "px");
      item.style.setProperty("--rot", rotate + "deg");
      item.style.setProperty("--bud-opacity", opacity.toFixed(2));

      layer.appendChild(item);
    }

    document.body.appendChild(layer);
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function applyRainSettings() {
    var layer = document.getElementById(layerId);
    if (!layer) return;

    var drops = layer.querySelectorAll(".bud-drop");
    var total = drops.length;
    var active = state.enabled ? Math.max(1, Math.round(total * state.density)) : 0;

    for (var i = 0; i < drops.length; i += 1) {
      var drop = drops[i];
      var visible = i < active;
      drop.style.display = visible ? "block" : "none";
      if (!visible) continue;

      var baseSize = parseFloat(drop.dataset.baseSize || "26");
      var baseDuration = parseFloat(drop.dataset.baseDuration || "18");
      var baseOpacity = parseFloat(drop.dataset.baseOpacity || "0.4");

      var nextSize = clamp(baseSize * state.size, 14, 52);
      var nextDuration = clamp(baseDuration / state.speed, 6, 36);
      var nextOpacity = clamp(baseOpacity * state.opacity, 0.10, 0.95);

      drop.style.setProperty("--bud-size", nextSize.toFixed(1) + "px");
      drop.style.animationDuration = nextDuration.toFixed(2) + "s";
      drop.style.setProperty("--bud-opacity", nextOpacity.toFixed(2));
    }
  }

  function buildControlPanel() {
    if (document.getElementById(panelId)) return;

    var panel = document.createElement("aside");
    panel.id = panelId;
    panel.className = "buds-control-panel";
    panel.innerHTML = ""
      + '<div class="buds-control-head">'
      + '  <div class="buds-title">Lluvia de Cogollos</div>'
      + '  <label class="buds-toggle"><input id="buds-enabled" type="checkbox" checked> ON</label>'
      + '</div>'
      + '<div class="buds-row"><label for="buds-speed">Velocidad <span id="buds-speed-value">1.45x</span></label><input id="buds-speed" type="range" min="0.7" max="2.2" step="0.05" value="1.45"></div>'
      + '<div class="buds-row"><label for="buds-density">Cantidad <span id="buds-density-value">55%</span></label><input id="buds-density" type="range" min="0.2" max="1" step="0.05" value="0.55"></div>'
      + '<div class="buds-row"><label for="buds-size">Tamano <span id="buds-size-value">82%</span></label><input id="buds-size" type="range" min="0.55" max="1.25" step="0.05" value="0.82"></div>'
      + '<div class="buds-row"><label for="buds-opacity">Opacidad <span id="buds-opacity-value">70%</span></label><input id="buds-opacity" type="range" min="0.3" max="1" step="0.05" value="0.70"></div>';

    document.body.appendChild(panel);

    var enabled = panel.querySelector("#buds-enabled");
    var speed = panel.querySelector("#buds-speed");
    var density = panel.querySelector("#buds-density");
    var size = panel.querySelector("#buds-size");
    var opacity = panel.querySelector("#buds-opacity");

    var speedValue = panel.querySelector("#buds-speed-value");
    var densityValue = panel.querySelector("#buds-density-value");
    var sizeValue = panel.querySelector("#buds-size-value");
    var opacityValue = panel.querySelector("#buds-opacity-value");

    function syncLabels() {
      speedValue.textContent = parseFloat(state.speed).toFixed(2) + "x";
      densityValue.textContent = Math.round(state.density * 100) + "%";
      sizeValue.textContent = Math.round(state.size * 100) + "%";
      opacityValue.textContent = Math.round(state.opacity * 100) + "%";
    }

    enabled.addEventListener("change", function () {
      state.enabled = enabled.checked;
      applyRainSettings();
    });

    speed.addEventListener("input", function () {
      state.speed = parseFloat(speed.value);
      syncLabels();
      applyRainSettings();
    });

    density.addEventListener("input", function () {
      state.density = parseFloat(density.value);
      syncLabels();
      applyRainSettings();
    });

    size.addEventListener("input", function () {
      state.size = parseFloat(size.value);
      syncLabels();
      applyRainSettings();
    });

    opacity.addEventListener("input", function () {
      state.opacity = parseFloat(opacity.value);
      syncLabels();
      applyRainSettings();
    });

    syncLabels();
  }

  function buildPoweredByFooter() {
    if (document.getElementById(footerId)) return;

    var footer = document.createElement("div");
    footer.id = footerId;
    footer.className = "powered-by-footer";
    footer.innerHTML = ""
      + '<div class="powered-by-label">Powered by</div>'
      + '<span class="powered-by-logo" aria-label="AQ logo">'
      + '  <img src="https://cdn.prod.website-files.com/68222f6c9ed2892e3e806c2e/6822427b484b7b228f9d5c8e_AIQ-logo.svg" alt="AIQ logo" loading="lazy">'
      + '</span>';

    document.body.appendChild(footer);
  }

  function initTheme() {
    buildLayer();
    applyRainSettings();
    buildPoweredByFooter();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTheme);
  } else {
    initTheme();
  }
})();
