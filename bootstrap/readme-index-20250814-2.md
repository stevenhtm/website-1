# 🔧 程式碼解說：  

## 1-1.文字表單  

```html
<div class="row">
    <div class="mb-3">
        <label for="username" class="form-label">帳號</label>
        <input type="text" name="username" id="username" class="form-control">
        <div class="form-text">不會記憶任何資料！</div>
    </div>
    <div class="mb-3">
        <label for="password" class="form-label">密碼</label>
        <input type="text" name="password" id="password" class="form-control">
        <div class="form-text">不會記憶任何資料！</div>
    </div>
    <button type="button" class="btn bg-warning mb-3">取消</button>
    <button type="submit" class="btn bg-success">送出</button>
</div>
```

這段程式碼使用了 Bootstrap 的表單元件與按鈕樣式，建立一個簡單的登入表單介面。以下是詳細語法解析：

### 🧾 表單欄位區塊

```html
<div class="mb-3">
  <label for="username" class="form-label">帳號</label>
  <input type="text" name="username" id="username" class="form-control">
  <div class="form-text">不會記憶任何資料！</div>
</div>
```

#### ✅ 類別說明

| 類別 | 功能 |
|------|------|
| `mb-3` | 元素底部間距（margin-bottom: 1rem） |
| `form-label` | 美化 `<label>` 標籤，使其與輸入欄位對齊 |
| `form-control` | 套用 Bootstrap 樣式的輸入欄位，寬度 100%、有邊框與內距 |
| `form-text` | 顯示輔助文字，通常用於提示或說明 |

📌 **用途**：建立帳號輸入欄位，並提供使用者提示。

### 🔐 密碼欄位區塊

```html
<div class="mb-3">
  <label for="password" class="form-label">密碼</label>
  <input type="text" name="password" id="password" class="form-control">
  <div class="form-text">不會記憶任何資料！</div>
</div>
```

📌 與帳號欄位結構相同，只是 `for` 和 `id` 改為 `password`，代表密碼輸入欄位。

⚠️ 建議：若為密碼欄位，`type="text"` 應改為 `type="password"`，以隱藏輸入內容。

### 🧨 按鈕區塊

```html
<button type="button" class="btn bg-warning mb-3">取消</button>
<button type="submit" class="btn bg-success">送出</button>
```

| 類別 | 功能 |
|------|------|
| `btn` | Bootstrap 的按鈕基礎樣式 |
| `bg-warning` | 背景色為警告色（黃色），用於「取消」按鈕 |
| `bg-success` | 背景色為成功色（綠色），用於「送出」按鈕 |
| `mb-3` | 底部間距，讓按鈕之間有空隙 |

📌 **用途**：
- `type="button"`：一般按鈕，不會觸發表單提交。
- `type="submit"`：送出按鈕，會觸發表單提交動作。

### 🧠 小結

這段程式碼運用 Bootstrap 建立一個簡潔的表單介面，包含：

- 帳號與密碼欄位
- 輔助提示文字
- 取消與送出按鈕
- 清楚的排版與間距控制

---

## 1-2.文字表單（橫向）  

```html
<div class="display-5 fw-900 m-5">1-2.文字表單（橫向）</div>
<div class="row align-items-center my-3">
    <div class="col-auto">
        <label for="username" class="form-label">帳號</label>
    </div>
    <div class="col-auto">
        <input type="text" name="username" id="username" class="form-control">
    </div>
    <div class="col-auto">
        <div class="form-text">不會記憶任何資料！</div>
    </div>
</div>
<div class="row align-items-center my-3">
    <div class="col-auto">
        <label for="password" class="form-label">密碼</label>
    </div>
    <div class="col-auto">
        <input type="text" name="password" id="password" class="form-control">
    </div>
    <div class="col-auto">
        <div class="form-text">不會記憶任何資料！</div>
    </div>
</div>
<button type="button" class="btn bg-warning">取消</button>
<button type="submit" class="btn bg-success">送出</button>
```

