<p align="center"><img src="apps/browser-extension/assets/brand-icon-128.png" width="80" height="80" alt=""></p>

<h1 align="center">Apple Music to Last.fm · 余音</h1>

<p align="center">在 Apple Music 听歌，在 Last.fm 留下自己的聆听历史。</p>
<p align="center"><strong>简体中文</strong> · <a href="README.en.md">English</a></p>
<p align="center"><a href="https://github.com/qianchi-zhang/apple-music-to-lastfm/releases">下载扩展</a> · <a href="docs/quick-start.md">安装指南</a> · <a href="docs/data-and-privacy.md">数据与隐私</a></p>

Apple Music 没有内置连接 Last.fm 的功能。我们想在照常听歌的同时，也能在 Last.fm 回看听过哪些歌，于是做了余音。在 Chrome 扩展中连接一次，由你自己 Cloudflare 账户里的 Worker 定时读取最近播放，把歌曲和播放时间提交到 Last.fm。关掉浏览器后也能继续记录。

## 选择安装包

| 获取方式          | 记录算法                                       | 下载或构建                                                                                                                                                                                                                                                 |
| ----------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 公开预览版 v0.1.0 | 0.3.111                                        | 在[发布页](https://github.com/qianchi-zhang/apple-music-to-lastfm/releases/tag/v0.1.0)下载 `browser-extension.zip`。                                                                                                                                       |
| main 开发版       | [0.3.128](docs/algorithm-alignment-0.3.128.md) | 打开 [main 分支的检查记录](https://github.com/qianchi-zhang/apple-music-to-lastfm/actions/workflows/ci.yml?query=branch%3Amain)，选取对应的成功运行，登录 GitHub 下载 `browser-extension` 产物。先解压外层归档，再解压其中的安装包。也可按下文从源码构建。 |

## 开始记录

准备 Chrome 103 或以上版本，以及自己的 Apple Music、Cloudflare 和 Last.fm 账户。

1. **安装扩展。** 解压上方选定的 `browser-extension.zip`。在 `chrome://extensions` 开启「开发者模式」，点击「加载已解压的扩展程序」，选择包含 `manifest.json` 的 `browser-extension` 文件夹。
2. **部署个人后台。** 点击余音图标，用仅限目标账户的 Cloudflare API Token 部署 Worker。Token 需要三项权限，分别是 **Workers KV 存储（编辑）**、**Workers 脚本（编辑）** 和 **帐户设置（读取）**。[获取 Token 的详细步骤](docs/cloudflare-token.md)
3. **连接音乐账户。** 在同一 Chrome 打开一个 Apple Music 网页标签并登录，回到余音连接 Apple Music。按向导给出的回调地址创建自己的 Last.fm API 应用，填入 API Key 和 Shared Secret，再到 Last.fm 完成授权。
4. **记录第一首歌。** 核对设置完成页显示的 Last.fm 用户名，点击「开始自动记录」，再播放一首新歌。首次开启从当前播放历史开始，较早的歌曲不会补传。

## 查看与管理记录

「聆听记录」展示最近十首歌，按 Apple 原始曲目 ID 获取专辑封面。「查看更多」打开你的 Last.fm 主页，可在那里查看完整历史。后台通过轮询读取 Apple 最近播放，记录可能延迟，部分播放也可能遗漏。

点击扩展右上角的记录状态即可暂停或恢复。云端会保存记录账本和待提交队列，暂停后这些数据仍然保留。后台请求和本地缓存的具体范围见[数据与隐私](docs/data-and-privacy.md)。

> [!IMPORTANT]
> **卸载前先暂停记录，并确认已暂停。** 禁用或卸载 Chrome 扩展后，已启用的 Worker 仍会运行。请提前在「设置」备份管理钥匙，卸载会清除本地安装信息，当前版本没有导入恢复界面。

**更新已有安装**时，请用新包覆盖原先加载的文件夹，在 `chrome://extensions` 点击「重新加载」，关闭旧余音页面后重新打开。然后进入「设置 → 更新个人后台」，用原部署账户的 Token 原地更新 Worker，沿用已有连接和记录。

## 本地开发

使用 Node.js 22 或以上版本。在仓库根目录运行以下命令，安装依赖并打开使用模拟账号的本地预览。

```sh
npm ci
npm run preview:extension
```

预览默认位于 `http://127.0.0.1:8794/`，追加 `?demo=ledger` 可查看有十首歌曲的记录页。验证并构建扩展可运行以下命令。

```sh
npm run typecheck
npm test
npm run test:production
npm run package:extension
```

Chrome 可直接加载构建目录 `dist/browser-extension/`。可分发的安装包位于 `dist/site/browser-extension.zip`。后台入口和测试要求见[贡献指南](CONTRIBUTING.md)。

[文档目录](docs/README.md) · [版本记录](CHANGELOG.md) · [反馈问题](https://github.com/qianchi-zhang/apple-music-to-lastfm/issues) · [GPL-3.0](LICENSE) · [组件许可](THIRD_PARTY_NOTICES.md)
