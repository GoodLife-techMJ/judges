# 士師記：沒有王的日子

走進士師記的像素體驗遊戲（HD-2D 風格）。你是一位旅人，一章一章走過經文裡的地方，經文會隨著畫面逐句亮起。

**開始玩：https://goodlife-techmj.github.io/judges/**

![遊戲畫面](cover.jpg)

前面幾卷：[創世記](https://goodlife-techmj.github.io/genesis/)、[出埃及記](https://goodlife-techmj.github.io/exodus/)、[利未記](https://goodlife-techmj.github.io/leviticus/)、[民數記](https://goodlife-techmj.github.io/numbers/)、[申命記](https://goodlife-techmj.github.io/deuteronomy/)、[約書亞記](https://goodlife-techmj.github.io/joshua/)

## 操作

- 手機：在畫面上拖曳
- 電腦：方向鍵或 WASD
- 進度存在自己的瀏覽器裡

## 章節

全卷 21 章、618 節都走得到。

- 第一章「猶大先上去」
- 第二章「波金」
- 第三章「俄陀聶和以笏」
- 第四章「棕樹下的底波拉」
- 第五章「底波拉的歌」
- 第六章「基甸蒙召」
- 第七章「三百人」
- 第八章「追趕兩個王」
- 第九章「荊棘作王」
- 第十章「陀拉和睚珥」
- 第十一章「耶弗他的願」
- 第十二章「示播列」
- 第十三章「參孫出生」
- 第十四章「獅子與蜜」
- 第十五章「狐狸和腮骨」
- 第十六章「兩根柱子」
- 第十七章「米迦的神像」
- 第十八章「但人尋地」
- 第十九章「基比亞的夜晚」
- 第二十章「煙氣如柱」
- 第二十一章「各人任意而行」

## 帶學生讀之前

士師記記了許多爭戰和殘暴的事。經文照原樣呈現，畫面不畫殺傷：爭戰只有出發、塵土和離去的人，城的結局用遠方的煙表示。第十九章記載性暴力和殺害，畫面只有關上的門、熄掉的燈和天亮，開始前會先提醒，請老師先看過再決定怎麼帶。

## 程式怎麼分

- `js/engine.js`、`world.js`、`hero.js`：畫面、地形、旅人
- `js/kit.js`、`stagecraft.js`、`troupe.js`、`actors.js`、`narrate.js`：各章共用的舞台零件和說書方式
- `js/battle.js`、`valley.js`、`town.js`、`land.js`、`palace.js`、`woods.js`、`landmap.js`：軍隊、米甸營、城和村、田野、石造的廳、會說話的樹、地圖
- `js/art.js`、`scenery.js`、`props.js`、`wares.js`、`relics.js`、`cast.js`、`places.js`：像素圖、器物、人物、地方
- `js/scriptureNN.js`、`js/chNN.js`：每一章的經文和劇本

地圖上的位置照經緯度排，古地名的位置有些學者意見不同，只取大概。

## 在自己的電腦上執行

不需要安裝或編譯，用任何靜態網頁伺服器打開這個資料夾就可以，例如：

```
python3 -m http.server 8000
```

再用瀏覽器開啟 http://localhost:8000

## 出處與授權

- 經文：FHL和合本，取自[信望愛站](https://bible.fhl.net/index.html)
- 3D 程式庫：[three.js](https://threejs.org/)（MIT）
- 字型：俐方體 11 號（Cubic 11）、思源宋體（Noto Serif CJK TC，SIL OFL 1.1）

授權全文放在 `licenses/`。
