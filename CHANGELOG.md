# SuperWork 发版日志

## 1.5.12-win.3 · 修正安装收尾，支持保留旧版直接升级

2026-12-06 · Windows

- 安装收尾脚本移入经过摘要校验的固定目录，避免依赖短期解压缓存。
- 创建快捷方式后回读检查目标、参数、图标和应用身份；后续失败恢复原有快捷方式与安装配置。
- 卸载登记增加回读检查和失败恢复，安装记录采用完整替换写入。
- 未安装 Chrome 的连接错误保留官方下载和安装后重试指引；安装和非浏览器页面仍无需 Chrome。
- 继续使用正式完整 EXE，适用于全新安装、旧版升级、重复安装和卸载后重装。

完成 Mac 宿主上的安装收尾故障注入、缓存失效、配置保留和业务回归，以及最终包完整性检查；Windows 原生 PowerShell/COM、360 和完整安装仍待实机验证。升级不要求先卸载，保留旧后台时会提示任务结束后重启 Windows。

[在 GitHub 查看此版本](https://github.com/shanewei520/superwork-website/releases/tag/v1.5.12-win.3)

## 1.5.12-win.2 · 安装不再调试浏览器，使用本机 Chrome 工作窗口

2026-12-06 · Windows

- Windows 完整包不再附带另一份 Chrome，安装时不会启动或调试浏览器。
- 没有 Chrome 也能先完成 SuperWork 安装；实际连接浏览器业务时，再提示下载安装并返回重试。
- 使用电脑已安装的 Google Chrome 和独立工作资料目录，日常浏览器、旧工作资料与业务数据均保留。
- 保留 1.5.12 的周报、报销、待办及其他业务功能；升级保留账号、端口、自启和个人配置。
- 移除工作台启动时重复的短时限依赖诊断，通过真实后台启动和实例健康检查判断服务状态。

此版本在用户 Windows 上已通过运行组件和旧后台识别，随后在快捷方式步骤因临时脚本路径失效而安装失败；1.5.12-win.3 修正安装收尾路径和回滚。未宣称 win.2 完整安装通过。

[在 GitHub 查看此版本](https://github.com/shanewei520/superwork-website/releases/tag/v1.5.12-win.2)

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

Windows 浏览器独立自检曾在问题设备成功，但正式完整安装仍收到失败反馈；1.5.12-win.2 调整为使用本机 Chrome，安装时不再连接浏览器。Mac 安装包保持 1.5.12。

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
