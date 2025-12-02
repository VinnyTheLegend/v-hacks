import {startKeypadHack, resetKeypadHack, failKeypadHack, keypad_hack_active} from "./keypad.js"
import {startCounterHack, resetCounterHack, failCounterHack, counter_hack_active} from "./counting.js"
const start_screen = document.querySelector("#start-screen")
const start_button = document.querySelector("#start-btn")
const inp_digits = document.querySelector("#digits")
const inp_seconds = document.querySelector("#seconds")
const toggle_switch = document.querySelector(".switch>input")

start_button.addEventListener("click", function (){
    start_screen.classList.add("hidden")
    console.log(toggle_switch.checked)
    if (toggle_switch.checked === true) 
    {
        if (inp_digits.value === "" || inp_digits.value === "DIGITS") {
            inp_digits.value = "4"
        }  
        if (inp_seconds.value === "" || inp_seconds.value === "SECONDS") {
            inp_seconds.value = "5"
        }
        startKeypadHack(parseInt(inp_digits.value), parseInt(inp_seconds.value))
    } else {
        if (inp_digits.value === "" || inp_digits.value === "DIGITS") {
            inp_digits.value = "20"
        }  
        if (inp_seconds.value === "" || inp_seconds.value === "SECONDS") {
            inp_seconds.value = "30"
        }
        startCounterHack(parseInt(inp_digits.value), parseInt(inp_seconds.value))
    }
})

window.addEventListener('message', (event) => {
    let data = event.data
    switch (data.type) {
        case 'vhack-start':
            startKeypadHack(parseInt(data.digits), parseInt(data.time))
        case 'vhack-reset':
            if (keypad_hack_active) { resetKeypadHack() }
    }

    // if (data.type === 'vhack-start') {
    //     startKeypadHack(parseInt(data.digits), parseInt(data.time))
    // }
    // if (data.type === 'vhack-reset') {
    //     resetKeypadHack()
    // }
});

document.addEventListener("keydown", function(event) {
    let key_pressed = event.key;
    let valid_keys = ['Escape'];
    if (valid_keys.includes(key_pressed)) {
        switch (key_pressed) {
            case 'Escape':
                if (keypad_hack_active) {
                    failKeypadHack()
                    break
                } else if (counter_hack_active) {
                    failCounterHack()
                    break
                }
        }
    }
});