這段程式碼使用 Bootstrap 建立了一個 **橫向排列的文字表單**，也就是「帳號」與「密碼」欄位在同一行中水平排列，而不是垂直堆疊。以下是詳細語法解析：

### 🏷️ 標題區塊

```html
<div class="display-5 fw-900 m-5">1-2.文字表單（橫向）</div>
```

| 類別 | 功能 |
|------|------|
| `display-5` | Bootstrap 的標題樣式，比一般文字大，適合用作區塊標題 |
| `fw-900` | 字重設為 900（非常粗），但 Bootstrap 原生只支援到 `fw-bold`（700），這可能是自訂樣式 |
| `m-5` | 四周邊距設為 3rem（約 80px），讓標題與其他元素保持距離 |

### 📐 表單欄位（橫向排列）

```html
<div class="row align-items-center my-3">
  <div class="col-auto">
    <label for="username" class="form-label">帳號</label>
  </div>
  <div class="col-auto">
    <input type="text" name="username" id="username" class="form-control">
  </div>
  <div class="col-auto">
    <div class="form-text">不會記憶任何資料！</div>
  </div>
</div>
```

### ✅ 類別說明

| 類別 | 功能 |
|------|------|
| `row` | 建立 Bootstrap 的橫向排版容器 |
| `align-items-center` | 垂直置中對齊 row 中的所有欄位 |
| `my-3` | 上下邊距設為 1rem（約 16px） |
| `col-auto` | 欄位寬度根據內容自動調整，不會平均分配 |

📌 **用途**：將 label、input、提示文字橫向排列在同一行，並保持垂直置中。

🔁 第二段 `row` 是密碼欄位，結構與帳號欄位相同，只是 `for` 和 `id` 改為 `password`。

### 🧨 按鈕區塊

```html
<button type="button" class="btn bg-warning">取消</button>
<button type="submit" class="btn bg-success">送出</button>
```

| 類別 | 功能 |
|------|------|
| `btn` | Bootstrap 的按鈕基礎樣式 |
| `bg-warning` | 背景色為警告色（黃色），用於「取消」按鈕 |
| `bg-success` | 背景色為成功色（綠色），用於「送出」按鈕 |

📌 **用途**：
- `type="button"`：一般按鈕，不會觸發表單提交。
- `type="submit"`：送出按鈕，會觸發表單提交動作。

### 🧠 小結

這段程式碼展示了如何使用 Bootstrap 建立一個 **橫向排列的表單**，特色如下：

- 使用 `row` + `col-auto` 讓欄位橫向排列
- 使用 `align-items-center` 讓欄位垂直置中
- 使用 `form-label`、`form-control`、`form-text` 提供一致的表單樣式
- 使用 `btn` 搭配背景色類別建立清晰的操作按鈕

---

## 2-1.Form controls  

```html
<div class="row">
    <input type="text" placeholder="form-control-lg" class="form-control-lg my-3">
    <input type="text" placeholder="form-control" class="form-control my-3">
    <input type="text" placeholder="form-control-sm" class="form-control-sm my-3">
</div>
```

這段程式碼展示了 Bootstrap 中三種不同大小的輸入欄位：**大（lg）**、**標準（預設）**、**小（sm）**。以下是詳細語法解析：

### 🧪 程式碼結構

```html
<div class="row">
  <input type="text" placeholder="form-control-lg" class="form-control-lg my-3">
  <input type="text" placeholder="form-control" class="form-control my-3">
  <input type="text" placeholder="form-control-sm" class="form-control-sm my-3">
</div>
```

### 🧱 類別說明

