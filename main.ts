input.onButtonPressed(Button.A, function () {
    basic.showString("¡HOLA!")
})
input.onGesture(Gesture.Shake, function () {
    music.play(music.stringPlayable("C5 G B A F A C5 B ", 120), music.PlaybackMode.UntilDone)
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Heart)
})
music.play(music.stringPlayable("C5 B A G F E D C ", 120), music.PlaybackMode.UntilDone)
basic.forever(function () {
	
})
