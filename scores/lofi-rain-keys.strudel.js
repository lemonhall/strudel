setcps(0.68)

const keys = note("<f3 ab3 c4 eb4>*2")
  .s("gm_electric_piano_1")
  .gain(.3)
  .delay(.2)
  .room(.85)
  .color("#e8c77a")

stack(
  s("bd ~ [~ bd] ~").gain(.72).color("#d8b35d"),
  s("~ sd ~ [~ sd]").gain(.42).room(.55).color("#d46f62"),
  s("hh*8").gain("<.08 .05 .12 .05>*2").color("#9fb7c9"),
  note("<f2 ~ ab2 c3>").s("triangle").lpf(700).gain(.24).color("#78d69f"),
  keys
)._punchcard({ labels: 1, vertical: 0, cycles: 2, height: 170, width: 1100 })
