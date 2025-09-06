const SELECTORS = [
  '.playground-header',
  '.navbar-container',
  '.ant-layout-sider'
];

let elementsHidden = false;

function toggleElements() {
  SELECTORS.forEach(selector => {
    const elements = document.querySelectorAll(selector);
    elements.forEach(element => {
      if (elementsHidden) {
        element.style.removeProperty('display');
      } else {
        element.style.display = 'none';
      }
    });
  });
  
  elementsHidden = !elementsHidden;
  return elementsHidden;
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'toggle') {
    const hidden = toggleElements();
    sendResponse({ hidden: hidden });
  }
  return true;
});