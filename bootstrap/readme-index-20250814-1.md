# 🔧 程式碼解說：  

##　9.Shadow　　
```html
<div class="shadow-none p-3 mb-5 bg-light rounded">No Shadow</div>
<div class="shadow-sm p-3 mb-5 bg-light rounded">Shadow sm</div>
<div class="shadow p-3 mb-5 bg-light rounded">Shadow</div>
<div class="shadow-lg p-3 mb-5 bg-light rounded">Shadow lg</div>
```

這段程式碼展示了 **Bootstrap 的 陰影效果（Shadow Utilities）**，用來為元素添加不同層級的陰影，提升視覺層次感。以下是詳細解析：  

### 🌫️ 陰影類別說明  

```html
<div class="shadow-none">No Shadow</div>
<div class="shadow-sm">Shadow sm</div>
<div class="shadow">Shadow</div>
<div class="shadow-lg">Shadow lg</div>
```

| 類別名稱 | 陰影強度 | 說明 |
| :-- | :-- | :-- |
| `shadow-none` | 無陰影 | 完全移除陰影 |
| `shadow-sm` | 小陰影 | 較輕微的陰影，適合細節或次要元素 |
| `shadow` | 標準陰影 | 預設陰影，適合卡片、區塊等常見元件 |
| `shadow-lg` | 大陰影 | 較強烈的陰影，適合突顯重點或浮動元件 |

### 🎨 其他輔助類別  

每個區塊還使用了以下 Bootstrap 類別來美化外觀：  

| 類別 | 功能 |
| :-- | :-- |
| `p-3` | padding：內距設為 1rem |
| `mb-5` | margin-bottom：底部間距設為 3rem |
| `bg-light` | 背景色為淡灰色 |
| `rounded` | 圓角效果 |

### 🖼️ 視覺效果  

這四個區塊會依序呈現：
1. 無陰影
2. 輕微陰影
3. 標準陰影
4. 強烈陰影

這種設計常見於：
* 卡片元件（Card）
* 浮動提示框（Tooltip）
* 模態視窗（Modal）
* 表單欄位或按鈕的強調效果

---

## 10.Sizing  
```html
<div class="w-25 bg-info p-3 border">Width 25%</div>
<div class="w-50 bg-info p-3 border">Width 50%</div>
<div class="w-75 bg-info p-3 border">Width 75%</div>
<div class="w-100 bg-info p-3 border">Width 100%</div>
<div class="w-auto bg-info p-3 border">Width auto</div>

<div class="my-2">
    <div class="bg-secondary border" style="height: 200px;">
        <div class="h-25 bg-light d-inline-block">Height 25%</div>
        <div class="h-50 bg-light d-inline-block">Height 50%</div>
        <div class="h-75 bg-light d-inline-block">Height 75%</div>
        <div class="h-100 bg-light d-inline-block">Height 100%</div>
        <div class="h-auto bg-light d-inline-block">Height auto</div>
    </div>
</div>

<div class="my-2">
    <div style="height: 150px;" class="bg-danger">
        <div style="height: 200px;" class="bg-success w-25 mh-100">
        </div>
    </div>
</div>
```

這段程式碼展示了 Bootstrap 的 **尺寸工具（Sizing Utilities）**，用來快速設定元素的寬度（width）、高度（height）、最大高度（max-height）等。以下是詳細解析：  

### 📏 寬度設定（Width Utilities）  

```html
<div class="w-25">Width 25%</div>
<div class="w-50">Width 50%</div>
<div class="w-75">Width 75%</div>
<div class="w-100">Width 100%</div>
<div class="w-auto">Width auto</div>
```

| 類別 | 寬度值 | 說明 |
| :-- | :-- | :-- |
| `w-25` | 25% | 寬度為父元素的 25% |
| `w-50` | 50% | 寬度為父元素的 50% |
| `w-75` | 75% | 寬度為父元素的 75% |
| `w-100` | 100% | 寬度為父元素的 100% |
| `w-auto` | 自動 | 根據內容自動調整寬度 |

這些元素都加上了：
- `bg-info`：藍色背景
- `p-3`：內距
- `border`：邊框

### 📐 高度設定（Height Utilities）  

```html
<div class="h-25">Height 25%</div>
<div class="h-50">Height 50%</div>
<div class="h-75">Height 75%</div>
<div class="h-100">Height 100%</div>
<div class="h-auto">Height auto</div>
```

這些元素都放在一個高度為 `200px` 的容器中：

