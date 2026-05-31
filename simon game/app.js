let gameSeq=[];
let userSeq=[];

let colors=["red","olive","pink","purple"]
let started=false;
let level=0;
let h3= document.querySelector("h3");

document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game starteed");
        started=true;
    }
    levelup();
    
})
function levelup(){
    userSeq=[]
    level++;
    h3.innerText=`Level ${level}`

    let randomix=Math.floor(Math.random()*3);
    let randomcolor=colors[randomix];
    let randombtn=document.querySelector(`.${randomcolor}`);
    gameSeq.push(randomcolor);
    console.log(gameSeq)
    gameflash(randombtn);

}

function checkans(idx){
    // console.log(`curr level ${level}`)
    console.log(userSeq);
    console.log(gameSeq);
    // let idx=level-1;
    if(userSeq[idx]==gameSeq[idx]){
        if(userSeq.length==gameSeq.length){
            setTimeout(levelup,1000);
        }
        
    }else{
        h3.innerText=`Game Over.
         Your score was ${level}.
          Press any key to restart`
        reset();
        let body=document.querySelector("body")
        body.style.backgroundColor="red"
        setTimeout(function(){
            body.style.backgroundColor="white";
        },500)
    }
}
function gameflash(el){
    el.classList.add("flash");
    setTimeout(function(){
        el.classList.remove("flash")
    },250)
}

function buttonpress(){
    console.log("button pressed");
    let btn=this;
    btn.classList.add("userfl");
    setTimeout(function(){
        btn.classList.remove("userfl")
    },250)

    usercolor=btn.getAttribute("id");
    userSeq.push(usercolor)
    checkans(userSeq.length-1);
}

let allbtns=document.querySelectorAll(".btn");
for(b of allbtns){
    b.addEventListener("click",buttonpress);
}

function reset(){
    started=false;
    userSeq=[];
    gameSeq=[];
    level=0;
}



// let gameseq=[];
// let userseq=[];

// let btn=["olive","red","purple","pink"];

// let started=false;
// let level=0;
// let h3=document.querySelector("h3");

// document.addEventListener("keypress",function(){
//     if(started==false){
//         console.log("game has started")
//          started=true;

//     levelup();
//     }
   
// })

// function btnflash(element){
//     element.classList.add("flash");
//     setTimeout(function(){
//         element.classList.remove("flash");
//     },500)
// }
// function userflash(element){
//     element.classList.add("userfl");
//     setTimeout(function(){
//         element.classList.remove("userfl");
//     },500)
// }
// function levelup(){
//     level++;
//     h3.innerText="Level: "+level;
    

//     let randomidx=Math.floor(Math.random()*4);
//     let randColor=btn[randomidx];
//     let randombtn=document.querySelector(`.${randColor}`);
//     gameseq.push(randColor);
//     console.log(gameseq );
//     btnflash(randombtn);
// }

// function btnpress(element){
//     console.log(element);
//     userflash(element);

//     let usercolor=element.getAtrribute("id");
//     userseq.push(usercolor);
//     console.log(userseq)
    
// }

// let allbtns=document.querySelectorAll(".btn");
// for(b of allbtns){
//     b.addEventListener("click",btnpress);
// }