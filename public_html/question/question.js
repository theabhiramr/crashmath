const urlParams = new URLSearchParams(window.location.search);
const questionId = urlParams.get("id");
console.log(questionId);

document.getElementById("description-tab").addEventListener("click", function() {
  switchTab("description");
});

document.getElementById("solutions-tab").addEventListener("click", function() {
  switchTab("solutions");
});

document.getElementById("discussion-tab").addEventListener("click", function() {
  switchTab("discussion");
});

function switchTab(tabName) {
  const tabs = ["description", "solutions", "discussion"];
  
  for (let i = 0; i < tabs.length; i++) {
    const tab = document.getElementById(tabs[i]);
    const tabButton = document.getElementById(tabs[i] + "-tab");
    
    if (tabs[i] === tabName) {
      tab.style.display = "block";
      tabButton.classList.add("active");
    } else {
      tab.style.display = "none";
      tabButton.classList.remove("active");
    }
  }
}

var attemptCount = 0
document.querySelector(".submit-button > button").addEventListener("click", ()=>{
  attemptCount++;
  document.querySelector("#attemptCount > div").innerHTML = attemptCount;
});
