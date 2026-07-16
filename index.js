

const btn = document.getElementById("genPass")
const newPass = document.getElementById("newPass")
const slider = document.getElementById("range")
const rangeVal = document.getElementById("rangeVal")
const capLet = document.getElementById("capLet")
const smalLet = document.getElementById("smalLet")
const number = document.getElementById("number")
const symbolbtn = document.getElementById("symbol")
const copyBtn = document.getElementById("copyBtn")

rangeVal.innerText = slider.value;


slider.addEventListener('input',(e) => {
rangeVal.innerText = e.target.value; //or slider.value
})



btn.addEventListener('click', () => {
   let capitalLetter = 'ABCDEFGHIJKLMNPQRSTUVWXYZ'
   let smallLetter = 'abcdefghijklmnopqrstuvwxyz'
   let numbers = '0123456789'
   let symbol = '!@#$%^&*()'
   let finalStr = ''

   let latestPass = ''

   if(capLet.checked){
    finalStr += capitalLetter
   }
    if(smalLet.checked){
    finalStr += smallLetter
   }
    if(number.checked){
    finalStr += numbers
   }
    if(symbolbtn.checked){
    finalStr += symbol
   }
   if(finalStr === ''){
    alert("Please check at least one option")
   }

   for(let i=0; i<slider.value;i++){
    let ranNum = Math.floor(Math.random() * finalStr.length)

    latestPass += finalStr.charAt(ranNum)
   }

   newPass.innerHTML = `${latestPass}`
})

copyBtn.addEventListener('click',() => {
    window.navigator.clipboard.writeText(newPass.innerHTML)
})