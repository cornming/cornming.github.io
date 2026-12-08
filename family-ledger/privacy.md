---
layout: page
title: 米家帳本隱私權政策
description: 米家帳本（Android 記帳 App）會收集哪些資料、存在哪裡、送給誰。
kofi: false
sitemap: false
permalink: /family-ledger/privacy.html
---

最後更新：2026 年 12 月 8 日（加入 App 內更新）

米家帳本是家人自用的 Android 記帳 App。這份政策說明 App 處理哪些資料、存在哪裡，以及什麼時候會送出手機。

## 開發者不收集任何資料

- 開發者沒有伺服器，App 不會把帳目、帳號或使用紀錄傳給開發者。
- App 不含廣告，也不含任何分析或追蹤 SDK。

## 資料存在哪裡

- **手機上**：帳目存在 App 的資料庫，以 SQLCipher 加密，金鑰放在 Android Keystore。
- **家庭專用的 Google 雲端硬碟**：為了備份和讓家人同步，全家共用一個專門用來放帳本的 Google 帳號。App 會把資料**先在手機上加密**，再寫入這個帳號雲端硬碟裡的「米家帳本備份」資料夾。Google 和開發者都只看得到加密後的檔案，沒有家庭金鑰的人解不開。

## Google 帳號與雲端硬碟權限

- App 只要求 `https://www.googleapis.com/auth/drive.file` 權限：只能存取 App 自己建立、或你在 App 裡選取的檔案與資料夾，看不到雲端硬碟裡的其他檔案。
- App 用這個權限做的事只有：建立「米家帳本備份」資料夾、讀寫裡面的加密檔案。
- App 只用你在 App 裡選定的家庭專用帳號授權，不使用家人各自的 Google 帳號，也不讀取任何 Google 個人資料。
- 米家帳本對 Google API 取得之資訊的使用與轉移，遵守 [Google API 服務使用者資料政策](https://developers.google.com/terms/api-services-user-data-policy)，包括其中的「有限使用」（Limited Use）規定。從 Google API 取得的資料不會用於廣告、不會出售，也不會轉給任何第三方。

## AI 功能（選用）

AI 功能預設不啟用。你在設定頁填入**自己的** Gemini API 或 Azure AI Foundry 金鑰後才能使用，資料直接從手機送到你選的服務，不經過開發者：

- 自然語言記帳：你輸入的那句話，以及類別、帳戶、商家、專案的名稱清單。
- 月報與預算建議：各類別的月合計、預算執行率等彙總數字。只有你打開「附上前 10 大支出」開關時，才會送出這幾筆的類別、金額、日期。
- 問答：你的問題、名稱清單、App 算好的彙總結果；只有你看過並按下「附上明細」，才會送出相關紀錄。
- 不會送出：Google 帳號、加密金鑰、API 金鑰本身。

這些資料送出後，依 Google 或 Microsoft 的條款處理。每次送出的內容都記在 App 的「AI 傳送紀錄」，保留 30 天，只存在手機上。API 金鑰只存在這支手機（以 Android Keystore 加密），不會同步或備份。

## 匯率

記外幣帳時，App 會向 Frankfurter（api.frankfurter.dev）查詢每日參考匯率，查不到時改用 jsDelivr 上的 currency-api。查詢只包含幣別代碼和日期，不含任何帳目資料。

## App 更新

App 不在商店上架，安裝檔放在 GitHub（[github.com/cornming/family-ledger-releases](https://github.com/cornming/family-ledger-releases)）。App 每次開啟、以及背景每天一次，會向 GitHub 查詢最新版本；有新版時會詢問你，同意後才從 GitHub 下載安裝檔。這些連線只取得版本資訊和安裝檔，不送出任何帳目或帳號資料；GitHub 會像一般網站一樣看到手機的 IP 位址，依 GitHub 的隱私權聲明處理。新版本通知只在手機上產生，需要你允許通知權限。

## 刪除資料

- 在手機上解除安裝 App，手機上的資料就會刪除。
- 雲端硬碟上的資料在家庭專用帳號裡，直接刪除「米家帳本備份」資料夾即可。
- 要撤銷 App 的雲端硬碟權限，到 Google 帳戶的「[第三方應用程式和服務](https://myaccount.google.com/connections)」移除米家帳本。

## 兒童

本 App 不是為兒童設計，也不刻意收集兒童的資料。

## 政策變更

政策有變動時會更新本頁，並修改上方的「最後更新」日期。

## 聯絡方式

有任何問題，請透過 GitHub（[github.com/cornming](https://github.com/cornming)）聯絡開發者。
