console.log("Service worker started ✅");

let activeTab = "";
let startTime = Date.now();

// Wake up extension when installed
chrome.runtime.onInstalled.addListener(() => {
  console.log("Extension Installed 🚀");
});

// Wake up extension when Chrome starts
chrome.runtime.onStartup.addListener(() => {
  console.log("Chrome Started 🚀");
});

// Get blocked sites from storage
async function getBlockedSites(){
  const data = await chrome.storage.local.get("blocked");
  return data.blocked || [];
}

// When user switches tab
chrome.tabs.onActivated.addListener(async (info) => {
  const tab = await chrome.tabs.get(info.tabId);
  if(!tab.url || !tab.url.startsWith("http")) return;
  trackTime(tab.url);
});

// When tab URL changes
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if(changeInfo.status === "complete" && tab.url){
    trackTime(tab.url);
  }
});

async function trackTime(url){
  const now = Date.now();
  const timeSpent = now - startTime;

  if(activeTab){
    sendToBackend(activeTab, timeSpent);
  }

  if (!url || !url.startsWith("http")) return;

  const hostname = new URL(url).hostname.replace("www.", "");
  activeTab = hostname;
  startTime = now;

  // BLOCK SITES
  const blockedSites = await getBlockedSites();

  if(blockedSites.includes(hostname)){
    chrome.tabs.update({ url: chrome.runtime.getURL("blocked.html") });
  }
}

// Send data to backend
async function sendToBackend(site,time){
  const data = await chrome.storage.local.get("token");
  const token = data.token;

  if(!token) return;

  fetch("http://localhost:5000/api/activity/save",{
    method:"POST",
    headers:{
      "Content-Type":"application/json",
      "authorization": token
    },
    body: JSON.stringify({site,timeSpent:time})
  });
}
