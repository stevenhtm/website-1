# 🔧 程式碼解說：  

## 1. border  

### 1. border（邊框)  

```html
<div class="container">
```

- Bootstrap 的 **容器**，會自動加左右內距（padding）並限制寬度，讓排版不會貼到瀏覽器邊緣。  

---

```html
<div class="display-5 fw-900">1.border</div>
```

- `display-5`： 設定大字標題（字體大約 40px）[[1]](#1)   
- `fw-900`： 自定義的 class，意思是字體粗細為 900（超粗），但 ⚠️ **Bootstrap 本身沒有內建 `fw-900`**，所以你應該是在 CSS 中自訂了這個 class，或是需要加上：
    ```css
    .fw-900 { font-weight: 900; }
    ```

---

```html
<div class="row py-4 bg-secondary">
```

- `row`: **Bootstrap** 的 **網格行容器**  
- `py-4`: 上下 **padding** 為 `1.5rem`（24px）  
- `bg-secondary`: 背景色為灰色（Bootstrap 預設 secondary 色）  

---

```html
<div class="display-6 fw-500">border（邊框）</div>
```

- `display-6`: 稍小的 display 字體（約 32px）  
- `fw-500`: 字體粗細為 500（中等）  

---

**🟫 接下來這幾行是展示不同邊框：**

```html
<div class="box1 border"></div>
<div class="box1 border-top"></div>
<div class="box1 border-bottom"></div>
<div class="box1 border-start"></div>
<div class="box1 border-end"></div>
```

- `box1`: 你應該在 CSS 中定義了 `.box1`（例如寬高、背景、邊距等）  
- `border`: 全邊框  
- `border-top`: 上邊框  
- `border-bottom`: 下邊框  
- `border-start`: 左邊框（start 是 RTL/LTR 相容寫法）  
- `border-end`: 右邊框  

---

### 2. `border-0`（移除邊框）  

```html
<div class="display-6 fw-500">border-0（移除邊框）</div>
```

- 顯示為一個中標題
- `display-6`：大約 32px 字體大小  
- `fw-500`：中等字重

---

```html
<div class="box1 border"></div>
```

- 套用完整四邊邊框，預設是 `1px solid #dee2e6`  

---

```html
<div class="box1 border border-0"></div>
```

- 先加上 `.border`，但馬上用 `.border-0` 把 **全部邊框移除**  
- ⛔ 邊框會完全不見（因 `.border-0` 的優先權覆蓋 `.border`）  

---

```html
<div class="box1 border border-start-0"></div>
```

- 四邊都有邊框，但 **左邊（start）移除**
- `border-start-0` 表示「移除左邊邊框」  

---

```html
<div class="box1 border border-top-0"></div>
```

- 四邊都有邊框，但 **上方（top）移除**  

---

#### **🔸 顯示效果說明（圖示概念）**  

| 框編號 | class 類別                           | 顯示效果             |
| ------ | ------------------------------------ | -------------------- |
| 1      | `border`                             | 四邊都有邊框 ✅       |
| 2      | `border border-0`                    | 全部邊框移除 ⛔       |
| 3      | `border border-start-0`              | 移除左邊邊框         |
| 4      | `border border-top-0`                | 移除上邊邊框         |
| 5      | `border border-top-0 border-start-0` | 移除左邊與上邊邊框 ✅ |

---

### 3. `border-x`（邊框寬度和顏色）  

```html
<div class="display-6 fw-500">border-x（邊框寬度和顏色）</div>
```

- `display-6`: 字體大小約為 **32px**，適合用來當小標題  
- `fw-500`: 字體粗細為 **500**（中等）  

---

```html
<div class="box1 border"></div>
```

- 預設邊框（`1px solid #dee2e6`，灰色細框）  

---

```html
<div class="box1 border border-1 border-black"></div>
```

- 邊框寬度為 `1px`  
- 顏色為黑色  

---

```html
<div class="box1 border border-2 border-danger"></div>
```

- 邊框寬度為 `2px`
- 顏色為紅色（`danger` 是 Bootstrap 的紅色變數）  

---

```html
<div class="box1 border border-3 border-dark"></div>
```

- 邊框寬度為 `3px`  
- 顏色為深灰色（`dark`）  

---

```html
<div class="box1 border border-4 border-success"></div>
```

- 邊框寬度為 `4px`  
- 顏色為綠色（`success`）  

---

```html
<div class="box1 border border-5 border-warning"></div>
```

- 邊框寬度為 `5px`（最粗）  
- 顏色為黃色（`warning`）  

---

### 4. `rounded`（邊框圓角） 

```html
<div class="box1 border border-3 border-dark"></div>
```

- 沒有加圓角 → 是**直角方形**  
- 邊框寬度 `3px`，顏色為 `dark`（深灰）

---

```html
<div class="box1 border border-3 border-dark rounded"></div>
```

- 加上 `rounded` → **標準圓角（0.25rem = 4px）**  

---

```html
<div class="box1 border border-3 border-dark rounded-5"></div>
```

- `rounded-5` → **最大圓角（3rem = 48px）**，邊角更圓滑  
    > Bootstrap 提供從 rounded-0（無圓角）到 rounded-5（最大圓角）

---

```html
<div class="box1 border border-3 border-dark rounded-bottom"></div>
```

- 僅**下方左右角**有圓角，上方仍為直角  
- 常用於有卡片或浮動區塊的情境  

```html
<div class="box1 border border-3 border-dark rounded-circle"></div>
```
- 強制成**正圓形**  
- ⚠️ 容器要是正方形才會真圓（寬高相等）  
  → `.box1` 若是 100×100，才有效果  

---

```html
<div class="box2 border border-3 border-dark rounded-pill"></div>
```
- `rounded-pill`：**膠囊型圓角**  
- 一般搭配 **長方形容器** 使用（如 `.box2`）
- `.box2` 應設定寬度遠大於高度，像這樣：

    ```css
    .box2 {
    width: 160px;
    height: 50px;
    background-color: white;
    margin: 10px;
    }
    ```

---

#### 📘 小提醒：Bootstrap 提供的圓角類別總覽  

| 類別               | 效果說明               |
| ------------------ | ---------------------- |
| `rounded`          | 標準圓角（0.25rem）    |
| `rounded-0`        | 無圓角                 |
| `rounded-1` \~ `5` | 依序加大圓角           |
| `rounded-top`      | 上方左右角圓角         |
| `rounded-bottom`   | 下方左右角圓角         |
| `rounded-start`    | 左側圓角（RTL支援）    |
| `rounded-end`      | 右側圓角（RTL支援）    |
| `rounded-circle`   | 圓形（需要正方形容器） |
| `rounded-pill`     | 膠囊型（橢圓）         |

---

## 2. 文字顏色  

| 類別名稱          | 功能說明                   |
| ----------------- | -------------------------- |
| `text-primary`    | 文字顏色為藍色（主色）     |
| `text-danger`     | 文字顏色為紅色（警示）     |
| `text-warning`    | 文字顏色為黃色（警告）     |
| `link-success`    | 連結文字為綠色（成功）     |
| `text-bg-primary` | 文字顏色為白色，背景為藍色 |
| `text-bg-danger`  | 文字顏色為白色，背景為紅色 |
| `text-bg-warning` | 文字顏色為黑色，背景為黃色 |

---

## 3. display(d-inline & d-block)  

### 🔷 第一段：`d-inline` 的使用  

```html
<div class="display-6 text-bg-info">display</div>
<div class="display-6 text-bg-info d-inline">display</div>
<div class="display-6 text-bg-info d-inline">display</div>
<div class="display-6 text-bg-info d-inline">display</div>
```

#### 📝 解釋：  
- 第一個 `div` 預設是 `block` 元素，會獨占一整行。  
- 接下來三個 `div` 使用了 `d-inline`，變成 行內元素，可以排在同一行。  
    > 💡注意：雖然是 div，加上 d-inline 後也能當作行內元素來顯示。


---

### 🔶 第二段：`d-block` 的使用  

```html
<span class="display-6 text-bg-secondary">display</span>
<span class="display-6 text-bg-secondary d-block">display</span>
```

#### 📝 解釋：  
- 預設的 `span` 是 `inline` 元素，兩個會並排。  
- 第二個 `span` 使用 `d-block` 強制變成區塊元素，會換行顯示。  

---

### 🟥 第三段：行動版隱藏、電腦版顯示  

```html
<span class="display-6 text-bg-danger d-none d-lg-block">
  數量深刻羅東誠信集中引導，中有後來但在。
</span>
```

#### 📝 解釋：  
- `d-none`：**預設隱藏**這個元素（所有裝置都看不到）。  
- `d-lg-block`：當畫面 ≥ 992px（即桌機版）時顯示，並為 block 元素。  
    > ✅ 結果是這段文字「只會在桌機版」顯示，行動版（小於 992px）會隱藏。  

---

#### ✅ 額外補充：Bootstrap 常用 display 類別  

| 類別名稱         | 說明                                    |
| ---------------- | --------------------------------------- |
| `d-none`         | 隱藏元素                                |
| `d-block`        | 顯示為區塊元素                          |
| `d-inline`       | 顯示為行內元素                          |
| `d-inline-block` | 顯示為行內區塊元素                      |
| `d-flex`         | 顯示為 flex 容器                        |
| `d-grid`         | 顯示為 grid 容器                        |
| `d-*-none`       | 根據裝置尺寸條件隱藏（如 `d-sm-none`）  |
| `d-*-block`      | 根據裝置尺寸條件顯示（如 `d-md-block`） |

---

## 4. interactions(滑鼠互動)  

- `user-select-*`：控制使用者是否可以選取文字  
- `pe-*（pointer-events）`：控制滑鼠是否可以「點擊互動」  

### 🔹 第一段：文字選取控制  

```html
<p class="display-6 user-select-all">滑鼠互動</p>
<p class="display-6 user-select-auto">滑鼠互動</p>
<p class="display-6 user-select-none">滑鼠互動</p>
```

| 類別               | 效果說明                           |
| ------------------ | ---------------------------------- |
| `user-select-all`  | 點一下會選取整段文字（如雙擊效果） |
| `user-select-auto` | 預設行為，依瀏覽器決定             |
| `user-select-none` | **禁止選取文字**（無法反白）       |

### 🔸 第二段：混合 user-select + pointer-events  

```html
<p class="display-6 user-select-none">
  滑鼠互動<a href="#" class="pe-none">滑鼠互動</a>滑鼠互動
</p>
```

- 整段文字 **無法選取**（`user-select-none`）  
- `<a class="pe-none">`：連結不能點擊，也不會觸發滑鼠事件  

```html
<p class="display-6 user-select-none">
  滑鼠互動<a href="#" class="pe-auto">滑鼠互動</a>滑鼠互動
</p>
```

- 同樣整段文字不能選取  
- 但 `<a class="pe-auto">` 可以點擊，滑鼠互動仍有效！  

---

### ✅ 補充說明：常用互動控制類別  

| 類別名稱           | 說明                               |
| ------------------ | ---------------------------------- |
| `user-select-all`  | 滑鼠選取時，自動全選整段文字       |
| `user-select-none` | 禁止文字選取                       |
| `pe-none`          | 停用滑鼠事件（無法點擊、hover 等） |
| `pe-auto`          | 恢復預設滑鼠事件行為（可點擊）     |

---

## 5. overflow(溢出)  

### ✅ 基本觀念：`overflow` 是什麼？  

當一個區塊內容**超出容器尺寸**時（例如字太多、圖片太大），`overflow` 可以控制要「顯示、隱藏、滾動」這些溢出的內容。  

| 類別名稱            | 說明                                   |
| ------------------- | -------------------------------------- |
| `.overflow-auto`    | 需要時才出現滾動條（內容超出才滾動）   |
| `.overflow-visible` | 預設值：**溢出內容會顯示在外部**       |
| `.overflow-hidden`  | 溢出內容會被**裁切、隱藏**             |
| `.overflow-scroll`  | **永遠顯示滾動條**，不管內容有沒有超出 |

### 🎯 實用範例情境  

| 場景                             | 建議 overflow 類別  |
| -------------------------------- | ------------------- |
| 內容偶爾超出、需要滾動時顯示     | `.overflow-auto`    |
| 內容不能超出容器                 | `.overflow-hidden`  |
| 讓內容不被裁切（不建議用於排版） | `.overflow-visible` |
| 固定顯示滾動條（例如編輯器）     | `.overflow-scroll`  |


---

除了 `"click"` 事件之外，`addEventListener` 還可以使用許多其他常見的事件類型來觸發功能，以下是一些常見且實用的事件：

### 🔹 常見滑鼠事件（Mouse Events）  

| 事件名稱     | 說明                             |
| ------------ | -------------------------------- |
| `click`      | 滑鼠左鍵點擊時觸發               |
| `dblclick`   | 滑鼠雙擊時觸發                   |
| `mousedown`  | 滑鼠按下時觸發（尚未放開）       |
| `mouseup`    | 滑鼠放開時觸發                   |
| `mouseover`  | 滑鼠移到元素上方時觸發           |
| `mouseout`   | 滑鼠離開元素時觸發               |
| `mouseenter` | 滑鼠首次進入元素時觸發（不冒泡） |
| `mouseleave` | 滑鼠離開元素時觸發（不冒泡）     |
| `mousemove`  | 滑鼠在元素上移動時不斷觸發       |


### 🔹 鍵盤事件（Keyboard Events）  

| 事件名稱   | 說明                                                     |
| ---------- | -------------------------------------------------------- |
| `keydown`  | 鍵盤按下時觸發（按住不放會持續觸發）                     |
| `keyup`    | 鍵盤放開時觸發                                           |
| `keypress` | 按下並輸入可輸出字符時觸發（已被淘汰，建議用 `keydown`） |


### 🔹 表單事件（Form Events）  

| 事件名稱 | 說明                         |
| -------- | ---------------------------- |
| `submit` | 表單提交時觸發               |
| `change` | 表單欄位改變後（失焦時）觸發 |
| `input`  | 表單欄位輸入時即時觸發       |
| `focus`  | 元素獲得焦點時觸發           |
| `blur`   | 元素失去焦點時觸發           |

### 🔹 文件與視窗事件（Document / Window Events）  

| 事件名稱           | 說明                               |
| ------------------ | ---------------------------------- |
| `DOMContentLoaded` | DOM 結構載入完成時觸發（不等圖片） |
| `load`             | 整個頁面（含圖片）載入完成時觸發   |
| `resize`           | 視窗大小改變時觸發                 |
| `scroll`           | 使用者捲動頁面或元素時觸發         |
| `unload`           | 離開頁面或關閉視窗時觸發           |


### 🔹 觸控事件（Mobile）  

| 事件名稱     | 說明                   |
| ------------ | ---------------------- |
| `touchstart` | 手指觸碰螢幕時觸發     |
| `touchmove`  | 手指在螢幕上滑動時觸發 |
| `touchend`   | 手指離開螢幕時觸發     |

---

## 6. `position` (定位)
```html
<div class="demo position-relative">
    <div class="box5 position-absolute top-0 start-0">top-0 <br>start-0</div>
    <div class="box5 position-absolute top-0 start-50">top-0<br>start-50</div>
    <div class="box5 position-absolute top-0 start-100">top-0<br>start-100</div>
    <div class="box5 position-absolute top-50 start-0">top-50<br>start-0</div>
    <div class="box5 position-absolute top-50 start-50">top-50<br>start-50</div>
    <div class="box5 position-absolute top-50 start-100">top-50<br>start-100</div>
    <div class="box5 position-absolute top-100 start-0">top-100<br>start-0</div>
    <div class="box5 position-absolute top-100 start-50">top-100<br>start-50</div>
    <div class="box5 position-absolute top-100 start-100">top-100<br>start-100</div>
</div>
```
這段程式碼是 Bootstrap 的定位（Position）示範，主要用到 position-relative、position-absolute、以及 top / start 百分比位置工具類別，讓元素在父容器的不同位置顯示。  
### 1. 外層標題  

```html
<div class="display-5 fw-900 p-5">6.position(定位)</div>
```

  - `display-5` → **Bootstrap** 的標題字體大小（比 `<h1>` 小一點，比 `<h2>` 大一點）。    
  - `fw-900` → `font-weight: 900`，極粗體（但 **Bootstrap** 原生沒有 `fw-900`，需要自定義 **CSS**，**Bootstrap** 預設最大是 `fw-bold` / `fw-bolder`）。  
  - `p-5` → `padding` 設定（四邊各 `3rem`）。

### 2. 外層定位容器  

```html
<div class="demo position-relative">
```

- `position-relative` → 讓這個元素成為相對定位容器。
    - 所有裡面設定 **`position-absolute`** 的元素，都會以它為基準去定位。  
- `.demo` → 你自訂的 class，應該是用來加背景色或設定寬高的。

### 3. 內部的絕對定位方塊  

範例（第一個）：  

```html
<div class="box5 position-absolute top-0 start-0">
    top-0 <br>start-0
</div>
```

- `box5` → 自訂樣式（通常用來設定大小、背景色、邊框等）。
- `position-absolute` → 絕對定位元素。
- `top-0` → 距離父容器的 **上邊界 0**。
- `start-0` → 距離父容器的 **起始邊界 0**（在 LTR 語系中就是左邊界，在 RTL 語系中是右邊界）。

### 4. top / start 百分比  

Bootstrap 提供百分比定位工具：
- `top-0` → 0%（上邊緣）
- `top-50` → 50%（垂直中間）
- `top-100` → 100%（最下邊緣）
- `start-0` → 0%（左邊）
- `start-50` → 50%（水平中間）
- `start-100` → 100%（最右邊）


### 5. 排列方式  

這個範例的結構剛好是 3×3 的定位展示：

| top / start | start-0 (左) | start-50 (中) | start-100 (右) |
| ----------- | ----------- | ------------ | ------------- |
| top-0 (上)   | 左上角         | 上中間          | 右上角           |
| top-50 (中)  | 左中間         | 中間           | 右中間           |
| top-100 (下) | 左下角         | 下中間          | 右下角           |

### 6. 視覺效果  

假設 `.demo` 有固定寬高（例如 300×300px），`.box5` 有固定尺寸（例如 80×80px），你就會看到 9 個小方塊分別定位在父容器的九宮格位置。  

**📌 重點**

- `position-relative` → 定位的參考容器
- `position-absolute` → 直接設定位置（top、start、bottom、end）
- `top-*` / `start-*` 是 Bootstrap 提供的百分比位置工具類別（0、50、100）
- `start` / `end` 比 `left` / `right` 更具通用性（支援 RTL 語系）  

---

## 6-1.`position` (置中定位)  
```html
<div class="demo position-relative">
    <div class="box5 position-absolute top-0 start-0 translate-middle">top-0<br>start-0</div>
    <div class="box5 position-absolute top-0 start-50 translate-middle">top-0<br>start-50</div>
    <div class="box5 position-absolute top-0 start-100 translate-middle">top-0<br>start-100</div>
    <div class="box5 position-absolute top-50 start-0 translate-middle">top-50<br>start-0</div>
    <div class="box5 position-absolute top-50 start-50 translate-middle">top-50<br>start-50</div>
    <div class="box5 position-absolute top-50 start-100 translate-middle">top-50<br>start-100</div>
    <div class="box5 position-absolute top-100 start-0 translate-middle">top-100<br>start-0</div>
    <div class="box5 position-absolute top-100 start-50 translate-middle">top-100<br>start-50</div>
    <div class="box5 position-absolute top-100 start-100 translate-middle">top-100<br>start-100</div>
</div>
```

這段 **HTML** 使用了 **Bootstrap** 的定位工具類別來展示如何將元素「置中定位」在不同的位置。以下是詳細說明：

### 🧱 結構概覽  

```html
<div class="demo position-relative">
  <div class="box5 position-absolute top-0 start-0 translate-middle">top-0<br>start-0</div>
  ...
</div>
```

- `.demo.position-relative`：這是定位容器，裡面的絕對定位元素會以它為參考點。
- `.box5.position-absolute`：每個方塊都使用絕對定位，根據 `.demo` 的位置來定位。
- `top-*` 和 `start-*`：控制元素的定位點（上、左）。  
- `.translate-middle`：將元素自身向左和向上移動 50%，達到真正的「置中」。

### 📌 Bootstrap 類別說明  

| 類別名稱 | 功能說明 |
| --- | --- |
| `position-relative` | 設定容器為相對定位，讓子元素可以絕對定位於此容器內 |
| `position-absolute` | 子元素絕對定位，參考最近的相對定位容器 |
| `top-0`, `top-50`, `top-100` | 垂直位置：0%、50%、100% |
| `start-0`, `start-50`, `start-100` | 水平位置：0%、50%、100% |
| `translate-middle` | 將元素自身向左和向上各移動 50%，達到真正置中 |

### 🎯 視覺效果  

這段程式碼會在 `.demo` 容器中產生 9 個方塊，分別位於：
- 左上、中上、右上
- 左中、正中、右中
- 左下、中下、右下

每個方塊都會顯示其定位參數，例如 `top-50<br>start-50` 表示它位於容器的正中央。

---

## 6-2.position(貼齊格線)
```html
<div class="demo position-relative">
    <div class="box5 position-absolute top-0 start-0">top-0<br>start-0</div>
    <div class="box5 position-absolute top-0 start-50 translate-middle-x">top-0<br>start-50<br>translate-middle-x</div>
    <div class="box5 position-absolute top-0 end-0">top-0<br>end-0</div>
    <div class="box5 position-absolute top-50 start-0 translate-middle-y">top-50<br>start-0<br>translate-middle-y</div>
    <div class="box5 position-absolute top-50 start-50 translate-middle">top-50<br>start-50<br>translate-middle</div>
    <div class="box5 position-absolute top-50 end-0 translate-middle-y">top-50<br>end-0<br>translate-middle-y</div>
    <div class="box5 position-absolute bottom-0 start-0">bottom-0<br>start-0</div>
    <div class="box5 position-absolute bottom-0 start-50 translate-middle-x">bottom-0<br>start-50<br>translate-middle-x</div>
    <div class="box5 position-absolute bottom-0 end-0">bottom-0<br>end-0</div>
</div>
```

這段 **HTML** 使用 **Bootstrap** 的定位工具類別來展示如何將元素精準地放置在容器的九個位置（左上、中上、右上、左中、正中、右中、左下、中下、右下），並透過 `translate-middle-x` 和 `translate-middle-y` 進行水平或垂直置中微調。以下是詳細解析：

### 🧱 結構說明  

```html
<div class="demo position-relative">
    <div class="box5 position-absolute top-0 start-0">top-0<br>start-0</div>
    ...
</div>
```

- `.demo.position-relative`：設定為相對定位容器，讓裡面的 `.box5` 元素可以使用絕對定位。
- `.box5.position-absolute`：每個方塊都使用絕對定位，根據 `.demo` 的邊界來定位。
- `top-*`, `bottom-*`, `start-*`, `end-*`：控制元素的定位點（上、下、左、右）。
- `translate-middle-x`, `translate-middle-y`, `translate-middle`：將元素自身沿 X 軸、Y 軸或兩軸移動 50%，達到置中效果。

### 📌 Bootstrap 類別功能表  

| 類別名稱 | 功能說明 |
| --- | --- |
| `position-relative` | 設定容器為相對定位 |
| `position-absolute` | 子元素絕對定位 |
| `top-0`, `top-50`, `bottom-0` | 垂直位置：上方 0%、中間 50%、下方 0% |
| `start-0`, `start-50`, `end-0` | 水平位置：左側 0%、中間 50%、右側 0% |
| `translate-middle-x` | 元素向左移動自身寬度的 50%，達到水平置中 |
| `translate-middle-y` | 元素向上移動自身高度的 50%，達到垂直置中 |
| `translate-middle` | 同時水平與垂直置中 |

### 🎯 九宮格定位效果  

這段程式碼會在 `.demo` 容器中產生 9 個方塊，分別定位如下：  

| 位置 | 類別組合 |
| --- | :-- |
| 左上 | `top-0 start-0` |
| 中上 | `top-0 start-50 translate-middle-x` |
| 右上 | `top-0 end-0` |
| 左中 | `top-50 start-0 translate-middle-y` |
| 正中 | `top-50 start-50 translate-middle` |
| 右中 | `top-50 end-0 translate-middle-y` |
| 左下 | `bottom-0 start-0` |
| 中下 | `bottom-0 start-50 translate-middle-x` |
| 右下 | `bottom-0 end-0` |

---

## 6-3.position(範列練習)  

```html
<div>
    <button type="button" class="btn btn-primary position-relative">
    Mails <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill text-bg-secondary">+99 <span class="visually-hidden">unread messages</span></span>
    </button>
</div>

<div class="position-relative m-4">
    <div class="progress" role="progressbar" aria-label="Progress" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100" style="height: 1px;">
        <div class="progress-bar" style="width: 50%"></div>
    </div>

    <button type="button" class="position-absolute top-0 start-0 translate-middle btn btn-sm btn-primary rounded-pill" style="width: 2rem; height:2rem;">1</button>

    <button type="button" class="position-absolute top-0 start-50 translate-middle btn btn-sm btn-primary rounded-pill" style="width: 2rem; height:2rem;">2</button>

    <button type="button" class="position-absolute top-0 start-100 translate-middle btn btn-sm btn-secondary rounded-pill" style="width: 2rem; height:2rem;">3</button>
</div>
```

這段程式碼展示了 **Bootstrap** 的定位工具在實際介面設計中的應用，包括 **徽章通知** 和 **進度條上的定位按鈕**。以下是詳細解析：  

### 📨 第一段：按鈕上的徽章通知  

```html
<button type="button" class="btn btn-primary position-relative">
  Mails
  <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill text-bg-secondary">
    +99
    <span class="visually-hidden">unread messages</span>
  </span>
</button>
```

#### ✅ 語法說明  

| 類別 | 功能 |
| :-- | :-- |
| `btn btn-primary` | Bootstrap 的主要按鈕樣式 |
| `position-relative` | 讓按鈕成為定位容器 |
| `position-absolute` | 徽章絕對定位在按鈕內部 |
| `top-0 start-100` | 徽章定位於按鈕的右上角 |
| `translate-middle` | 微調徽章位置，使其更居中對齊角落 |
| `badge rounded-pill` | 圓角徽章樣式 |
| `text-bg-secondary` | 背景色為次要色系 |
| `visually-hidden` | 隱藏文字，僅供螢幕閱讀器使用（提升無障礙性） |

#### 🎯 效果  

這段會產生一個「Mails」按鈕，右上角顯示一個圓形徽章 `+99`，表示有 99 封未讀郵件。  

### 📊 第二段：進度條上的定位按鈕  

```html
<div class="position-relative m-4">
  <div class="progress" style="height: 1px;">
    <div class="progress-bar" style="width: 50%"></div>
  </div>

  <button class="position-absolute top-0 start-0 translate-middle btn btn-sm btn-primary rounded-pill">1</button>
  <button class="position-absolute top-0 start-50 translate-middle btn btn-sm btn-primary rounded-pill">2</button>
  <button class="position-absolute top-0 start-100 translate-middle btn btn-sm btn-secondary rounded-pill">3</button>
</div>
```

#### ✅ 語法說明  

| 元素 | 功能 |
| :-- | :-- |
| `.progress	Bootstrap` | 的進度條容器 |
| `.progress-bar` | 進度條本體，寬度設為 50% |
| `.position-relative` | 讓整個區塊成為定位容器 |
| `.position-absolute` | 三個按鈕絕對定位在進度條上方 |
| `top-0 start-*` | 控制按鈕在進度條的左、中、右位置 |
| `translate-middle` | 微調按鈕位置，使其居中對齊進度條 |
| `btn-sm rounded-pill` | 小尺寸、圓角按鈕樣式 |
| `style="width:2rem; height:2rem;"` | 固定按鈕大小為圓形 |

#### 🎯 效果  

這段會顯示一條細長的進度條，上方有三個圓形按鈕分別標示「1」、「2」、「3」，對應進度條的起點、中點、終點。  

這種設計常見於：  
- 表單流程指示器
- 多步驟導覽
- 進度追蹤元件

---

## 7.fixed(固定)  
```html
<div class="bg-primary fixed-top">固定上方</div>
<div class="bg-success fixed-bottom">固定下方</div>
```

這段程式碼展示了 **Bootstrap** 中的 **固定定位（Fixed Positioning）**，用來將元素固定在視窗的最上方或最下方，即使頁面滾動也不會移動。  

### 📌 語法解析  

```html
<div class="bg-primary fixed-top">固定上方</div>
<div class="bg-success fixed-bottom">固定下方</div>
```

### ✅ 類別說明  

| 類別 | 功能 |
| :-- | :-- |
| `fixed-top` | 將元素固定在視窗頂部（`top: 0; position: fixed;`） |
| `fixed-bottom` | 將元素固定在視窗底部（`bottom: 0; position: fixed;`） |
| `bg-primary` | 背景色為 Bootstrap 的主色（通常是藍色） |
| `bg-success` | 背景色為成功色（通常是綠色） |

### 🖼️ 視覺效果  

- `固定上方`：這個區塊會黏在頁面最上方，無論你怎麼滾動頁面，它都會保持在頂部。
- `固定下方`：這個區塊會黏在頁面最下方，同樣不會隨滾動而移動。

這種設計常見於：

* 導覽列（Navbar）
* 固定工具列或通知
* 行動裝置底部操作按鈕

### 💡 注意事項  

- 固定元素會佔據視窗空間，可能會遮住其他內容。通常需要搭配 `padding-top` 或 `padding-bottom` 來避免內容被遮擋。
- 若要讓固定元素有更好的排版效果，可以加上 `container` 或 `text-center` 等輔助類別。

---

## 8. `sticky-top`： 當卷軸滑動到最上方時會固定住  
```html
<div class="bg-info" style="height: 2000px;">
    <div class="row h-100">
        <div class="col-4">
            <ul class="list-group sticky-top">
                <li class="list-group-item">Lorem ipsum dolor sit amet.</li>
                <li class="list-group-item">Lorem ipsum dolor sit amet.</li>
                <li class="list-group-item">Lorem ipsum dolor sit amet.</li>
                <li class="list-group-item">Lorem ipsum dolor sit amet.</li>
            </ul>
        </div>
    </div>
</div>
```

這段程式碼展示了 Bootstrap 的 **sticky-top（黏性定位）** 功能，搭配 `list-group` 元件，讓清單在滾動頁面時能固定在視窗頂部，直到其容器滾出視窗為止。

### 📌 語法解析  

```html
<ul class="list-group sticky-top">
  <li class="list-group-item">Lorem ipsum dolor sit amet.</li>
  ...
</ul>
```

### ✅ 類別說明  

| 類別 | 功能 |
| :-- | :-- |
| `list-group` | Bootstrap 的清單群組容器 |
| `list-group-item` | 單一清單項目 |
| `sticky-top` | 黏性定位：當元素接近視窗頂部時會「黏住」，直到其父容器滾出視窗 |
| `col-4` | 網格系統：寬度佔 12 欄中的 4 欄 |
| `row h-100` | 建立一列，並讓其高度填滿父容器（`h-100`） |
| `bg-info` | 背景色為資訊色（通常是淡藍色） |
| `style="height: 2000px;"` | 設定整個區塊高度為 2000px，製造滾動效果 |

### 🖼️ 視覺效果  

- 當你滾動頁面時，左側的清單會在接近視窗頂部時「黏住」不動。
- 一旦其父容器（`col-4`）滾出視窗範圍，清單也會跟著消失。

這種設計常見於：

- 側邊導覽列
- 目錄錨點（Table of Contents）
- 表單提示或工具列

### 💡 與 `fixed-top` 的差異


| 類型 | 行為 | 何時使用 |
| :-- | :-- | :-- |
| `fixed-top` | 永遠固定在視窗頂部 | 適合導覽列、通知 |
| `sticky-top` | 滾動到頂部才固定，受父容器限制 | 適合側邊欄、錨點目錄 |

---




---

```javascript
document.addEventListener("DOMContentLoaded", function () {
    const thumbnaiImage = document.querySelectorAll("#show-img-details li img");
    const mainImage = document.getElementById("show-img");

    thumbnaiImage.forEach(function (img) {
        img.addEventListener("mouseover", function () {
            const newImageSrc = this.getAttribute("src");
            console.log(newImageSrc);  // 可選，顯示新圖片的 URL
            mainImage.setAttribute("src", newImageSrc);
        });
    });
});

```
- `DOMContentLoaded`: 等整個 HTML 載入完成才執行 JS。
- `querySelectorAll(...)`: 取得所有縮圖的 `<img>`。
- `getElementById("show-img")`: 取得主圖 `<img>`。
- `forEach(...)`: 為每個縮圖綁定事件。
- `mouseover`: 當滑鼠移上去縮圖時觸發。
- `this.getAttribute("src")`: 取得該縮圖的圖片網址。
- `mainImage.setAttribute("src", ...)`: 把主圖改為對應的圖片。

```css
頁面載入完成
    ↓
找到所有縮圖 + 主圖
    ↓
對每個縮圖做：
    綁定 mouseover 事件
        ↓
        當滑鼠移入時：
            取得這張縮圖的 src
            將主圖的 src 換成這個網址
```

#### 🔁 程式流程說明：  

```javascript
document.addEventListener("DOMContentLoaded", function () {
```

##### 🟢 第一步：等整個 HTML 結構載入完成再執行裡面的程式碼
- 保證 HTML DOM 元素都存在，避免抓不到元素的錯誤。  

```javascript
const thumbnaiImage = document.querySelectorAll("#show-img-details li img");
```

##### 🟢 第二步：取得所有縮圖 `<img>` 元素
- 透過 `querySelectorAll()` 抓取 `#show-img-details` 裡的所有 `li img`。
- 回傳的是 `NodeList`（類似陣列）物件。  
- 這些縮圖是底下小圖的列表。

```javascript
const mainImage = document.getElementById("show-img");
```

##### 🟢 第三步：取得主圖的 `<img>` 元素
- 這是用來顯示放大圖片的區域（上方大圖）。

```javascript
thumbnaiImage.forEach(function (img) {
```

##### 🟢 第四步：逐一走訪每個縮圖
- 使用 `forEach` 迴圈把每個縮圖 `img` 都處理一次。  

```javascript
img.addEventListener("mouseover", function () {
```

##### 🟢 第五步：為每張縮圖加入「滑鼠移入」事件監聽
- `mouseover` 事件會在滑鼠指到該縮圖時觸發。

```javascript
const newImageSrc = this.getAttribute("src");
```

##### 🟢 第六步：取得目前這張縮圖的圖片網址
- `this` 指的是觸發事件的那張縮圖。
- 使用 `.getAttribute("src")` 拿到圖片的來源網址。

```javascript
console.log(newImageSrc);
```

##### 🟢 第七步：在開發者工具輸出目前圖片的網址
- 可選用，方便除錯與觀察。  

```javascript
mainImage.setAttribute("src", newImageSrc);
```

##### 🟢 第八步：將主圖的圖片網址換成剛剛取得的新網址
- 實現「滑過縮圖，就自動切換主圖」的互動效果。


---


###### `.display-*` 是用來調整「字體大小」 {#1}
| 類別         | 說明                | 字體大小（Bootstrap 5 預設） |
| ------------ | ------------------- | ---------------------------- |
| `.display-1` | 超大標題            | 約 `80px`（5rem）            |
| `.display-2` |                     | 約 `72px`（4.5rem）          |
| `.display-3` |                     | 約 `64px`（4rem）            |
| `.display-4` |                     | 約 `56px`（3.5rem）          |
| `.display-5` |                     | 約 `48px`（3rem）            |
| `.display-6` | 最小的 display 樣式 | 約 `40px`（2.5rem）          |

---

###### Bootstrap 文字與顯示類別總表 {#2}
| 功能分類           | 類別範例                                                     | 說明                         |
| ------------------ | ------------------------------------------------------------ | ---------------------------- |
| **字體大小**       | `.display-1` \~ `.display-6`                                 | 超大標題到較小標題字體大小   |
| **字重（粗細）**   | `.fw-bold`, `.fw-normal`, `.fw-light`                        | 字體粗細（粗體、正常、細體） |
| **文字顏色**       | `.text-primary`, `.text-danger`, `.text-success` ...         | 預設主題色文字               |
| **文字裝飾**       | `.text-decoration-underline`, `.text-decoration-none`        | 底線、取消底線等裝飾         |
| **文字對齊**       | `.text-start`, `.text-center`, `.text-end`                   | 左、中、右對齊               |
| **文字選取**       | `.user-select-none`, `.user-select-all`, `.user-select-auto` | 禁止選取、全選、預設         |
| **顯示模式**       | `.d-block`, `.d-inline`, `.d-none` 等                        | 區塊、行內、隱藏元素         |
| **響應式顯示模式** | `.d-lg-block`, `.d-md-none` 等                               | 根據螢幕尺寸顯示或隱藏元素   |
| **背景與文字組合** | `.text-bg-primary`, `.text-bg-danger` 等                     | 同時設定背景色與白色文字     |
| **滑鼠事件**       | `.pe-none`, `.pe-auto`                                       | 禁用或啟用滑鼠事件           |

---

