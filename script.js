const chatWindow = document.getElementById("chatWindow");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

function addMessage(text, sender) {
  const msgDiv = document.createElement("div");
  msgDiv.classList.add("message");
  msgDiv.classList.add(sender === "user" ? "user-message" : "bot-message");
  msgDiv.textContent = text;
  chatWindow.appendChild(msgDiv);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function getBotReply(message) {
  const cleanText = message.trim().toLowerCase();

  if (cleanText.includes("hello") || cleanText.includes("hi")) {
    return "Hello! How can I help you with your studies today?";
  } else if (cleanText.includes("time")) {
    const now = new Date();
    return "Current time is " + now.toLocaleTimeString() + ".";
  } else if (cleanText.includes("date")) {
    const now = new Date();
    return "Today's date is " + now.toLocaleDateString() + ".";
  } else if (cleanText.includes("exam") || cleanText.includes("syllabus")) {
    return "Tip: Break your syllabus into daily topics, revise key definitions, and practice past questions.";
  } else if (cleanText.includes("help")) {
    return "Try asking about 'hello', 'time', 'date', 'exam', or 'bye'.";
  } else if (cleanText.includes("bye")) {
    return "Goodbye! Best of luck with your learning.";
  } else {
    return "I didn't quite catch that. Ask me about the time, date, study tips, or type 'help'.";
  }
}

function sendMessage() {
  const text = userInput.value.trim();
  if (!text) return;

  addMessage(text, "user");
  userInput.value = "";
  userInput.focus();

  const reply = getBotReply(text);
  setTimeout(() => {
    addMessage(reply, "bot");
  }, 200);
}

sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    sendMessage();
  }
});

addMessage(
  "Hi! I'm StudyBot. Ask me about the current time, date, or study tips!",
  "bot"
);