document.addEventListener('DOMContentLoaded', () => {
  const patInput = document.getElementById('pat');
  const repoInput = document.getElementById('repo');
  const saveBtn = document.getElementById('save');
  const pushBtn = document.getElementById('manual-push');
  const langSelect = document.getElementById('lang-select');
  const statusDiv = document.getElementById('status');
  const settingsSection = document.getElementById('settings-section');
  const toggleSettingsBtn = document.getElementById('toggle-settings');

  // Load saved data
  chrome.storage.sync.get(['github_pat', 'github_repo', 'selected_lang'], (items) => {
    if (items.github_pat) patInput.value = items.github_pat;
    if (items.github_repo) repoInput.value = items.github_repo;
    if (items.selected_lang) langSelect.value = items.selected_lang;

    // Auto-hide settings if already configured
    if (items.github_pat && items.github_repo) {
      settingsSection.classList.add('hidden');
    }
  });

  // Toggle settings visibility
  toggleSettingsBtn.addEventListener('click', () => {
    settingsSection.classList.toggle('hidden');
  });

  saveBtn.addEventListener('click', () => {
    const pat = patInput.value.trim();
    const repo = repoInput.value.trim();
    const lang = langSelect.value;

    if (!pat || !repo) {
      statusDiv.textContent = 'Please fill in both fields.';
      statusDiv.className = 'neo-status error';
      return;
    }

    chrome.storage.sync.set({
      github_pat: pat,
      github_repo: repo,
      selected_lang: lang
    }, () => {
      statusDiv.textContent = 'Configurations saved successfully!';
      statusDiv.className = 'neo-status success';
      
      // Hide settings after successful save
      setTimeout(() => {
        settingsSection.classList.add('hidden');
        statusDiv.classList.add('hidden');
        statusDiv.textContent = '';
      }, 1500);
    });
  });

  // Handle manual push
  pushBtn.addEventListener('click', () => {
    const lang = langSelect.value;
    
    // Save the selected language so they don't have to pick it next time
    chrome.storage.sync.set({ selected_lang: lang });

    pushBtn.disabled = true;
    pushBtn.textContent = 'Pushing...';
    statusDiv.textContent = '';
    statusDiv.className = 'neo-status hidden';

    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const activeTab = tabs[0];
      
      if (!activeTab.url.includes("leetcode.com/problems/")) {
        statusDiv.textContent = 'Please navigate to a LeetCode problem page.';
        statusDiv.className = 'neo-status error';
        pushBtn.disabled = false;
        pushBtn.textContent = 'Push Current Solution';
        return;
      }

      chrome.tabs.sendMessage(activeTab.id, { type: 'MANUAL_PUSH', language: lang }, (response) => {
        if (chrome.runtime.lastError) {
          statusDiv.textContent = 'Error: Please refresh the LeetCode page and try again.';
          statusDiv.className = 'neo-status error';
          pushBtn.disabled = false;
          pushBtn.textContent = 'Push Current Solution';
          return;
        }

        statusDiv.textContent = 'Scraping and pushing! Check page for status.';
        statusDiv.className = 'neo-status success';
        
        setTimeout(() => {
          pushBtn.disabled = false;
          pushBtn.textContent = 'Push Current Solution';
          statusDiv.classList.add('hidden');
          statusDiv.textContent = '';
        }, 4000);
      });
    });
  });
});