| 類別 | 功能 |
|------|------|
| `form-control-lg` | 輸入欄位加大，高度與字體都比標準大 |
| `form-control` | Bootstrap 預設大小的輸入欄位 |
| `form-control-sm` | 輸入欄位縮小，高度與字體都比標準小 |
| `my-3` | 上下邊距設為 1rem（約 16px），讓欄位之間有間距 |
| `row` | 建立 Bootstrap 的橫向排版容器，但這裡未使用 `col-*`，所以欄位會垂直堆疊 |

### 📏 視覺效果比較

| 類型 | 顯示大小 | 適用情境 |
|------|-----------|-----------|
| `form-control-lg` | 高度較高、字體較大 | 適合行動裝置或強調輸入欄位 |
| `form-control` | 標準大小 | 一般表單使用 |
| `form-control-sm` | 高度較低、字體較小 | 適合緊湊排版或次要欄位 |

### 🧠 小結

這段程式碼的重點在於展示 Bootstrap 表單欄位的 **大小變化**：

- 使用不同的 `.form-control-*` 類別來控制欄位尺寸
- `placeholder` 文字用來提示使用者欄位用途，也順便標示欄位大小
- `my-3` 增加垂直間距，讓欄位不會貼在一起

---

## 2-2.File input  

```html
<div class="row">
    <div class="mb-3">
        <label class="form-label">單一檔案</label>
        <input type="file" class="form-control">
    </div>
    <div class="mb-3">
        <label class="form-label">多個檔案</label>
        <input type="file" class="form-control" multiple>
    </div>
</div>
```

這段程式碼展示了 Bootstrap 表單元件中 **檔案上傳欄位（File Input）** 的使用方式，包括單一檔案與多個檔案的選擇。以下是詳細語法解析：

### 📁 單一檔案上傳欄位

```html
<div class="mb-3">
  <label class="form-label">單一檔案</label>
  <input type="file" class="form-control">
</div>
```

#### ✅ 類別說明

| 類別 | 功能 |
|------|------|
| `mb-3` | 元素底部間距（margin-bottom: 1rem），讓欄位之間有空隙 |
| `form-label` | 美化 `<label>` 標籤，使其與輸入欄位對齊 |
| `form-control` | 套用 Bootstrap 樣式的輸入欄位，適用於文字、檔案等輸入類型 |
| `type="file"` | HTML 原生屬性，建立檔案選擇器 |

📌 **效果**：使用者可以點擊欄位選擇一個檔案。

### 📂 多檔案上傳欄位

```html
<div class="mb-3">
  <label class="form-label">多個檔案</label>
  <input type="file" class="form-control" multiple>
</div>
```

#### ✅ 額外屬性

| 屬性 | 功能 |
|------|------|
| `multiple` | 允許使用者一次選取多個檔案 |

📌 **效果**：使用者可以在檔案選擇器中選取多個檔案，或使用拖曳方式上傳。

### 🧠 小結

這段程式碼展示了 Bootstrap 表單中檔案上傳欄位的基本用法：

- 使用 `form-control` 套用一致的輸入樣式
- 使用 `type="file"` 建立檔案選擇器
- 使用 `multiple` 屬性讓欄位支援多檔案選取
- 使用 `mb-3` 控制欄位間距，讓排版更整齊

---

## 2-3.Datalists  

```html
<div class="row">
    <label for="" class="form-label">美食紀錄</label>
    <input class="form-control" list="datalistOpitons">
    <datalist id="datalistOpitons">
        <option value="麥當勞"></option>
        <option value="必勝客"></option>
        <option value="肯德基"></option>
    </datalist>
</div>
```

這段程式碼結合了 **HTML 原生的 datalist 功能** 與 Bootstrap 的表單樣式，實現一個具有「自動完成選項」的輸入欄位，適合用來記錄使用者輸入的美食名稱。以下是詳細解析：

### 🍔 功能概覽

```html
<input class="form-control" list="datalistOpitons">
<datalist id="datalistOpitons">
  <option value="麥當勞"></option>
  <option value="必勝客"></option>
  <option value="肯德基"></option>
</datalist>
```

#### ✅ 語法說明

