const loader = document.getElementById("loader");
if (loader) {
  loader.innerHTML = `
  <div class="spinner"></div>`;
  loader.style.position = "fixed";
  loader.style.top = "0";
  loader.style.left = "0";
  loader.style.width = "100%";
  loader.style.height = "100%";
  loader.style.display = "flex";
  loader.style.alignItems = "center";
  loader.style.justifyContent = "center";
  loader.style.background = "rgba(0,0,0,0.8)";
  loader.style.zIndex = "1000";
  loader.querySelector(".spinner").style.cssText = `
    border: 5px solid rgba(255,255,255,0.2);
    border-top: 5px solid white;
    border-radius: 50%;
    width: 60px;
    height: 60px;
    animation: spin 1s linear infinite;
  `;
  const style = document.createElement("style");
  style.innerHTML = "@keyframes spin{0%{transform:rotate(0deg);}100%{transform:rotate(360deg);}}";
  document.head.appendChild(style);
  window.addEventListener("load", () => loader.style.display = "none");
}