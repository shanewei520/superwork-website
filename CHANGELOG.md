# SuperWork 发版日志

## 1.5.12-win.1 · 完整安装包的版本显示修正

2026-12-06 · Windows

- 修正安装窗口仍显示旧版本号的问题，窗口标题与包内程序版本保持一致。
- 包含 1.5.12 的周报、报销和待办修复，以及专用浏览器连接、安装进度改进。
- 升级继续使用完整安装包，保留已有账号、配置、业务数据和浏览器资料。

专用浏览器连接已在反馈问题的 Windows 设备通过独立自检（81.2 秒）。完整安装和实际业务运行仍需分别确认。此修订只调整安装窗口标题，包内程序与已校验的 1.5.12 Windows 完整归档一致。

[在 GitHub 查看此版本](https://github.com/shanewei520/superwork-website/releases/tag/v1.5.12-win.1)

## 1.5.12 · 汇总、报销和安装体验调整

2026-12-06 · Mac / Windows

- 周报原文段落定位失败时，继续生成周报，保留对应邮件的全文入口，并单独提示定位情况。
- 周报处理框随窗口高度调整，统一底部间距，长日志在框内滚动。
- 报销上传增加识别、勾选和关联核对，确认发票已带入支出后再继续填写。
- 保留待办转办的人员候选定位、有限重查和账号核对。
- Windows 安装器改进专用 Chrome 的连接方式，并保留安装进度和具体错误日志。
- 官网页脚新增发版日志入口，在新标签页查看历次更新。

Windows 浏览器连接已在反馈问题的设备通过独立自检；完整安装和实际业务运行仍需分别确认。升级前请等待任务结束，按安装器提示操作。 Windows 请下载 1.5.12-win.1 独立修订页的完整安装包。

[在 GitHub 查看此版本](https://github.com/shanewei520/superwork-website/releases/tag/v1.5.12)

## 1.5.11-win.2 · 安装进度更清楚

2026-12-06 · Windows

- 安装过程中显示当前步骤、已用时间和文件处理进度。
- 分别检查运行组件，保留具体失败位置，调整冷启动等待方式。
- 校验通过后复用已有桌面和浏览器组件，减少重复解压。

部分设备仍出现浏览器连接检查失败，后续已在 1.5.12 调整连接方式。

[在 GitHub 查看此版本](https://github.com/shanewei520/superwork-website/releases/tag/v1.5.11-win.2)

## 1.5.11 · 调整完整安装包的解压流程

2026-12-06 · Mac / Windows

- Windows 完整包改用新的解压流程，减少在系统临时目录展开浏览器文件。
- 保留文件完整性检查、安装日志，以及已有数据和配置。

此版本在部分 Windows 设备仍有安装失败反馈，后续修订继续跟进。

[在 GitHub 查看此版本](https://github.com/shanewei520/superwork-website/releases/tag/v1.5.11)

## 1.5.10 · 统一新装和升级流程

2026-12-06 · Mac / Windows

- 新装、升级、重装使用同一个完整安装包，旧用户无需先卸载。
- 升级保留个人配置、端口、业务数据和浏览器资料；安装失败时保留恢复信息。

[在 GitHub 查看此版本](https://github.com/shanewei520/superwork-website/releases/tag/v1.5.10)

## 1.5.9 · 在对话中接续工作

2026-12-06 · Mac / Windows

- 在对话中复用已有场景设置、连接、任务和结果，修改或填写前先展示预览。
- 支持下载后整理、查看原文和接续已有报销任务。
- 移除 Windows 安装中额外的 PowerShell 诊断门槛，保留真正需要的组件检查。

[在 GitHub 查看此版本](https://github.com/shanewei520/superwork-website/releases/tag/v1.5.9)

## 1.5.8 · 官网入口和模型设置说明

2026-12-06 · Mac / Windows

- 客户端可直接打开线上官网。
- 模型设置中更清楚地区分分析模型、规则场景和对话模型。
- 继续改善官网在旧版浏览器中的显示。

[在 GitHub 查看此版本](https://github.com/shanewei520/superwork-website/releases/tag/v1.5.8)

## 1.5.7 · 简化官网和下载入口

2026-12-06 · Mac / Windows

- 官网使用简短地址，默认展示动效版，并保留经典版切换。
- 两个版本统一导航和下载菜单，支持选择 Mac 或 Windows 安装包。

[在 GitHub 查看此版本](https://github.com/shanewei520/superwork-website/releases/tag/v1.5.7)

## 1.5.6 · 工作场景整合

2026-12-06 · Mac / Windows

- 整合首页场景、个人侧栏、发票定时流程，以及官网入口。
- 整合启动动画、背景音乐和欢迎语音，提供两端完整安装包。

[在 GitHub 查看此版本](https://github.com/shanewei520/superwork-website/releases/tag/v1.5.6)
