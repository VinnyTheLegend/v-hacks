export var keypad_hack_active = false;
const sfx_beep = new Audio('sfx/beep.wav')
const sfx_alert = new Audio('sfx/alert.wav')
const sfx_fail = new Audio('sfx/fail.wav')
const sfx_success = new Audio('sfx/success.wav')
const screen = document.querySelector("#screen")
const bar_container = document.querySelector("#timer")
const bar = document.querySelector("#bar")
const buttons = document.querySelectorAll('.button')
var code
var success = ""
const start_screen = document.querySelector("#start-screen")
const start_button = document.querySelector("#start-btn")
var root = document.querySelector(':root');

const sleep = (milliseconds) => {
    return new Promise(resolve => setTimeout(resolve, milliseconds))
}

const generateCode = (digits) => {
    let newcode = []
    for (let i = 0; i < digits; i++) {
        newcode[i] = Math.floor(Math.random() * 10)
        while (newcode[i] === newcode[i-1]) {
            newcode[i] = Math.floor(Math.random() * 10)
        }
    }
    return newcode
} 

export const resetKeypadHack = () => {
    let container = document.querySelector(".container")
    container.classList.add('hidden')
    screen.style.color = "white"
    bar.style.width = "100%"
    input_counter = 0
    success = "" 
    start_screen.classList.remove("hidden")
    start_button.classList.add("btn-active")
    start_button.classList.add("btn-hover")
}

export const failKeypadHack = async () => {
    keypad_hack_active = false
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove('button-hover')
        buttons[i].classList.remove('btn-active')
        buttons[i].removeEventListener("click", buttonPress)
    }
    sfx_fail.play()
    success = "false"
    screen.style.color = "red"
    screen.textContent = "FAIL"
    bar.style["transition"] = "width 0s linear"
    bar_container.classList.add('hidden')
    await sleep(1000)
    resetKeypadHack()
}

const succeedHack = async () => {
    keypad_hack_active = false
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove('button-hover')
        buttons[i].classList.remove('btn-active')
        buttons[i].removeEventListener("click", buttonPress)
    }
    sfx_success.play()
    success = "true"
    screen.style.color = "green"
    screen.textContent = "SUCCESS"
    bar.style["transition"] = "width 0s linear"
    bar_container.classList.add('hidden')
    await sleep(1000)
    resetKeypadHack()
}

let input_counter = 0
const checkInput = (input) => {
    if (parseInt(input) != code[input_counter]) {
        failKeypadHack()
        return
    }
    input_counter ++
    if (input_counter === code.length) {
        succeedHack()
    }
}

function buttonPress() {
    sfx_beep.play()
    screen.textContent += this.textContent
    checkInput(this.textContent)
}

const startTimer = async (seconds) => {
    bar_container.classList.remove('hidden')
    bar.style.width = "100%"
    bar.style["transition"] = "width " + seconds + "s linear"
    await sleep(5)
    bar.style.width = "0%"
    for (let i = seconds; i > 0; i--) {
        if (keypad_hack_active === false) { break }
        await sleep(1000)
    }
    if (success === "true" && keypad_hack_active === true) {
        return
    }
    if (keypad_hack_active === true) { failKeypadHack() }
}

export const startKeypadHack = async (digits, time) => {
    code = generateCode(digits)
    let container = document.querySelector(".container")
    container.classList.remove('hidden')
    sfx_alert.play()
    screen.textContent = "SECURITY"
    await sleep(1000)
    screen.textContent = "OVERIDE"
    await sleep(1000)
    screen.textContent = ""
    for (let i = 0; i < code.length; i++) {
        let button = document.querySelector("#btn" + code[i].toString())
        screen.textContent += "*"
        button.classList.add('btn-highlight')
        await sleep(500)
        button.classList.remove('btn-highlight')
    }
    screen.textContent = ""
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].classList.add('button-hover')
        buttons[i].classList.add('btn-active')
        buttons[i].addEventListener("click", buttonPress)
    }
    keypad_hack_active = true
    startTimer(time)
}