| 元素 / 屬性 | 功能 |
|-------------|------|
| `<input list="...">` | 建立一個輸入欄位，並連結到指定的 `<datalist>` |
| `form-control` | 套用 Bootstrap 樣式，讓輸入欄位有一致的外觀 |
| `<datalist>` | 定義一組選項，供輸入欄位自動完成使用 |
| `<option value="...">` | 每個選項的值，會出現在輸入時的建議清單中 |

📌 **效果**：使用者在輸入欄位中輸入文字時，會出現「麥當勞」、「必勝客」、「肯德基」等選項供選擇。

### 🧾 標籤與排版

```html
<label for="" class="form-label">美食紀錄</label>
```

| 類別 | 功能 |
|------|------|
| `form-label` | 美化 `<label>` 標籤，使其與輸入欄位對齊 |
| `for=""` | 雖然未指定 `id`，但通常應對應輸入欄位的 `id`，以提升可及性（accessibility） |

📌 建議：將 `for=""` 改為 `for="foodRecord"` 並在 `<input>` 加上 `id="foodRecord"`，可讓點擊標籤時自動聚焦輸入欄位。

### 🧠 小結

這段程式碼結合 Bootstrap 與 HTML 的 datalist 功能，實現：

- 美觀的輸入欄位（`form-control`）
- 自動完成選項（`datalist`）
- 清楚的欄位標籤（`form-label`）

這種設計非常適合用於：
- 搜尋建議
- 常用選項快速輸入
- 表單填寫效率提升

---

## 3.Select
![form-select](image/form-select.gif)
```html
<div class="row">
    <label for="" class="form-label">美食紀錄</label>
    <select class="form-select">
        <option value="麥當勞">麥當勞</option>
        <option value="必勝客">必勝客</option>
        <option value="肯德基">肯德基</option>
    </select>
</div>
```

這段程式碼使用了 **Bootstrap 的表單樣式**，搭配 HTML 的 `<select>` 元素，建立一個下拉選單，讓使用者從預設的美食選項中選擇一項。以下是詳細說明：

### 🍱 功能概覽

```html
<select class="form-select">
  <option value="麥當勞">麥當勞</option>
  <option value="必勝客">必勝客</option>
  <option value="肯德基">肯德基</option>
</select>
```

#### ✅ 語法解析

| 元素 / 屬性 | 說明 |
|-------------|------|
| `<select>` | 建立一個下拉選單，讓使用者選擇一個選項 |
| `form-select` | Bootstrap 提供的樣式類別，讓選單外觀更一致、響應式 |
| `<option>` | 定義選單中的每個選項，`value` 是提交表單時的值，標籤內容是顯示給使用者看的文字 |

📌 **效果**：使用者點擊選單後，可以選擇「麥當勞」、「必勝客」或「肯德基」其中之一。

### 🧾 標籤與排版

```html
<label for="" class="form-label">美食紀錄</label>
```

| 屬性 / 類別 | 說明 |
|-------------|------|
| `form-label` | Bootstrap 樣式，讓標籤在表單中排版更整齊 |
| `for=""` | 應對應 `<select>` 的 `id`，提升可及性（目前未指定） |

📌 建議：加上 `id="foodSelect"` 並將 `label` 的 `for="foodSelect"`，可讓點擊標籤時自動聚焦選單。

### 📦 外層容器

```html
<div class="row">...</div>
```

| 類別 | 說明 |
|------|------|
| `row` | Bootstrap 的網格系統，用來建立橫向排列的區塊，通常搭配 `col-*` 使用 |

📌 建議：若要控制欄位寬度，可加入像 `col-md-6` 或 `col-12` 等類別。

### 🧠 小結

這段程式碼的目的在於：

- 顯示一個標籤「美食紀錄」
- 提供一個下拉選單，讓使用者選擇餐廳
- 使用 Bootstrap 的 `form-select` 和 `form-label` 讓表單外觀更一致

