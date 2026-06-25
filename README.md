<p align="center">
  <img src="./logo.jpg" alt="Leet-to-git Logo" width="180">
</p>

# Leet-to-git - LeetCode to GitHub

Leet-to-git is a custom browser extension that automatically syncs your successfully accepted LeetCode solutions directly to your GitHub repository.

Whenever you get an **"Accepted"** submission on LeetCode, this extension will automatically:

1. Create a folder in your GitHub repository named after the problem title.
2. Save your actual submitted code as a file within that folder (e.g., `Solution.py`, `Solution.cpp`).
3. Generate a `README.md` inside that folder containing the problem description, your code, and your performance stats (Runtime & Memory).

---

## Features

* Automatic GitHub synchronization for accepted LeetCode solutions.
* Creates a dedicated folder for every solved problem.
* Stores your submitted source code.
* Generates a detailed README for each problem.
* Includes runtime and memory statistics.
* Supports multiple programming languages.
* Works with public or private GitHub repositories.
* Simple one-click workflow.

---

## How to Install the Extension

Since this is a custom unpacked extension, you will need to load it manually into your browser.

### For Google Chrome / Microsoft Edge / Brave

1. Download or clone this entire project folder to your computer.
2. Open your browser and navigate to the extensions page:

   * **Chrome / Brave:** Type `chrome://extensions/` in the URL bar.
   * **Edge:** Type `edge://extensions/` in the URL bar.
3. Turn on **Developer mode** (usually a toggle switch in the top right corner).
4. Click the **Load unpacked** button.
5. Select the project folder (the folder containing `manifest.json`).
6. The extension is now installed. You should see the Leet-to-git icon in your browser's extension toolbar.

---

## How to Configure and Use

To allow the extension to push code to your GitHub on your behalf, you need to provide it with a Personal Access Token (PAT).

### Step 1: Generate a GitHub Personal Access Token

1. Go to your GitHub account settings.
2. Navigate to **Developer settings**.
3. Click **Personal access tokens** → **Tokens (classic)**.
4. Click **Generate new token (classic)**.
5. Give it a note (e.g., `Leet-to-git Extension`).
6. Under **Select scopes**, check **repo**.
7. Click **Generate token**.
8. Copy the token immediately and store it safely.

### Step 2: Create a GitHub Repository

1. Create a new GitHub repository.
2. It can be Public or Private.
3. Note your repository format:

```text
username/repository-name
```

Example:

```text
samarajit/My-LeetCode-Solutions
```

### Step 3: Configure the Extension

1. Click the Leet-to-git extension icon.
2. Paste your GitHub PAT into the first field.
3. Enter your repository name (`username/repo`) into the second field.
4. Click **Save Configurations**.

### Step 4: Start Solving

1. Open LeetCode and solve a problem.
2. Click **Submit**.
3. Wait until the submission status becomes **Accepted**.
4. Open the Leet-to-git extension.
5. Click **Push Current Solution to GitHub**.
6. Your solution will be pushed automatically to your repository.
7. A success notification will appear when the operation completes successfully.

---

## Example Repository Structure

```text
My-LeetCode-Solutions/
│
├── Two Sum/
│   ├── Solution.py
│   └── README.md
│
├── Valid Parentheses/
│   ├── Solution.cpp
│   └── README.md
│
└── Merge Sorted Array/
    ├── Solution.java
    └── README.md
```

---

## Troubleshooting

### No push on accepted solution

Make sure you are clicking **Submit** and not **Run**. The extension only works after an official **Accepted** submission.

### Failed to push to GitHub

* Verify your GitHub PAT is correct.
* Verify your repository name is correct.
* Ensure the PAT has not expired.
* Ensure the PAT has `repo` permissions.

### Not working after a LeetCode update

LeetCode occasionally updates its interface. If scraping stops working, minor adjustments may be required in:

```text
scripts/leetcode.js
```

---

## Security Notice

Your GitHub Personal Access Token is stored locally in your browser and is only used to push solutions to your configured repository. Never share your PAT with anyone.

---

## Support the Project ❤️

If this project saves you time and helps you maintain your LeetCode journey, consider supporting its development.

☕ Buy me a coffee:

**https://buymeacoffee.com/samarajit**

Your support helps maintain the project and fund future improvements.

Thank you for using Leet-to-git!
