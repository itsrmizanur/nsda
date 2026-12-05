document.addEventListener("DOMContentLoaded", () => {
  const dateTime = document.getElementById("currentDateTime");
  if (dateTime) {
    const updateTime = () => {
      dateTime.textContent = new Intl.DateTimeFormat(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date());
    };
    updateTime();
    window.setInterval(updateTime, 60000);
  }

  document.querySelectorAll(".membership-details").forEach((details) => {
    const summary = details.querySelector("summary");
    const syncExpandedState = () => {
      summary.setAttribute("aria-expanded", String(details.open));
    };
    syncExpandedState();
    details.addEventListener("toggle", syncExpandedState);
  });

  const matcher = document.getElementById("plantMatcher");
  if (matcher) {
    matcher.addEventListener("submit", (event) => {
      event.preventDefault();
      const answers = new FormData(matcher);
      const pets = answers.get("pets") === "yes";
      const light = answers.get("light");
      const care = answers.get("care");
      let plant = "Monstera Deliciosa";
      let detail = "A statement-making favorite for bright, indirect light.";
      if (pets) {
        plant = light === "bright" ? "Bird’s Nest Fern" : "Calathea";
        detail =
          "A pet-friendlier leafy companion. Keep it away from direct sun.";
      } else if (care === "easy" && light !== "bright") {
        plant = "Snake Plant";
        detail =
          "A resilient, low-fuss plant that is happy in a range of light.";
      } else if (light === "low") {
        plant = "ZZ Plant";
        detail = "A calm, low-light pick that asks for very little.";
      } else if (care === "lots" || light === "bright") {
        plant = "Fiddle Leaf Fig";
        detail = "A sun-loving statement plant for your bright spot.";
      } else if (care === "easy") {
        plant = "Golden Pothos";
        detail = "An adaptable trailing plant with an easygoing nature.";
      }
      const result = document.getElementById("matcherResult");
      result.textContent = "";
      const recommendation = document.createElement("strong");
      recommendation.textContent = `Your match: ${plant}. `;
      const description = document.createTextNode(`${detail} `);
      const link = document.createElement("a");
      link.href = "product.html";
      link.textContent = "Meet your new green friend";
      result.append(recommendation, description, link);
    });
  }

  const addToCart = document.getElementById("addToCart");
  if (addToCart) {
    addToCart.addEventListener("click", () => {
      addToCart.textContent = "Added to cart (demo)";
      window.setTimeout(() => {
        addToCart.textContent = "Add to Cart";
      }, 1800);
    });
  }

  const tipForm = document.getElementById("tipForm");
  if (tipForm) {
    tipForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("tipName").value.trim();
      const message = document.getElementById("tipMessage").value.trim();
      const file = document.getElementById("tipPhoto").files[0];
      const entry = document.createElement("article");
      entry.className = "tip-entry";
      const header = document.createElement("div");
      header.className = "tip-entry-top";
      const author = document.createElement("strong");
      author.textContent = name;
      const timestamp = document.createElement("span");
      timestamp.textContent = "Just now";
      const note = document.createElement("p");
      note.textContent = message;
      header.append(author, timestamp);
      entry.append(header, note);
      if (file && file.type.startsWith("image/")) {
        const photo = document.createElement("img");
        photo.className = "tip-photo";
        photo.alt = `Photo shared by ${name}`;
        photo.src = URL.createObjectURL(file);
        entry.append(photo);
      }
      const tipList = document.getElementById("tipList");
      tipList.querySelector(".tip-empty")?.remove();
      tipList.prepend(entry);
      tipForm.reset();
    });
  }

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      bootstrap.Modal.getOrCreateInstance(
        document.getElementById("contactSuccessModal"),
      ).show();
      contactForm.reset();
    });
  }

  const chatForm = document.getElementById("chatForm");
  if (chatForm) {
    const chatMessages = document.getElementById("chatMessages");
    const starterMarkup =
      '<div class="chat-bubble bot-bubble">Hi there! I\'m a plant-care demo, not a live person. What can I help with?</div><div class="quick-questions"><button type="button" data-question="How often should I water?">Watering</button><button type="button" data-question="How do I find the right light?">Light</button><button type="button" data-question="Which plants are pet-friendly?">Pet-friendly plants</button></div>';
    const replies = [
      {
        match: /water|watering|thirst/i,
        text: "Check the top inch or two of soil first. If it feels dry, water thoroughly and let excess drain. Each plant and home is a little different.",
      },
      {
        match: /light|sun|bright|window/i,
        text: "Bright, indirect light is a happy starting point for many houseplants. A spot near a bright window, out of harsh direct afternoon sun, often works well.",
      },
      {
        match: /pet|cat|dog|safe|toxic/i,
        text: "A few popular pet-friendlier choices include spider plants, calatheas, and bird’s nest ferns. Check each plant variety and keep nibbling pets in mind.",
      },
      {
        match: /yellow|brown|leaf/i,
        text: "Leaves can change for several reasons, including watering, light, or normal aging. Check the soil and recent changes first; avoid changing everything at once.",
      },
      {
        match: /repot|pot|soil/i,
        text: "Repot when roots crowd drainage holes or the plant dries out unusually fast. Choose a pot only one size larger, with drainage.",
      },
    ];
    const addBubble = (text, className) => {
      const bubble = document.createElement("div");
      bubble.className = `chat-bubble ${className}`;
      bubble.textContent = text;
      chatMessages.append(bubble);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    };
    const replyTo = (question) =>
      replies.find((item) => item.match.test(question))?.text ||
      "Try asking about watering, light, pet-friendly plants, yellow leaves, or repotting. For personal help, email our plant team.";
    const askQuestion = (question) => {
      addBubble(question, "user-bubble");
      window.setTimeout(() => addBubble(replyTo(question), "bot-bubble"), 350);
    };
    const bindQuickQuestions = () =>
      chatMessages
        .querySelectorAll(".quick-questions button")
        .forEach((button) =>
          button.addEventListener("click", () =>
            askQuestion(button.dataset.question),
          ),
        );
    bindQuickQuestions();
    chatForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const input = document.getElementById("chatInput");
      const question = input.value.trim();
      if (!question) return;
      askQuestion(question);
      input.value = "";
    });
    document.getElementById("clearChat").addEventListener("click", () => {
      chatMessages.innerHTML = starterMarkup;
      bindQuickQuestions();
    });
  }
});