| 類別 | 高度值 | 說明 |
| :-- | :-- | :-- |
| `h-25` | 25% | 高度為父容器的 25%（即 50px） |
| `h-50` | 50% | 高度為 100px |
| `h-75` | 75% | 高度為 150px |
| `h-100` | 100% | 高度為 200px |
| `h-auto` | 自動 | 根據內容自動調整高度 |

搭配 `d-inline-block` 讓每個區塊橫向排列。  

### 📌 最大高度限制（Max Height）  

```html
<div style="height: 150px;" class="bg-danger">
    <div style="height: 200px;" class="bg-success w-25 mh-100"></div>
</div>
```

這段展示了 `mh-100`（max-height: 100%）的效果：
- 外層容器高度為 `150px`
- 內層元素原本高度為 `200px`，但因為加了 `mh-100`，最大高度被限制為父容器的 `100%`，所以實際高度會被壓縮到 `150px`

### 🧠 小結  

這段程式碼展示了如何用 Bootstrap 的 sizing 工具快速控制元素尺寸，適合用於：

- 響應式設計
- 排版調整
- 視覺比例控制

---

## 11.Text  
```html
<div class="bg-info">
    <p class="text-start">Lorem ipsum dolor sit amet, consectetur adipisicing elit</p>
    <p class="text-center">Lorem ipsum dolor sit amet, consectetur adipisicing elit</p>
    <p class="text-end">Lorem ipsum dolor sit amet, consectetur adipisicing elit</p>
    <p class="text-sm-end text-md-start">Lorem ipsum dolor sit amet, consectetur adipisicing elit</p>
    <p class="text-sm-center text-lg-end">Lorem ipsum dolor sit amet, consectetur adipisicing elit</p>
</div>

<div class="bg-warning my3">
    <p class="fs-1">Lorem ipsum dolor sit amet, consectetur adipisicing elit</p>
    <p class="fs-2">Lorem ipsum dolor sit amet, consectetur adipisicing elit</p>
    <p class="fs-3">Lorem ipsum dolor sit amet, consectetur adipisicing elit</p>
    <p class="fs-4">Lorem ipsum dolor sit amet, consectetur adipisicing elit</p>
    <p class="fs-5">Lorem ipsum dolor sit amet, consectetur adipisicing elit</p>
    <p class="fs-6">Lorem ipsum dolor sit amet, consectetur adipisicing elit</p>
</div>

<div class="bg-success my3">
    <p class="fw-bold">Lorem ipsum dolor sit amet, consectetur adipisicing elit</p>
    <p class="fw-bolder">Lorem ipsum dolor sit amet, consectetur adipisicing elit</p>
    <p class="fw-semibold">Lorem ipsum dolor sit amet, consectetur adipisicing elit</p>
    <p class="fw-normal">Lorem ipsum dolor sit amet, consectetur adipisicing elit</p>
    <p class="fw-light">Lorem ipsum dolor sit amet, consectetur adipisicing elit</p>
    <p class="fw-light">Lorem ipsum dolor sit amet, consectetur adipisicing elit</p>
    <p class="fst-italic">Lorem ipsum dolor sit amet, consectetur adipisicing elit</p>
    <p class="fst-normal">Lorem ipsum dolor sit amet, consectetur adipisicing elit</p>
</div>

<div class="bg-light my-3">
    <p class="text-danger">
        Lorem ipsum <a href="#" class="text-reset">dolor</a>
    </p>
</div>
```

這段程式碼展示了 Bootstrap 的 **文字排版工具（Text Utilities）**，涵蓋了文字對齊、字體大小、字重、字型樣式與顏色等設定。以下是詳細解析：  

### 📍 1. 文字對齊（Text Alignment）  

```html
<p class="text-start">...</p>
<p class="text-center">...</p>
<p class="text-end">...</p>
<p class="text-sm-end text-md-start">...</p>
<p class="text-sm-center text-lg-end">...</p>
```


| 類別 | 對齊方式 | 響應式斷點 |
| :-- | :-- | :-- |
| `text-start` | 靠左對齊 | 所有裝置 |
| `text-center` | 置中對齊 | 所有裝置 |
| `text-end` | 靠右對齊 | 所有裝置 |
| `text-sm-end` | 小螢幕時靠右對齊 | `sm` 以上 |
| `text-md-start` | 中螢幕時靠左對齊 | `md` 以上 |
| `text-sm-center` | 小螢幕時置中對齊 | `sm` 以上 |
| `text-lg-end` | 大螢幕時靠右對齊 | `lg` 以上 |

這些類別讓文字在不同裝置上有彈性排版。

### 🔠 2. 字體大小（Font Size）  

```html
<p class="fs-1">...</p> 到 <p class="fs-6">...</p>
```

