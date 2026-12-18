
/* =================================
   FROGSPROXY - BROWSER CONTROLS
================================= */

const tabsContainer = document.getElementById("tabs");
const newTabButton = document.getElementById("newTab");

const urlInput = document.getElementById("urlInput");
const proxyForm = document.getElementById("proxyForm");
const homeForm = document.getElementById("homeForm");
const homeInput = document.getElementById("homeInput");

const welcomeScreen = document.getElementById("welcomeScreen");
const loadingScreen = document.getElementById("loadingScreen");
const pageScreen = document.getElementById("pageScreen");

const message = document.getElementById("message");
const pageTitle = document.getElementById("pageTitle");
const pageAddress = document.getElementById("pageAddress");

const homeButton = document.getElementById("homeButton");
const backButton = document.getElementById("backButton");
const forwardButton = document.getElementById("forwardButton");
const refreshButton = document.getElementById("refreshButton");

// Browser state
let tabs = [];
let activeTabId = 1;
let nextTabId = 2;

// Create a new tab
function createTab() {
  const tab = {
    id: nextTabId++,
    history: [],
    historyIndex: -1
  };

  tabs.push(tab);
  activeTabId = tab.id;

  renderTabs();
  showHome();
}

// Get the active tab
function getActiveTab() {
  return tabs.find(tab => tab.id === activeTabId);
}

// Draw the tab bar
function renderTabs() {
  tabsContainer.querySelectorAll(".tab").forEach(tab => tab.remove());

  tabs.forEach(tab => {
    const button = document.createElement("button");
    button.className =
      "tab" + (tab.id === activeTabId ? " active" : "");
    button.type = "button";

    const label = document.createElement("span");
    label.textContent =
      tab.history.length > 0
        ? new URL(tab.history[tab.historyIndex]).hostname
        : "New Tab";

    const close = document.createElement("span");
    close.className = "tab-close";
    close.textContent = "×";

    close.addEventListener("click", event => {
      event.stopPropagation();
      closeTab(tab.id);
    });

    button.append(label, close);

    button.addEventListener("click", () => {
      activeTabId = tab.id;
      renderTabs();
      displayCurrentPage();
    });

    tabsContainer.insertBefore(button, newTabButton);
  });
}

// Close a tab
function closeTab(id) {
  if (tabs.length === 1) {
    showHome();
    return;
  }

  tabs = tabs.filter(tab => tab.id !== id);

  if (activeTabId === id) {
    activeTabId = tabs[tabs.length - 1].id;
  }

  renderTabs();
  displayCurrentPage();
}

// Show the home screen
function showHome() {
  welcomeScreen.hidden = false;
  loadingScreen.hidden = true;
  pageScreen.hidden = true;

  urlInput.value = "";
}

// Validate an address
function normalizeAddress(value) {
  let address = value.trim();

  if (!address) {
    throw new Error("Please enter a website address.");
  }

  if (!/^https?:\/\//i.test(address)) {
    address = "https://" + address;
  }

  const parsed = new URL(address);

  if (!parsed.hostname.includes(".")) {
    throw new Error("Please enter a valid website address.");
  }

  return parsed.href;
}

// Visit a page in our demo
function navigate(value) {
  let address;

  try {
    address = normalizeAddress(value);
  } catch (error) {
    message.textContent = error.message;
    welcomeScreen.hidden = false;
    loadingScreen.hidden = true;
    pageScreen.hidden = true;
    return;
  }

  const tab = getActiveTab();

  // Remove forward history when visiting a new address
  tab.history = tab.history.slice(0, tab.historyIndex + 1);

  tab.history.push(address);
  tab.historyIndex++;

  renderTabs();
  displayCurrentPage();
}

// Display the current demo page
function displayCurrentPage() {
  const tab = getActiveTab();

  if (!tab || tab.historyIndex < 0) {
    showHome();
    return;
  }

  const address = tab.history[tab.historyIndex];
  const website = new URL(address);

  welcomeScreen.hidden = true;
  loadingScreen.hidden = true;
  pageScreen.hidden = false;

  pageTitle.textContent = website.hostname;
  pageAddress.textContent = address;
  urlInput.value = address;

  message.textContent = "Ready";
}

// Address bar submission
proxyForm.addEventListener("submit", event => {
  event.preventDefault();
  navigate(urlInput.value);
});

// Homepage search submission
homeForm.addEventListener("submit", event => {
  event.preventDefault();
  navigate(homeInput.value);
  homeInput.value = "";
});

// New tab button
newTabButton.addEventListener("click", createTab);

// Home button
homeButton.addEventListener("click", showHome);

// Back button
backButton.addEventListener("click", () => {
  const tab = getActiveTab();

  if (tab && tab.historyIndex > 0) {
    tab.historyIndex--;
    displayCurrentPage();
  }
});

// Forward button
forwardButton.addEventListener("click", () => {
  const tab = getActiveTab();

  if (tab && tab.historyIndex < tab.history.length - 1) {
    tab.historyIndex++;
    displayCurrentPage();
  }
});

// Refresh button
refreshButton.addEventListener("click", () => {
  displayCurrentPage();
});

// Start the browser
createTab();

console.log("FrogsProxy browser initialized!");
