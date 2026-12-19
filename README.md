# TOGETHER — Our Little Universe

A local-first relationship dashboard built with HTML, CSS, and vanilla JavaScript. No package installation is needed.

## Run locally

1. Install Node.js if it is not already available.
2. Open a terminal in this project folder.
3. Run `node dev-server.js`.
4. Open [http://127.0.0.1:4173](http://127.0.0.1:4173).

The local server is needed for the service worker and installable PWA behavior. Opening `index.html` directly still shows the frontend, but browsers disable service workers on `file://` pages.

Feature data is saved in Local Storage for the current browser origin and device. It does not automatically sync to another partner's device. Use the same local address each time to see the same locally saved data.

## Check the PWA configuration

Run `node tools/check-pwa.js` to check the manifest, icon sizes, install hooks, cache update behavior, and offline navigation fallback without installing any dependencies.

## Install and check offline on Android

1. Serve the site from an HTTPS address that the Android device can reach. Android Chrome cannot use the desktop computer's `127.0.0.1` address; use an HTTPS staging address or a secure development tunnel.
2. Open the address in Chrome on Android while online and wait for the page to finish loading. Reload once so the service worker can take control and cache the app shell.
3. Tap **Install app** if it appears, then confirm Chrome's install prompt. If the button does not appear, use Chrome's menu and choose **Install app** or **Add to Home screen** if offered. Availability depends on Chrome's install criteria and device state.
4. Open the installed Together app once while online. Then enable airplane mode and reopen or reload it. The cached app shell should load; try a saved feature to confirm Local Storage data remains available on that device.
5. Turn airplane mode off before testing updates. New app files are cached as a versioned shell; feature data remains in Local Storage.

See [ROADMAP.md](ROADMAP.md) for implementation status and planned work.

## Deploy on free GitHub Pages

GitHub Free requires a public repository for GitHub Pages. The published site is public on the internet, so keep private notes and personal photos out of the repository. Together's feature data is stored in each visitor's browser, not in the repository. [GitHub Pages publishing source documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

1. On GitHub, create a **public** repository, for example `together`.
2. On the repository page, choose **Add file → Upload files**. Upload the complete contents of this project folder, including the `icons` and `tools` folders, and commit them to `main`. Keep `index.html` at the repository root. The project has no build step.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then choose **Save**. GitHub Pages publishes the selected branch and folder; no build step is needed for this static site. [GitHub Pages branch publishing steps](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site#publishing-from-a-branch)
6. Wait for the Pages deployment to finish. Open `https://<your-username>.github.io/<repository-name>/` and replace both placeholders with your GitHub username and repository name.
7. Run `node tools/check-pwa.js` before publishing if Node.js is installed. After publication, check that the homepage, `manifest.webmanifest`, `service-worker.js`, and both files under `icons/` load from the project URL.

All app asset paths are relative, and the manifest and worker use the project folder as their base. This supports a project URL such as `/together/` without hardcoding a GitHub username or repository name.

### Verify installation and offline use

1. Open the published HTTPS address in Chrome while online, then reload once so the service worker activates and caches the app shell.
2. In Chrome desktop DevTools, open **Application → Service Workers** and confirm `service-worker.js` is activated. Under **Cache Storage**, look for `together-shell-v2` and its files under the repository subpath.
3. Use Chrome's **Install app** button if it appears. Otherwise, use Chrome's menu and choose **Install Together** or **Add to Home screen** when offered. On Android Chrome, open the same HTTPS project URL, wait for the first load, reload, and install from the button or Chrome menu.
4. With the app shell cached, use DevTools' **Network → Offline** setting or Android airplane mode and reload/reopen Together. The homepage should load from cache. Check one of the existing features and confirm its saved values are still present.

The install prompt depends on browser and device support. If it is not offered, check the browser menu and confirm the manifest, icon files, and active service worker load successfully.

### Local data note

Local Storage is scoped to the browser origin. Data created at `http://127.0.0.1:4173` does not automatically transfer to the GitHub Pages HTTPS address, and it does not sync between partners' devices. Each origin keeps its own local copy.
