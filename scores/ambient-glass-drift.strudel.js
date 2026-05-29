setcps(0.42)

const drift = note("<c4 eb4 g4 bb4>/2")
  .s("sine")
  .gain(.22)
  .delay(.35)
  .room(1.6)
  .color("#a7d8ff")

stack(
  drift,
  note("<c3 ~ g3 ~ eb3 ~ bb2 ~>")
    .s("triangle")
    .lpf(sine.range(500, 1400).slow(12))
    .gain(.18)
    .room(1.4)
    .color("#8be0b0"),
  s("~ ~ [hh ~] ~").gain(.05).room(1.2).color("#ffffff"),
  n("<0 2 3 7>/4")
    .scale("C5 minor")
    .s("gm_glockenspiel")
    .gain(.2)
    .delay(.5)
    .room(1.8)
    .color("#ffe8a3")
)._punchcard({ labels: 1, vertical: 0, cycles: 3, height: 170, width: 1100 })
