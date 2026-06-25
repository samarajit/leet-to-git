# Leet-to-git - LeetCode to GitHub

Leet-to-git is a custom browser extension that automatically syncs your successfully accepted LeetCode solutions directly to your GitHub repository. 

Whenever you get an **"Accepted"** submission on LeetCode, this extension will automatically:
1. Create a folder in your GitHub repository named after the problem title.
2. Save your actual submitted code as a file within that folder (e.g., `Solution.py`, `Solution.cpp`).
3. Generate a `README.md` inside that folder containing the problem description, your code, and your performance stats (Runtime & Memory).

---

## How to Install the Extension

Since this is a custom unpacked extension, you will need to load it manually into your browser.

### For Google Chrome / Microsoft Edge / Brave:
1. Download or clone this entire project folder to your computer.
2. Open your browser and navigate to the extensions page:
   - **Chrome / Brave:** Type `chrome://extensions/` in the URL bar.
   - **Edge:** Type `edge://extensions/` in the URL bar.
3. Turn on **Developer mode** (usually a toggle switch in the top right corner).
4. Click the **Load unpacked** button.
5. Select the `demo-project` folder (the folder containing `manifest.json`).
6. The extension is now installed! You should see the Leet-to-git icon in your browser's extension toolbar. (You may want to "pin" it for easy access).

---

##  How to Configure and Use

To allow the extension to push code to your GitHub on your behalf, you need to provide it with a Personal Access Token (PAT).

### Step 1: Generate a GitHub Personal Access Token
1. Go to your GitHub account settings.
2. Navigate to **Developer settings** (at the very bottom of the left sidebar).
3. Click on **Personal access tokens** -> **Tokens (classic)**.
4. Click **Generate new token (classic)**.
5. Give it a note (e.g., "Leet-to-git Extension").
6. Under **Select scopes**, check the box for **`repo`** (Full control of private repositories).
7. Scroll down and click **Generate token**.
8. **Copy the token immediately.** (You won't be able to see it again!). It will look something like `ghp_xxxxxxxxxxxx...`.

### Step 2: Create a GitHub Repository
1. Go to GitHub and create a new repository where you want your solutions to be saved (e.g., `My-LeetCode-Solutions`).
2. It can be Public or Private.
3. Note your repository format: `your-username/repository-name` (e.g., `samar/My-LeetCode-Solutions`).

### Step 3: Configure the Extension
1. Click on the Leet-to-git extension icon in your browser toolbar.
2. Paste your **GitHub PAT** into the first input field.
3. Type your **Repository Name** (e.g., `username/repo`) into the second field.
4. Click **Save Configurations**.

### Step 4: Start Solving!
1. Go to [LeetCode.com](https://leetcode.com/) and solve a problem.
2. Click **Submit** on the LeetCode page.
3. Once your solution gets **Accepted**, click on the **Leet-to-git extension icon** in your browser.
4. Click the blue **"Push Current Solution to GitHub"** button.
5. The extension will instantly scrape the page and push the code to your GitHub repo. You'll see a small green success toast notification at the bottom right of your screen when the push is successful!

---

## Troubleshooting
- **No push on accepted solution:** Make sure you are clicking "Submit" and not just "Run". The extension only triggers on a final "Accepted" state.
- **"Failed to push to GitHub" toast:** Click the extension icon and ensure your PAT and Repository name are typed correctly without extra spaces. Also, make sure your PAT hasn't expired.
- **Not working after a while:** If LeetCode heavily updates their website UI, the scraper might need slight adjustments in `scripts/leetcode.js`.