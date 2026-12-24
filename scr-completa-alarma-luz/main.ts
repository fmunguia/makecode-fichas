basic.forever(function () {
    if (input.lightLevel() > 200) {
        music.playTone(262, music.beat(BeatFraction.Whole))
    }
})
