document.addEventListener("DOMContentLoaded", () => {

const API = "http://localhost:5000/api";

// get elements AFTER DOM loads
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const authSection = document.getElementById("authSection");
const dashboard = document.getElementById("dashboard");
const logoutBtn = document.getElementById("logoutBtn");
const addSite = document.getElementById("addSite");
const siteInput = document.getElementById("siteInput");
const blockedList = document.getElementById("blockedList");
const reportBtn = document.getElementById("reportBtn");
const report = document.getElementById("report");
const loginBtn = document.getElementById("loginBtn");
const registerBtn = document.getElementById("registerBtn");

// check login on open
(async () => {
  const data = await chrome.storage.local.get("token");
  if(data.token) showDashboard();
})();

// LOGIN
loginBtn.onclick = async () => {
  const res = await fetch(API+"/auth/login",{
    method:"POST",
    headers:{ "Content-Type":"application/json" },
    body: JSON.stringify({
      email: emailInput.value,
      password: passwordInput.value
    })
  });

  const data = await res.json();
  await chrome.storage.local.set({token: data.token});
  showDashboard();
};

// REGISTER
registerBtn.onclick = async () => {
  await fetch(API+"/auth/register",{
    method:"POST",
    headers:{ "Content-Type":"application/json" },
    body: JSON.stringify({
      email: emailInput.value,
      password: passwordInput.value
    })
  });
  alert("Registered! Now login.");
};

function showDashboard(){
  authSection.style.display = "none";
  dashboard.style.display = "block";
  loadBlockedSites();
}

// LOGOUT
logoutBtn.onclick = async ()=>{
  await chrome.storage.local.remove("token");
  location.reload();
};

// ADD BLOCK SITE
addSite.onclick = async ()=>{
  const site = siteInput.value.replace("www.","");
  let data = await chrome.storage.local.get("blocked");
  let sites = data.blocked || [];
  sites.push(site);
  await chrome.storage.local.set({blocked:sites});
  loadBlockedSites();
};

// SHOW BLOCKED SITES
async function loadBlockedSites(){
  const data = await chrome.storage.local.get("blocked");
  const list = data.blocked || [];
  blockedList.innerHTML="";
  list.forEach(site=>{
    blockedList.innerHTML += `<li>${site}</li>`;
  });
}

// GET REPORT
reportBtn.onclick = async ()=>{
  const data = await chrome.storage.local.get("token");
  const res = await fetch(API+"/activity/report",{
    headers:{ "authorization": data.token }
  });

  const reportData = await res.json();
  report.innerHTML="";
  reportData.forEach(d=>{
    report.innerHTML += `<p>${d.site} : ${(d.timeSpent/60000).toFixed(1)} mins</p>`;
  });
};

});
