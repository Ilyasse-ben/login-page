let fermmet=document.getElementById('fermmet');
let page=document.getElementById('login');
let afficher=document.getElementById('afficher');
let shdwel=document.getElementsByClassName('contianer');
let mun=document.getElementById('liste');
let ul=document.getElementById('ul');
let btn_mun=document.getElementById('btn-mun');
let lis=document.getElementsByClassName('li');
console.log(fermmet)
console.log(page)
console.log(afficher)
function fermet(){page.style.display="none";  }
function aficher(){
    page.style.display='flex';
    body.style.filter="blur(5px)"
}
function mune(){
    ul.classList.toggle('ul-bg')
    ul.classList.toggle('ul')
    btn_mun.classList.toggle('mun')
    btn_mun.classList.toggle('bg-mun')
    for(li of lis){
        console.log(li)
        li.classList.toggle('li_flex')
    }

}
