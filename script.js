const range = document.getElementById("myRange");
const planPrice = document.querySelector('.plan-price');
const pageView = document.querySelector('.view-count');
const billingSlider =  document.querySelector('.monthly_billing-btn');
const slideBtn = document.querySelector(".billing-circle");
const monthlyValue =['$8.00','$12.00','$16.00','$24.00','$36.00'];
const viewCount =["10K","50K","100K","500K","1M"];

const yearlyValue = monthlyValue.map(item =>{    
    const num = (parseFloat(item.slice(1)) * 12);
    const discount = (num * 25) / 100;
    const yearlyDiscount = num - discount ;
    return `$${yearlyDiscount.toFixed(2)}`;
});

function updatePrice (){
    const index = (range.value / 25);
    pageView.textContent  = viewCount[index];

    planPrice.textContent = slideBtn.classList.contains("slide-btn")
    ? yearlyValue[index]
    : monthlyValue[index];       
    
}
const monthlyText = document.querySelector('.monthly-text');
const yearlyText = document.querySelector('.yearly-text');
const billingWrap = document.querySelector('.monthly_billing-wrapper');

billingSlider.addEventListener("click",() => {
    slideBtn.classList.toggle("slide-btn");
    monthlyText.classList.toggle("active");
    yearlyText.classList.toggle("active");
    updatePrice();
})

function updateRangeBg (){
    const value = range.value;
    range.style.background =`linear-gradient(
    to right,
    hsl(174, 77%, 80%) ${value}%,
    hsl(224, 65%, 95%) ${value}%
    )`;
}

range.addEventListener('input',() => {
    updatePrice();
    updateRangeBg(); 
})

window.addEventListener("DOMContentLoaded" ,() =>{
    range.value = 50;
    updateRangeBg();
    updatePrice();
})

updateRangeBg();





