# Chrome｜Edge應用

- [Edge 快捷鍵](https://support.microsoft.com/zh-tw/microsoft-edge/microsoft-edge-%E7%9A%84%E9%8D%B5%E7%9B%A4%E5%BF%AB%E9%80%9F%E9%8D%B5-50d3edab-30d9-c7e4-21ce-37fe2713cfad)
- [Chrome 快捷鍵](https://support.google.com/chrome/answer/157179)
- [Chrome 說明頁面](https://support.google.com/chrome)
- [你真的會使用 Chrome 瀏覽器了嗎？ 必學 27 招超好用功能 - INSIDE](https://www.inside.com.tw/article/12726-27-incredibly-useful-things-you-didnt-know-chrome-could-do)
- Windows裡Chrome使用者家目錄
  *%LOCALAPPDATA%\Google\Chrome\User Data*
  家目錄 Default 是預設使用者。其他使用者 Profile N
- 快速切換Windows系統預設Browser
  目的：Raindrop.IO開啟書籤整理，方便切換Edge與Chrome
  直接使用瀏覽器內建功能（chrome://settings/defaultBrowser）

## 啟動參數

- [Chrome 啟動參數](https://peter.sh/experiments/chromium-command-line-switches/)
  - --window-size=1280,960：指定開啟Chrome時的視窗大小
  - --app=：以app模式開啟網頁，"="後面必須接網址
  - --kiosk：測試是以類似ChromOS開啟，沒有Devtool，視窗預設最上層，無法最大化最小化
  - --simulate-outdated-no-au：模擬版本過期並關閉自動更新
  - --user-data-dir=：user資料路徑
  - --incognito：無痕視窗
  - --no-sandbox：無沙盒安全模式啟動
  - --kiosk-printing：強制使用系統預設印表機列印

## Chrome 系統指令(網址欄指令)  

[在網址欄輸入這15條命令，幫你召喚Chrome瀏覽器的隱藏功能|數位時代 BusinessNext](https://www.bnext.com.tw/article/48661/chrome-15-command-line)

- 元件  
  `chrome://components/`
- 列出所有Command  
  `chrome://about/`  
  `chrome://chrome-urls/`
- 隱私權和安全性→所有網站  
  `chrome://settings/content/all`
- 重新啟動  
  `chrome://restart/`
- 載入的 modules(windows系統)  
  `chrome://conflicts/`
- 關於版本  
  `chrome://version/`
- IndexedDB  
  `chrome://indexeddb-internals/`
- GPU Internals  
  `chrome://gpu/`
- Sync Internals（查看同步狀態）  
  `chrome://sync-internals/`
-  App Service Internals(應用程式) 
  `chrome://app-service-internals/`
- Translate Internals  
  `chrome://translate-internals/`
-  Experiments（實驗性功能） 
  `chrome://flags/`
-  設定 - 預設瀏覽器  
  `chrome://settings/defaultBrowser`
-  書籤  
  `chrome://bookmarks/`

## DevTools

- [DevTools Protocol Viewer](https://chromedevtools.github.io/devtools-protocol/)
