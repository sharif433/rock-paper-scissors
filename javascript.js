const imgs = document.querySelectorAll(".img");
const img = document.querySelector(".sharif");
const user = document.querySelector(".user");
const com = document.querySelector(".com");
let userscore = 0;
let comscore = 0;

const drowgame = ()=>{
    console.log("drowgame");
    img.innerText = "Game is drow: play againe";
    img.style.backgroundColor = "black";
    
}

const showuserwin = (userwin, userchoice, compchoice)=>{
    if(userwin){
        userscore++;
        user.innerText = userscore;
        img.innerText = `you win! You ${userchoice} beats ${compchoice}`;
        img.style.backgroundColor = "green";
    }else{
        comscore++;
        com.innerText = comscore;
        img.innerText = `you lose! ${compchoice} beats ${userchoice}`;
        img.style.backgroundColor = "red";
    }
}

const comchoice = () =>{
    const option=["rock","pepper","sicosser"];
    const rndnum = Math.floor(Math.random()*3);
    return option[rndnum];
}

const usergame = (userchoice) =>{
    console.log("userchoice",userchoice);
    const compchoice = comchoice();
    console.log("computer choice",compchoice);
    if(userchoice===compchoice){
        drowgame();
    }else{
        let userwin = true;
        if(userchoice=="rock"){
            userwin = compchoice ==="pepper"?false:true;
        }else if(userchoice==="pepper"){
            userwin= compchoice === "sicosser"?false:true
        }else{
            userwin=compchoice==="rock"?false:true;
        }
        showuserwin(userwin, userchoice, compchoice);
    }
}


imgs.forEach((img) => {
    console.log(img)
    img.addEventListener("click",()=>{
        const userchoice = img.getAttribute("id")
        usergame(userchoice);
    })
});














