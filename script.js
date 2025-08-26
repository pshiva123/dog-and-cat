let btn=document.querySelector("#fact");
let show=document.getElementById('show');
let url='https://catfact.ninja/fact';
let url2='https://dog.ceo/api/breeds/image/random';
let dogimg=document.querySelector('#dogimg');
btn.addEventListener("click",async ()=>{
    let ans= await fetch(url);
    let parsedans=await ans.json();
    show.innerText=parsedans.fact;
});
let btn2=document.querySelector("#img");
btn2.addEventListener("click",async ()=>{
    let ans= await fetch(url2);
    let parsedans=await ans.json();
    dogimg.setAttribute('src',parsedans.message);
    dogimg.classList.add('imgstyle');
});

