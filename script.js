/* ================= SUBSCRIBE FORM (NEWS PAGE) ================= */

const subscribeForm = document.getElementById("subscribeForm");

if (subscribeForm) {

let nameInput = document.getElementById("name");
let emailInput = document.getElementById("email");
let message = document.getElementById("formMessage");

let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

/* ===== Name Validation ===== */

nameInput.addEventListener("input", function(){

if(nameInput.value.trim() === ""){
message.innerText = "Name cannot be empty";
message.style.color = "red";
}
else{
message.innerText = "";
}

});


/* ===== Email Validation ===== */

emailInput.addEventListener("input", function(){

if(emailInput.value.trim() === ""){
message.innerText = "Email cannot be empty";
message.style.color = "red";
}

else if(!emailPattern.test(emailInput.value)){
message.innerText = "Enter a valid email address";
message.style.color = "red";
}

else{
message.innerText = "Email looks good!";
message.style.color = "lightgreen";
}

});


/* ===== Final Submit Validation ===== */

subscribeForm.addEventListener("submit", function(event){

event.preventDefault();

let name = nameInput.value.trim();
let email = emailInput.value.trim();

if(name === "" || !emailPattern.test(email)){
message.innerText = "Please correct the form before submitting";
message.style.color = "red";
return;
}

localStorage.setItem("subscriberName", name);

message.innerText = "Subscription successful!";
message.style.color = "lightgreen";

subscribeForm.reset();

});

}


/* ================= FAVORITE TEAM SAVE ================= */

const teamSelect = document.getElementById("teamSelect");

function saveTeam(){

if(!teamSelect) return;

let team = teamSelect.value;

if(team === ""){
document.getElementById("favMessage").innerText = "Please select a team";
return;
}

localStorage.setItem("favTeam", team);

document.getElementById("favMessage").innerText =
"Favourite team saved!";

}


/* ================= PAGE LOAD ================= */

document.addEventListener("DOMContentLoaded", function(){

let favTeam = localStorage.getItem("favTeam");


/* ================= HOME PAGE ================= */

if(teamSelect && favTeam){

teamSelect.value = favTeam;

let msg = document.getElementById("favMessage");
if(msg){
msg.innerText = "Welcome back " + favTeam + " fan!";
}

}


/* ================= POINTS TABLE ================= */

let pointsTable = document.getElementById("pointsTable");

if(pointsTable){

let rows = pointsTable.querySelectorAll("tbody tr");

/* top 4 qualification */

for(let i=0;i<4;i++){
if(rows[i]){
rows[i].classList.add("qualified");
}
}

/* favorite team highlight */

if(favTeam){

rows.forEach(row => {

if(row.dataset.team === favTeam){
row.classList.add("favorite-team-row");
}

});

}

}


/* ================= FIXTURES ================= */

let matchCards = document.querySelectorAll(".match-card");

if(matchCards.length > 0 && favTeam){

matchCards.forEach(card => {

let text = card.innerText;

if(text.includes(favTeam)){
card.classList.add("favorite-match");
}

});

}


/* ================= TEAM CARDS ================= */

let teamCards = document.querySelectorAll(".team");

if(teamCards.length > 0 && favTeam){

teamCards.forEach(card => {

if(card.dataset.team === favTeam){
card.classList.add("favorite-team-card");
}

});

}


/* ================= INDEX TOP 4 ================= */

let topTeams = document.querySelectorAll(".home-team-card");

if(topTeams.length > 0 && favTeam){

topTeams.forEach(card => {

if(card.dataset.team === favTeam){
card.classList.add("favorite-team-card");
}

});

}


/* ================= THEME TOGGLE ================= */

const themeToggle = document.getElementById("themeToggle");

let savedTheme = localStorage.getItem("theme") || "dark";

applyTheme(savedTheme);

if(themeToggle){

themeToggle.addEventListener("click", function(){

let currentTheme = document.body.dataset.theme === "light" ? "dark" : "light";

applyTheme(currentTheme);

localStorage.setItem("theme", currentTheme);

});

}

function applyTheme(theme){

if(theme === "light"){

document.body.style.backgroundColor = "#ffffff";
document.body.dataset.theme = "light";

if(themeToggle){
themeToggle.textContent = "🌙";
}

}

else{

document.body.style.backgroundColor = "#0f172a";
document.body.dataset.theme = "dark";

if(themeToggle){
themeToggle.textContent = "☀️";
}

}

}

});