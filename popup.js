let saveBtn = document.getElementById("saveBtn");
let deleteBtn = document.getElementById("deleteBtn");
let list = document.getElementById("list");

let urls = [];

/* Load saved URLs when extension opens */
chrome.storage.local.get(["savedUrls"], (result) => {
  if (result.savedUrls) {
    urls = result.savedUrls;
    renderUrls();
  }
});

/* Save current tab */
saveBtn.addEventListener("click", () => {

  chrome.tabs.query(
    { active: true, currentWindow: true },
    (tabs) => {

      let currentUrl = tabs[0].url;

      urls.push(currentUrl);

      chrome.storage.local.set({
        savedUrls: urls
      });

      renderUrls();
    }
  );
});

/* Delete all URLs */
deleteBtn.addEventListener("click", () => {

  urls = [];

  chrome.storage.local.set({
    savedUrls: urls
  });

  renderUrls();
});

/* Render URLs */
function renderUrls() {

  list.innerHTML = "";

  urls.forEach((url) => {

    let li = document.createElement("li");

    li.innerHTML = `
      <a href="${url}" target="_blank">
        ${url}
      </a>
    `;

    list.appendChild(li);
  });
}