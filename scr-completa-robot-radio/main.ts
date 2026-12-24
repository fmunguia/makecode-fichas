radio.onReceivedNumber(function (receivedNumber) {
    if (receivedNumber == 1) {
        neZha.setMotorSpeed(neZha.MotorList.M1, 50)
        neZha.setMotorSpeed(neZha.MotorList.M2, -50)
    }
})
radio.setGroup(7)
