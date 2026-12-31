function greeting(hour, name) {
  if (hour < 3) return `Au dodo, ${name} !`;
  if (hour < 6) return `C’est l’heure du réveil, ${name}`;
  if (hour < 12) return `Bonjour ${name}`;
  if (hour < 14) return `Bon appétit ${name}`;
  if (hour < 18) return `Bon après-midi ${name}`;
  if (hour < 22) return `Bonne soirée ${name}`;
  return `Bonne nuit ${name}`;
}

function updateClock() {
  const now = new Date();

  document.querySelector("time").textContent = now.toLocaleTimeString("fr-FR", {
    hour: "2-digit", minute: "2-digit"
  });
  document.querySelector("#date").textContent = now.toLocaleDateString("fr-FR", {
    weekday: "long", day: "numeric", month: "long"
  });
  document.querySelector("#greeting").textContent = greeting(now.getHours(), "Guillaume");

  setTimeout(updateClock, 60000 - now.getTime() % 60000);
}

updateClock();