這種設計適合用於：
- 表單填寫（如訂餐、調查）
- 限定選項的輸入場景
- 提升使用者操作的準確性

---

![size="3" multiple](image/size+multiple.gif)
```html
<div class="row">
    <label for="" class="form-label">美食紀錄</label>
    <select class="form-select" size="3" multiple>
        <option value="麥當勞">麥當勞</option>
        <option value="必勝客">必勝客</option>
        <option value="肯德基">肯德基</option>
    </select>
    <select class="form-select form-select-sm">
        <option value="麥當勞">麥當勞</option>
        <option value="必勝客">必勝客</option>
        <option value="肯德基">肯德基</option>
    </select>
</div>
```

這段程式碼展示了 **Bootstrap 表單元件的進階用法**，包含：

1. 一個可同時選擇多個選項的下拉選單（`multiple`）
2. 一個小尺寸的下拉選單（`form-select-sm`）

以下是詳細解析：

### 🍱 功能總覽

```html
<select class="form-select" size="3" multiple>
  <option value="麥當勞">麥當勞</option>
  <option value="必勝客">必勝客</option>
  <option value="肯德基">肯德基</option>
</select>
```

#### ✅ 語法解析（多選選單）

| 屬性 / 類別 | 說明 |
|-------------|------|
| `form-select` | Bootstrap 樣式，美化選單外觀 |
| `size="3"` | 顯示 3 個選項高度，不需點擊即可看到所有選項 |
| `multiple` | 允許使用者選擇多個選項（按住 Ctrl 或 Shift 可多選） |
| `<option>` | 定義選項內容與提交值 |

📌 **效果**：使用者可以一次選擇多家餐廳，例如「麥當勞」+「肯德基」。

### 🧁 小尺寸選單

```html
<select class="form-select form-select-sm">
  <option value="麥當勞">麥當勞</option>
  <option value="必勝客">必勝客</option>
  <option value="肯德基">肯德基</option>
</select>
```

| 類別 | 說明 |
|------|------|
| `form-select-sm` | Bootstrap 提供的小尺寸樣式，讓選單高度更小、更精緻 |
| `form-select` | 基本樣式，確保選單外觀一致 |

📌 **用途**：適合在空間有限或需要簡潔介面的場景使用。

### 🏷 標籤與排版

```html
<label for="" class="form-label">美食紀錄</label>
```

| 類別 / 屬性 | 說明 |
|-------------|------|
| `form-label` | Bootstrap 樣式，讓標籤在表單中排版整齊 |
| `for=""` | 建議加上對應 `id`，提升可及性（目前未指定） |

### 📦 外層容器

```html
<div class="row">...</div>
```

| 類別 | 說明 |
|------|------|
| `row` | Bootstrap 的網格系統，用來建立橫向排列的區塊 |

📌 建議：可搭配 `col-*` 類別控制欄位寬度，例如 `col-md-6`。

### 🧠 小結

這段程式碼展示了三種選單設計：

| 類型 | 說明 |
|------|------|
| 多選選單 | 使用者可選擇多個項目，適合複選需求 |
| 小尺寸選單 | 精簡外觀，適合空間有限的介面 |
| 標準選單 | 基本單選功能，搭配 Bootstrap 樣式 |

這種設計非常適合用於：
- 餐廳偏好調查
- 多項選擇的表單填寫
- 響應式 UI 設計

---

## 4.Checks & Radios
```html
<div class="row my-3">
    <div class="form-check">
        <input type="checkbox" class="form-check-input" checked>
        <label class="form-check-label">麥當勞</label>
    </div>
    <div class="form-check">
        <input type="checkbox" class="form-check-input">
        <label class="form-check-label">必勝客</label>
    </div>
    <div class="form-check">
        <input type="checkbox" class="form-check-input">
        <label class="form-check-label">肯德基</label>
    </div>
</div>
```

