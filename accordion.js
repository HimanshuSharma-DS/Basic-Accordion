var ques = document.getElementsByClassName("accordion")
for (let i = 0; i < ques.length; i++) {
    ques[i].addEventListener("click", function(){
        this.classList.toggle("active");
        var ans = this.nextElementSibling;
        if(ans.style.display === "none"){
            ans.style.display = "block";
        }
        else{
             ans.style.display = "none";
        }
    })
    
}