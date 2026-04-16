## Running the Chrome extension locally

### 1. Open the extensions page in Chrome
Go to:

`chrome://extensions`

### 2. Turn on Developer mode
In the top right corner, toggle on **Developer mode**.

### 3. Load the extension
Click **Load unpacked**.

### 4. Select the project folder
Choose the root folder of this extension project — the folder that contains:

- `manifest.json`
- `service-worker.js`
- `content.js`

### 5. Confirm the extension loaded
You should now see the extension appear in your Chrome extensions list.

### 6. Test the extension
Open any webpage, then:

1. Highlight some text
2. Right click
3. Click **Read selection**

At this stage of development, the extension should send the selected text to the content script and show the current test behavior, such as an alert or console log.

---

## If you update the code

After making changes:

1. Go back to `chrome://extensions`
2. Find this extension
3. Click the **Reload** button
4. Refresh the webpage you want to test on

This ensures Chrome loads the latest extension code.

---

## Notes

- The extension must be loaded from the project root, not from an individual file.
- If the context menu item does not appear, make sure text is actually highlighted before right-clicking.
- If content script changes do not seem to apply, reload the extension **and** refresh the webpage.
- If the extension fails to load, check `manifest.json` for syntax errors.

---

## Debugging

### View service worker logs
On `chrome://extensions`, click **Service worker** or **Inspect views** under the extension card to inspect background logs.

### View content script logs
Open Chrome DevTools on the webpage and check the **Console** tab to see logs from `content.js`.