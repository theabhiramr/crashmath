// Variables for question statistics
var totalQuestions = 127;
var averageAcceptance = "87%";
var username = "mtg482";
var email = "mtg482@drexel.edu";
var accountCreationDate = "06/02/2023";
var streak = "8 days";
var favoriteTopic = "Calculus";
var weakness = "Trigonometry";
var mostSolvedInADay = 20;

const apiUrl = "https://api.openai.com/v1/engines/text-davinci-003/completions";
const apiKey = "";
const model = "text-davinci-003";

var questionCounts = {
  algebra: 75,
  geometry: 45,
  trigonometry: 30,
  calculus1: 20,
  calculus2: 25,
};

async function getBotResponse(userMessage) {
  const response = await fetch(apiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      prompt:
        "You are a helpful assistant for a website called CrashMath.\nUser: " +
        userMessage,
      max_tokens: 80,
    }),
  });
  const data = await response.json();
  return (
    data.choices[0]?.text?.trim() ||
    "Sorry, I did not receive a response from the API."
  );
}

function setInnerHTML() {
  onValue(totalQuestions, (snapshot) => {
    const data = snapshot.val();
  });
  document.getElementById("total-questions").textContent = totalQuestions;
  document.getElementById("average-acceptance").textContent = averageAcceptance;
  document.getElementById("username").textContent = username;
  document.getElementById("email").textContent = email;
  document.getElementById("accountCreationDate").textContent =
    accountCreationDate;
  document.getElementById("streak").textContent = streak;
  document.getElementById("favoriteTopic").textContent = favoriteTopic;
  document.getElementById("weakness").textContent = weakness;
  document.getElementById("mostSolvedInADay").textContent = mostSolvedInADay;
}

// Function to update question statistics in the HTML
function updateQuestionStats() {
  // Update total questions
  setInnerHTML();
  // Update question counts by topic
  var questionTopicsList = document.getElementById("question-topics-list");
  questionTopicsList.innerHTML = "";

  var questionTopics = Object.keys(questionCounts);
  questionTopics.forEach(function (topic) {
    var topicCount = questionCounts[topic];

    var listItem = document.createElement("li");

    var topicElement = document.createElement("span");
    topicElement.className = "topic";
    topicElement.textContent = capitalizeFirstLetter(topic) + ": ";
    listItem.appendChild(topicElement);

    var progressBarContainer = document.createElement("div");
    progressBarContainer.className = "progress-bar";

    var progressBar = document.createElement("div");
    progressBar.className = "progress";
    progressBar.style.width = "0%";
    progressBar.id = topic + "-progress";
    progressBarContainer.appendChild(progressBar);

    listItem.appendChild(progressBarContainer);

    var percentageElement = document.createElement("span");
    percentageElement.className = "percentage";
    percentageElement.id = topic + "-count";
    listItem.appendChild(percentageElement);

    questionTopicsList.appendChild(listItem);

    var topicPercentage = (topicCount / totalQuestions) * 100;
    progressBar.style.width = topicPercentage + "%";
    percentageElement.textContent = topicCount;
  });
}

// Function to capitalize the first letter of a string
function capitalizeFirstLetter(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

// Function to generate suggestions
function generateSuggestions() {
  if (document.querySelector("#generate-btn").innerHTML != "Loading...") {
    var suggestionsList = document.getElementById("suggestions-list");
    document.querySelector("#generate-btn").innerHTML = "Loading...";

    // Clear previous suggestions
    suggestionsList.innerHTML = "";

    const AIprompt = `You are a helpful asistant for a math website. You have to create a feedback using the given information about a 
    user to improve themselves. Here are some information about the user: Account Creation Date: ${accountCreationDate}, Streak: ${streak}, Favorite Topic: ${favoriteTopic}, 
    Average Acceptance Rate (Accepted Submissons Count/Total Submisson Count): ${averageAcceptance}, Total Math Questions Solved: ${totalQuestions}, 
    Estimated Weakness(topic with the lowest acceptance rate): ${weakness}
    
    You are expected to give a couple short one sentence feedback to the user to improve themselves. Refer the user as "you". R
    espond only by generating feedback sentences seperated by _ symbol. For instance: sentence one_sentence two_sentence three. Please make your sentences pretty short.
    Remember, Only include feebacks seperated by _ in your answer. Do not write anything else.`;

    getBotResponse(AIprompt)
      .then((response) => {
        console.log(response);
        const suggestions = response.split("_");
        console.log(suggestions);

        suggestions.forEach(function (suggestion) {
          var suggestionItem = document.createElement("div");
          suggestionItem.className = "suggestion-item";
          suggestionItem.textContent = "> " + suggestion;
          suggestionsList.appendChild(suggestionItem);
        });
        document.querySelector("#generate-btn").innerHTML =
          "Regenerate Suggestions";
      })
      .catch((err) => {
        console.error(err);
      });
  } else {
    console.log("Still loading!");
  }
}

// Update question statistics initially
updateQuestionStats();
