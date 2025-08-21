let header = document.querySelector("header");
// 當頁面滾動時，添加陰影效果

window.addEventListener("scroll", () =>{
    // 檢查頁面是否滾動
    // 如果頁面滾動了，則添加陰影效果
    if(window.scrollY != 0){
        // 當頁面滾動時，添加陰影效果
        header.style.boxShadow = "0 2px 4px rgba(0, 0, 0, 0.3)";
    }else{
        header.style.boxShadow = "none";    // 當頁面在頂部時，移除陰影效果
    }  
});