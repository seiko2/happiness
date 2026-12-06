const letters = [
  [
    "When you need a smile",
    "That red dress, that smile",
    "You’re looking off to the side in this photo, smiling, and I’m halfway through saying something with my hands. I love that we caught a moment where we were both just being ourselves. And yes, I’m still thinking about that red dress."
  ],
  [
    "When you wish I was there",
    "Come sit with me",
    "I’d pull you a little closer and ask you to tell me the part of your day you haven’t told anyone yet. I want the long version, with all the little detours."
  ],
  [
    "When you want to feel loved",
    "Something I want you to know",
    "Happiness, you make me smile even when there’s nobody around to see it. Sometimes all it takes is your name on my screen. I left this here so you can read it again whenever you want."
  ]
];

const dialog = document.querySelector("dialog");
const title = dialog.querySelector("h2");
const note = dialog.querySelector(".note");

for (const button of document.querySelectorAll("[data-note]")) {
  button.addEventListener("click", () => {
    const [, heading, message] = letters[Number(button.dataset.note)];
    title.textContent = heading;
    note.textContent = message;
    dialog.showModal();
  });
}

const kiss = document.querySelector(".kiss");
const hearts = document.querySelector(".hearts");
const status = document.querySelector(".status");
let kissCount = 0;

kiss.addEventListener("click", () => {
  kiss.classList.remove("sending");
  void kiss.offsetWidth;
  kiss.classList.add("sending");
  hearts.replaceChildren();

  for (let index = 0; index < 10; index++) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = "♥";
    heart.style.setProperty("--x", ((index - 3) * 17) + "px");
    heart.style.setProperty("--y", (-78 - (index % 4) * 22) + "px");
    heart.style.setProperty("--spin", ((index - 4) * 12) + "deg");
    heart.style.setProperty("--size", (17 + (index % 4) * 5) + "px");
    heart.style.setProperty("--delay", (index * 42) + "ms");
    hearts.append(heart);
    setTimeout(() => heart.remove(), 1850);
  }

  kissCount++;
  status.textContent = kissCount === 1 ? "A kiss from Hassan." : "Kisses from Hassan: " + kissCount + ".";
});
