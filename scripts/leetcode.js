console.log("Leet-to-git: LeetCode Content Script Loaded. Watching for Accepted submissions...");

let lastPushedCode = "";

// Utility to sleep
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function getProblemTitle() {
  const pathParts = window.location.pathname.split('/');
  const problemSlug = pathParts[2]; 
  
  const titleElement = document.querySelector('a[href^="/problems/"]');
  let title = problemSlug;
  if (titleElement) {
    title = titleElement.innerText.split('.')[1]?.trim() || titleElement.innerText.trim();
  }
  return title || problemSlug;
}

async function getProblemDescription() {
  let metaDesc = document.querySelector('meta[name="description"]')?.content;
  const descDiv = document.querySelector('[data-track-load="description_content"]');
  if (descDiv) return descDiv.innerText;
  return metaDesc || "Description not found.";
}

async function extractCode() {
    let code = null;
    try {
        // Try to get code from the DOM (new LeetCode UI uses CodeMirror)
        const codeLines = document.querySelectorAll('.view-lines .view-line');
        if (codeLines.length > 0) {
            code = Array.from(codeLines).map(line => line.textContent).join('\n');
        } else {
            // Fallback to local storage (LeetCode saves code in localStorage)
            const slug = window.location.pathname.split('/')[2];
            const keys = Object.keys(window.localStorage);
            const codeKey = keys.find(k => k.includes(slug) && k.includes('code'));
            if (codeKey) {
                code = window.localStorage.getItem(codeKey);
                // LeetCode sometimes stores it as JSON or raw string
                try {
                    const parsed = JSON.parse(code);
                    if (parsed && typeof parsed === 'object') code = parsed.code || code;
                } catch(e) {} // Not JSON, ignore
            }
        }
    } catch (e) {
        console.error("Leet-to-git: Error extracting code", e);
    }
    return code;
}

async function processSubmission(code, userSelectedLanguage = null) {
  console.log("Leet-to-git: Processing accepted submission...");
  
  const title = await getProblemTitle();
  const description = await getProblemDescription();

  let runtime = "N/A";
  let memory = "N/A";
  
  const statElements = document.querySelectorAll('.font-medium');
  statElements.forEach(el => {
    if (el.innerText.includes('ms')) runtime = el.innerText;
    if (el.innerText.includes('MB')) memory = el.innerText;
  });

  // Use the language the user explicitly selected in the popup, fallback to dom scraping if none provided
  let language = userSelectedLanguage || "python"; 
  if (!userSelectedLanguage) {
      const langBtn = document.querySelector('button[id^="headlessui-listbox-button"]');
      if (langBtn) language = langBtn.innerText.toLowerCase();
  }

  const payload = {
    title,
    description,
    code: code || "Code extraction failed.",
    language,
    stats: { runtime, memory }
  };

  console.log("Leet-to-git: Preparing to send payload to background script:", payload);

  chrome.runtime.sendMessage({ type: 'PUSH_TO_GITHUB', payload }, (response) => {
    if (response && response.success) {
      console.log("Leet-to-git: Successfully pushed to GitHub!", response.data);
      showToast("Leet-to-git: Successfully pushed to GitHub!");
    } else {
      console.error("Leet-to-git: Failed to push to GitHub.", response?.error);
      showToast("Leet-to-git: Failed to push to GitHub - " + (response?.error || "Unknown Error"), true);
    }
  });
}

function showToast(message, isError = false) {
  const toast = document.createElement('div');
  toast.textContent = message;
  toast.style.position = 'fixed';
  toast.style.bottom = '20px';
  toast.style.right = '20px';
  toast.style.padding = '10px 20px';
  toast.style.backgroundColor = isError ? '#f44336' : '#4caf50';
  toast.style.color = 'white';
  toast.style.borderRadius = '5px';
  toast.style.zIndex = '9999';
  toast.style.boxShadow = '0 2px 5px rgba(0,0,0,0.2)';
  toast.style.transition = 'opacity 0.3s';
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 5000);
}

// Listen for manual trigger from the popup extension
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.type === 'MANUAL_PUSH') {
        console.log("Leet-to-git: Manual push triggered from popup.");
        
        // Use an IIFE to handle the async scraping and pushing
        (async () => {
            showToast("Leet-to-git: Scraping data...", false);
            const currentCode = await extractCode();
            // Pass the user's selected language from the popup down to the processor
            await processSubmission(currentCode, request.language);
        })();

        // Return immediately so the popup knows we received it
        sendResponse({ received: true });
        return true; 
    }
});