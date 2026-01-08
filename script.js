console.log("Day 3 JavaScript started");

let memberCount = 0;
let countText = document.getElementById("Members");

document.getElementById("joinBtn").addEventListener("click", function () {
  alert("Thanks for your interest!");
});

let button = document.querySelectorAll(".addBtn");
button.forEach(function (btn) {
  btn.addEventListener("click", function (){
  if (btn.innerText === "Join Program") {
      memberCount = memberCount + 1;
      countText.innerText = "Members: " + memberCount;
      btn.innerText = "Joined ✔";
    } else {
      memberCount = memberCount - 1;
      countText.innerText = "Members: " + memberCount;
      btn.innerText = "Join Program";
    }

  });
});