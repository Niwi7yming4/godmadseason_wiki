# 神的瘋狂時節 (Gods' Mad Season) — 資料百科 Wiki

本專案為 Minecraft 1.20.1 Forge 模組 **《神的瘋狂時節 (Gods' Mad Season)》** 的官方資料百科網站，目前對應 0.1.2「破勢・止水」。

- [初次選擇語言](index.html?welcome=1) · [動畫導覽](guide.html#start) · [English guide](guide.html?lang=en#start) · [版本與玩法](guide.html#news) · [地牢尋路](guide.html#flower) · [首領召喚](guide.html#blue)
- [0.1.2 破勢・止水](archive-0.1.2.html) · [從 0.1.0 回來](versions-0.1.0-to-0.1.2.html) · [與 0.1.1 對照](versions-0.1.1-to-0.1.2.html) · [34 組處決](executions.html) · [古卷](scrolls.html)
- [0.1.0 經典版](archive-0.1.0.html) · [0.1.1 彼岸花開](archive-0.1.1.html) · [歷代版本典藏](https://niwi7yming4.github.io/godmadseason_wiki/archive.html)
- 線上瀏覽（GitHub Pages）：`https://niwi7yming4.github.io/godmadseason_wiki/`（或本機直接開啟 `index.html`）
- [試煉地圖](index.html) · [青行燈的百物語](index.html#tale-summon) · [旅人須知](agents.html) · [試接一招](weapons.html#avici) · [備好古卷的材料](recipes.html#artifact_scrolls)

- [版本差異](versions.html) · [世界與祭壇](world.html) · [物品與符生](items.html) · [製作配方](recipes.html) · [全站搜尋](search.html)

圖鑑以兩版實際 JAR、目前語系及創造物品欄分類整理。`js/data.js` 儲存玩家可讀資料，`js/catalog.js` 提供搜尋、分類、分頁及詳細條目。版本比較以檔案或資料條目為各欄單位，保留武器逐項更新與新增地點清單。

## 跟著動畫玩

- 初訪可以選繁體中文或英文，五步導覽可略過。頁首隨時能切換語言或[重播導覽](index.html?tour=1)。[版本與玩法](guide.html#news)收錄[雙人處決](guide.html#finish)、[墊步與滑鏟](guide.html#move)、[天照劍盾](guide.html#blade)和[雙視角看出招](guide.html#hands)。
- 在[地牢尋路](guide.html#flower)依生態域篩選，先認入口，再看進入方式。展開下方說明可查完整生成地形與尋路指令。十四處地標依 0.1.2 建築資料離線渲染，方塊材質經過簡化，地形依世界而異。
- 在[首領召喚](guide.html#blue)點選材料，圖上會標出它的所有位置。按「逐格擺放」跟著搭建，切到「俯視」核對每格的順序。另可查看[法涅斯的露天場地](guide.html#egg)、[古戰場的空鎧](guide.html#meet-field)與[大峰奧駈的雙鬼](guide.html#meet-mountain)。選擇下一步可直接看迎戰提示。

## 在圖鑑裡探索

- 古傳[《竹取物語》](index.html#kamishibai-moon-1)由澪燈說書，紫之上飾輝夜姬。故事取材自[《竹取物語》](https://kotenlibrary.jp/taketori/)，對白為百科改寫。可切換到[立體書](index.html#popup-moon-1)。
- 番外[《雪夜回信》](index.html#kamishibai-1)是百科原創故事。兩齣戲各八幕，演出與故事僅供百科閱讀。以《雪夜回信》[第六幕](index.html#kamishibai-6)為例，點「跟上腳步」可讀雪澄的下一句，切換到[立體書](index.html#popup-6)可看雨鈴帶路。
- 紙芝居中往右抽畫卡，立體書中按角色讓演員接戲。切換演出方式會保留目前的幕次與對話。按左右鍵換幕，或選「連續演出」。木門、紙頁與鈴聲預設關閉，在劇場按「音效」開啟。

- [翻頁劇場](index.html#theatre)收錄九位人物。點書籤、滑動或用左右鍵翻頁。點青行燈看她推眼鏡，也能翻到[神樂](index.html#theatre-npc_4_kagura)或[太郎丸](index.html#theatre-taro_maru)。每一折都能直達對應圖鑑。
- 點書角的紙狐，邀牠一起翻圖鑑。「全站目錄」可更換十種桌寵、收起桌寵或關閉小動畫。把桌寵拖到地名、角色書籤或條目上就能跳轉。紙狐、紙鶴與書中的場景是百科專屬演出。

- 在[試煉地圖](index.html)拖曳浮島或按左右方向鍵。選擇青行燈可切換正面與側面，練習掙脫鬼手、擊亮灰燈。地景是各站的縮景，實際生態域與尋路方式見[世界探索](world.html)。
- 打開[春之狂花](weapons.html#adonis)，點「關聯星圖」追到狂花血冠，再從共生體查到古卷。點外圈可換中心，點中央「閱讀條目」跳到該頁。
- 在[履塵篇](scrolls.html#rite_steps)點選任一招式，逐式看圖。神兵連段可點選經過的招式重接，招式表保留英文或代號與繁中導讀名。
- 在[怪談抄本](recipes.html#kaidan_codex)點工作台或下方清單核對材料。相同材料一起勾選。按斜線開啟快速搜尋，書籤和試煉朱印由瀏覽器保存在本機。

全站使用相對路徑與一般腳本。可直接開啟本機 index.html。各瀏覽器的本機檔案儲存範圍可能不同，書籤跨頁共用以同一網站來源為準。assets/tales/0.1.2 只收錄合成後的 GIF。標題沿用《祟界》的像素字樣。字庫另附全站所需的離線字形，字形授權見 [UNIFONT-LICENSE.txt](UNIFONT-LICENSE.txt)。劇場對白使用芫荽，授權見 [IANSUI-LICENSE.txt](IANSUI-LICENSE.txt)。

---

## 授權與使用聲明 (License & Usage)

**All Rights Reserved（保留所有權利）**

1. 本專案對應之《神的瘋狂時節》模組本體、原創美術貼圖、角色／精靈圖、動畫與設計內容均歸原作者所有，**並非 MIT 或開源授權**。
2. 本倉庫內容**可供學習與技術交流參考使用**（例如參考 `AGENTS.md` 規則設計與靜態百科架構），未經授權禁止擅自挪用、再散布模組原創素材或用於商業用途。

## 版本典藏維護

新版新增獨立 assets/curseforge/<版本>/ 目錄與 archive-<版本>.html，將版號、封面與路徑加入 js/archive-versions.js。現行展示標為 current，歷史版標為 retired，經典版獨立標記 classic: true，可以同時有多個。版本差異頁以 versions-<舊版本>-to-<新版本>.html 保存當時的比較數據，並由對應典藏入口連結。舊版檔案及公開網址須持續保留。每版的 GIF 與公開 Markdown 使用版本固定網址，發布前核對校驗值。粒子只以 GIF 展示，不上傳 BBMODEL 或模型原始檔。
