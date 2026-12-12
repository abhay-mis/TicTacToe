const boxes = document.querySelectorAll(".boxes");
const reset = document.querySelector(".reset");
const player = document.querySelector(".player");
const winwindow = document.querySelector(".winwindow");
const whowin = document.getElementById("whowin");
const newgame = document.querySelector(".new");
const theme = document.querySelector(".theme");
let turn = true ;
const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5, 8],[2,4,6],[0,4,8]]

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turn){
        box.innerText = "X";
            turn = false;
            player.innerText = "Current Turn : 0";
        }
        else{
            box.innerText = "O";
            turn = true ;
            player.innerText = "Current Turn : X";
        }
        box.disabled = true;
            box.style.backgroundColor = "var(--tertiary)";
        winc();
    });
});
theme.addEventListener("click",()=>{
    theme.innerText = theme.innerText === "☀" ? "☽" : "☀";
    document.documentElement.classList.toggle("dark");

});
reset.addEventListener("click",resetgame);
newgame.addEventListener("click",()=>{
    resetgame();
    winwindow.classList.remove("flash");
}
);
function resetgame(){
    boxes.forEach((box)=>{
        turn = true;
       box.innerText = "" ;
        box.disabled = false;
        box.style.backgroundColor = "var(--secondary)";
        player.innerText = "Current Turn : X";
    });
}
function winc(){
    for(let w of wins){
    if(boxes[w[0]].innerText != "" && boxes[w[0]].innerText == boxes[w[1]].innerText && boxes[w[1]].innerText == boxes[w[2]].innerText ){
        if(turn){
            winwindow.classList.add("flash");
            whowin.innerText = "O won !!";
        }
        else{
            winwindow.classList.add("flash");
            whowin.innerText = "X won !!";
        }
        for(let box of boxes){
            box.disabled = true;
        }
        return;
    }
        else if(boxes[0].innerText != "" && boxes[0].innerText == boxes[1].innerText && boxes[8].innerText == boxes[0].innerText ){
        if(turn){
            winwindow.classList.add("flash");
            whowin.innerText = "O lost";
        }
        else{
            winwindow.classList.add("flash");
            whowin.innerHTML = "X lost";
        }
        for(let box of boxes){
            box.disabled = true;
        }
        return;
    }
        
            
        }
    let draw = [...boxes].every((box)=>{
              return  box.innerText != "";
            });
            if(draw){
                winwindow.classList.add("flash");
            whowin.innerText = "Nobody won :(";
                
            }
            else{
                return;
            }
        
        }

    
    
    
