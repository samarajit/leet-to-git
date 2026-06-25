chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === 'PUSH_TO_GITHUB') {
    pushToGitHub(request.payload)
      .then(result => sendResponse({ success: true, data: result }))
      .catch(error => sendResponse({ success: false, error: error.message }));
    return true; // Indicates async response
  }
});

async function pushToGitHub({ title, description, code, language, stats }) {
  return new Promise((resolve, reject) => {
    chrome.storage.sync.get(['github_pat', 'github_repo'], async (items) => {
      const pat = items.github_pat;
      // Strip out full URLs or extra spaces if user accidentally pasted a link
      let repo = items.github_repo;
      
      if (!pat || !repo) {
        return reject(new Error('GitHub credentials not configured in extension.'));
      }

      // Clean up the repo string just in case the user pasted "https://github.com/username/repo"
      repo = repo.replace('https://github.com/', '').replace('http://github.com/', '').replace(/\/$/, '').trim();

      try {
        const folderName = sanitizeName(title);
        const ext = getExtension(language);
        
        // Check if repo exists and token is valid before doing anything
        const repoCheckUrl = `https://api.github.com/repos/${repo}`;
        const repoCheckRes = await fetch(repoCheckUrl, {
            headers: {
                'Authorization': `token ${pat}`,
                'Accept': 'application/vnd.github.v3+json'
            }
        });

        if (!repoCheckRes.ok) {
            if (repoCheckRes.status === 404) {
                return reject(new Error(`Repository '${repo}' not found. Check if the name is correct (username/repo) or if your PAT has the 'repo' scope.`));
            } else if (repoCheckRes.status === 401) {
                return reject(new Error('Unauthorized. Your Personal Access Token is invalid or expired.'));
            } else {
                return reject(new Error(`GitHub API Error: ${repoCheckRes.status} ${repoCheckRes.statusText}`));
            }
        }

        // 1. Create/Update Code File
        const codePath = `${folderName}/Solution${ext}`;
        await uploadFileToGitHub(pat, repo, codePath, code, `Add solution for ${title}`);

        // 2. Create/Update README.md
        const readmePath = `${folderName}/README.md`;
        const readmeContent = `# ${title}\n\n## Problem Description\n${description}\n\n## Solution Code\n\`\`\`${language}\n${code}\n\`\`\`\n\n## Performance\n- **Runtime:** ${stats.runtime}\n- **Memory:** ${stats.memory}`;
        await uploadFileToGitHub(pat, repo, readmePath, readmeContent, `Add README for ${title}`);

        resolve('Successfully pushed to GitHub');
      } catch (err) {
        reject(err);
      }
    });
  });
}

async function uploadFileToGitHub(pat, repo, path, content, commitMessage) {
  const url = `https://api.github.com/repos/${repo}/contents/${path}`;
  
  // Check if file exists to get its SHA (required for updating)
  let sha = null;
  try {
    const getRes = await fetch(url, {
      headers: {
        'Authorization': `token ${pat}`,
        'Accept': 'application/vnd.github.v3+json'
      }
    });
    if (getRes.ok) {
      const data = await getRes.json();
      sha = data.sha;
    }
  } catch (e) {
    console.log("File might not exist yet, proceeding to create.");
  }

  // Unicode safe Base64 encoding
  // GitHub requires base64 encoding for file content. btoa() fails on unicode characters.
  const utf8Encode = new TextEncoder();
  const bytes = utf8Encode.encode(content);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
  }
  const base64Content = btoa(binary);

  const body = {
    message: commitMessage,
    content: base64Content
  };
  if (sha) {
    body.sha = sha;
  }

  const putRes = await fetch(url, {
    method: 'PUT',
    headers: {
      'Authorization': `token ${pat}`,
      'Accept': 'application/vnd.github.v3+json',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  });

  if (!putRes.ok) {
    const errData = await putRes.json();
    throw new Error(`GitHub API Error: ${errData.message}`);
  }

  return await putRes.json();
}

function sanitizeName(name) {
  return name.replace(/[^a-zA-Z0-9 -]/g, '').trim().replace(/\s+/g, '-');
}

function getExtension(lang) {
  const map = {
    'python': '.py',
    'python3': '.py',
    'cpp': '.cpp',
    'c': '.c',
    'java': '.java',
    'javascript': '.js',
    'typescript': '.ts',
    'csharp': '.cs',
    'ruby': '.rb',
    'swift': '.swift',
    'golang': '.go',
    'rust': '.rs',
    'php': '.php'
  };
  return map[lang.toLowerCase()] || '.txt';
}
