/*
@title SNOW ANGEL
@by fraisc
*/

// ░██████╗███╗░░██╗░█████╗░░██╗░░░░░░░██╗  ░█████╗░███╗░░██╗░██████╗░███████╗██╗░░░░░
// ██╔════╝████╗░██║██╔══██╗░██║░░██╗░░██║  ██╔══██╗████╗░██║██╔════╝░██╔════╝██║░░░░░
// ╚█████╗░██╔██╗██║██║░░██║░╚██╗████╗██╔╝  ███████║██╔██╗██║██║░░██╗░█████╗░░██║░░░░░
// ░╚═══██╗██║╚████║██║░░██║░░████╔═████║░  ██╔══██║██║╚████║██║░░╚██╗██╔══╝░░██║░░░░░
// ██████╔╝██║░╚███║╚█████╔╝░░╚██╔╝░╚██╔╝░  ██║░░██║██║░╚███║╚██████╔╝███████╗███████╗
// ╚═════╝░╚═╝░░╚══╝░╚════╝░░░░╚═╝░░░╚═╝░░  ╚═╝░░╚═╝╚═╝░░╚══╝░╚═════╝░╚══════╝╚══════╝

setCpm(152/4)

// Color chart
// -----------------------------------------------------------------------
const color_drum = "white"
const color_foley = "white"
const color_chords = "white"
const color_bass = "white"
const color_melody = "white"

const bass_gain = 0.8

// Synth Chords
// -----------------------------------------------------------------------

const chords_bridge = `<[[D4, E4, A4] [C#4, F#4, A4] [E4, G#4, B4]]/6>`
const chords_bridge2 = `<[[D4, B4, A4] [C#4, G#4, A4] [E4, G#4, B4] [D4, D5, E4, A4]]/8>`
const chords_verse1 = `<[[D4, E4, A4] 
                        [[C#4, F#4, G#4, A4]@2 [C#4, E4, A4] [C#4, F#4, G#4, A4]] 
                        [[E4, G#4, B4]@6 [E4, F#4, A4]@2]
                        [[D4, E4, F#4]@6 [A3, D4, E4]@2]]/8>`
const chords_verse2 = `<[[[A3, D4, F#4] [A3, D4, E4]]
                        [[C#4, G#4, A4]@2 [C#4, E4, A4] [C#4, F#4, G#4, A4]] 
                        [[E4, G#4, B4]@6 [E4, F#4, A4]@2]
                        [[D4, E4, F#4]@6 [A3, D4, E4]@2]]/8>`
const chords_verse3 = `<[[A3, D4, E4]
                        [[C#4, F#4, A4]@2 [C#4, E4, A4] [C#4, F#4, A4]] 
                        [[E4, G#4, B4]@6 [E4, F#4, A4]@2]
                        [[D4, E4, F#4]@5.5 [A3, D4, E4]@2.5]]/8>`
const chords_pr1 = "[D2, D3, A3, F#3]"
const chords_pr2 = "[D3, A3, F#3, D4, A4]"
const subbass_br = `<[[D1, D2] [F#1, F#2] [E1, E2]]/6>`

const ch_verse1 = `<[[x -@4 [- x]!2 -] [x@2 -@2 [- x] - [- x] -] [[x@3 -] x -@3 [- [x@3 -]]!2 -] [[x -] - [- x]!3 [- [x -]] [[x -]!2]!2]]/8>`
const ch_verse2 = `<[[- x -@3 [- x]!2 -] [x@2 -@2 [- x] - [- x] -] [[x@3 -] x -@3 [- [x@3 -]]!2 -] [[x -] - [- x]!3 [-] [[x@3 -]*3]@2]]/8>`
const ch_verse3 = `<[[- [- x] -@3 [- x]!2 -] [x@2 -@2 [- x] - [- x] -] [[x@3 -] x -@3 [- [x@3 -]]!2 -] [[x -] - [- x]!2 -@4]]/8>`
const ch_verse4 = `<[[- x -@3 [- x]!2 -] [x@2 -@2 [- x] - [- x] -] [[x@3 -] x -@3 [- [x@3 -]]!2 -] [[x -] - [- x]!3 [- [x -]] [[x -]!2]!2]]/8>`
const ch_chorus = `<[[[x@3 -] [- x] [- x] - [- x]!3 -] [x!2 [- x]!3 - [- x] -] [[x@3 -] x -@3 [- [x@3 -]]!3] [[- [x@3 -]]!6 [[x@3 -]*3]@2]]/8>`
const ch_bridge = `<x@2>`
const ch_pr1 = "<x@2 -@2>"
const ch_pr2 = "<-@2 [x@7 -]@2>"
const ch_pr3 = "<-@2 [-@7 [[x@3 -]!3 -!2]]@2>"
const ch_piano = `<x - ->/6`

