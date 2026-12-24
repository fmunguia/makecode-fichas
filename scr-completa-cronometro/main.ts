let segundos = 0
input.onButtonPressed(Button.A, function () {
    segundos = 0
    for (let index = 0; index < 10; index++) {
        basic.pause(1000)
        segundos += 1
    }
})
