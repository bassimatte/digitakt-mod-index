export const families = {
  modwerk:'Modwerk', digikit:'digikit', xslice:'digikit','digi2core-2-6-1':'Digi2Core',
  'digimod-0-2-0':'digimod','digimod-advanced-stretching':'digimod',
  'all-in-one-v0-3-0-beta-r2':'All-in-One','all-in-one-development-checkpoint':'All-in-One',
  'mezclando-v1-0-0':'Mezclando','mezclando-extended':'Mezclando'
};
export const categories = [
  {id:'ambient',name:'Ambient & granular',icon:'≈',description:'Granular playback, stretches, textures and evolving sounds',pattern:'granular|grains|clouds|drone|freeze|reverb|pitch spread|loop crossfade|time.stretch'},
  {id:'synth',name:'Synthesis & machines',icon:'∿',description:'New synth engines, physical models and drum machines',pattern:'synth|oscillator|karplus|plaits|wavefolder|FM percussion|bass synth|drum machine|wavetable'},
  {id:'sample',name:'Sampling & looping',icon:'▰',description:'Waveform editing, slicing, loops and new sampling tools',pattern:'sample|slic|loop|waveform|recording|stretch'},
  {id:'sequence',name:'Sequencing & modulation',icon:'⠿',description:'New playheads, patterns, LFOs and generative rhythms',pattern:'sequenc|euclidean|arpegg|playhead|trig|LFO|note order|note accumulator'},
  {id:'perform',name:'Live performance',icon:'↗',description:'Macros, mutes, transitions and on-stage controls',pattern:'performance|perform kit|macro.mode|mute|transition|pattern switch|solo|crossfader|DJ FX'},
  {id:'fx',name:'Effects & routing',icon:'⌁',description:'Insert/send effects, filters, distortion and mixing',pattern:'effect|compress|filter|phaser|chorus|flanger|reverb|distortion|delay|routing|saturation|frequency shift|FX'},
  {id:'workflow',name:'Workflow & utility',icon:'⊞',description:'Editing shortcuts, visual feedback and project tools',pattern:'shortcut|clipboard|manager|naming|track name|boot|splash|LED|USB|system load|diagnostic|utility|utilities|project slot'},
  {id:'platform',name:'Builders & research',icon:'⌘',description:'Firmware tools, runtimes, emulators and SDKs',pattern:'builder|runtime|SDK|emulator|framework|research|compiler|patcher|repacking'}
];
// Narrow planner tags deliberately curated per record. These indicate documented capability, not a proof of installation or compatibility.
export const features = [
  {id:'granular',name:'Granular playback',entries:'diginular-digigrain project-digigrain cloudy-granular-engine modwerk-loop'},
  {id:'crossfade',name:'Sample loop crossfade',entries:'sample-snap-and-crossfade'},
  {id:'polyphony',name:'Audio polyphony',entries:'polyphony-0-2-0 digimod-0-2-0 digi1-mods dt-og digi-cmi'},
  {id:'plaits',name:'Plaits / macro synth',entries:'space-17-1 digimod-0-2-0 all-in-one-v0-3-0-beta-r2 all-in-one-development-checkpoint plaits-0-2 digi2macroosc-0-4-0 digi1-mods'},
  {id:'stretch',name:'Independent time stretch',entries:'digimod-advanced-stretching dt2-capicola-retained-source modwerk-loop'},
  {id:'slice',name:'Slice editing',entries:'sample-editing-pack digislicer-v2-5'},
  {id:'zoom',name:'Waveform zoom',entries:'sample-editing-pack digimod-0-2-0 all-in-one-v0-3-0-beta-r2 d-j-vu-oneshot-zoom-v0-2-0-beta one-shot-zoom-0-1 all-in-one-development-checkpoint shot'},
  {id:'random-lfo',name:'Repeatable random LFO',entries:'digimod-0-2-0 all-in-one-v0-3-0-beta-r2 d-j-vu-oneshot-zoom-v0-2-0-beta musical-wave-d-j-vu-0-1'},
  {id:'playhead',name:'Alternative playhead / sequencer',entries:'advanced-sequencer-0-2-6 digi2digiseq-0-5 digiseq-digisnake-direct-jump-trig-pages project-digisnake'},
  {id:'euclidean',name:'Euclidean note generation',entries:'euc-v0-2-0 modwerk-euclidean-scale'},
  {id:'macros',name:'Performance macros',entries:'macro-mode digi-perform-euclidean-sequencing-midi-retrig-per-step-note-accumulator'},
  {id:'transitions',name:'Live pattern transitions',entries:'mezclando-v1-0-0'},
  {id:'mute',name:'Advanced mute control',entries:'mk1-mute-plus modwerk-mute-latch'},
  {id:'reverb',name:'Expanded reverb',entries:'modwerk-midiverb mk1-verb-plus'},
  {id:'delay',name:'Expanded delay',entries:'mk1-delay-plus'},
  {id:'compression',name:'Additional compression',entries:'modwerk-fet76 modwerk-vca160 project-pump mk1-gestalt'},
  {id:'shortcuts',name:'Custom key shortcuts',entries:'digikit-shortcut-manager'},
  {id:'splash',name:'Custom boot art',entries:'digisplash-ii digisplash-v1-2 boot-screen space-17-1'}
].map(f=>({...f,entries:f.entries.split(' ')}));
export const ecosystems = [
  {name:'elekloader',role:'Builder + stock-OS core',members:['elekloader','Advanced Sequencer','TELOS'],note:'Advanced Sequencer 0.2.6 requires the released DT2 core 1.2 and Base Expander. TELOS 0.4 needs a compatible builder and core.'},
  {name:'Digi2Core',role:'Forked core / machine SDK',members:['Digi2Core'],note:'Current Digi2Core records specify fork core-dt2 1.3 and machines-dt2 versions. Do not equate this with the released upstream core.'},
  {name:'digikit',role:'Runtime + card modules',members:['digikit'],note:'The runtime checks module versions and service requirements; XSLICE is a historical prototype, not a current installable module.'},
  {name:'Modwerk',role:'Browser builder + module catalog',members:['Modwerk'],note:'FX and USB audio machine packages require their documented base versions. Resource constraints are build-specific.'},
  {name:'digimod',role:'Standalone builder and selectable mods',members:['digimod'],note:'The 0.2.0 builder groups five 1.16 mods; later development targets are separate records.'}
];