| 類別 | 字體大小 | 說明 |
| :-- | :-- | :-- |
| `fs-1` | 最大字體 | 適合標題 |
| `fs-2` | 次大字體 | — |
| `fs-3` | 中等字體 | — |
| `fs-4` | — |
| `fs-5` | — | 
| `fs-6` | 最小字體 | 適合註解或次要文字 |

這些類別可快速調整文字大小，無需自訂 **CSS**。  

### 💪 3. 字重與字型樣式（Font Weight & Style）  

```html
<p class="fw-bold">...</p>
<p class="fw-bolder">...</p>
<p class="fw-semibold">...</p>
<p class="fw-normal">...</p>
<p class="fw-light">...</p>
<p class="fst-italic">...</p>
<p class="fst-normal">...</p>
```

| 類別 | 效果 |
| :-- | :-- |
| `fw-bold` | 粗體 |
| `fw-bolder` | 更粗 |
| `fw-semibold` | 半粗 |
| `fw-normal` | 正常字重 |
| `fw-light` | 輕字重 |
| `fst-italic` | 斜體 |
| `fst-normal` | 正常字型 |

這些類別可快速調整文字的視覺強度與風格。

### 🎨 4. 文字顏色與連結樣式  

```html
<p class="text-danger">
    Lorem ipsum <a href="#" class="text-reset">dolor</a>
</p>
```

| 類別 | 效果 |
| :-- | :-- |
| `text-danger` | 文字顯示為紅色（警告色） |
| `text-reset` | 連結文字恢復為父元素的顏色（取消預設藍色） |

**📌 用途**：讓連結融入段落風格，提升一致性與可讀性。  

### ✅ 小結  

這段程式碼完整展示了 Bootstrap 的文字排版功能，適合用於：
- 響應式文字排版
- 標題與段落設計
- 強調或淡化文字
- 無障礙與視覺一致性

---

## 12.Vertical alignment  

```html
<div class="bg`-light">
    <table class="table border" style="height: 300px;">
        <tr class="align-top">
            <td>align-top</td>
            <td>align-top</td>
            <td>align-top</td>
            <td>align-top</td>
        </tr>
        <tr class="align-middle">
            <td>align-middle</td>
            <td>align-middle</td>
            <td>align-middle</td>
            <td>align-middle</td>
        </tr>
        <tr class="align-bottom">
            <td>align-bottom</td>
            <td>align-bottom</td>
            <td>align-bottom</td>
            <td>align-bottom</td>
        </tr>				
    </table>
</div>
```

這段程式碼展示了 Bootstrap 的 **垂直對齊（Vertical Alignment）** 工具，特別是在表格（`<table>`) 元素中的應用。以下是詳細說明：

### 🧭 標題區塊

```html
<div class="display-5 fw-900 m-5">12.Vertical alignment</div>
```

| 類別 | 功能 |
|------|------|
| `display-5` | 顯示大型標題字體（第五級） |
| `fw-900` | 超粗字重（非 Bootstrap 標準類別，可能是自訂 CSS） |
| `m-5` | 四周邊距（margin）設為 5（對應 Bootstrap 的 spacing scale） |

📌 **用途**：用來呈現章節標題，視覺上清晰且醒目。

### 🧱 表格容器與高度設定

```html
<table class="table border" style="height: 300px;">
```

| 屬性 / 類別 | 功能 |
|-------------|------|
| `table` | 套用 Bootstrap 樣式的表格 |
| `border` | 顯示表格邊框（非 Bootstrap 標準類別，可能是自訂） |
| `style="height: 300px;"` | 固定表格高度為 300px |

📌 **用途**：讓表格有足夠高度以展示垂直對齊效果。

### 📐 垂直對齊類別（Vertical Alignment）

Bootstrap 提供以下三種垂直對齊方式，適用於表格列（`<tr>`) 或儲存格（`<td>`）：

```html
<tr class="align-top">...</tr>
<tr class="align-middle">...</tr>
<tr class="align-bottom">...</tr>
```

| 類別 | 對齊方式 | 說明 |
|------|----------|------|
| `align-top` | 上對齊 | 文字靠近儲存格頂部 |
| `align-middle` | 垂直置中 | 文字置中顯示 |
| `align-bottom` | 下對齊 | 文字靠近儲存格底部 |

📌 **用途**：控制表格中內容的垂直位置，提升排版一致性與可讀性。

### 🧠 小結

這段程式碼的重點是：

- 使用 Bootstrap 的 `align-*` 類別來控制表格儲存格的垂直對齊方式。
- 搭配固定高度的表格，能清楚展示對齊效果。
- 適合用於報表、資料表格、或任何需要精準排版的場景。

---

## 13.Visible, invisible  
```html
<div class="row">
    <div class="box3 invisible">1</div>
    <div class="box3">2</div>
    <div class="box3">3</div>
