document.addEventListener("click", function(e) {
  const activeElem = document.activeElement;
  if (activeElem === null) return;
  const dataSetting = activeElem.dataset.setting;

  if (dataSetting === "font-size") {
    setFontSize();
  }
  if (dataSetting === "theme") {
    toggleTheme();
  }
});


// font size

function setFontSize() {
  browser.tabs.query({
    active: true,
    currentWindow: true
  }, function(tabs) {
    browser.tabs.sendMessage(tabs[0].id, {
      command: "inputFontSize"
    });
  });
}


// theme

const popupTheme = 0;

browser.storage.local.get("theme", function(items) {
  if (items.theme === 1) {
    menu.classList.add("dark");
  }
});

function toggleTheme() {
  browser.storage.local.get("theme", function(items) {
    if (items.theme === 0) {
      menu.classList.add("dark");
      browser.storage.local.set({ theme: 1 });
      // browser.browserAction.setIcon({
      //   path: { 32: "icons/toolbar-d-32.png" }
      // });
    }
    else {
      menu.classList.remove("dark");
      browser.storage.local.set({ theme: 0 });
      // browser.browserAction.setIcon({
      //   path: { 32: "icons/toolbar-l-32.png" }
      // });
    }
  });
}