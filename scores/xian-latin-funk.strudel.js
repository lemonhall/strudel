setcps(0.86)

const bass = note("<c2 eb2 f2 g2 bb1 g2 f2 eb2>")
  .s("sawtooth")
  .lpf(900)
  .gain(.33)
  .color("#67d693")

stack(
  s("bd ~ [bd ~] bd").gain(.82).color("#f2d66b"),
  s("~ cp ~ [cp ~]").gain(.58).room(.35).color("#e56f5a"),
  s("[hh ~ hh hh]*2").gain("<.14 .07 .18 .1>*2").color("#9fd3ff"),
  s("~ sd ~ ~").gain(.28).delay(.125).color("#f7a0d8"),
  bass,
  n("<0 3 5 7 10 7 5 3>*2")
    .scale("C4 minor")
    .s("gm_electric_piano_1")
    .gain(.24)
    .room(.5)
    .color("#ffd166")
)._punchcard({ labels: 1, vertical: 0, cycles: 2, height: 170, width: 1100 })
