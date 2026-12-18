
/* =================================
   FROGSPROXY - MAIN JAVASCRIPT
================================= */

// Get elements from our HTML
const proxyForm = document.getElementById("proxyForm");
const urlInput = document.getElementById("urlInput");
const message = document.getElementById("message");

// Listen for someone submitting the search bar
proxyForm.addEventListener("submit", function(event) {
  event.preventDefault();

  let url = urlInput.value.trim();

  // Check whether the input is empty
  if (url === "") {
    message.textContent = "Please enter a website address.";
    return;
  }

  // Add https:// if the user didn't include a protocol
  if (!/^https?:\/\//i.test(url)) {
    url = "https://" + url;
  }

  // Check that the address is valid
  try {
    const website = new URL(url);

    if (!website.hostname.includes(".")) {
      throw new Error("Invalid address");
    }

    message.textContent =
      "Address recognized: " + website.hostname +
      ". Browsing functionality is coming soon!";

  } catch (error) {
    message.textContent = "That doesn't look like a valid website address.";
  }
});

console.log("FrogsProxy JavaScript loaded successfully!");