let synthchords = (chord, pattern) => note(chord).struct(pattern)
  .sound("supersaw").lpf(2000).gain(.4).color(color_chords)

let chordsintro = note("<[-]@7 [[-@1.5 D3@1.75 [[D3 -]*3]@0.75], [-@1.5 D4@1.75 [[D4 -]*3]@0.75], [-@1.5 D2@1.75 [[D2 -]*3]@0.75]]>")
.sound("supersaw").decay(1.25).sustain(0).lpf(3000).gain(.6).color(color_chords)

// Synth Melody
// -----------------------------------------------------------------------

let synthmelo1 = note(`<
[- A5 - G#5 - C#5 - A5] [- G#5 - E5 - C#6 - G#5]
[- A5 - G#5 - C#5 - A5] [- G#5 - E5 - C#6 - G#5]
[- A5 - G#5 - C#5 - B5] [- A5 - G#5 - E5 - C#6]
[- F#5 - E5 - C#5 - A5] [- G#5 - E5 - C#5 - -]
>`).sound("supersaw").hpf(150).gain(.7).decay(.25).sustain(0).color(color_melody)

let synthmelo3 = note(`<
[- A5 - G#5 - C#5 - A5] [- G#5 - E5 - C#6 - G#5]
[- A5 - G#5 - C#5 - A5] [- - - E5 - C#6 - G#5]
[- A5 - G#5 - C#5 - B5] [- - - G#5 - E5 - C#6]
[- F#5 - E5 - C#5 - A5] [- G#5 - E5 - C#6 - -]
>`).sound("supersaw").hpf(150).gain(.7).decay(.2).sustain(0).color(color_melody)

let synthmelo2 = note(`<
[- F#4 A4 F#4 A4 B4@2 [C#5@0.75 -@0.25]] [- F#4 A4 F#4 A4 E5@2 C#5] [C#5] [-] 
[B4 G#4 [E4@0.1 F#4@0.9] [E4@0.65 C#4@0.35]] [E4 [- [- E4]] [G#4 A4] [B4 A4]] [[A4 F#4] F#4@3] [-]
>`)
.sound("gm_synth_strings_1:2").gain(1.2).coarse(3).decay(1.2).color(color_melody)

let synthmelo4 = note(`<
[- F#4 A4 F#4 A4 B4@2 [C#5@0.75 -@0.25]] [- F#4 A4 F#4 A4 E5@2 C#5]>`)
.sound("gm_synth_strings_1:2").gain(1.2).coarse(3).decay(1.2).color(color_melody)
  
let synthsquare1 = note(`
<[-]@2 [A4 G#4 E4 C#4]*4 [[A4 G#4 E4 C#4]!2 [E4 F#4 G#4 A4 B4 C#5 E5 F#5 G#5] [G#5 A5]] [-]@2
[B4 C#5 E5 F#5]*4 [[B4 C#5 E5 F#5]!2 [E4 F#4 G#4 A4 B4 C#5 E5 F#5 G#5] [G#5 A5]]
>`)
  .sound("square").decay(.075).chorus(3).gain(.6).color(color_melody)

let synthsquare2 = note(`
<[-]@2 [A4 G#4 E4 C#4]*4 [[A4 G#4 E4 C#4]!2 [E4 F#4 G#4 A4 B4 C#5 E5 F#5 G#5] [G#5 A5]]>
`)
  .sound("square").decay(.075).chorus(3).gain(.6).color(color_melody)

let synthsquare3 = note(`
<[-] [B4 C#5 E5 F#5]*4 [B4 C#5 E5 G#5]*4 [[B4 C#5 E5 G#5]!2 [E4 F#4 G#4 A4 B4 C#5 E5 F#5 G#5] [G#5 A5]]
[-]@2 [A4 G#4 E4 C#4]*4 [[A4 G#4 E4 C#4]!2 [E4 F#4 G#4 A4 B4 C#5 E5 F#5 G#5] [G#5 A5]]
>`)
  .sound("square").decay(.075).chorus(3).gain(.6).color(color_melody)


// Synth Bassline
// -----------------------------------------------------------------------

let bassline1_slide = "<[-]@3 [- - F#3@0.5:0 E3@0.75:-2 -@0.75] [-]@4>".as("note:penv")
.sound("supersaw").decay(1).sustain(1).hpf(150).color(color_bass)

let bassline1 = note(`<
[D2 [- D2] [- [D3 -]] D2 [D2 F#4] [- D3] [- D2] -@0.5 F#1@1.5
[F#1 F#3] [F#1 -] [F#1 -] [- F#4] [F#2 F#1] -@2
[E2 -] [E2 F#3] E2 -@0.5 E2 C#4@0.5 [[A3 -] [E3 -]] [- E2] [F#2 A2]
D2 [D2 F#3] [D3 D2] -@0.5 D2 - - -@1.5]/8
>`).sound("supersaw").decay(1).sustain(0).hpf(200).gain(bass_gain).color(color_bass)

