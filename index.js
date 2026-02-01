let red = document.querySelector('.red')
let yellow = document.querySelector('.yellow')
let green = document.querySelector('.green')
let btn = document.querySelector('.result')

setInterval(sec, 1000)
function sec() {
    btn.textContent = new Date().getSeconds()
    if (btn.textContent <= 20) {
        red.style.backgroundColor = 'red'
        yellow.style.backgroundColor = ''
        green.style.backgroundColor = ''

    }
    else if (btn.textContent > 20 && btn.textContent <= 40) {
        red.style.backgroundColor = ''
        yellow.style.backgroundColor = 'yellow'
        green.style.backgroundColor = ''
    }
    else {
        red.style.backgroundColor = ''
        yellow.style.backgroundColor = ''
        green.style.backgroundColor = 'green'
    }
}



