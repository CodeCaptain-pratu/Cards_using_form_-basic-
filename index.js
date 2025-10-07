let form=document.querySelector("form");
let inputs=document.querySelectorAll("input");
let cards=document.querySelector(".cards");

console.log(inputs);
form.addEventListener("submit",(event)=>{
    event.preventDefault();

    let card=document.createElement("div");
    let profileImg=document.createElement("div");
    let img=document.createElement("img");
    let h2=document.createElement("h2");
    let h3=document.createElement("h3");
    let p=document.createElement("p");

    card.classList.add("card");
    profileImg.classList.add("profileImg");

    img.setAttribute("src",`${inputs[0].value}`);
    h2.textContent=`My name is ${inputs[1].value}`;
    h3.textContent=`I am ${inputs[2].value} years old`;
    p.textContent=`${inputs[3].value}`;

    cards.appendChild(card);
    card.appendChild(profileImg)
    profileImg.appendChild(img);
    card.appendChild(h2);
    card.appendChild(h3);
    card.appendChild(p);
    
    inputs.forEach((inp)=>{
        if(inp.type!=="submit"){
            inp.value="";
        }
    })
})