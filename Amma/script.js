const openButton = document.querySelector("#open-surprise");
const welcome = document.querySelector("#welcome");
const surprise = document.querySelector("#surprise");
const letterSection = document.querySelector("#letter");
const letterCopy = document.querySelector("#letter-copy");
const typingCursor = document.querySelector("#typing-cursor");
const showLetterButton = document.querySelector("#show-letter");
const giftButton = document.querySelector("#gift-button");
const giftMessage = document.querySelector("#gift-message");
const giftHint = document.querySelector("#gift-hint");
const ambient = document.querySelector("#ambient");

const letter = [
  "Thank you for every little thing you do, and for all the big things I may not have known how to thank you for. You have given me comfort when I needed it, courage when I doubted myself, and a love that has always felt like home.",
  "I hope you know how deeply you are cherished — not only today, but in every ordinary moment, every warm meal, every kind word, and every time you make everything feel a little brighter. I am so lucky to be your daughter, and I will always be grateful that I get to call you Amma.",
  "May this birthday bring you all the softness, laughter, and happiness your beautiful heart deserves. I love you more than words could ever say."
].join("\n\n");

let typingTimer;
let letterStarted = false;
let letterFinished = false;

function finishLetter() {
  window.clearInterval(typingTimer);
  letterCopy.textContent = letter;
  typingCursor.classList.add("is-done");
  showLetterButton.hidden = true;
  letterFinished = true;
}

function startTyping() {
  if (letterStarted || letterFinished) return;
  letterStarted = true;

  let position = 0;
  typingTimer = window.setInterval(() => {
    letterCopy.textContent = letter.slice(0, position + 1);
    position += 1;

    if (position >= letter.length) {
      window.clearInterval(typingTimer);
      typingCursor.classList.add("is-done");
      showLetterButton.hidden = true;
      letterFinished = true;
    }
  }, 24);
}

function addFallingFlowers() {
  const flowers = ["✿", "❀", "✽", "♥"];

  for (let index = 0; index < 18; index += 1) {
    const flower = document.createElement("span");
    flower.className = "falling-petal";
    flower.textContent = flowers[index % flowers.length];
    flower.style.left = `${Math.random() * 100}%`;
    flower.style.fontSize = `${0.75 + Math.random() * 0.85}rem`;
    flower.style.setProperty("--fall-duration", `${8 + Math.random() * 8}s`);
    flower.style.setProperty("--fall-delay", `${Math.random() * -14}s`);
    flower.style.setProperty("--sway", `${Math.round(Math.random() * 100 - 50)}px`);
    ambient.append(flower);
  }
}

openButton.addEventListener("click", () => {
  document.body.classList.add("has-open");
  welcome.setAttribute("aria-hidden", "true");
  surprise.setAttribute("aria-hidden", "false");
  addFallingFlowers();
  window.setTimeout(() => {
    document.querySelector("#birthday-title").focus({ preventScroll: true });
  }, 300);
});

showLetterButton.addEventListener("click", finishLetter);

giftButton.addEventListener("click", () => {
  const isOpen = giftButton.getAttribute("aria-expanded") === "true";
  giftButton.setAttribute("aria-expanded", String(!isOpen));
  giftButton.classList.toggle("is-open", !isOpen);
  giftMessage.hidden = isOpen;
  giftHint.textContent = isOpen ? "Tap to open your gift" : "Your gift is open!";
});

if ("IntersectionObserver" in window) {
  const letterObserver = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        startTyping();
        letterObserver.disconnect();
      }
    },
    { threshold: 0.25 }
  );
  letterObserver.observe(letterSection);
} else {
  startTyping();
}

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  startTyping();
}
