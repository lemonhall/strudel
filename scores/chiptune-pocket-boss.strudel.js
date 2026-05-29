setcps(1.05)

const bass = note("<c2 c2 g1 c2 eb2 c2 g1 bb1>*2")
  .s("square")
  .gain(.24)
  .lpf(1100)
  .color("#77dd77")

stack(
  s("bd ~ sd ~").fast(2).gain(.72).color("#f7d75a"),
  s("hh*8").gain("<.12 .08 .15 .08>*2").color("#9fd3ff"),
  bass,
  n("<0 3 7 12 10 7 3 0>*3")
    .scale("C5 minor")
    .s("square")
    .gain(.18)
    .delay(.0625)
    .color("#ff8fab"),
  n("<12 10 7 3>/2")
    .scale("C5 minor")
    .s("triangle")
    .gain(.14)
    .room(.25)
    .color("#c3ff68")
)._punchcard({ labels: 1, vertical: 0, cycles: 2, height: 170, width: 1100 })
