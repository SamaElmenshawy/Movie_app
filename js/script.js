const sidebar = document.getElementById("sidebar");
const toggleBtn = document.getElementById("toggleSidebar");
const logoBlock = document.querySelector(".logo"); 

toggleBtn.addEventListener("click", () => {
  sidebar.classList.toggle("active");
  logoBlock.classList.toggle("move"); 


  toggleBtn.textContent = sidebar.classList.contains("active") ? "✖" : "☰";
});

 let searchh=document.getElementById('search')

var allData=[]

async function  getData() {
  var responce= await fetch("https://api.themoviedb.org/3/movie/now_playing?api_key=eba8b9a7199efdcb0ca1f96879b83c44")
  var responce= await responce.json()
 localStorage.setItem('allData',JSON.stringify(responce))
  // console.log(responce.results[5])
 
  allData=responce.results
  // console.log(allData[5].title)
  // console.log(allData[5]);
display()

}

getData()

function display(){
  
  var cartona=""
  for(var i=0;i<allData.length;i++){
    let movieName = allData[i].title || allData[i].name;
    let movieDate=allData[i].release_date|| allData[i].first_air_date
cartona+=`<div class="col-md-4 boxxx overflow-hidden position-relative">
                            <div class=" overflow-hidden rounded-2">
                            <div class="allbox ">
                                <div class="img-box img-fluid"><img src="https://image.tmdb.org/t/p/w500${allData[i].poster_path}" alt="img"></div>
                            
                            <div class="text">
                                <h2 class="animate__animated ">${movieName}</h2>
                                <p class="prag">${allData[i].overview}</p>
                                <h3>${movieDate}</h3>
                                <div class="pb-3"><i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                            </div>
                                <div class="circle position-relative "><p class="position-absolute top-50 start-50 translate-middle">${Math.floor(allData[i].vote_average * 10) / 10}</p></div>
                            </div>
                            </div></div>

                        </div>`
  }
  document.getElementById('row').innerHTML=cartona
}

var links = document.querySelectorAll(".nav-link");

for (let i = 0; i < links.length; i++) {
 
var linkName=[links[i].textContent]
 links[i].addEventListener('click',()=>{
  console.log('click');
  console.log(links[i].textContent);
  let name=links[i].name
  if(name=='Trending')
  {
getTrending()
}else{
  getAnther(name)
 }
 })


}

async function getAnther(name){
  var responce= await fetch(`https://api.themoviedb.org/3/movie/${name}?api_key=eba8b9a7199efdcb0ca1f96879b83c44`)
  var responce=await responce.json()
  allData=responce.results

  display()
}

async function getTrending(){
  var responce= await fetch(`https://api.themoviedb.org/3/trending/all/day?api_key=eba8b9a7199efdcb0ca1f96879b83c44`)
  var responce=await responce.json()
  allData=responce.results

  display()
}


 async function search(){
 var searchVal=searchh.value
 console.log(searchh.value);
 if(searchh.value==''){
  getData()
 }else{
  var responce= await fetch(`https://api.themoviedb.org/3/search/movie?api_key=eba8b9a7199efdcb0ca1f96879b83c44&query=${searchVal}`)
  var responce=await responce.json()
  allData=responce.results
 display()
}}
var nameInput=document.getElementById('nameInput')
var phoneInput=document.getElementById('phoneInput')
var passInput=document.getElementById('passInput')
var emailInput=document.getElementById('emailInput')
var ageInput=document.getElementById('ageInput')
var repassInput=document.getElementById('repassInput')
var phone_hint=document.getElementById('phone-hint')
var pass_hint =document.getElementById('pass-hint')
var email_hint=document.getElementById('email-hint')
var age_hint=document.getElementById('age-hint')
var repass_hint=document.getElementById('repass-hint')
var submit=document.getElementById('submit')
function validatePhone(){
  let regex=/^01[0-2,5][0-9]{8}$/;
  if(regex.test(phoneInput.value)==true && phoneInput.value !==''){
 phone_hint.classList.replace('d-block','d-none')
 phoneInput.style.cssText='border-color: white;'
return true
  }else{
      phoneInput.style.cssText='border-color: red;'
   phone_hint.classList.replace('d-none','d-block')
  }
return false

}

function validatePass() {
  let regex=/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/
  if(regex.test(passInput.value)==true && passInput.value!==""  ){
    pass_hint.classList.replace('d-block','d-none')
 passInput.style.cssText='border-color: white;'
 return true
  }else{
     passInput.style.cssText='border-color: red;'
   pass_hint.classList.replace('d-none','d-block')
   return false
  }
}

function validateEmail(){
let regex=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
if(regex.test(emailInput.value)==true && emailInput.value !==""){
  email_hint.classList.replace('d-block','d-none')
  emailInput.style.cssText='border-color: white;'
  return true
}else{
  emailInput.style.cssText='border-color: red;'
   email_hint.classList.replace('d-none','d-block')
   return false
}
}

function validateAge(){
  let regex=/^(1[7-9]|[2-9][0-9])$/
  if(regex.test(ageInput.value)==true && ageInput !==""){
age_hint.classList.replace('d-block','d-none')
  ageInput.style.cssText='border-color: white;'
  return true
  }else{
     ageInput.style.cssText='border-color: red;'
   age_hint.classList.replace('d-none','d-block')
   return false
  }
}

function validateRepass() {
  if(passInput.value==repassInput.value && repassInput.value !==""){
    repass_hint.classList.replace('d-block','d-none')
  repassInput.style.cssText='border-color: white;'
  return true
  }else{
    repassInput.style.cssText='border-color: red;'
   repass_hint.classList.replace('d-none','d-block')
   return false
  }
}

function validateAllinputs(){
  validatePass()
  validatePhone()
  validateEmail()
  validateAge()
  validateRepass()
  if(validatePass()==true && validatePhone()==true && validateEmail()==true&&validateAge()==true&&validateRepass()==true){
//  submit.style.cssText='background-color: black;'
 submit.classList.add('bg-black')
  submit.classList.remove('bg-danger')
  }else{
    // submit.style.cssText='background-color: red;'
 submit.classList.add('bg-danger')
  submit.classList.remove('bg-black')
  }
}
