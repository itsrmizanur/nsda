document.addEventListener("DOMContentLoaded", () => {
  const timeElements = document.querySelectorAll(".current-time");

  function updateTime() {
    const now = new Date();
    const formatted = new Intl.DateTimeFormat(undefined, {
      dateStyle: "medium",
      timeStyle: "short"
    }).format(now);

    timeElements.forEach((element) => {
      element.dateTime = now.toISOString();
      element.textContent = formatted;
    });
  }

  updateTime();
  window.setInterval(updateTime, 30000);

  const matchForm = document.querySelector("#match-form");
  if (matchForm) {
    matchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const sunlight = document.querySelector("#sunlight").value;
      const care = document.querySelector("#care").value;
      const pets = document.querySelector("#pets").value;
      let plant = "Pothos";

      if (pets === "yes") {
        plant = "Calathea";
      } else if (sunlight === "low") {
        plant = "ZZ Plant";
      } else if (care === "hands-on" || sunlight === "sunny") {
        plant = "Bird of Paradise";
      } else if (care === "regular") {
        plant = "Monstera Deliciosa";
      }

      const careNote = pets === "yes"
        ? "It’s considered a pet-friendlier pick; still discourage nibbling on any houseplant."
        : "Give it a spot with the light you selected and let the soil guide your watering.";
      const result = document.querySelector("#match-result");
      result.replaceChildren();
      const heading = document.createElement("strong");
      heading.textContent = `Your match: ${plant}. `;
      result.append(heading, document.createTextNode(careNote));
    });
  }

  const clubForm = document.querySelector("#club-form");
  if (clubForm) {
    clubForm.addEventListener("submit", (event) => {
      event.preventDefault();
      document.querySelector("#club-feedback").textContent = "You’re on the list. Watch your inbox for a little green note.";
      clubForm.reset();
    });
  }

  const cartForm = document.querySelector("#cart-form");
  if (cartForm) {
    cartForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const sizePrice = Number(document.querySelector("#plant-size").value);
      const addonPrice = [...cartForm.querySelectorAll("input[name='addon']:checked")]
        .reduce((total, addon) => total + Number(addon.value), 0);
      const total = new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(sizePrice + addonPrice);
      document.querySelector("#cart-feedback").textContent = `Added to your demo cart · ${total}.`;
    });
  }

  const tipForm = document.querySelector("#tip-form");
  if (tipForm) {
    tipForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.querySelector("#tip-name").value.trim();
      const text = document.querySelector("#tip-text").value.trim();
      const photoUrl = document.querySelector("#tip-photo").value.trim();
      const entry = document.createElement("article");
      const content = document.createElement("div");
      const author = document.createElement("strong");
      const tip = document.createElement("p");

      entry.className = "tip-entry";
      author.textContent = name;
      tip.textContent = text;
      content.append(author, tip);

      if (photoUrl) {
        try {
          const parsedUrl = new URL(photoUrl);
          if (parsedUrl.protocol === "https:" || parsedUrl.protocol === "http:") {
            const image = document.createElement("img");
            image.src = parsedUrl.href;
            image.alt = `Plant photo shared by ${name}`;
            image.loading = "lazy";
            content.append(image);
          }
        } catch {
          document.querySelector("#tip-photo").setCustomValidity("Enter a valid photo URL.");
          document.querySelector("#tip-photo").reportValidity();
          return;
        }
      }

      entry.append(content);
      document.querySelector("#tip-list").prepend(entry);
      tipForm.reset();
      document.querySelector("#tip-photo").setCustomValidity("");
    });
    document.querySelector("#tip-photo").addEventListener("input", (event) => event.target.setCustomValidity(""));
  }

  const contactForm = document.querySelector("#contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      window.alert("Thanks for reaching out! This demo form does not send messages, but your note is ready to go.");
      contactForm.reset();
    });
  }

  const chatForm = document.querySelector("#chat-form");
  if (chatForm) {
    chatForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const input = document.querySelector("#chat-input");
      const message = input.value.trim();
      if (!message) return;

      const messages = document.querySelector("#chat-messages");
      const userMessage = document.createElement("p");
      userMessage.className = "chat-message user-message";
      userMessage.textContent = message;
      messages.append(userMessage);

      const reply = document.createElement("p");
      const lowerMessage = message.toLowerCase();
      reply.className = "chat-message specialist-message";
      if (lowerMessage.includes("pet") || lowerMessage.includes("cat") || lowerMessage.includes("dog")) {
        reply.textContent = "Pet safety matters. Check a plant’s toxicity before bringing it home, and keep unfamiliar leaves out of reach.";
      } else if (lowerMessage.includes("water")) {
        reply.textContent = "A good starting point is checking the top inch or two of soil. Water when it feels dry, and make sure excess can drain away.";
      } else {
        reply.textContent = "For most leafy houseplants, bright indirect light is a great starting point. Tell me the plant name and I can narrow it down.";
      }
      messages.append(reply);
      messages.scrollTop = messages.scrollHeight;
      input.value = "";
    });
  }
});