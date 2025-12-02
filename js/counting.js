export let counter_hack_active = false
let success = ""
let last_input = 0
let final_number
const counter_container = document.querySelector(".counter-container")
const counter_keypad = document.querySelector(".counter-keypad")
const start_screen = document.querySelector("#start-screen")
const bar = document.querySelector("#counter-bar")
const counter_title = document.querySelector("#counter-title")
let buttons = []
const sfx_scramble = new Audio('sfx/denied.wav')
const sfx_beep = new Audio('sfx/beep.wav')
const sfx_alert = new Audio('sfx/alert.wav')
const sfx_fail = new Audio('sfx/fail.wav')
const sfx_success = new Audio('sfx/success.wav')


const sleep = (milliseconds) => {
    return new Promise(resolve => setTimeout(resolve, milliseconds))
}

export const resetCounterHack = async () => {
    buttons.forEach(element => {
        element.classList.remove('btn-active', 'button-hover', 'btn-highlight')
        element.removeEventListener("click", buttonPress)
    });
    last_input = 0
    await sleep(2000)
    counter_title.style.color = "white"
    buttons.forEach(element => {
        element.remove()
    });
    buttons = []
    success = ""
    counter_container.classList.add('hidden')
    start_screen.classList.remove("hidden")
}

export const failCounterHack = async () => {
    bar.style["transition"] = "width 0s linear"
    bar.style.width = "0"
    counter_title.style.color = "red"
    counter_title.textContent = "FAILED"
    success = "false"
    console.log("fail")
    counter_hack_active = false
    sfx_fail.play()
    resetCounterHack()
}

const succeedCounterHack = async () => {
    bar.style["transition"] = "width 0s linear"
    bar.style.width = "0"
    counter_title.style.color = "green"
    counter_title.textContent = "SUCCESS"
    success = "true"
    console.log("success")
    counter_hack_active = false
    sfx_success.play()
    resetCounterHack()
}

function buttonPress() {
    console.log("target = ", last_input + 1)
    let input = parseInt(this.textContent)
    console.log("pressed", input)
    if (input !== last_input + 1) {
        Scramble()
        return
    }
    if (input === final_number) {
        succeedCounterHack()
    } else {
        sfx_beep.play()
        this.classList.remove('btn-active', 'btn-highlight', 'button-hover')
        this.removeEventListener("click", buttonPress)
        last_input++
    }
}

const startTimer = async (seconds) => {
    bar.style["transition"] = "width " + seconds + "s linear"
    await sleep(5)
    bar.style.width = "0%"
    let scramble_counter = 0
    for (let i = seconds; i > 0; i--) {
        if (counter_hack_active === false) { break }
        scramble_counter++
        if (scramble_counter === 5) {
            Scramble()
            scramble_counter = 0
        }
        await sleep(1000)
    }
    if (success === "true" && counter_hack_active === true) {
        return
    }
    if (counter_hack_active === true) { failCounterHack() }
}

export const startCounterHack = async (digits, seconds) => {
    counter_container.classList.remove('hidden')
    counter_title.textContent = "SEQUENCE OVERRIDE"
    bar.style.width = "100%"
    sfx_alert.play()
    final_number = digits
    let used_numbers = []
    for (let i = 0; i < digits; i++) {
        let new_number = Math.floor(Math.random() * digits) + 1
        while (used_numbers.includes(new_number)) {
            new_number = Math.floor(Math.random() * digits) + 1
        }
        used_numbers.push(new_number)
        console.log("newbutton ", new_number)
        let new_button = document.createElement('div')
        new_button.classList.add('button', 'counter-btn')
        new_button.innerText = new_number
        buttons[i] = counter_keypad.appendChild(new_button)
    }
    await sleep(1000)
    buttons.forEach(element => {
        element.classList.add('btn-active', 'button-hover', 'btn-highlight')
        element.addEventListener("click", buttonPress)
    });
    counter_hack_active = true
    startTimer(seconds)
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      // Generating a random index within the remaining unshuffled portion of the array
      const j = Math.floor(Math.random() * (i + 1));
      
      // Swapping elements at index i and j
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

const Scramble = () => {
    sfx_scramble.play()
    buttons.forEach(element => {
        element.remove()
    });
    shuffleArray(buttons)
    buttons.forEach(element => {
        counter_keypad.appendChild(element)
    });
}