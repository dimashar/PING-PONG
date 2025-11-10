const WIDTH = 550
const HEIGHT = 400
let draw = SVG("game").size(550, 400)
let bg = draw.rect(550, 400).fill("yellow")
let line = draw.line(WIDTH / 2, 0, WIDTH / 2, HEIGHT).stroke({
    color: "black",
    width: 2,
    dasharray: "10"
})
let ball = draw.circle().radius(20).cx(WIDTH / 2).cy(HEIGHT / 2).fill("red").stroke({
    width: 1,
    color: "black"
})
let racket1 = draw.rect(15, 80).fill("orange").stroke({
    width: 1,
    color: "black"
}).move(15, HEIGHT / 2 - 40)
let racket2 = draw.rect(15, 80).fill("blue").stroke({
    width: 1,
    color: "black"
}).move(WIDTH - 30, HEIGHT / 2 - 40)
let stepX = 1
let stepY = 1
let stepRight = 0
let stepLeft = 0

function moveBall() {
    let x = ball.cx()
    let y = ball.cy()
    x += stepX
    y += stepY
    ball.cx(x)
    ball.cy(y)
    let radius = ball.cx() - ball.x()
    if (y + radius > HEIGHT || y - radius < 0) {
        stepY = -stepY
    }
    if (x + radius > WIDTH || x - radius < 0) {
        stepX = -stepX
        // ball.cx(WIDTH/2)
        // ball.cy(HEIGHT/2)
    }
    if (racket1.y() + racket1.height() > ball.y() && ball.cy() + radius > racket1.y() && ball.x() < racket1.x() + racket1.width()) {
        stepX = -stepX
        ball.x(racket1.x() + racket1.width() + 5)


    }
    // if(racket1.y())



}
setInterval(moveBall, 10)

document.onkeydown = function () {
    console.log(event)
    if (event.keyCode == 87) {
        stepLeft = -5
        if (racket1.y() < 0) {
            stepLeft = 0
        }
        racket1.dy(stepLeft)
    }
    if (event.keyCode == 83) {
        stepLeft = 5
        if (racket1.y() + racket1.height() > HEIGHT) {
            stepLeft = 0
        }
        racket1.dy(stepLeft)
    }
    console.log(stepLeft)


}
document.addEventListener("keydown", function () {
    if (event.keyCode == 80) {
        stepRight = -5
        if (racket2.y() < 0) {
            stepRight = 0
        }
        racket2.dy(stepRight)
    }
    if (event.keyCode == 76) {
        stepRight = 5
        if (racket2.y() + racket2.height() > HEIGHT) {
            stepRight = 0
        }

        racket2.dy(stepRight)
    }

})