# cornming.github.io

我的個人作品集網站：<https://cornming.github.io>

用 Jekyll 寫的靜態網站，GitHub Pages 會自動建置，不需要另外設定 Actions。推上 `main` 之後，一兩分鐘網站就會更新。

## 新增一件作品

打開 [`_data/projects.yml`](_data/projects.yml)，複製其中一段、改成新作品的內容即可，欄位說明寫在檔案最上面。

```yaml
- name: 作品名稱
  en: repo-name
  categories: [web]
  summary: 一兩句話說明這是什麼。
  highlights:
    - 重點一
    - 重點二
  tech: [JavaScript]
  image: /assets/img/projects/your-image.jpg   # 沒有圖就拿掉這行，改用 icon + accent
  links:
    - label: 線上試用
      url: https://cornming.github.io/repo-name/
    - label: 原始碼
      url: https://github.com/cornming/repo-name
```

- 卡片的順序就是檔案裡的順序。
- 封面圖建議 16:10（例如 1600×1000），放進 `assets/img/projects/`。
- 分類定義在 [`_data/categories.yml`](_data/categories.yml)，可以自己新增。

## 寫一篇文章

在 `_posts/` 新增 `YYYY-MM-DD-英文網址.md`，可以參考 [`_drafts/文章範本.md`](_drafts/文章範本.md)。
只要有一篇文章，導覽列就會自動出現「文章」，首頁也會顯示最新三篇。

## 使用統計

[`/stats/`](stats/index.html) 顯示晚安瑜伽、SlowJog 網頁版與 SlowJog Android 的匿名完成統計（累計次數、使用時段、課程排行榜）。資料收在一份 Google 試算表，由 Apps Script 收集與提供，程式碼和重新部署的步驟在 [`apps-script/`](apps-script/README.md)，網址設定在 `_config.yml` 的 `stats_endpoint`。

網址後面加上作品代號可以直接開到那個作品的分頁：`/stats/#night-yoga`、`/stats/#slowjog`、`/stats/#slowjog-android`。作品卡片的「使用統計」按鈕就是用這種連結。

## 發 PR 時的自動檢查

[`.github/workflows/ci.yml`](.github/workflows/ci.yml) 會在 PR 上執行：
- `node apps-script/Code.test.js`（Google Apps Script 單元測試）
- `node tests/site.test.js`（統計計算模組，以及作品資料檢查：分類鍵、連結格式、名稱不重複、封面圖存在且沒有沒在用的圖）
- `bundle exec jekyll build`（確認 `_data/*.yml` 與 Liquid 樣板可正常建置）

CI 只做檢查、不負責部署，網站仍由 GitHub Pages 自動建置。

## 贊助設定與支持者感謝牆

贊助連結集中在 [`_config.yml`](_config.yml) 設定：
- `portaly_url`：台灣讀者主力付款連結（預設為 `https://portaly.cc/cornming/support`，支援信用卡、免註冊、自動開立電子發票）。
- `kofi`：海外讀者備援帳號（PayPal，填入 `https://ko-fi.com/` 後面的帳號名稱）。

頁尾支持卡片與右下角懸浮咖啡杯按鈕會在其中任一欄位有填時顯示（單一頁面不想顯示可在 front matter 加 `support: false`，亦相容舊的 `kofi: false`），懸浮按鈕與導覽列的「支持」會連到站內的 [`/support/`](support/index.html) 專屬頁面。

收到贊助且對方同意公開時，可在 [`_data/supporters.yml`](_data/supporters.yml) 加入紀錄（欄位說明與範例寫在檔案開頭）；維持空陣列 `[]` 時，`/support/` 不會顯示空的感謝牆。

## 修改個人資訊

名稱、地區、頭像、網站說明都在 [`_config.yml`](_config.yml)；首頁的自我介紹在 [`index.html`](index.html) 最上面。

## 在自己電腦上預覽

需要 Ruby。

```bash
bundle install
bundle exec jekyll serve
# 打開 http://localhost:4000
```
