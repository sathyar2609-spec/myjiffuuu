const list = document.getElementById("message-list");

if (Array.isArray(messages) && messages.length) {
  list.innerHTML = messages.map((message, index) => `
    <article class="message-card">
      <div class="card-top">
        <span class="card-number">NOTE ${(index + 1).toString().padStart(2, "0")}</span>
        <span class="card-heart">♡</span>
      </div>
      <h3>${escapeHTML(message.title || "A note for you")}</h3>
      <p>${escapeHTML(message.text || "")}</p>
      <div class="message-date">${escapeHTML(message.date || "")}</div>
    </article>
  `).join("");
} else {
  list.innerHTML = '<div class="empty-state">Your notes will appear here soon. ♡</div>';
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[character]));
}

const surpriseButton = document.getElementById("surprise-button");
const surpriseText = document.getElementById("surprise-text");
let surpriseIndex = -1;

surpriseButton.addEventListener("click", () => {
  if (!Array.isArray(surpriseMessages) || !surpriseMessages.length) return;
  surpriseIndex = (surpriseIndex + 1) % surpriseMessages.length;
  surpriseText.textContent = surpriseMessages[surpriseIndex];
  surpriseText.hidden = false;
});




// Gentle mood check-in: every response gives permission to feel what she feels.
const moodNotes = {
  tired: "Aiyooo madam, rest mode ON. Amma, Appa and you have all been travelling and doing so much. Today, no pressure. Just rest. ❤️",
  low: "It's okay if today feels heavy. You don't have to explain it all or put on a smile. I'm right here, ma. 🫂",
  laugh: "URGENT NOTICE: Mmm Sona delivery service is a lifetime subscription. Cancellation is NOT allowed. 😂❤️",
  hug: "Sending one giant, squishy hug. No advice, no questions, just a hug that lasts as long as you need. 🫂",
  peace: "Konjam slow down, ma. Let the noise settle. You deserve a little quiet, a little rest and a lot of love. 🌿"
};
const moodNote = document.getElementById("mood-note");
document.querySelectorAll(".mood-button").forEach(button => {
  button.addEventListener("click", () => {
    moodNote.textContent = moodNotes[button.dataset.mood] || "Sending love, Jiffy. ♡";
    moodNote.hidden = false;
    makeHeart(button);
  });
});

// Food selection creates a WhatsApp message; it does not place an order.
const foodChoice = document.getElementById("food-choice");
const foodSend = document.getElementById("food-send");
document.querySelectorAll(".food-option").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".food-option").forEach(item => item.classList.remove("selected"));
    button.classList.add("selected");
    const choice = button.dataset.food;
    foodChoice.textContent = `Madam's order: ${choice} 😂`;
    foodChoice.hidden = false;
    const message = encodeURIComponent(`Girllll! My order is: ${choice}. Mmm Sona delivery service, please take note! 😂❤️`);
    foodSend.href = `https://wa.me/?text=${message}`;
    foodSend.hidden = false;
    makeHeart(button);
  });
});

// Cloud-to-rainbow interaction.
const weatherButton = document.getElementById("weather-button");
const weatherResult = document.getElementById("weather-result");
if (weatherButton) {
  weatherButton.addEventListener("click", () => {
    weatherButton.textContent = "🌈";
    weatherResult.hidden = false;
    makeHeart(weatherButton);
  });
}

// A little floating heart appears wherever she taps the page.
document.addEventListener("click", event => {
  if (event.target.closest("button, a")) return;
  makeHeartAt(event.clientX, event.clientY);
});
function makeHeart(element) {
  const rect = element.getBoundingClientRect();
  makeHeartAt(rect.left + rect.width / 2, rect.top + rect.height / 2);
}
function makeHeartAt(x, y) {
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = ["♡", "♥", "✿"][Math.floor(Math.random() * 3)];
  heart.style.left = `${x}px`;
  heart.style.top = `${y}px`;
  document.body.appendChild(heart);
  window.setTimeout(() => heart.remove(), 1200);
}
