let restart=document.querySelector(".bot");
let last=document.querySelector(".masg1");
let btn=document.querySelectorAll(".box");
let you=document.querySelector(".hm");
let compu=document.querySelector(".tum");
let count=0;
let countc=0;
you.innerHTML=count;
compu.innerHTML=countc;
btn[0].addEventListener("click", ()=>{
    num();
});
btn[1].addEventListener("click", ()=>{
    num1();
});
btn[2].addEventListener("click", ()=>{
    num2();
});
let num=()=>{
    let com=Math.floor(Math.random() * 10) + 1;
    if(com<=3){
        last.innerHTML="you and computer tie";
    }
    else if(com<=6 && com>3){
        los();
        last.innerHTML="you lose❌";
    }
    else{
        win();
        last.innerHTML="you won 🎉";
    }
};
let num1=()=>{
    let com=Math.floor(Math.random() * 10) + 1;
    if(com<=3){
        win();
        last.innerHTML="you won🎉";
    }
    else if(com<=6 && com>3){
        last.innerHTML="you and computer tie";
    }
    else{
        los();
        last.innerHTML="you lose❌";
    }
};
let num2=()=>{
    let com=Math.floor(Math.random() * 10) + 1;
    if(com<=3){
        los();
        last.innerHTML="you lose❌";
    }
    else if(com<=6 && com>3){
        win();
        last.innerHTML="you won🎉";
    }
    else{
        last.innerHTML="you and computer tie";
    }
};
let win=()=>{
    count++;
    you.innerHTML=count;
};
let los=()=>{
    countc++;
    compu.innerHTML=countc;
};
restart.addEventListener("click",()=>{
    count=0;
    countc=0;
    you.innerHTML="0";
    compu.innerHTML="0";
    last.innerHTML="";
});