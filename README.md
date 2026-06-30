# Get User Device Information

**Author**: Vincent  
**Version**: V3

🌍 English | [简体中文](README.ZH.md) | [日本語](README.JA.md)

A pure, zero-dependency JavaScript telemetry module designed to query client browser hardware model, OS platform, env mode, and container browser version. Fully optimized for Telegram Mini Apps (TMA) and LINE Mini Apps (LMA) environments.

---

## 🌟 Key Features (V3 Updates)

1. **iPadOS Desktop Mode Detection**: Correctly identifies iPadOS running in "Request Desktop Website" mode using `maxTouchPoints` touch checks, avoiding misidentification as macOS.
2. **Linux Desktop Classification**: Completely isolates Linux desktop environments from Android Linux mobile architectures.
3. **TG & LINE Platforms Integration**: Natively queries Telegram WebView (`appMode: "TG"`) and LINE WebView (`appMode: "LINE"`) container contexts.
4. **iOS Third-Party Browser Support**: Maps specialized iOS client wrappers like Chrome (`criopt`), Edge (`edgios`), and Firefox (`fxios`) to their correct browser brand.
5. **Robust LocalStorage Protection**: Employs safe parsing with fallback to protect hybrid applications from white-screen crashes if local state files are corrupted.

---

## 💻 Example & API Usage

### Import
```javascript
import GetUserDeviceInformation from './GetUserDeviceInformation.js';
```

### Usage 1: Chainable SDK Call (Recommended)
You can selectively trigger environment audits sequentially and capture results:
```javascript
const env = GetUserDeviceInformation
  .init()           // Initialize state and UA caches
  .detectOS()       // Detect operating system and hardware
  .detectBrowser()  // Query browser name and version
  .applyOverrides() // Handle url query parameter overrides safely
  .getInfo();       // Return the parsed telemetry object
```

### Usage 2: One-Click Convenience Get (Legacy Compatible)
For quick calls, use the `.get()` convenience wrapper to run the full audit automatically:
```javascript
const env = GetUserDeviceInformation.get();
```

---

## 📋 Parsed Data Schema

An execution return object contains the following fields:

| Field | Type | Description | Example (PC Chrome) | Example (iOS Telegram) |
|---|---|---|---|---|
| `appMode` | `string` | App container mode (`browser`, `WX`, `TG`, `LINE`) | `"browser"` | `"TG"` |
| `appVersion` | `string` | Local override version number | `""` | `"10.2.1"` |
| `appType` | `string` | Application template type | `"web"` | `"game"` |
| `appName` | `string` | Platform or game identity key | `"chrome"` | `"telegram"` |
| `equipment` | `string` | Main hardware category | `"Windows"` | `"IOS"` |
| `equipmentOS` | `string` | Telemetry operating system brand | `"Windows 10"` | `"Iphone"` |
| `osVersion` | `string` | Operating system version | `"Win10.0"` | `"iphone os 17.2"` |
| `browser` | `string` | Browser core or shell name | `"Chrome"` | `"Telegram"` |
| `browserVersion`| `string` | Target browser version | `"124.0.0.0"` | `"10.2"` |
| `env` | `string` | Viewport viewport category (`pc`, `mobile`) | `"pc"` | `"mobile"` |

---

## 📜 License
This project is licensed under the [MIT License](LICENSE).
