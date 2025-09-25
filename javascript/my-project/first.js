let boxes=document.querySelectorAll(".box");
let resetBtn= document.querySelector("#reset-btn");
let newGameBtn= document.querySelector("#new-btn");
let msgcointainer= document.querySelector(".msg_container");
let msg= document.querySelector("#msg");




let turn0= true;
const winsPattern =[
    [0,1,2],

    [0,3,6],

    [0,4,8],
    
    [0,3,6],

    [1,4,7],

    [2,5,8],
     
    [2,4,6],

    [3,4,4],

    [6,7,8],

];
const resetGame=( ) => {
    turn0=true;
    enableboxes();
    msgcointainer.classList.add("hide");
  

};



boxes.forEach ((box) => {

  box.addEventListener("click", () => {

    console.log("boxed was clicked");

    if (turn0){

    box.innerText="0";
    turn0 = false;
}else{

    box.innerText="X";
    turn0 = true;
}

box.disabled=true;
checkWinner();

  });

});
const disableboxes=( ) => {
    for(let box of boxes){
        box.disabled=true;
    }
};

const enableboxes=( ) => {
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
};

const ShowWinner=(winner) => {
    msg.innerText='Congratulations ,Winner ';
    msgcointainer.classList.remove ("hide");
    disableboxes ();

};


const checkWinner=() => {

   for (let pattern of winsPattern){
      
      let pos1val= boxes[pattern[0]].innerText;
      let pos2val= boxes[pattern[1]].innerText;
      let pos3val= boxes[pattern[2]].innerText;

      if (pos1val !="" && pos2val !="" && pos3val !="" ) {
        if (pos1val === pos2val && pos2val === pos3val){
            console.log("winner");
            ShowWinner(pos1val);
        }

      }


   }
};
newGameBtn.addEventListener("click" ,resetGame);
resetBtn.addEventListener("click" ,resetGame);



