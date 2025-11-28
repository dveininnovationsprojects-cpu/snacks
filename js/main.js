
document.addEventListener("DOMContentLoaded", () => {
  initYear();
  initNav();
  initChatbot();
  initContactForm();
});

function initYear() {
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
}

function initNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });
}

function initChatbot() {
  const root = document.getElementById("chatbot-root");
  if (!root) return;

  const toggle = document.createElement("button");
  toggle.className = "chatbot-toggle";
  toggle.textContent = "🍟";
  root.appendChild(toggle);

  const win = document.createElement("div");
  win.className = "chatbot-window";
  win.style.display = "none";
  win.innerHTML = `
    <div class="chatbot-header">
      <span>CrispVerse Snack Buddy</span>
      <small style="font-size:0.7rem;">Flavours · Formats · Occasions</small>
    </div>
    <div class="chatbot-body" id="chatBody"></div>
    <div class="chatbot-input">
      <input type="text" id="chatInput" placeholder="Ask: spicy, cheesy, kids, office, baked..." />
      <button id="chatSend">Send</button>
    </div>
  `;
  root.appendChild(win);

  const body = win.querySelector("#chatBody");
  const input = win.querySelector("#chatInput");
  const send = win.querySelector("#chatSend");

  function addMessage(text, type) {
    const msg = document.createElement("div");
    msg.className = "chat-msg " + type;
    msg.textContent = text;
    body.appendChild(msg);
    body.scrollTop = body.scrollHeight;
  }

  addMessage(
    "Hey! I’m your CrispVerse Snack Buddy. Tell me if you’re in the mood for spicy, cheesy, classic or baked snacks, and I’ll suggest ideas from this site.",
    "bot"
  );

  toggle.addEventListener("click", () => {
    win.style.display = win.style.display === "none" ? "flex" : "none";
  });

  function handleSend() {
    const text = input.value.trim();
    if (!text) return;
    addMessage(text, "user");
    input.value = "";
    respondToUser(text, addMessage);
  }

  send.addEventListener("click", handleSend);
  input.addEventListener("keyup", (e) => {
    if (e.key === "Enter") handleSend();
  });
}

function respondToUser(text, addMessage) {
  const t = text.toLowerCase();

  if (t.includes("spicy") || t.includes("masala") || t.includes("peri")) {
    addMessage(
      "Spice squad picks: Peri Peri Tadka, Street Masala Ridges, Spicy Rings and Chilli Lime Triangles. Perfect with chai or cold drinks.",
      "bot"
    );
  } else if (t.includes("cheese") || t.includes("cheesy")) {
    addMessage(
      "Cheese galaxy favourites: Cheese Blast Balls, Tangy Cheese Puffs and Cream & Chives Chips from our Cheese Galaxy flavour world.",
      "bot"
    );
  } else if (t.includes("kids") || t.includes("birthday") || t.includes("party")) {
    addMessage(
      "For kids’ parties, go big on puffs and cheese balls. Our Kids’ Party Pack idea in the Combos page is a great starting point.",
      "bot"
    );
  } else if (t.includes("office") || t.includes("work") || t.includes("drawer") || t.includes("wfh")) {
    addMessage(
      "Office drawer squad: a mix of single-serve classic chips plus a couple of baked multigrain packs from the Multigrain & Baked section.",
      "bot"
    );
  } else if (t.includes("baked") || t.includes("multigrain") || t.includes("healthy") || t.includes("light")) {
    addMessage(
      "Lighter-side picks: Chilli Lime Triangles, Herbed Jowar Crisps and Ragi Nacho Scoops. All in the Multigrain & Baked lineup.",
      "bot"
    );
  } else {
    addMessage(
      "Nice! This demo bot can’t place real orders, but you can browse Products, Flavours and Combos to plan your snack haul, then connect this site to your actual e-commerce backend.",
      "bot"
    );
  }
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been recorded for this demo site. In production, this would be sent to the CrispVerse team.");
    form.reset();
  });
}
