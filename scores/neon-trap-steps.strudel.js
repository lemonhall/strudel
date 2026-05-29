setcps(0.74)

const sub = note("<c2 ~ c2 g1 c2 ~ eb2 g1>")
  .s("sawtooth")
  .lpf(260)
  .gain(.42)
  .color("#60dda0")

stack(
  s("bd [~ bd] ~ bd").gain(.95).color("#f7d75a"),
  s("~ ~ sd ~").gain(.72).room(.25).color("#ff5f6d"),
  s("[hh hh]*8").gain("<.12 .08 .2 .1>*4").color("#9fd3ff"),
  s("~ [hh*4] ~ [hh*8]").gain(.09).speed("<1 1.5 2 1>").color("#d8a5ff"),
  sub,
  n("<0 7 10 12 10 7>*2")
    .scale("C4 minor")
    .s("square")
    .gain(.16)
    .delay(.0625)
    .color("#f4a261")
)._punchcard({ labels: 1, vertical: 0, cycles: 2, height: 170, width: 1100 })