let bassline2 = note(`<
[- [D2 D3] [- D2] [- [D3 -]] [D2] [- D2] [- D2] -@0.5 F#1@1.5
[F#1 F#3] [F#1 -] [F#1 -] [- F#4] [F#2 F#1] -@2
[E2 -] [E2 F#3] E2 -@0.5 E2 C#4@0.5 [[A3 -] [E3 -]] [- E2] [F#2 A2]
D2 [D2 F#3] [D3 D2] -@0.5 - - - -@1.5]/8
>`).sound("supersaw").decay(1).sustain(0).hpf(200).gain(bass_gain).color(color_bass)

let bass_end_verse = note("<[-@7 [-@1.5 C#3@0.5 -@0.5 C#3@1.5]]/8>")
                  .sound("supersaw").decay(1).sustain(0).lpf(3000).hpf(100).gain(bass_gain).color(color_bass)
let bass_end_pang = note("<[-]@6 [-@3 [- D2]] [-@0.5 D2 -@0.5 [[D2@3 -]*3]@2]>")
                  .sound("supersaw").decay(.5).sustain(0).hpf(200).gain(bass_gain).color(color_bass)
let bass_end_pr = note("<[-]@7 [[- D2]!4]>")
                  .sound("supersaw").decay(.5).sustain(0).hpf(200).gain(bass_gain).color(color_bass)
let bass_start_pr = note("<D1@2 [-]@3>")
                  .sound("supersaw").decay(1).sustain(0).hpf(500).gain(2).lpf(400).color(color_bass)

let subbass1 = note(`<
[D2 [- D2] - D2 [D2 -] [- D2] [- D2] -@0.5 F#2@1.5
[F#2 -] [F#2 -] [F#2 -] [- F#4] [F#2 F#1] -@2
[E2 -] [E2 F#3] E2 -@0.5 E2 C#4@0.5 [[A3 -] [E3 -]] [- E2] [F#2 A2]
D2 [D2 F#3] [D3 D2] -@0.5 D2 - - -@1.5]/8
>`).sound("supersaw").decay(1).lpf(150).gain(1).transpose(-12).color(color_bass)
  

// Foley
// -----------------------------------------------------------------------
const fx_signal = note("F#6*2").sound("gm_synth_strings_1:2").decay(.3).sustain(0).delay(.1).gain(2).color(color_foley)


// Drum Section
// -----------------------------------------------------------------------

let cp_func = cp => cp.note("A#1").hpf(800).gain(.6).bank("r8").label("cp").color(color_drum)
let drum_func = drum => drum.bank("rolandtr909").color(color_drum)
let hh_func = hh => drum_func.label("hh")

const bd_intro = sound("<- bd*16>/4").note("D2").bank("rolandtr707").hpf(150).gain(.6).label("bd").color(color_drum)

const cp_intro = cp_func(sound("<-@15 [- [cp!3 -]]>*2"))
const cp1 = cp_func(sound("<[[- cp]*2]!3 [- cp - [cp [- cp]]] [- [cp [cp cp]] - cp] [[- cp]*2]!2 [-]>"))
const cp2 = cp_func(sound("<[[- cp]*2]!3 [- cp - [cp [- cp]]] [- [cp [- cp]] - cp] [[- cp]*2]!2 [- cp [cp*3]@2]>"))
const cp3 = cp_func(sound("<[[- cp]*2]!3 [- cp - [cp [- cp]]] [[- cp]*2]!3 [-]>"))
const cp4 = cp_func(sound("<[[- cp]*2]!3 [- cp - [cp [- cp]]] [- [- [cp cp]] - cp] [[- cp]*2]!2 [[- cp] -]>"))
const cp5 = cp_func(sound("<[[- cp]*2]!3 [- cp - [cp [- cp]]] [[- cp] [cp [- cp]] - cp] [[- cp]*2]!2 [- cp [cp*3]@2]>"))
const cp6 = cp_func(sound("<[[- cp]*2]!3 [- cp - [cp [- cp]]] [- [- [cp cp]] - cp] [[- cp] -] [[- cp]*2] [[- cp] -]>"))

