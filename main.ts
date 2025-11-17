/**
 * Cislo 1 30
 * 
 * Cislo 2 85
 * 
 * Cislo 3 140
 * 
 * v y všichni 93
 */
controller.anyButton.onEvent(ControllerButtonEvent.Pressed, function () {
    if (Start == 0) {
        Start = 1
        sprites.destroy(TextSprite2)
        sprites.destroy(textSprite2)
        sprites.destroy(textSprite3)
        Start_countdown = 1
    }
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    if (Start) {
        if (Nr1 * Nr2 == _1_) {
            info.changeScoreBy(1)
        } else {
            info.changeLifeBy(-1)
            music.play(music.melodyPlayable(music.buzzer), music.PlaybackMode.InBackground)
            pause(Count__score)
        }
        Start_countdown = 1
    }
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    if (Start) {
        if (Nr1 * Nr2 == _3_) {
            info.changeScoreBy(1)
        } else {
            info.changeLifeBy(-1)
            music.play(music.melodyPlayable(music.buzzer), music.PlaybackMode.InBackground)
            pause(Count__score)
        }
        Start_countdown = 1
    }
})
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    if (Start) {
        if (Nr1 * Nr2 == _2_) {
            info.changeScoreBy(1)
        } else {
            info.changeLifeBy(-1)
            music.play(music.melodyPlayable(music.buzzer), music.PlaybackMode.InBackground)
            pause(Count__score)
        }
        Start_countdown = 1
    }
})
info.onLifeZero(function () {
    game.setGameOverScoringType(game.ScoringType.HighScore)
    game.setGameOverMessage(true, "Trénoval jsi " + convertToText(Math.round(game.runtime() / 1000 / 60)) + " minut")
    game.gameOver(true)
})
let _2_2 = 0
let _1_3 = 0
let Cislo: TextSprite = null
let _2_ = 0
let _3_ = 0
let _1_ = 0
let Nr2 = 0
let Nr1 = 0
let Start_countdown = 0
let textSprite3: TextSprite = null
let textSprite2: TextSprite = null
let TextSprite2: TextSprite = null
let Count__score = 0
let Start = 0
let StaryScore = 0
Start = 0
info.setLife(10)
info.setScore(0)
Count__score = 2000
TextSprite2 = textsprite.create("Vypočtěte příklad a zadejte")
textSprite2 = textsprite.create("jedním ze 3 směrů správný")
textSprite3 = textsprite.create("výsledek. Bez času!!!")
textSprite3.setPosition(80, 65)
TextSprite2.setPosition(80, 36)
textSprite2.setPosition(80, 50)
let Cislo1 = textsprite.create("<<", 0, 9)
Cislo1.setMaxFontHeight(15)
Cislo1.setPosition(30, 93)
let Cislo2 = textsprite.create(" ", 0, 2)
Cislo2.setIcon(assets.image`šipkaDolu`)
Cislo2.setMaxFontHeight(15)
Cislo2.setPosition(90, 93)
let Cislo3 = textsprite.create(">>", 0, 7)
Cislo3.setMaxFontHeight(15)
Cislo3.setPosition(140, 93)
let textSprite4 = textsprite.create(convertToText(Math.abs(game.runtime() / 1000)))
textSprite4.setMaxFontHeight(0)
textSprite4.setPosition(90, 6)
game.onUpdate(function () {
    if (Start_countdown) {
        sprites.destroy(Cislo)
        sprites.destroy(Cislo1)
        sprites.destroy(Cislo2)
        sprites.destroy(Cislo3)
        Nr1 = randint(2, 9)
        Nr2 = randint(2, 9)
        Cislo = textsprite.create("" + convertToText(Nr1) + " x " + convertToText(Nr2) + " =", 0, 5)
        Cislo.setMaxFontHeight(15)
        Cislo.setPosition(80, 36)
        _1_3 = randint(1, 3)
        _2_2 = randint(1, 2)
        if (_1_3 == 1) {
            _1_ = Nr1 * Nr2
            if (_2_2 == 1) {
                _2_ = Nr1 * Nr2 - randint(1, 7)
                _3_ = Nr1 * Nr2 + randint(1, 7)
            } else {
                _3_ = Nr1 * Nr2 - randint(1, 7)
                _2_ = Nr1 * Nr2 + randint(1, 7)
            }
        } else if (_1_3 == 2) {
            _2_ = Nr1 * Nr2
            if (_2_2 == 1) {
                _1_ = Nr1 * Nr2 - randint(1, 7)
                _3_ = Nr1 * Nr2 + randint(1, 7)
            } else {
                _3_ = Nr1 * Nr2 - randint(1, 7)
                _1_ = Nr1 * Nr2 + randint(1, 7)
            }
        } else if (_1_3 == 3) {
            _3_ = Nr1 * Nr2
            if (_2_2 == 1) {
                _2_ = Nr1 * Nr2 - randint(1, 7)
                _1_ = Nr1 * Nr2 + randint(1, 7)
            } else {
                _1_ = Nr1 * Nr2 - randint(1, 7)
                _2_ = Nr1 * Nr2 + randint(1, 7)
            }
        }
        Cislo1 = textsprite.create(convertToText(_1_), 0, 9)
        Cislo1.setMaxFontHeight(15)
        Cislo1.setPosition(30, 93)
        Cislo2 = textsprite.create(convertToText(_2_), 0, 2)
        Cislo2.setMaxFontHeight(15)
        Cislo2.setPosition(85, 93)
        Cislo3 = textsprite.create(convertToText(_3_), 0, 7)
        Cislo3.setMaxFontHeight(15)
        Cislo3.setPosition(140, 93)
        textSprite4.setText(convertToText(Math.round(game.runtime() / 1000)))
        Start_countdown = 0
    }
})
