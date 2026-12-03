<p align="center"><img src="apps/browser-extension/assets/brand-icon-128.png" width="80" height="80" alt=""></p>

<h1 align="center">Apple Music to Last.fm · 余音</h1>

<p align="center">Listen on Apple Music. Keep your listening history on Last.fm.</p>
<p align="center"><a href="README.md">简体中文</a> · <strong>English</strong></p>
<p align="center"><a href="https://github.com/qianchi-zhang/apple-music-to-lastfm/releases">Download the extension</a> · <a href="#get-started">Get started</a> · <a href="docs/data-and-privacy.md">Data and privacy (中文)</a></p>

Apple Music has no built-in Last.fm connection. We wanted to keep listening as usual and still be able to look back at the songs we played. Connect your accounts once through the Chrome extension. A Worker in your own Cloudflare account periodically reads your recent plays and sends each matched track and its play time to Last.fm. It keeps running when you close the browser.

## Choose a build

| Build                     | Recording engine                                      | Where to get it                                                                                                                                                                                                                                                                                                                             |
| ------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Public preview v0.1.1     | 0.3.128                                               | Download `browser-extension.zip` from the [release](https://github.com/qianchi-zhang/apple-music-to-lastfm/releases/tag/v0.1.1).                                                                                                                                                                                                            |
| Development build on main | [0.3.128 (中文)](docs/algorithm-alignment-0.3.128.md) | Choose the corresponding successful [main workflow run](https://github.com/qianchi-zhang/apple-music-to-lastfm/actions/workflows/ci.yml?query=branch%3Amain), sign in to GitHub and download the `browser-extension` artifact. Extract the outer archive, then the extension ZIP inside. You can also build from source as described below. |

## Get started

You’ll need Chrome 103 or later and your own Apple Music, Cloudflare and Last.fm accounts. The extension uses Chinese labels, included here for the buttons you’ll need.

1. **Install the extension.** Extract `browser-extension.zip` from your chosen build. Open `chrome://extensions`, enable **Developer mode**, click **Load unpacked** and select the `browser-extension` folder containing `manifest.json`.
2. **Deploy your Worker.** Open the extension and connect Cloudflare. Scope your API token to the account that will host the Worker. Grant **Workers KV Storage (Edit)**, **Workers Scripts (Edit)** and **Account Settings (Read)**. [Token setup guide (中文)](docs/cloudflare-token.md)
3. **Connect your music accounts.** Open one Apple Music web player tab in the same Chrome profile and sign in. Return to the extension to connect Apple Music. Create a Last.fm API application using the callback URL shown in the extension, enter your API Key and Shared Secret, then authorize the connection on Last.fm.
4. **Scrobble your first track.** Check the Last.fm username on the setup screen, click **开始自动记录** (start recording) and play a new song. The first run uses your current history as its starting point. Earlier plays are skipped.

## Your listening history

The journal shows the ten most recent tracks and looks up album artwork using the original Apple track ID. Click **查看更多** (view more) to open your Last.fm profile for the full history. The Worker polls Apple’s recently played feed, so scrobbles can arrive late and some plays may be missed.

Use the status button at the top right to pause or resume. Your Worker retains its track ledger and pending submissions while paused. The [data and privacy guide (中文)](docs/data-and-privacy.md) describes what stays in the browser, what the Worker stores and which services receive requests.

> [!IMPORTANT]
> **Pause recording and confirm the paused status before uninstalling.** A running Worker continues collecting plays after you disable or remove the extension. Back up your admin key in Settings first. Uninstalling removes the local setup information, and the current version has no import screen to restore it.

**To update an existing installation**, replace the contents of the original unpacked folder with the new package and click **Reload** in `chrome://extensions`. Close the old extension page and reopen it. Go to **设置 → 更新个人后台** (Settings → Update personal backend) and use a token for the original deployment account to update the Worker in place, keeping your connections and history.

## Local development

Use Node.js 22 or later. From the repository root, install the dependencies and start the preview with simulated accounts.

```sh
npm ci
npm run preview:extension
```

The preview runs at `http://127.0.0.1:8794/` by default. Append `?demo=ledger` for a populated ten-track journal. To check and package the extension, run the following commands.

```sh
npm run typecheck
npm test
npm run test:production
npm run package:extension
```

Load `dist/browser-extension/` directly in Chrome or distribute `dist/site/browser-extension.zip`. The [contributing guide (中文)](CONTRIBUTING.md) covers the Worker entry point and regression checks.

[Documentation (中文)](docs/README.md) · [Changelog (中文)](CHANGELOG.md) · [Report an issue](https://github.com/qianchi-zhang/apple-music-to-lastfm/issues) · [GPL-3.0](LICENSE) · [Third-party notices (中文)](THIRD_PARTY_NOTICES.md)
