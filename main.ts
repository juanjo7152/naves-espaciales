input.onButtonPressed(Button.A, function () {
    jugador.change(LedSpriteProperty.X, -1)
})
input.onButtonPressed(Button.AB, function () {
    disparo = game.createSprite(jugador.get(LedSpriteProperty.X), jugador.get(LedSpriteProperty.Y))
    disparo.set(LedSpriteProperty.Brightness, 100)
    for (let index = 0; index < 4; index++) {
        disparo.change(LedSpriteProperty.Y, -1)
        basic.pause(100)
        if (disparo.isTouching(enemigo)) {
            game.addScore(1)
        }
        if (disparo.get(LedSpriteProperty.Y) <= 0) {
            disparo.delete()
        }
    }
})
input.onButtonPressed(Button.B, function () {
    jugador.change(LedSpriteProperty.X, 1)
})
let FuegoEnemigo: game.LedSprite = null
let disparo: game.LedSprite = null
let enemigo: game.LedSprite = null
let jugador: game.LedSprite = null
game.setLife(4)
game.setScore(0)
jugador = game.createSprite(2, 4)
enemigo = game.createSprite(0, 0)
basic.forever(function () {
    enemigo.move(1)
    basic.pause(200)
    enemigo.ifOnEdgeBounce()
    FuegoEnemigo = game.createSprite(enemigo.get(LedSpriteProperty.X), enemigo.get(LedSpriteProperty.Y))
    FuegoEnemigo.set(LedSpriteProperty.Brightness, 100)
    for (let index = 0; index < 4; index++) {
        FuegoEnemigo.change(LedSpriteProperty.Y, 1)
        basic.pause(100)
        if (FuegoEnemigo.isTouching(jugador)) {
            game.removeLife(1)
        }
        if (enemigo.get(LedSpriteProperty.Y) >= 4) {
            FuegoEnemigo.delete()
        }
    }
})
