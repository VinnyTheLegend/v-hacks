var hack_active = false;
const sfx_beep = new Audio('sfx/beep.wav')
const sfx_alert = new Audio('sfx/alert.wav')
const sfx_fail = new Audio('sfx/fail.wav')
const sfx_success = new Audio('sfx/success.wav')
const screen = document.querySelector("#screen")
const bar = document.querySelector("#bar")
const buttons = document.querySelectorAll('.button')
var code
var success = ""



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

const resetHack = () => {
    let container = document.querySelector(".container")
    container.classList.add('hidden')
    screen.style.color = "white"
    bar.style.width = "0%"
    input_counter = 0

    fetch(`https://${GetParentResourceName()}/reset`, {
        method: "POST",
        headers: {'Content-Type': 'application/json'}, 
        body: JSON.stringify({success: success})
    }).then(res => {
    });
    success = "" 
    hack_active = false
}

const failHack = async () => {
    for (i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove('button-hover')
        buttons[i].classList.remove('btn-active')
        buttons[i].removeEventListener("click", buttonPress)
    }
    sfx_fail.play()
    success = "false"
    screen.style.color = "red"
    screen.textContent = "FAIL"
    await sleep(1000)
    resetHack()
}

const succeedHack = async () => {
    for (i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove('button-hover')
        buttons[i].classList.remove('btn-active')
        buttons[i].removeEventListener("click", buttonPress)
    }
    sfx_success.play()
    success = "true"
    screen.style.color = "green"
    screen.textContent = "SUCCESS"
    await sleep(1000)
    resetHack()
}

let input_counter = 0
const checkInput = (input) => {
    if (parseInt(input) != code[input_counter]) {
        failHack()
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
    bar.style.width = "100%"
    for (let i = seconds; i > 0; i--) {
        if (hack_active === false) { break }
        let num = (i / seconds) * 100
        bar.style.width = num.toString() + "%"
        await sleep(1000)
    }
    bar.style.width = "0%"
    if (success === "true" && hack_active === true) {
        return
    }
    if (hack_active === true) { failHack() }
}

const startHack = async (digits, time) => {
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
    for (i = 0; i < buttons.length; i++) {
        buttons[i].classList.add('button-hover')
        buttons[i].classList.add('btn-active')
        buttons[i].addEventListener("click", buttonPress)
    }
    hack_active = true
    startTimer(time)
}

window.addEventListener('message', (event) => {
    let data = event.data
    if (data.type === 'vhack-start') {
        startHack(parseInt(data.digits), parseInt(data.time))
    }
    if (data.type === 'vhack-reset') {
        resetHack()
    }
});


document.addEventListener("keydown", function(ev) {
    let key_pressed = ev.key;
    let valid_keys = ['Escape'];
    if (hack_active && valid_keys.includes(key_pressed)) {
        switch (key_pressed) {
            case 'Escape':
                failHack()
                break;
        }
    }
});