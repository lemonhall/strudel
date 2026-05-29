setcps(0.92)

const bass = note("<c2 c2 c2 eb2>*2")
  .s("sawtooth")
  .lpf(sine.range(420, 1600).slow(8))
  .gain(.34)
  .color("#42d392")

stack(
  s("bd*4").gain(.95).color("#f7d75a"),
  s("~ cp ~ cp").gain(.5).room(.35).color("#ff6b6b"),
  s("hh*16").gain("<.12 .18 .1 .24>*4").pan(sine.range(-.18, .18).slow(3)).color("#9fd3ff"),
  s("~ ~ oh ~").gain(.18).room(.4).color("#f6a6ff"),
  bass,
  n("<0 3 7 10>*4")
    .scale("C4 minor")
    .s("square")
    .gain(.14)
    .delay(.125)
    .color("#c3ff68")
)._punchcard({ labels: 1, vertical: 0, cycles: 2, height: 170, width: 1100 })
