let lastActivityTime = Date.now();
let isUserActive = true;

function userActive() {
    lastActivityTime = Date.now();
    if (!isUserActive) {
        isUserActive = true;
        chrome.runtime.sendMessage({ type: "USER_ACTIVE" });
    }
}

window.addEventListener("mousemove", userActive);
window.addEventListener("keydown", userActive);
window.addEventListener("scroll", userActive);
window.addEventListener("click", userActive);

document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        isUserActive = false;
        chrome.runtime.sendMessage({ type: "USER_IDLE" });
    } else {
        userActive();
    }
});