</div>
<div class="row">
    <div class="box3 d-none">1</div>
    <div class="box3">2</div>
    <div class="box3">3</div>
</div>
```

這段程式碼展示了 Bootstrap 中 **元素顯示與隱藏的控制方式**，特別是使用 `invisible` 和 `d-none` 兩種類別來達成不同的隱藏效果。以下是詳細解析：

---

### 🧭 標題區塊

```html
<div class="display-5 fw-900 m-5">13.Visible, invisible</div>
```

| 類別 | 功能 |
|------|------|
| `display-5` | 顯示大型標題字體（第五級） |
| `fw-900` | 超粗字重（可能是自訂類別） |
| `m-5` | 四周邊距設為 5（Bootstrap spacing scale） |

📌 **用途**：呈現章節標題，讓內容結構清晰。

### 📦 第一列：使用 `invisible`

```html
<div class="row">
  <div class="box3 invisible">1</div>
  <div class="box3">2</div>
  <div class="box3">3</div>
</div>
```

| 類別 | 效果 |
|------|------|
| `invisible` | 元素**仍佔據空間**但內容不可見 |
| `box3` | 自訂樣式類別，可能設定寬高、背景色等 |
| `row` | Bootstrap 的行容器，用於排版（通常搭配 `col-*` 類別） |

📌 **結果**：第一個方塊「1」會隱藏內容，但仍保留空間，排列不受影響。

### 🚫 第二列：使用 `d-none`

```html
<div class="row">
  <div class="box3 d-none">1</div>
  <div class="box3">2</div>
  <div class="box3">3</div>
</div>
```

| 類別 | 效果 |
|------|------|
| `d-none` | 元素**完全不顯示且不佔空間** |
| `box3` | 同上，自訂樣式類別 |

📌 **結果**：第一個方塊「1」會完全消失，剩下的「2」「3」會自動向左靠齊。

### 🔍 差異比較

| 類別 | 是否佔空間 | 是否可見 | 用途建議 |
|------|-------------|------------|-----------|
| `invisible` | ✅ 是 | ❌ 否 | 保留排版結構但隱藏內容 |
| `d-none` | ❌ 否 | ❌ 否 | 完全移除元素，適合條件式顯示 |

### 🧠 小結

這段程式碼展示了 Bootstrap 控制元素可見性的兩種方式：

- `invisible`：隱藏但保留空間，適合暫時遮蔽內容。
- `d-none`：完全移除，適合切換畫面或條件渲染。

### 14.Colored links  
```html
<div class="bg-light">
    <a href="#" class="text-danger">link</a>
    <a href="#" class="link-danger">link</a>
</div>
```

這段程式碼展示了 Bootstrap 中 **連結文字的著色方式**，特別是使用 `text-*` 和 `link-*` 類別來改變 `<a>` 標籤的顏色。以下是詳細解析：

### 🧭 標題區塊

```html
<div class="display-5 fw-900 m-5">14.Colored links</div>
```

| 類別 | 功能 |
|------|------|
| `display-5` | 顯示大型標題字體（第五級） |
| `fw-900` | 超粗字重（可能是自訂類別） |
| `m-5` | 四周邊距設為 5 |

📌 **用途**：呈現章節標題，讓內容結構清晰。

### 🎨 連結著色方式

```html
<a href="#" class="text-danger">link</a>
<a href="#" class="link-danger">link</a>
```

這兩個 `<a>` 標籤都會呈現紅色，但有些細微差異：

| 類別 | 顏色效果 | 適用範圍 | 說明 |
|------|-----------|-----------|------|
| `text-danger` | 紅色文字 | 所有文字元素 | 改變文字顏色，不限於連結 |
| `link-danger` | 紅色連結 | 專為 `<a>` 標籤設計 | 包含 hover 狀態的樣式，符合連結互動性 |

📌 **差異重點**：

- `text-danger` 是通用文字顏色類別，連結在 hover 時不會改變樣式。
- `link-danger` 是專為連結設計的類別，hover 時會有更明顯的互動效果（如顏色變化或下劃線）。

### 🧠 小結

這段程式碼展示了 Bootstrap 連結著色的兩種方式：

- ✅ `text-*` 類別：適合靜態文字或不需互動的連結。
- ✅ `link-*` 類別：適合有互動需求的連結，更符合使用者體驗。



