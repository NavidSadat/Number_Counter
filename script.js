const headerChange = document.querySelector('.count_heading');
const counterEl = document.querySelector('.counter');
const increaseButtonEl = document.querySelector('.increase_plus');
const decrementButtonEl = document.querySelector('.increase_minus')
const counterValueEl = document.querySelector('.counter_number')
const counterResetEl = document.querySelector('.counter__reset');


//inorder to ovaid repeating we create a function for incrementing
function incrementCounter(){
    //get current value of counter
    const currentValue = counterValueEl.textContent;
    //console.log(typeof currentValue)//which is string
    //convert value to int or number type
    const currentValueAsNumber = +currentValue;

    //increment by 1
    let newValue = currentValueAsNumber + 1;
    
    //Check if the newvalue is more then 5 then user need to be pro
    if(newValue >= 5){
        newValue = 5;
        //change the background 
        counterEl.classList.add('counter__danger');

        //update the counter title the h1
        headerChange.innerHTML = "you have to be <b>pro</b> going beyound <b>5</b>"
        headerChange.style.width = "100%";

        //when reached to 5 disable the increase and deacrease
        increaseButtonEl.disabled = true;
        decrementButtonEl.disabled = true;
    }
    //set counter element with new value
    counterValueEl.textContent = newValue;
    //console.log(typeof newValue)
};

function decrementCounter(){
    //get the current value of counter
    const currentValue = counterValueEl.textContent;
    
    //decrease the number
    const newValue = currentValue - 1;

    //avoid the new value to the minus values
    if (newValue < 0){
        newValue = 0;
    }
    //set counter element with new value
    counterValueEl.textContent = newValue;
};

function resetCounter(){
    //set counter value to zero
    counterValueEl.textContent = 0;

    //enable
    increaseButtonEl.disabled = false;
    decrementButtonEl.disabled = false;

    //reset background color
    counterEl.classList.remove('counter__danger');
    //reset the title
    headerChange.textContent = 'fancy counter';

    //unfocus (blur) reset button
    counterResetEl.blur();
};

increaseButtonEl.addEventListener('click', incrementCounter);

decrementButtonEl.addEventListener('click', decrementCounter);

counterResetEl.addEventListener('click', resetCounter);

document.addEventListener('keydown', (e)=>{
    if(e.key === "ArrowUp"){
        incrementCounter();
    }
    if(e.key === "ArrowDown"){
        decrementCounter();
    }
    if(e.key === 'r' || e.key === 'R'){
        resetCounter();
    }
});