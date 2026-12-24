let mano = 0
input.onGesture(Gesture.Shake, function () {
    mano = randint(0, 2)
    if (mano == 0) {
        basic.showIcon(IconNames.SmallSquare)
    }
})