這段程式碼展示了 Bootstrap 的 **核取方塊（Checkbox）表單元件**，用來讓使用者勾選一個或多個選項。以下是詳細語法解析：

### ✅ 功能概覽

```html
<div class="form-check">
  <input type="checkbox" class="form-check-input" checked>
  <label class="form-check-label">麥當勞</label>
</div>
```

#### 📌 類別說明

| 類別 / 屬性 | 功能 |
|-------------|------|
| `form-check` | Bootstrap 的表單群組容器，專用於核取方塊或單選按鈕 |
| `form-check-input` | 套用 Bootstrap 樣式的 `<input type="checkbox">`，美化外觀與排版 |
| `form-check-label` | 套用標籤樣式，與核取方塊對齊 |
| `checked` | 預設勾選狀態，表示「麥當勞」已被選取 |

📌 **效果**：使用者可以勾選「麥當勞」、「必勝客」、「肯德基」其中一項或多項。

### 📦 外層容器

```html
<div class="row my-3">...</div>
```

| 類別 | 功能 |
|------|------|
| `row` | Bootstrap 的網格系統容器，通常搭配 `col-*` 使用 |
| `my-3` | 上下邊距設為 1rem（約 16px），讓整體區塊與其他元素保持距離 |

📌 建議：若要控制每個選項的寬度或排列方式，可加入 `col-*` 類別或使用 `d-flex`。

### 🧠 小結

這段程式碼展示了 Bootstrap 的核取方塊表單元件，特色如下：

- 使用 `form-check` 結構讓 checkbox 與 label 對齊整齊
- 使用 `form-check-input` 美化核取方塊
- 使用 `form-check-label` 美化標籤文字
- 使用 `checked` 屬性預設勾選某一項目

這種設計非常適合用於：
- 偏好選擇（如餐廳、興趣）
- 多項條件勾選
- 表單提交前的選擇確認

---

```html
<div class="row my-3">
    <div class="col-12">
        <div class="form-check form-check-inline">
            <input type="checkbox" class="form-check-input" checked>
            <label class="form-check-label">麥當勞</label>
        </div>
        <div class="form-check form-check-inline">
            <input type="checkbox" class="form-check-input">
            <label class="form-check-label">必勝客</label>
        </div>
        <div class="form-check form-check-inline">
            <input type="checkbox" class="form-check-input">
            <label class="form-check-label">肯德基</label>
        </div>
    </div>
</div>
```

這段程式碼是使用 **Bootstrap 的表單元件與排版系統**，來建立一組「橫向排列」的核取方塊（Checkbox）。以下是詳細解析：

### ✅ 功能概覽

這段 HTML 會呈現三個橫向排列的核取方塊選項：「麥當勞」、「必勝客」、「肯德基」，其中「麥當勞」預設已勾選。

### 📦 外層容器說明

```html
<div class="row my-3">
  <div class="col-12">...</div>
</div>
```

| 類別 | 功能 |
|------|------|
| `row` | Bootstrap 的網格系統容器，用來建立橫向排列的欄位 |
| `my-3` | 上下邊距設為 1rem（約 16px），讓整體區塊與其他元素保持距離 |
| `col-12` | 佔滿整個橫列的寬度（12欄），讓裡面的內容能完整展開 |

### 🧩 表單元件說明

```html
<div class="form-check form-check-inline">
  <input type="checkbox" class="form-check-input" checked>
  <label class="form-check-label">麥當勞</label>
</div>
```

| 類別 / 屬性 | 功能 |
|-------------|------|
| `form-check` | 表示這是一個表單選項容器 |
| `form-check-inline` | 讓核取方塊與標籤「橫向排列」在同一行 |
| `form-check-input` | 套用 Bootstrap 樣式的 checkbox 元件 |
| `form-check-label` | 套用標籤樣式，與 checkbox 對齊 |
| `checked` | 預設勾選「麥當勞」 |

