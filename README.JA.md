# Get User Device Information (日本語)

**著者**: Vincent  
**バージョン**: V3

🌍 [English](README.md) | [简体中文](README.ZH.md) | 日本語

本コンポーネントは、クライアントブラウザのハードウェア端末モデル、OSプラットフォーム、ビューポート環境タイプ、および実行環境のブラウザコアとバージョンを取得するための、純粋で依存関係のないJavaScriptデバイス検出モジュールです。Telegram Mini Apps (TMA) および LINE Mini Apps (LMA) コンテナ環境向けに深い適合と最適化が行われています。

---

## 🌟 主な機能 (V3 バージョンの更新)

1. **iPadOS デスクトップモードの正確な検出**：`maxTouchPoints` のタッチポイント検出を利用し、iPadのSafariが「デスクトップ用Webサイトを要求」している場合でも、macOSと誤認されることなく、正しく `Ipad` デバイスおよび `mobile` 環境として識別します。
2. **Linux デスクトップの独立分類**：PC用のLinuxデスクトップ環境を、モバイル用の Android Linux 判定ロジックから完全に隔離し、Linuxデスクトップ環境がAndroidスマホと判定されるバグを解決しました。
3. **TG & LINE コンテナのネイティブ統合**：Telegram 内蔵 WebView (`appMode: "TG"`) および LINE 内蔵 WebView (`appMode: "LINE"`) をネイティブに識別します。
4. **iOS 上のサードパーティブラウザ対応**：iOS 上のWebKitベースの Chrome (`criopt`)、Edge (`edgios`)、および Firefox (`fxios`) を、それぞれ正しいブラウザブランドにマッピングします。
5. **堅牢なローカルキャッシュエラーハンドリング**：`localStorage.app` のパース時に `try...catch` による例外処理を施し、ハイブリッドアプリの白画面クラッシュを防止するとともに、Appブリッジから注入されたデータの整合性を完全に維持します。

---

## 💻 使用例と API 仕様

### インポート
```javascript
import GetUserDeviceInformation from './GetUserDeviceInformation.js';
```

### コール例 1：メソッドチェーン方式 (推奨)
段階的に検出メソッドを実行し、最終的なデータオブジェクトを取得できます：
```javascript
const env = GetUserDeviceInformation
  .init()           // 内部状態と UA キャッシュの初期化
  .detectOS()       // ハードウェアおよび OS の検出
  .detectBrowser()  // ブラウザ名およびバージョンの検出
  .applyOverrides() // URL/キャッシュパラメータのオーバーライド安全処理
  .getInfo();       // 最終的な JSON オブジェクトの取得
```

### コール例 2：簡易一撃取得方式 (後方互換用)
シンプルな呼び出しの場合、あらかじめカプセル化された `.get()` メソッドを実行するだけで、全自動で一連のチェーン検出を完了できます：
```javascript
const env = GetUserDeviceInformation.get();
```

---

## 📋 解析データスキーマ (Schema)

返却されるデバイス情報 JSON オブジェクトには、以下のフィールドが含まれます：

| フィールド名 | 型 | 説明 | 例 (PC Chrome) | 例 (iOS 上の Telegram) |
|---|---|---|---|---|
| `appMode` | `string` | アプリコンテナ環境モード (`browser`, `WX`, `TG`, `LINE`) | `"browser"` | `"TG"` |
| `appVersion` | `string` | ローカルキャッシュまたは App が注入したバージョン番号 | `""` | `"10.2.1"` |
| `appType` | `string` | アプリケーションテンプレートタイプ | `"web"` | `"game"` |
| `appName` | `string` | プラットフォームまたはゲームの識別キー | `"chrome"` | `"telegram"` |
| `equipment` | `string` | ハードウェアデバイス名 | `"Windows"` | `"IOS"` |
| `equipmentOS` | `string` | オペレーティングシステムブランド | `"Windows 10"` | `"Iphone"` |
| `osVersion` | `string` | オペレーティングシステムの詳細バージョン | `"Win10.0"` | `"iphone os 17.2"` |
| `browser` | `string` | ブラウザのコアまたはシェル名 | `"Chrome"` | `"Telegram"` |
| `browserVersion`| `string` | ブラウザバージョン | `"124.0.0.0"` | `"10.2"` |
| `env` | `string` | ビューポート環境タイプ (`pc`, `mobile`) | `"pc"` | `"mobile"` |

---

## 📜 ライセンス
本プロジェクトは [MIT License](LICENSE) のライセンス条項に基づいて提供されています。
