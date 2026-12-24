input.onButtonPressed(Button.A, function () {
    for (let index = 0; index < 4; index++) {
        neZha.setMotorSpeed(neZha.MotorList.M1, 50)
        neZha.setMotorSpeed(neZha.MotorList.M2, -50)
        basic.pause(1000)
    }
    neZha.stopAllMotor()
})
