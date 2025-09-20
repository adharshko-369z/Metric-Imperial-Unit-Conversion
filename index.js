const inputEl = document.getElementById("input-el")
const convertBtn = document.getElementById("convert-btn")
const lengthParaEl = document.getElementById("length-para-el")
const volumeParaEl = document.getElementById("volume-para-el")
const massParaEl = document.getElementById("mass-para-el")

const converstion = {
    length:{mToFt:3.28084, ftToM:0.3048},
    volume:{lToGal:0.264172,galToL:3.78541},
    mass:{kgToP:2.20462,pToKg:0.453592}
}

convertBtn.addEventListener("click", function(){
    let takeValue = Number(inputEl.value) 
    lengthParaEl.textContent = `${takeValue} meters = ${(takeValue*converstion.length.mToFt).toFixed(3)} feet |
                         ${takeValue} feet =  ${(takeValue*converstion.length.ftToM).toFixed(3)} meters`

    volumeParaEl.textContent = `${takeValue} liters = ${(takeValue*converstion.volume.lToGal).toFixed(3)} gallons |
                         ${takeValue} gallons =  ${(takeValue*converstion.volume.galToL).toFixed(3)} liters` 

    massParaEl.textContent = `${takeValue} kilos = ${(takeValue*converstion.mass.kgToP).toFixed(3)} pounds |
                         ${takeValue} pounds =  ${(takeValue*converstion.mass.pToKg).toFixed(3)} kilos`         
})

