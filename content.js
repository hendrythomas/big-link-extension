// create link preview element
const oldPreviewElem = document.getElementById("link-preview")
if (oldPreviewElem !== null) {
  oldPreviewElem.remove();
}
const previewElem = document.createElement("div");
previewElem.id = "link-preview";
previewElem.classList.add("hidden");
const protocol = document.createElement("span");
protocol.classList.add("protocol");
previewElem.appendChild(protocol);
const hostname = document.createElement("span");
hostname.classList.add("hostname");
previewElem.appendChild(hostname);
const pathname = document.createElement("span");
pathname.classList.add("pathname");
previewElem.appendChild(pathname);
document.body.appendChild(previewElem);
previewElem.appendChild(pathname);
//TODO add icon before text for target="_blank"

let hoverTimer;

document.addEventListener("mouseover", function(e) {
  const linkElem = e.target.closest("a");
  if (linkElem === null) return;
  if (!linkElem.hasAttribute("href")) return;
  const href = linkElem.href;
  if (href === "") return;
  
  clearTimeout(hoverTimer);
  hoverTimer = setTimeout(() => {
    showPreview(linkElem, href);
  }, 500);
});

document.addEventListener("mouseout", function(e) {
  const linkElem = e.target.closest("a");
  if (linkElem === null) return;
  if (!linkElem.hasAttribute("href")) return;
  const href = linkElem.href;
  if (href === "") return;

  clearTimeout(hoverTimer);
  hidePreview();
});

function showPreview(linkElem, href) {
  const url = new URL(href);
  previewElem.querySelector(".protocol").textContent = `${url.protocol}//`;
  previewElem.querySelector(".hostname").textContent = url.hostname;
  previewElem.querySelector(".pathname").textContent = `${url.pathname}${url.search}${url.hash}`;
  
  const hoverRect = linkElem.getBoundingClientRect();
  previewElem.style.top  = `${hoverRect.top - previewElem.offsetHeight}px`;

  previewElem.classList.remove("hidden");
}

function hidePreview() {
  previewElem.classList.add("hidden");
}


// popup commands

browser.runtime.onMessage.addListener(function(message) {
  if (message.command === "inputFontSize") {
    inputFontSize();
  }
});

browser.storage.local.onChanged.addListener(function(changes) {
  const changedKey = Object.keys(changes)[0];
  const newValue = changes[changedKey].newValue;
  if (changedKey == "theme") {
    updateTheme(newValue);
  }
  if (changedKey == "fontSize") {
    updateFontSize(newValue);
  }
});


// font size

// set from storage
browser.storage.local.get("fontSize", function(items) {
  if (items.fontSize === undefined) return;
  updateFontSize(items.fontSize);
});

function inputFontSize() {
  browser.storage.local.get("fontSize", function(items) {
    let oldFontSize = items.fontSize;
    if (!Number.isInteger(Number(oldFontSize))) {
      oldFontSize = 24;
    }
    let newFontSize = prompt(
      `Enter new font size:`,
      oldFontSize
    );
    // if not number, set to default
    if (!Number.isInteger(Number(newFontSize)) ||
        newFontSize === "" ||
        newFontSize === null
    ) {
      return;
    }
    browser.storage.local.set({ fontSize: newFontSize });
  });
}

function updateFontSize(fontSize) {
  previewElem.style.fontSize = `${fontSize}px`;
}


// theme

// set from storage
browser.storage.local.get("theme", function(items) {
  if (items.theme === undefined) {
    // add theme to storage
    browser.storage.local.set({ theme: 0 });
  }
  if (items.theme === 1) {
    previewElem.classList.add("dark");
  }
});

function updateTheme(theme) {
  if (theme === 1) {
    previewElem.classList.add("dark");
  }
  else {
    previewElem.classList.remove("dark");
  }
}