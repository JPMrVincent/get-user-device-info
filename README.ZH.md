# Get User Device Information (简体中文)

**作者**: Vincent  
**版本**: V3

🌍 [English](README.md) | 简体中文 | [日本語](README.JA.md)

本组件是一个纯净、零依赖的 JavaScript 设备检测模块，用于获取客户端浏览器的硬件设备型号、操作系统平台、视口环境类型、以及运行环境的浏览器内核及版本。专为 Telegram Mini Apps (TMA) 和 LINE Mini Apps (LMA) 容器环境做出了深度适配与优化。

---

## 🌟 核心特性 (V3 版本更新)

1. **iPadOS 桌面模式精准检测**：通过 `maxTouchPoints` 触控点检测，在 iPad 默认开启“请求桌面版网站”时，能够正确识别出 `Ipad` 设备及 `mobile` 环境，避免被误判为普通的 Mac 电脑。
2. **Linux 桌面系统独立分类**：将 Linux 桌面版电脑与移动端 Android Linux 判定架构完全隔离，修复了 Linux 桌面电脑被识别为安卓手机的 Bug。
3. **TG & LINE 容器原生集成**：原生检测 Telegram 内置 WebView (`appMode: "TG"`) 与 LINE 内置 WebView (`appMode: "LINE"`)。
4. **iOS 第三方浏览器支持**：在 iOS 平台下，能够将基于 WebKit 的 Chrome (`criopt`)、Edge (`edgios`) 以及 Firefox (`fxios`) 准确归类到其真实的浏览器品牌。
5. **健壮的缓存异常处理**：解析本地 `localStorage.app` 缓存数据时使用 `try...catch` 结构进行防御，防止脏缓存造成 Hybrid App 前端白屏崩溃，同时完全保留 App 桥注入数据的完整性。

---

## 💻 使用示例与 API 规范

### 引入
```javascript
import GetUserDeviceInformation from './GetUserDeviceInformation.js';
```

### 用法一：链式 SDK 方式调用 (推荐)
您可以分步执行各项特征检测并获取最终的数据对象：
```javascript
const env = GetUserDeviceInformation
  .init()           // 初始化环境状态及 UA 缓存
  .detectOS()       // 链式检测硬件平台及操作系统
  .detectBrowser()  // 链式检测浏览器类别及版本
  .applyOverrides() // 链式安全处理 URL/缓存参数覆写
  .getInfo();       // 终结器方法，返回解析完成的 JSON 对象
```

### 用法二：一键便捷获取 (向下兼容)
如果您需要快速获取，可以直接调用封装好的 `.get()` 方法，它会在内部自动执行完整的链式判定：
```javascript
const env = GetUserDeviceInformation.get();
```

---

## 📋 解析数据模型 (Schema)

调用返回的设备信息 JSON 对象包含以下字段：

| 字段名 | 类型 | 说明 | 示例 (PC Chrome) | 示例 (iOS 上的 Telegram) |
|---|---|---|---|---|
| `appMode` | `string` | App 容器环境模式 (`browser`, `WX`, `TG`, `LINE`) | `"browser"` | `"TG"` |
| `appVersion` | `string` | 本地缓存或 App 注入的版本号 | `""` | `"10.2.1"` |
| `appType` | `string` | 业务应用类型 | `"web"` | `"game"` |
| `appName` | `string` | 平台或游戏身份标识 Key | `"chrome"` | `"telegram"` |
| `equipment` | `string` | 硬件大类设备名 | `"Windows"` | `"IOS"` |
| `equipmentOS` | `string` | 操作系统品牌 | `"Windows 10"` | `"Iphone"` |
| `osVersion` | `string` | 操作系统详细版本号 | `"Win10.0"` | `"iphone os 17.2"` |
| `browser` | `string` | 浏览器核心或应用外壳名称 | `"Chrome"` | `"Telegram"` |
| `browserVersion`| `string` | 浏览器版本 | `"124.0.0.0"` | `"10.2"` |
| `env` | `string` | 视口环境类型 (`pc`, `mobile`) | `"pc"` | `"mobile"` |

---

## 📜 许可协议
本项目采用 [MIT License](LICENSE) 许可协议。
