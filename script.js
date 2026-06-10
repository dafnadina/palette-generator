const generateButton = document.querySelector("#generate-button");
const palette = document.querySelector("#palette");

function createRandomHex() {
  const randomColor = Math.floor(Math.random() * 0x1000000);
  return `#${randomColor.toString(16).padStart(6, "0").toUpperCase()}`;
}

function generatePalette() {
  const colors = Array.from({ length: 5 }, createRandomHex);

  palette.replaceChildren(
    ...colors.map((color, index) => {
      const card = document.createElement("article");
      const swatch = document.createElement("div");
      const code = document.createElement("p");

      card.className = "color-card";
      card.style.animationDelay = `${index * 65}ms`;
      swatch.className = "color-swatch";
      swatch.style.backgroundColor = color;
      swatch.setAttribute("aria-label", `Цвет ${color}`);
      code.className = "color-code";
      code.textContent = color;

      card.append(swatch, code);
      return card;
    }),
  );

  palette.hidden = false;
}

generateButton.addEventListener("click", generatePalette);