📌 若不加 `form-check-inline`，每個選項會垂直排列。

### 🧠 小結

這段程式碼的特色如下：

- 使用 `form-check-inline` 讓三個核取方塊橫向排列
- 使用 Bootstrap 的網格系統 (`row` + `col-12`) 控制排版寬度
- 使用 `my-3` 增加上下間距
- 預設勾選「麥當勞」

---

```html
<div class="row my-3">
    <div class="form-check">
        <input name="radio1" type="radio" class="form-check-input" checked>
        <label class="form-check-label">麥當勞</label>
    </div>
    <div class="form-check">
        <input name="radio1" type="radio" class="form-check-input">
        <label class="form-check-label">必勝客</label>
    </div>
    <div class="form-check">
        <input name="radio1" type="radio" class="form-check-input">
        <label class="form-check-label">肯德基</label>
    </div>
</div>
```

這段程式碼使用 Bootstrap 的表單元件來建立一組 **單選按鈕（Radio Buttons）**，讓使用者從「麥當勞」、「必勝客」、「肯德基」中選擇一個。以下是詳細語法解析：

### 🎯 功能概覽

```html
<input name="radio1" type="radio" class="form-check-input" checked>
```

這是一個單選按鈕，屬於 `radio1` 群組，預設選中「麥當勞」。由於三個 `<input>` 都有相同的 `name`，表示它們是同一組，只能選擇其中一個。

### 📦 外層容器

```html
<div class="row my-3">...</div>
```

| 類別 | 功能 |
|------|------|
| `row` | Bootstrap 的網格系統容器 |
| `my-3` | 上下邊距設為 1rem（約 16px），讓整體區塊與其他元素保持距離 |

### 🧩 表單元件說明

每個選項都使用以下結構：

```html
<div class="form-check">
  <input name="radio1" type="radio" class="form-check-input">
  <label class="form-check-label">選項名稱</label>
</div>
```

| 元素 / 屬性 | 說明 |
|-------------|------|
| `form-check` | 表單選項容器，讓 radio 與 label 對齊 |
| `type="radio"` | 定義為單選按鈕 |
| `name="radio1"` | 所有選項屬於同一群組，只能選一個 |
| `form-check-input` | Bootstrap 樣式的 radio 按鈕 |
| `form-check-label` | 標籤文字，與 radio 對齊 |
| `checked` | 預設選中「麥當勞」 |

### 🧠 小結

這段程式碼的特色如下：

- 使用 `type="radio"` 建立單選按鈕
- 使用相同的 `name` 屬性讓三個選項互斥（只能選一個）
- 使用 `form-check` 結構讓 radio 與標籤整齊排列
- 使用 `checked` 預設選中第一個選項

---

```html
<div class="row my-3">
    <div class="col-12">
        <div class="form-check form-check-inline">
            <input name="radio2" type="radio" class="form-check-input" checked>
            <label class="form-check-label">麥當勞</label>
        </div>
        <div class="form-check form-check-inline">
            <input name="radio2" type="radio" class="form-check-input">
            <label class="form-check-label">必勝客</label>
        </div>
        <div class="form-check form-check-inline">
            <input name="radio2" type="radio" class="form-check-input">
            <label class="form-check-label">肯德基</label>
        </div>
    </div>
</div>
```

這段程式碼使用 **Bootstrap 的表單元件與排版系統**，建立一組 **橫向排列的單選按鈕（Radio Buttons）**，讓使用者從「麥當勞」、「必勝客」、「肯德基」中選擇一個。以下是詳細語法解析：

### 🎯 功能概覽

使用者只能從三個選項中選擇一個，因為它們都屬於同一個 `name="radio2"` 群組。預設選中的是「麥當勞」。

### 📦 外層排版容器

```html
<div class="row my-3">
  <div class="col-12">...</div>
</div>
```

