let userscore=0;
let computerscore=0;

const choices =document.querySelectorAll(".choice")
const msg=document.querySelector("#play-msg")
const user_score=document.querySelector("#user-score")
const comp_score=document.querySelector("#computer-score")


const gencompchoices=()=>{
    const options=["rock","paper","scissor"];
    const randidx=Math.floor(Math.random()*3);
    return options[randidx];
}

const drawgame=()=>{

    msg.innerText="it's a draw!";
    msg.style.backgroundColor="grey";
}

const showwinner=(userwin,userchoice,compchoice)=>{
    if(userwin){
        userscore++;

        user_score.innerText=userscore;
        msg.innerText = `You win! your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor="green";
    }
    else{
        computerscore++;

        comp_score.innerText=computerscore;
        msg.innerText=`you lose! ${compchoice} beats your ${userchoice}`;
        msg.style.backgroundColor="red";
    }
}

const playgame = (userchoice)=>{
    
    const compchoice=gencompchoices();

    if(userchoice==compchoice){
        drawgame()
    }
    else{
        let userwin=true;
        if(userchoice=="rock"){
            userwin=compchoice==="paper"?false:true;
        }
        else if(userchoice=="paper"){
            userwin=compchoice==="scissor"?false:true;
        }
        else{
            userwin=compchoice==="rock"?false:true;
        }
        showwinner(userwin,userchoice,compchoice)
    }
}

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userchoice=choice.getAttribute("id")
        playgame(userchoice)
    })
})