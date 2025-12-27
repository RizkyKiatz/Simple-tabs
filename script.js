
document.addEventListener("DOMContentLoaded", function(){
    const tabButtons = document.querySelectorAll(".tabclick");
    const tabContent = document.querySelectorAll(".tabcontent");
    
    tabButtons.forEach(button=>{
        button.addEventListener("click", function(){
            tabButtons.forEach(btn => btn.classList.remove("active"));
            tabContent.forEach(content => content.classList.remove("active"));

            this.classList.add("active");
            const tableId = this.getAttribute("data-tab");
            document.getElementById(tableId).classList.add("active");
        });
    });
});