| 類別 | 功能 |
|------|------|
| `row` | Bootstrap 的網格系統容器，用來建立橫向欄位 |
| `my-3` | 上下邊距設為 1rem（約 16px），讓區塊與其他元素保持距離 |
| `col-12` | 佔滿整個橫列寬度，讓裡面的內容展開排列 |

### 🧩 單選按鈕元件

每個選項都使用以下結構：

```html
<div class="form-check form-check-inline">
  <input name="radio2" type="radio" class="form-check-input">
  <label class="form-check-label">選項名稱</label>
</div>
```

| 元素 / 屬性 | 說明 |
|-------------|------|
| `form-check` | 表單選項容器 |
| `form-check-inline` | 讓 radio 與標籤橫向排列在同一行 |
| `type="radio"` | 定義為單選按鈕 |
| `name="radio2"` | 所有選項屬於同一群組，只能選一個 |
| `form-check-input` | Bootstrap 樣式的 radio 按鈕 |
| `form-check-label` | 標籤文字，與 radio 對齊 |
| `checked` | 預設選中「麥當勞」 |

### 🧠 小結

這段程式碼的特色如下：

- 使用 `form-check-inline` 讓三個單選按鈕橫向排列
- 使用相同的 `name="radio2"` 屬性讓選項互斥（只能選一個）
- 使用 `checked` 屬性預設選中第一個選項
- 使用 Bootstrap 的網格系統排版整齊

---

```html
<div class="row my-3">
    <div class="form-check form-switch">
        <input type="checkbox" role="switch" class="form-check-input" checked>
        <label class="form-check-label">麥當勞</label>
    </div>
    <div class="form-check form-switch">
        <input type="checkbox" role="switch" class="form-check-input">
        <label class="form-check-label">必勝客</label>
    </div>
    <div class="form-check form-switch">
        <input type="checkbox" role="switch" class="form-check-input" disabled>
        <label class="form-check-label">肯德基</label>
    </div>
</div>
```

這段程式碼展示了 Bootstrap 的 **開關式核取方塊（Switch-style Checkbox）**，用來建立視覺上像「開關」的表單元件。以下是詳細語法解析：

### 🔌 功能概覽

```html
<div class="form-check form-switch">
  <input type="checkbox" role="switch" class="form-check-input" checked>
  <label class="form-check-label">麥當勞</label>
</div>
```

這段會呈現一個開關樣式的核取方塊，預設為「開啟」狀態，標籤為「麥當勞」。

### ✅ 類別與屬性說明

| 類別 / 屬性 | 功能 |
|-------------|------|
| `form-check` | 表單選項容器，讓開關與標籤整齊排列 |
| `form-switch` | 將核取方塊轉換為開關樣式（滑動開關） |
| `form-check-input` | 套用 Bootstrap 樣式的 checkbox 元件 |
| `type="checkbox"` | 定義為核取方塊（checkbox） |
| `role="switch"` | ARIA 屬性，提升無障礙性，告訴輔助技術這是開關元件 |
| `checked` | 預設為開啟狀態 |
| `disabled` | 禁用元件，使用者無法操作（如「肯德基」選項） |
| `form-check-label` | 標籤文字，與開關對齊顯示 |

### 📦 外層容器

```html
<div class="row my-3">...</div>
```

| 類別 | 功能 |
|------|------|
| `row` | Bootstrap 的網格系統容器 |
| `my-3` | 上下邊距設為 1rem（約 16px），讓區塊與其他元素保持距離 |

### 🧠 小結

這段程式碼的特色如下：

- 使用 `form-switch` 將 checkbox 轉換為開關樣式
- 使用 `checked` 預設開啟「麥當勞」
- 使用 `disabled` 禁用「肯德基」選項
- 使用 `role="switch"` 提升無障礙支援
- 使用 Bootstrap 的排版與樣式讓元件整齊、美觀

這種開關式元件非常適合用於：
- 設定開關（如通知、偏好）
- 多項選擇控制
- 表單中的互動選項

---

