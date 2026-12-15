const messagesContainer = document.getElementById("messages");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

const apiUrl = "https://api.openai.com/v1/engines/text-davinci-003/completions";
const apiKey = "";
const model = "text-davinci-003";
var gptPrompt;

function appendMessage(message, isUser) {
  const messageElement = document.createElement("li");
  messageElement.classList.add(isUser ? "user-message" : "bot-message");
  messageElement.innerText = message;
  messagesContainer.appendChild(messageElement);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

async function sendMessage() {
  const userMessage = userInput.value;
  userInput.value = "";

  appendMessage(userMessage, true);
  const botMessage = await getBotResponse(userMessage);
  appendMessage(botMessage, false);
}

async function getBotResponse(userMessage) {
  const prompt = [
    `You are a helpful assistant for a website called CrashMath. ${gptPrompt}`,
    userMessage,
  ];

  const response = await fetch(apiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      prompt: prompt,
      max_tokens: 50,
    }),
  });

  const data = await response.json();
  return (
    data.choices[0]?.text?.trim() ||
    "Sorry, I did not receive a response from the API."
  );
}

sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    sendMessage();
  }
});
