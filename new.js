document.querySelector(".second").style.display="none";
document.querySelector(".third").style.display="none";
document.querySelector(".end").style.display="none";


document.querySelector(".but1").addEventListener("click", () => {
    document.querySelector(".home").style.display="none";
    document.querySelector(".second").style.display="flex";
    topic_page();
})

function topic_page()
{
    document.querySelector(".second").style.display="flex";
    document.querySelector("#History").addEventListener("click", () => {
    document.querySelector(".second").style.display="none";
    document.querySelector(".third").style.display="flex";
    const category=23;
    quiz(category);
    })
    
    
    document.querySelector("#Politics").addEventListener("click", () => {
    document.querySelector(".second").style.display="none";
    document.querySelector(".third").style.display="flex";
    const category=24;
    quiz(category);
    })


    document.querySelector("#Entertainment").addEventListener("click", () => {
    document.querySelector(".second").style.display="none";
    document.querySelector(".third").style.display="flex";
    const category=11;
    quiz(category);
    })


    document.querySelector("#Sports").addEventListener("click", () => {
    document.querySelector(".second").style.display="none";
    document.querySelector(".third").style.display="flex";
    const category=21;
    quiz(category);
})


 document.querySelector("#Science").addEventListener("click", () => {
     document.querySelector(".second").style.display="none";
     document.querySelector(".third").style.display="flex";
     const category=18;
    quiz(category);
})


 document.querySelector("#Geography").addEventListener("click", () => {
     document.querySelector(".second").style.display="none";
     document.querySelector(".third").style.display="flex";
     const category=22;
    quiz(category);
})
}


let current=0;
let data=[];
async function quiz(categoryid)
{
    const getques = await fetch(`https://opentdb.com/api.php?amount=50&category=${categoryid}&difficulty=medium&type=multiple`);
    const ques = await getques.json();
    data=ques.results;
    showQues();
}
function showQues()
{
    
    document.querySelector(".ques").innerText=data[current].question;
    let correct_answer = data[current].correct_answer;
    let incorrect_answers = data[current].incorrect_answers;
    let all_opt = [correct_answer, ...incorrect_answers ];
    all_opt.sort(()=> Math.random() - 0.5);
    
    let i=0, correct;
    let all_btns=[];
    all_opt.forEach(option =>{
            
            let clicked=document.querySelector(`#opt${++i}`)
            clicked.innerText=option;
            all_btns.push(clicked);

            if(option==correct_answer)
                {
                    correct=clicked;
                }
    })
    console.log(correct);
        
    all_btns.forEach(btn => {
        btn.onclick = () => {

            if(btn==correct)
            {
                btn.style.background="green";
                setTimeout(() => {
                    next();
                },1000);
            }
            else
            {
                btn.style.background="red";
                setTimeout(()=> {
                    correct.style.background="green";
                },1000);
                 setTimeout(()=> {
                    document.querySelector(".end").style.display="flex";
                     over();
                 },2000);
            }
        }
    })
}

function next()
{
    const msg=document.createElement("div");
    msg.innerText="Correct Answer";
    const new_btn=document.createElement("button");
    new_btn.innerText="Next";
    msg.classList.add("msg");
    new_btn.classList.add("new_btn");
    document.querySelector(".third").appendChild(msg);
    document.querySelector(".third").appendChild(new_btn);
    new_btn.addEventListener("click", () => {
        document.querySelectorAll(".opt").forEach(options =>{
        options.style.background="";  
        })
        current++;
        new_btn.remove();
        msg.remove();
        showQues();
    })
}

function over()
{
    current=0;

    document.querySelector(".start").addEventListener("click", ()=> {
        document.querySelector(".end").style.display="none";
        document.querySelectorAll(".opt").forEach(options =>{
        options.style.background=""; 
    })
    current++;
    showQues();
    })

    document.querySelector(".topic").addEventListener("click", ()=>{
        document.querySelector(".third").style.display="none";
        document.querySelector(".end").style.display="none";
        document.querySelectorAll(".opt").forEach(options =>{
        options.style.background=""; 
        topic_page();
    })
})
    }
    