const drum1 = drum_func(sound(`<[bd*4, [- [hh -]]*4]!3 [[bd!3 -], [- [hh -]]*4] [[[bd bd] bd!3], [- [hh -]]*4] [bd*4, [- [hh -]]*4]!2 [bd -@3]>`))
const drum2 = drum_func(sound(`<[bd*4, [- [hh -]]*4]!3 [[bd!3 -], [- [hh -]]*4] [[[bd bd] bd!3], [- [hh -]]*4] [bd*4, [- [hh -]]*4]!2 [bd - [bd*3]@2] >`))
const drum3 = drum_func(sound(`<[bd*4, [- [hh -]]*4]!3 [[bd!3 -], [- [hh -]]*4] [[[bd bd] bd!3], [- [hh -]]*4] [bd!2 -@2, [- [hh -]]!2 [-]!2] [- bd!3, [-] [- [hh -]]!3][bd!3 -]>`))
const drum4 = drum_func(sound(`<[bd*4, [- [hh -]]*4]!3 [[bd!3 -], [- [hh -]]*4] [[[bd bd] bd!3], [- [hh -]]*4] [bd*4, [- [hh -]]*4]!2 [bd!3 -]>`))

const hihat = drum_func(sound("[-@3 [hh hh]]*2"))
const hihat2 = drum_func(sound("<[[-@3 [hh hh]]*2]!6 [- [-@3 [hh hh]]] [[-@3 [hh hh]]*2]!2>"))
const hihat3 = drum_func(sound("<[[-@3 [hh hh]]*2]!3 [- [-@3 [hh hh]]] [[-@3 [hh hh]]*2]!2 [- [-@3 [hh hh]]] [[-@3 [hh hh]] -]>"))

// Stacks
// -----------------------------------------------------------------------
$:arrange(
  // Intro
  [8, stack(stack(bassline1, synthmelo1, bassline1_slide, bd_intro).lpf(1500).gain(.7), cp_intro, chordsintro)],
  // Verse 1
  [8, stack(bassline1, bassline1_slide, bass_end_verse, drum1, cp1, synthchords(chords_verse1, ch_verse1))],
  [8, stack(bassline2, bassline1_slide, bass_end_pang, drum2, cp2, hihat2, synthchords(chords_verse2, ch_verse2))],
  // Pre Chorus 1
  [8, stack(bassline1, bassline1_slide, drum1, cp3, synthmelo3, bass_end_pr, synthchords(chords_verse3, ch_verse3))],
  [4, stack(fx_signal, synthmelo2.lpf(500).add("<1@2 -@2>"), note("D2").sound("supersaw").decay(.5).slow(4),
            synthchords(chords_pr1, ch_pr1).gain(.3).lpf(sine.range(100,500)).lpq(2.5).lprate(.1).lpattack(2).room(2),
            synthchords(chords_pr2, ch_pr2).gain(sine.range(.1,.5)).lpf(sine.range(300,1500).slow(2)).lpq(4).lprate(.1).lpattack(2).room(2),
            synthchords(chords_pr2, ch_pr3).gain(.7).pan("1 0".fast(8)).hpf(800))],
  // Chorus 1
  [8, stack(bassline1, bassline1_slide, bass_end_verse, synthmelo2, synthsquare1, hihat, drum1, cp4, synthchords(chords_verse1, ch_verse1))],
  [8, stack(bassline1, bassline1_slide, bass_end_pang, drum2, cp2, synthchords(chords_verse3, ch_chorus))],
  // Verse 2
  [8, stack(bassline1, bassline1_slide, bass_end_pr, synthmelo3, drum2, cp5, hihat3, synthchords(chords_verse3, ch_verse3))],
  [2, stack(synthchords(chords_bridge2, ch_bridge).sound("supersaw").gain(.15).attack(.5).transpose(12))],
  // Bridge
  [8, stack(synthchords(chords_bridge, ch_piano).sound("piano").gain(.5).transpose(-12).attack(.1).lpf(300).sustain(.5).room(0),
            synthchords(chords_bridge2, ch_bridge).sound("supersaw").gain(.15).attack(.5),
            synthchords(subbass_br, ch_bridge).sound("supersaw").gain(.25).attack(0).lpf(200),
            cp_intro, synthmelo4.lpf(500).add("<1@2 -@6>"), synthmelo4.lpf(1000).hpf(200).add("<-@4 1@2 -@2>"))],
  // Chorus 2
  [8, stack(bassline1, bassline1_slide, bass_end_verse, synthmelo2, synthsquare2, hihat2, drum3, cp6, synthchords(chords_verse1, ch_verse1))],
  [8, stack(bassline1, bassline1_slide, bass_end_verse, synthmelo2, synthsquare2, hihat2, drum3, cp6, synthchords(chords_verse2, ch_verse1))],
  [8, stack(bassline1, bassline1_slide, bass_end_verse, drum4, hihat, cp4, synthsquare3, synthmelo2.add("<-@4 1@4>"), synthchords(chords_verse2, ch_verse4))],
  [2, stack()]
)
  .pianoroll({labels:1})
  // ._scope({pos:.5, width:1400, height:250})
  // .pianoroll({vertical:1})
