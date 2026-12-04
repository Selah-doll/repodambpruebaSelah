document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("hive-background");
  
  const runeImages = [
    "Runas/1.png",
    "Runas/2.png",
    "Runas/3.png",
    "Runas/4.png",
    "Runas/5.png",
    "Runas/6.png",
    "Runas/7.png",
    "Runas/8.png",
    "Runas/9.png",
    "Runas/10.png"
  ];
  
  const maxRunes = 20;

  for (let i = 0; i < maxRunes; i++) {
    createRune();
  }

  function createRune() {
    const rune = document.createElement("img");
    rune.classList.add("hive-rune");
    
    rune.src = runeImages[Math.floor(Math.random() * runeImages.length)];
    rune.alt = "Runa de la Colmena";
    
    rune.style.left = `${Math.random() * 95}vw`;
    
    const randomWidth = Math.random() * (50 - 25) + 25;
    rune.style.width = `${randomWidth}px`;
    
    rune.style.animationDelay = `${Math.random() * 15}s`;
    
    rune.style.animationDuration = `${Math.random() * (22 - 12) + 12}s`;

    container.appendChild(rune);
  }
});
