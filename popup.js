document.getElementById('toggleButton').addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
  chrome.tabs.sendMessage(tab.id, { action: 'toggle' }, (response) => {
    const statusEl = document.getElementById('status');
    if (response && response.hidden !== undefined) {
      statusEl.textContent = response.hidden ? 'Elements hidden' : 'Elements visible';
      statusEl.className = 'status ' + (response.hidden ? 'hidden' : 'visible');
      
      setTimeout(() => {
        statusEl.textContent = '';
        statusEl.className = 'status';
      }, 2000);
    }
  });
});