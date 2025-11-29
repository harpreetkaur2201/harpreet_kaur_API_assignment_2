'use strict';

const consentBox = document.getElementById("consent-dialog");
const settingsBox = document.getElementById("settings-dialog");

const acceptButton = document.getElementById("accept-btn");
const declineButton = document.getElementById("decline-btn");
const settingsButton = document.getElementById("settings-btn");

const saveSettingsButton = document.getElementById("save-settings-btn");
const closeSettingsButton = document.getElementById("close-settings-btn");

const preferencesOption = document.getElementById("preferences-checkbox");
const analyticsOption = document.getElementById("analytics-checkbox");
const marketingOption = document.getElementById("marketing-checkbox");
const securityOption = document.getElementById("security-checkbox");
const performanceOption = document.getElementById("performance-checkbox");

const COOKIE_LIFETIME = 15;

function setCookie(name, value, seconds = COOKIE_LIFETIME) {
    const date = new Date();
    date.setSeconds(date.getSeconds() + seconds);
    document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; path=/; expires=${date.toUTCString()}; SameSite=Lax`;
}

function getCookie(name) {
    const cookies = document.cookie.split(';');
    for (let cookie of cookies) {
        let [cookieName, cookieValue] = cookie.split('=').map(c => c.trim());
        if (decodeURIComponent(cookieName) === name) return decodeURIComponent(cookieValue);
    }
    return "";
}

function savePreferences() {
    if (preferencesOption.checked) setCookie("preferences", "enabled");
    if (analyticsOption.checked) setCookie("analytics", "enabled");
    if (marketingOption.checked) setCookie("marketing", "enabled");
    if (securityOption.checked) setCookie("security", "enabled");
    if (performanceOption.checked) setCookie("performance", "enabled");
}

function showBox(box) {
    box.style.display = "flex";
}

function hideBox(box) {
    box.style.display = "none";
}

window.onload = function () {
    let userChoice = getCookie("userChoice");
    if (!userChoice) setTimeout(() => showBox(consentBox), 1000);
};

acceptButton.onclick = function () {
    setCookie("userChoice", "accepted");
    preferencesOption.checked = true;
    analyticsOption.checked = true;
    marketingOption.checked = true;
    securityOption.checked = true;
    performanceOption.checked = true;
    savePreferences();
    hideBox(consentBox);
};

declineButton.onclick = function () {
    setCookie("userChoice", "declined");
    preferencesOption.checked = false;
    analyticsOption.checked = false;
    marketingOption.checked = false;
    securityOption.checked = false;
    performanceOption.checked = false;
    hideBox(consentBox);
};

settingsButton.onclick = function () {
    hideBox(consentBox);
    showBox(settingsBox);
};

saveSettingsButton.onclick = function () {
    setCookie("userChoice", "custom");
    savePreferences();
    hideBox(settingsBox);
};

closeSettingsButton.onclick = function () {
    hideBox(settingsBox);
    showBox(consentBox);
};
