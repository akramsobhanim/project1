// setup nav
const navBtn = document.getElementById("nav-btn");
const navbar = document.getElementById("navbar");
const navClose = document.getElementById("nav-close");

// show nav
navBtn.addEventListener("click", () => {
  navbar.classList.add("showNav");
});

// close nav
navClose.addEventListener("click", () => {
  navbar.classList.remove("showNav");
});

/*slider sction */
let slideindex=1; 
function Setslide(input,index){
    slideindex=index;
    let item = document.querySelector(`#${input}`)
    let slider=[...document.querySelector('.imgs').children];
    slider.forEach((element)=>{
    element.classList.remove('active');
    });
    item.classList.add('active');
}
setInterval(()=>{
    slideindex+=1;
    if(slideindex==4)
    slideindex=1;
    Setslide(`slide${slideindex}`,slideindex)
},2000)

/*time box section*/
let reminingtime=70000;
function Settime(){
    if(reminingtime==0) return;
    let h=Math.floor(reminingtime/3600);
    let m=Math.floor((reminingtime%3600)/60);
    let s=(reminingtime%3600)%60;
    document.querySelector('#h').innerHTML=h;
    document.querySelector('#m').innerHTML=m;
    document.querySelector('#s').innerHTML=s;
}
setInterval(()=>{
    reminingtime-=1;
    Settime()
},1000)