export const grooveTitle = 'Lemon Uncle Groove';

export const lemonUncleGroove = `setcps(0.82)

const bass = note("<c2 c2 eb2 f2 g2 f2 eb2 c2>")
  .s("sawtooth")
  .lpf(sine.range(350, 1200).slow(8))
  .gain(.34)
  .color("#63d297")

stack(
  s("bd [~ bd] bd ~").gain(.95).color("#f2d66b"),
  s("~ sd ~ [sd ~]").gain(.68).room(.25).color("#e56f5a"),
  s("hh*8").gain("<.22 .15 .28 .16>*2").pan(sine.range(-.25, .25).slow(4)).color("#9fd3ff"),
  bass,
  n("<0 2 3 5 7 10 7 5>*2")
    .scale("C4 minor")
    .s("gm_electric_piano_1")
    .gain(.28)
    .delay(.125)
    .room(.6)
    .color("#e9b4ff")
)._punchcard({ labels: 1, vertical: 0, cycles: 2, height: 170, width: 1100 })`;
