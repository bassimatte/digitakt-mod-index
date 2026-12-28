window.catalog = [
  {
    "id": "sample-editing-pack",
    "name": "Sample Editing Pack",
    "author": "Kári Garðarsson",
    "kind": "Firmware",
    "model": "Digitakt II",
    "family": "",
    "feature": "**Universal Zoom** gives 1×–64× waveform zoom and pan on sample SRC pages. **SmartSlice** adds transient markers to the native SLICE grid dialog. **SampleLAB** edits recordings or +Drive audio, with transient and even chops, tempo-based loop regions, single-frame trims, audition, one marker undo and new-file export with optional edge fades and pool assignment. **CFADE** smooths a repeating SLICE loop (0–127). [Controls and demos](https://github.com/karigardarsson/digitakt-ii-research/blob/main/sample-editing/docs/HOW_TO.md) The 17 Dec standalone builder lets you choose any nonempty combination of the four tools and remembers the last successful selection. CFADE is on encoder C in SLICE and its zoom moves to G.",
    "os": "**1.17** · Windows 11 x64 tested or macOS 15+ (Apple Silicon and Intel)",
    "versions": [
      "1.17"
    ],
    "evidence": "[Author hardware acceptance](https://github.com/karigardarsson/digitakt-ii-research/blob/main/sample-editing/HARDWARE_ACCEPTANCE.md), 5 Nov, covers the all-four-tools image SHA-256 `880d810f036bdc56a5aac0fb85d249366aa8678fbdd7435b1fd95a7ed4a1df06`. On 17 Dec all 15 nonempty combinations passed the Windows build matrix. The published Apple Silicon and Intel GUI validation records each reproduce the accepted all-four-tools hash. Other selections remain experimental without reported physical acceptance. The 3 Dec QoL builder also offers this same full standalone image or a separate combined QoL edition with its own testing limits. Compatibility with All-in-One remains unverified.",
    "proof": "Hardware reported",
    "source": {
      "label": "Sample Editing Pack",
      "url": "https://github.com/karigardarsson/digitakt-ii-research/tree/main/sample-editing"
    },
    "links": [
      {
        "label": "Builds and verification",
        "url": "https://github.com/karigardarsson/digitakt-ii-research/blob/b3701a3a53d8b41f9e58c78addf7ba7906e671fd/sample-editing/docs/TECHNICAL_NOTES.md"
      },
      {
        "label": "macOS downloads",
        "url": "https://github.com/karigardarsson/digitakt-ii-research/blob/b3701a3a53d8b41f9e58c78addf7ba7906e671fd/sample-editing/macos/README.md"
      },
      {
        "label": "Apple Silicon validation",
        "url": "https://github.com/karigardarsson/digitakt-ii-research/blob/b3701a3a53d8b41f9e58c78addf7ba7906e671fd/sample-editing/macos/releases/arm64/VALIDATION.json"
      },
      {
        "label": "Intel validation",
        "url": "https://github.com/karigardarsson/digitakt-ii-research/blob/b3701a3a53d8b41f9e58c78addf7ba7906e671fd/sample-editing/macos/releases/x86_64/VALIDATION.json"
      },
      {
        "label": "17 Dec tagged download assets",
        "url": "https://github.com/karigardarsson/digitakt-ii-research/releases/tag/sample-editing-2026-12-17"
      }
    ],
    "alias": "Sample Editing Pack",
    "images": [
      {
        "caption": "Project screenshot: selectable Sample Editing Pack builder with all four tools enabled.",
        "url": "https://raw.githubusercontent.com/karigardarsson/digitakt-ii-research/b3701a3a53d8b41f9e58c78addf7ba7906e671fd/sample-editing/media/builder.png"
      },
      {
        "caption": "Project screenshot: emulator OLED with CFADE set to 30 on the SLICE page.",
        "url": "https://raw.githubusercontent.com/karigardarsson/digitakt-ii-research/b3701a3a53d8b41f9e58c78addf7ba7906e671fd/sample-editing/docs/images/6x/cfade-02-value-30.png"
      }
    ]
  },
  {
    "id": "space-17-1",
    "name": "space 17.1",
    "author": "Tyler Neely / spacejam",
    "kind": "Firmware",
    "model": "Digitakt II",
    "family": "",
    "feature": "Standalone PLAITS machine with 25 synthesis models, four named 32-patch DX7 banks, p-locks and LFO control on its SRC page, and custom boot art. The browser patches the stock file locally. [Source fork](https://github.com/spacejam/digikit/tree/main/modules/machines/plaits)",
    "os": "**1.17**",
    "versions": [
      "1.17"
    ],
    "evidence": "[Author hardware demo](https://www.reddit.com/r/Elektron/comments/1xdgnyh/multiengine_plaits_machine_for_digitakt_ii/) and [test notes](https://github.com/spacejam/digikit/blob/main/modules/machines/plaits/HARDWARE-TEST.md). The builder calls for a fresh project after flashing. DSP capacity depends on the model. The author gives about eight tracks for lighter models and about three for DUST.",
    "proof": "Hardware reported",
    "source": {
      "label": "space 17.1",
      "url": "https://tylerneely.com/space17/"
    },
    "links": [
      {
        "label": "Hardware video",
        "url": "https://youtu.be/fUwf_UQlVBc"
      }
    ],
    "alias": "space 17.1",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "digimod-0-2-0",
    "name": "digimod 0.2.0",
    "author": "endlea",
    "kind": "Firmware",
    "model": "Digitakt II",
    "family": "",
    "feature": "Five selectable mods cover **Polyphony**, **Plaits**, **Musical WAVE / Déjà Vu**, **One-Shot Zoom** and **System Load**. The local web builder runs on macOS or Docker. The native Mac setup also boots stock or patched firmware with a virtual panel, audio, MIDI and +Drive.",
    "os": "**1.16** for all five mods",
    "versions": [
      "1.16"
    ],
    "evidence": "Some Polyphony and earlier System Load functions ran on hardware. The editor and other ports have emulator evidence. A full five-mod unit test was not located.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "digimod 0.2.0",
      "url": "https://github.com/endlea/digimod/releases/tag/0.2.0"
    },
    "links": [],
    "alias": "digimod 0.2.0",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "all-in-one-v0-3-0-beta-r2",
    "name": "All-in-One v0.3.0 beta r2",
    "author": "Kári Garðarsson",
    "kind": "Firmware",
    "model": "Digitakt II",
    "family": "",
    "feature": "**PLAITS** with 25 models, four 32-patch DX7 banks, graphical SRC controls, patch names and OUT/AUX mix. **Déjà Vu** random loops on all three LFOs. **Musical WAVE** quantizes SAMPLE TUNE to major/minor pentatonic, Hirajoshi, whole tone, Dorian, Lydian or octatonic. **ONESHOT Zoom/Pan** at 1×, 2× and 3.75×. The stock intro is followed by credits. [Controls](https://github.com/karigardarsson/digitakt-ii-research/blob/main/docs/DIGITAKT_II_ALL_IN_ONE_USER_GUIDE.md)",
    "os": "**1.17**",
    "versions": [
      "1.17"
    ],
    "evidence": "Earlier Plaits/DX7 builds booted and played on hardware. The exact downloadable r2 image awaits physical testing. Its documented limits include a recurring Plaits trigger click and DSP load. Windows x64 builder.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "All-in-One v0.3.0 beta r2",
      "url": "https://github.com/karigardarsson/digitakt-ii-research/releases/tag/v0.3.0-beta"
    },
    "links": [
      {
        "label": "Author’s demo post",
        "url": "https://www.reddit.com/r/Elektron/comments/1xdpj9v/good_news_everyone_digitakt_ii_allinone/"
      }
    ],
    "alias": "All-in-One v0.3.0 beta r2",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "d-j-vu-oneshot-zoom-v0-2-0-beta",
    "name": "Déjà Vu + ONESHOT Zoom v0.2.0 beta",
    "author": "Kári Garðarsson",
    "kind": "Firmware",
    "model": "Digitakt II",
    "family": "",
    "feature": "DV-F free-running and DV-T trigger-reset random LFO loops of 2, 4, 8, 16 or 32 values. SPH refreshes, locks or reorders the sequence. The combined 1.17 edition adds encoder-C zoom at 1×, 2× and 3.75× and turn-to-pan on ONESHOT. Earlier Windows releases include [Déjà Vu v0.1.1](https://github.com/karigardarsson/digitakt-ii-research/releases/tag/v0.1.1-beta) and [v0.1.0](https://github.com/karigardarsson/digitakt-ii-research/releases/tag/v0.1.0-beta).",
    "os": "**1.17** both features. **1.16** Déjà Vu only.",
    "versions": [
      "1.17",
      "1.16"
    ],
    "evidence": "Author reports initial physical testing of all three v0.2.0 outputs, including DV modulation and retrigger, and zoom/pan where available. Long sessions and broad persistence remain open. Windows builder.",
    "proof": "Hardware reported",
    "source": {
      "label": "Déjà Vu + ONESHOT Zoom v0.2.0 beta",
      "url": "https://github.com/karigardarsson/digitakt-ii-research/releases/tag/v0.2.0-beta"
    },
    "links": [
      {
        "label": "Author hardware video",
        "url": "https://elektronmods.com/thread-80-good-news-everyone-i-got-deja-vu-lfos-running-on-the?mode=threaded&pid=225"
      }
    ],
    "alias": "Déjà Vu + ONESHOT Zoom v0.2.0 beta",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "digitakt2-perform-v1-0",
    "name": "digitakt2-perform v1.0",
    "author": "toonst",
    "kind": "Firmware",
    "model": "Digitakt II",
    "family": "",
    "feature": "**perform-direct** makes PRESET toggle PERFORM KIT and FUNC+PRESET open its menu. With **perform-levels**, the active pattern retains the 16 track levels when leaving the mode and reverts other changes. Two `.elemod` files ship with the matching core.",
    "os": "**1.17**",
    "versions": [
      "1.17"
    ],
    "evidence": "The [author](https://github.com/toonst/digitakt2-perform) tested levels and an earlier key-swap build on a unit. The combined build passed the loader checks.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "digitakt2-perform v1.0",
      "url": "https://github.com/toonst/digitakt2-perform/releases/tag/v1.0"
    },
    "links": [],
    "alias": "digitakt2-perform v1.0",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "macro-mode",
    "name": "macro-mode",
    "author": "toonst",
    "kind": "Firmware",
    "model": "Digitakt II",
    "family": "",
    "feature": "**PAGE + MOD** gives eight named live macros. Each can move up to four parameters on selected tracks. LEVEL/DATA moves all eight. Assignments and knob positions can be saved per project or kit.",
    "os": "**1.17**",
    "versions": [
      "1.17"
    ],
    "evidence": "Source build on macOS or Linux with the pinned elekloader submodule. The author tested macro mode and recall of knob positions after a restart on a DT2. Per-kit copying and some view interactions have emulator or partial unit evidence. Macro moves are live and cannot be recorded or p-locked. [Test status](https://github.com/toonst/digi_macro/blob/main/docs/STATUS.md) · [Storage evidence](https://github.com/toonst/digi_macro/blob/main/docs/findings/s7-project-storage.md)",
    "proof": "Hardware reported",
    "source": {
      "label": "macro-mode",
      "url": "https://github.com/toonst/digi_macro"
    },
    "links": [
      {
        "label": "Macro page and setup",
        "url": "https://github.com/toonst/digi_macro#using-it"
      }
    ],
    "alias": "macro-mode",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "mezclando-v1-0-0",
    "name": "Mezclando v1.0.0",
    "author": "Lucioic / Oicul",
    "kind": "Firmware",
    "model": "Digitakt II",
    "family": "",
    "feature": "**SONG** opens a live transition mode. Import a reference pattern’s sounds and sequences track by track during playback, adjust levels and mutes, undo the last import, or load the complete pattern with its kit. Public `.elemod` and [browser patcher](https://lucioic.github.io/mezclando/) use core-dt2 1.0.",
    "os": "**1.17**",
    "versions": [
      "1.17"
    ],
    "evidence": "The publisher provides an output hash. A physical test report for that image was not located. Imports are blocked with PERFORM KIT active, and a track can take until the bar ends to settle into time. [Controls and limits](https://github.com/Lucioic/mezclando#known-limitations)",
    "proof": "No unit test located",
    "source": {
      "label": "Mezclando v1.0.0",
      "url": "https://github.com/Lucioic/mezclando/releases/tag/v1.0.0"
    },
    "links": [
      {
        "label": "Patterns and tracks screens",
        "url": "https://github.com/Lucioic/mezclando"
      }
    ],
    "alias": "Mezclando v1.0.0",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "euc-v0-2-0",
    "name": "EUC+ v0.2.0",
    "author": "joesciii",
    "kind": "Firmware",
    "model": "Digitakt II",
    "family": "",
    "feature": "Adds Torso T-1-style notes to the stock Euclidean sequencer on audio and MIDI tracks. Set scale/root, phrase shape and range, variance and a lockable seed. Existing note locks are respected and generated notes play without rewriting the pattern.",
    "os": "**1.17**",
    "versions": [
      "1.17"
    ],
    "evidence": "Emulator only. The E201 hardware candidate remains unconfirmed. Settings reset at power-on. Public Linux-oriented source build with elekloader core-dt2 1.0. [Module guide](https://github.com/joesciii/eucplus/blob/claude/euclid-plan/mods/eucplus-dt2/README.md)",
    "proof": "Emulator or host tests",
    "source": {
      "label": "EUC+ v0.2.0",
      "url": "https://github.com/joesciii/eucplus"
    },
    "links": [
      {
        "label": "Panel controls in the guide",
        "url": "https://github.com/joesciii/eucplus/blob/claude/euclid-plan/mods/eucplus-dt2/README.md"
      }
    ],
    "alias": "EUC+ v0.2.0",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "digisplash-ii",
    "name": "DigiSplash-II",
    "author": "Fadedlimes",
    "kind": "Firmware",
    "model": "Digitakt II",
    "family": "",
    "feature": "Injects PNG/JPG/BMP art or an animated GIF as a 128×64 monochrome boot splash. Includes terminal preview, always-on or equal-rotation mode, and optional `amidi` USB transfer. The patch disables the dither variant to avoid boot noise.",
    "os": "**1.17**",
    "versions": [
      "1.17"
    ],
    "evidence": "The project credits hardware/display validation and shows a custom splash on a physical Digitakt II. The exact tested build is unspecified.",
    "proof": "Hardware reported",
    "source": {
      "label": "DigiSplash-II",
      "url": "https://github.com/Fadedlimes/digisplash-ii"
    },
    "links": [],
    "alias": "DigiSplash-II",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "hidden-splash-screens",
    "name": "Hidden splash screens",
    "author": "octplane",
    "kind": "Firmware",
    "model": "Digitakt II",
    "family": "",
    "feature": "Reveals five **existing** boot animations. Equalizes their odds, uses a live counter for randomness and discards the initial draw. No custom audio behavior.",
    "os": "**1.16**",
    "versions": [
      "1.16"
    ],
    "evidence": "[Author report](https://oct.zoy.org/posts/2026-09-26-digitakt-splash/): all five appeared across reboots on one unit. No 1.17 port verified.",
    "proof": "Hardware reported",
    "source": {
      "label": "Hidden splash screens",
      "url": "https://github.com/octplane/digitakt-ii-splash-screens"
    },
    "links": [],
    "alias": "Hidden splash screens",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "digi2digiseq-0-5",
    "name": "Digi2Digiseq 0.6.1",
    "author": "",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "Digi2Core",
    "feature": "Per-track SNAKE, 185 stage sequencer and trig-driven ARP on audio and MIDI tracks. PRINT writes SNAKE or 185 output as normal trigs and has undo.",
    "os": "**1.17** · fork core-dt2 **1.3**; dt2-stack builder branch",
    "versions": [
      "1.17"
    ],
    "evidence": "Published 24 Nov. The author reports DIGISEQ ran with the same core additions in build M12A on 11 Nov; this is a newly published report of an earlier test, not independent acceptance of the exact current output. Earlier core 2.6.1 unit checks covered SNAKE, 185, ARP/locks, PRINT/undo and saved printed trigs. TYPE remains volatile.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Digi2Digiseq 0.6.1",
      "url": "https://github.com/gdeo607/Digi2Digiseq"
    },
    "links": [],
    "alias": "Digi2Digiseq 0.5 Digi2Digiseq 0.6.1",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "digi2sophie-0-1-0",
    "name": "Digi2Sophie 0.2.1",
    "author": "",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "Digi2Core",
    "feature": "Metallic FM percussion with feedback, pitch sweep, crusher, drive and ring delay. Seven models include FUSE, STACK, SPLIT, SHARD, PIPE, BOOM and KICK. The DSP stack is reduced from 4096 to 2048 words, allowing the five family mods to fit together within the documented DSP memory limit.",
    "os": "**1.17** · fork core-dt2 **1.3**, machines-dt2 **0.2**; dt2-stack builder branch",
    "versions": [
      "1.17"
    ],
    "evidence": "Published 24 Nov. The author reports SOPHIE ran with the same core additions in build M12A on 11 Nov; this is a newly published report of an earlier test, not independent acceptance of the exact current output. The new package preserves the earlier machine engine.  Earlier tests played four SOPHIE tracks cleanly; a fifth produced artifacts.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Digi2Sophie 0.2.1",
      "url": "https://github.com/gdeo607/Digi2Sophie"
    },
    "links": [],
    "alias": "Digi2Sophie 0.1.0 Digi2Sophie 0.2.1",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "digi2string-0-2-0",
    "name": "Digi2String 0.3.1",
    "author": "",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "Digi2Core",
    "feature": "Alez22’s Karplus–Strong STRING port with bow, strike, noise and pluck exciters. 0.2.0 strengthens the stiffness effect and makes excitation position respond during a held bow note. The DSP stack is reduced from 4096 to 2048 words, allowing the five family mods to fit together within the documented DSP memory limit.",
    "os": "**1.17** · fork core-dt2 **1.3**, machines-dt2 **0.2**; dt2-stack builder branch",
    "versions": [
      "1.17"
    ],
    "evidence": "Published 24 Nov. The author reports STRING ran with the same core additions in build M12A on 11 Nov; this is a newly published report of an earlier test, not independent acceptance of the exact current output. The new package preserves the earlier machine engine. ",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Digi2String 0.3.1",
      "url": "https://github.com/gdeo607/Digi2String"
    },
    "links": [],
    "alias": "Digi2String 0.2.0 Digi2String 0.3.1",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "digi2macroosc-0-4-0",
    "name": "Digi2MacroOSC 0.5.1",
    "author": "",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "Digi2Core",
    "feature": "Plaits-derived **MACRO** synth machine with 25 models, four DX7 banks and a graphical selector.",
    "os": "**1.17** · fork core-dt2 **1.3**, machines-dt2 **0.2**; dt2-stack builder branch",
    "versions": [
      "1.17"
    ],
    "evidence": "Published 24 Nov. The author reports MACRO ran with the same core additions in build M12A on 11 Nov; this is a newly published report of an earlier test, not independent acceptance of the exact current output. The new package preserves the earlier machine engine.  Conflicts with aio-plaits.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Digi2MacroOSC 0.5.1",
      "url": "https://github.com/gdeo607/Digi2MacroOSC"
    },
    "links": [],
    "alias": "Digi2MacroOSC 0.4.0 Digi2MacroOSC 0.5.1",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "digi2elixirpotionsdrum-0-2-0",
    "name": "Digi2ElixirPotionsDRUM 0.3.1",
    "author": "",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "Digi2Core",
    "feature": "LXR-inspired **ELIXIR** drum synthesis with kick, snare, cymbal and hi-hat models, pitch sweeps and selectable transients on two SRC pages. The DSP stack is reduced from 4096 to 2048 words, allowing the five family mods to fit together within the documented DSP memory limit.",
    "os": "**1.17** · fork core-dt2 **1.3**, machines-dt2 **0.2**; dt2-stack builder branch",
    "versions": [
      "1.17"
    ],
    "evidence": "Published 24 Nov. The author reports ELIXIR ran with the same core additions in build M12A on 11 Nov; this is a newly published report of an earlier test, not independent acceptance of the exact current output. The new package preserves the earlier machine engine. ",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Digi2ElixirPotionsDRUM 0.3.1",
      "url": "https://github.com/gdeo607/Digi2ElixirPotionsDRUM"
    },
    "links": [],
    "alias": "Digi2ElixirPotionsDRUM 0.2.0 Digi2ElixirPotionsDRUM 0.3.1",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "polyphony-0-2-0",
    "name": "Polyphony 0.2.0",
    "author": "",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "digimod",
    "feature": "VOICES 1–8 per audio track by borrowing idle audio channels. Plays chords on ONESHOT, STRETCH, WERP and the optional PLAITS machine. Live recording supports four notes per trig. The TRIG editor supports eight, with chord names, a keyboard view, semitone/octave transposition and persistent notes. Tracks can reclaim their channels. 0.2.0 fixes silent voices, excludes MIDI tracks from lending and protects held live notes from sequencer voice stealing.",
    "os": "1.16",
    "versions": [
      "1.16"
    ],
    "evidence": "Voice fixes ran on a unit. The new editor and save/recall were checked in the emulator. REPITCH, GRID and SLICE remain mono. Actual polyphony depends on idle channels.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Polyphony 0.2.0",
      "url": "https://github.com/endlea/digimod/blob/0.2.0/mods/polyphony/README.md"
    },
    "links": [],
    "alias": "Polyphony 0.2.0",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "plaits-0-2",
    "name": "Plaits 0.2",
    "author": "",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "digimod",
    "feature": "25 synthesis models, four DX7 banks, graphical model and patch display, HARM/TIMB/MORPH and OUT/AUX MIX. Optional Polyphony gives a PLAITS track extra voices.",
    "os": "1.16",
    "versions": [
      "1.16"
    ],
    "evidence": "Emulator-tested port. Polyphonic voices add to the DSP load.",
    "proof": "Emulator or host tests",
    "source": {
      "label": "Plaits 0.2",
      "url": "https://github.com/endlea/digimod/blob/0.2.0/mods/plaits/README.md"
    },
    "links": [],
    "alias": "Plaits 0.2",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "musical-wave-d-j-vu-0-1",
    "name": "Musical WAVE / Déjà Vu 0.1",
    "author": "",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "digimod",
    "feature": "DV-F and DV-T random-loop waveforms and seven scale waves for SAMPLE TUNE on all three LFOs.",
    "os": "1.16",
    "versions": [
      "1.16"
    ],
    "evidence": "The emulator verified wave selection. This port’s audible scale behavior and save/reload remain unverified.",
    "proof": "Emulator or host tests",
    "source": {
      "label": "Musical WAVE / Déjà Vu 0.1",
      "url": "https://github.com/endlea/digimod/blob/0.2.0/mods/musical-wave/README.md"
    },
    "links": [],
    "alias": "Musical WAVE / Déjà Vu 0.1",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "one-shot-zoom-0-1",
    "name": "One-Shot Zoom 0.1",
    "author": "",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "digimod",
    "feature": "Encoder C selects 1×/2×/3.75× and pans the ONESHOT waveform. The viewport resets when reloaded.",
    "os": "1.16",
    "versions": [
      "1.16"
    ],
    "evidence": "Emulator-tested alone and in a combined build.",
    "proof": "Emulator or host tests",
    "source": {
      "label": "One-Shot Zoom 0.1",
      "url": "https://github.com/endlea/digimod/blob/0.2.0/mods/oneshot-zoom/README.md"
    },
    "links": [],
    "alias": "One-Shot Zoom 0.1",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "system-load-0-3",
    "name": "System Load 0.3",
    "author": "",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "digimod",
    "feature": "SETTINGS → SYSTEM → SYSTEM LOAD shows current, average and peak DSP load, headroom and active voices. With Polyphony, it counts sounding voices.",
    "os": "1.16",
    "versions": [
      "1.16"
    ],
    "evidence": "Version 0.1 page and DSP meter ran on a unit. The v0.3 voice count has emulator evidence.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "System Load 0.3",
      "url": "https://github.com/endlea/digimod/blob/0.2.0/mods/sysload/README.md"
    },
    "links": [],
    "alias": "System Load 0.3",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "digikit",
    "name": "digikit",
    "author": "",
    "kind": "Tool",
    "model": "Digitakt II",
    "family": "",
    "feature": "Experimental patcher, ColdFire/SHARC emulator and runtime. After one firmware patch, `.dkm` modules load from a separate card area. Includes DIGIKIT settings, browser build and USB transfer, machine pages, and up to three custom effects on the master or sends. See [module evidence below](#digikit-modules). The Firmware page patches/flashes stock 1.17; Transfer manages card modules in Chrome or Edge. Runtime guards include a two-failed-boots safe mode and holding RECORD at boot. Current Workbench adds module settings panels, service reloading, boot-screen selection, an opt-in heap monitor, and target audio tests that manage a temporary project and restore the original. Transfer can add modules to boot selection and restart. Workbench now documents USB audio scope/spectrum/live metrics, CPU/DSP profiling and trace/instruction-count tools. Calibration compatibility is restored for runtime 0.17 in current source. The runtime includes relay infrastructure and the module limit is now **64**, still constrained by memory. Sequencer services support non-destructive per-track step masks and pass/track-length reporting, used by Mantra, plus shortcut-based multi-track solo. Workbench has workspace/target sessions and logs, parameter glyphs and visible module-load failure dialogs. Main now declares **runtime 0.21.6**. Its revised page API gives modules an ID-based page, encoder/key input and updates per frame. The loader checks the runtime minor version and service requirements, so use modules and system packages built for a matching runtime. The sequencer now supports first-pass masks and dim-red rested trigs in grid recording. Current source stores custom FX knob values and send amounts per kit in digikit project data (.dkp), restores them on kit/pattern reload, and preserves them while an effect is unloaded or routed to master. DIGIKIT now opens Project Manager, Track Manager and FX Routing directly. The module list shows declared names, incompatibility reasons, and pending live changes. Workbench can rebuild outdated selected card modules before restarting the system package. Live module pages reflect the current device state and report save failures. Shortcut Manager is an optional loadable module. LFO Shapes 1 is now offered in the web catalog.",
    "os": "**1.17** for current patches. The emulator also supports 1.16.",
    "versions": [
      "1.17",
      "1.16"
    ],
    "evidence": "The README reports digikit runtime operation on Digitakt II hardware. Earlier physical evidence stays scoped to its named modules and images. Current source runtime 0.21.6 and the latest FX persistence/menu changes have host, assembly and emulator tests. Exact 0.21.6 physical DT2 acceptance was not located. On 28 Dec GitHub published a module-compiler build-tool prerelease. It packages WebAssembly GCC/binutils and their source. It supplies no Digitakt firmware release.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "digikit",
      "url": "https://github.com/ElekLabs/digikit"
    },
    "links": [
      {
        "label": "web tools",
        "url": "https://eleklabs.github.io/digikit/"
      },
      {
        "label": "Project panel images",
        "url": "https://github.com/ElekLabs/digikit#screenshots"
      },
      {
        "label": "Firmware builder / flasher",
        "url": "https://eleklabs.github.io/digikit/firmware/"
      },
      {
        "label": "Module / sample transfer",
        "url": "https://eleklabs.github.io/digikit/transfer/"
      },
      {
        "label": "Current module / selection limits",
        "url": "https://github.com/ElekLabs/digikit/blob/main/sdk/decl/limits.toml"
      },
      {
        "label": "Current runtime version and compatibility rules",
        "url": "https://github.com/ElekLabs/digikit/blob/main/sdk/decl/version.toml"
      },
      {
        "label": "Per-kit FX values and send persistence",
        "url": "https://github.com/ElekLabs/digikit/blob/main/services/fx/README.md"
      },
      {
        "label": "Current DIGIKIT module menu",
        "url": "https://github.com/ElekLabs/digikit/blob/main/runtime/apps/digikit-menu/README.md"
      },
      {
        "label": "Published module compiler",
        "url": "https://github.com/ElekLabs/digikit/releases/tag/module-compiler-60c486a5056d"
      }
    ],
    "alias": "digikit web tools",
    "images": [
      {
        "url": "https://raw.githubusercontent.com/ElekLabs/digikit/main/docs/images/workbench-emulator.png",
        "caption": "Project screenshot: digikit emulator workbench (software UI)."
      },
      {
        "url": "https://raw.githubusercontent.com/ElekLabs/digikit/main/docs/images/workbench-transfer.png",
        "caption": "Project screenshot: digikit module/sample transfer workbench (software UI)."
      }
    ]
  },
  {
    "id": "elekloader-v0-10-0",
    "name": "elekloader v0.12.1",
    "author": "",
    "kind": "Tool",
    "model": "Digitakt II",
    "family": "elekloader",
    "feature": "Released 4 Dec. Firmware builder/SDK checks stock OS, dependencies, patch overlaps and output integrity. Now ships DT2 core 1.2: frame values, key LEDs, project/kit data and value rows, plus filesystem/project-save/load/SysEx/crash/restart/task support needed by TELOS. Browser TELOS workflow builds the base and sends compatible .elemod/.modwerk files to on-device storage. 0.12.1 rebuilds DT2 core 1.2 with GCC 15 late-combine disabled to avoid an m68k compiler miscompile; same version/source, new bytes. Windows executable, browser kit and catalog; macOS source workflow. MK1 core 4.5 is separate (OS 1.53/1.54).",
    "os": "Digitakt II **1.17** · released core **1.2**; MK1 **1.53/1.54** separate",
    "versions": [
      "1.17"
    ],
    "evidence": "Release cores built from fc371e3 and linted against stock; no affected instruction shape in the eleven rebuilt/scanned cores. This is build validation, not a DT2 physical acceptance of the new bytes. TELOS DT2 remains emulator-only. Shop now lists TELOS DT2 0.4, Mute Latch and Track Names; the earlier no-DT2-catalog statement is superseded. Fork core 1.3 used by Digi2Core remains a separate build path.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "elekloader v0.12.1",
      "url": "https://github.com/elekloader/elekloader/releases/tag/v0.12.1"
    },
    "links": [
      {
        "label": "browser builder",
        "url": "https://elekloader.github.io/elekloader/"
      },
      {
        "label": "shop",
        "url": "https://elekloader.github.io/shop/"
      },
      {
        "label": "Browser interface",
        "url": "https://elekloader.github.io/elekloader/"
      }
    ],
    "alias": "elekloader v0.11.0 v0.10.0 v0.12.1 core 1.2 TELOS",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "digi2core-2-6-1",
    "name": "Digi2Core: machines-dt2 0.2 / sdk-dt2 0.3",
    "author": "gdeo607",
    "kind": "Tool",
    "model": "Digitakt II",
    "family": "Digi2Core",
    "feature": "Builder frameworks, now split from the old monolithic core: machines-dt2 adds machine types, parameters, knob drawers, DSP voice dispatch and a second SRC page with saved, lockable and LFO-controlled values. Optional sdk-dt2 supplies SDK machine DSP voices, MIDI CC/mono/legato handling and AMP-envelope access. Requires the gdeo607 fork’s core-dt2 1.3 and dt2-stack builder; existing 2.x mods need rebuilding. DSP allocation must remain below 0x200f5a74 to avoid the reported clicks/delay leakage; sdk-dt2 consumes about 32 KB. No sound feature on its own.",
    "os": "**1.17** · fork core-dt2 **1.3**",
    "versions": [
      "1.17"
    ],
    "evidence": "24 Nov documentation reports MACRO, ELIXIR, SOPHIE, STRING, DIGISEQ, DH-101 and SDK sines on a unit in M12A/M12D (11 Nov), using machines-dt2 0.1 and the same core additions. Current 0.2/0.3 companions change the core dependency; exact newly assembled outputs are not individually qualified. Historical 2.4–2.6 boot failures do not describe the new stack.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Digi2Core: machines-dt2 0.2 / sdk-dt2 0.3",
      "url": "https://github.com/gdeo607/Digi2Core"
    },
    "links": [
      {
        "label": "Core documentation",
        "url": "https://github.com/gdeo607/Digi2Core"
      }
    ],
    "alias": "Digi2Core 2.6.1 machines-dt2 sdk-dt2 core-dt2 1.3",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "elektron-firmware-tool",
    "name": "elektron-firmware-tool",
    "author": "mischa85",
    "kind": "Tool",
    "model": "Digitakt II",
    "family": "",
    "feature": "Command-line inspection, decompression, repacking and verification of Elektron SysEx containers. Used by DigiSplash-II and digimod.",
    "os": "Used with **1.16 and 1.17**",
    "versions": [
      "1.16",
      "1.17"
    ],
    "evidence": "Host-side firmware file verification.",
    "proof": "Tool or documentation",
    "source": {
      "label": "elektron-firmware-tool",
      "url": "https://github.com/mischa85/elektron-firmware-tool"
    },
    "links": [],
    "alias": "elektron-firmware-tool",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "modwerk",
    "name": "Modwerk",
    "author": "",
    "kind": "Tool",
    "model": "Digitakt II",
    "family": "",
    "feature": "Browser firmware builder, SDK and module catalog for stock OS 1.17. **0.4.0 beta** adds standalone USB audio-machine packages and lists the new machine after GRID in the SRC selector. Sync waits for sound-chip acknowledgement and verifies the saved module set. It can apply reviewed changes in one sync, recover inventory after lost Undo replies, and export a DT2 backup. **0.3.1 beta** makes the Modwerk boot animation opt-in with an ORIGINAL/MODWERK choice and groups the SRC selector. The fourteen insert/send FX and four workflow modules remain separate packages. USB Try/Undo/Keep can change modules without reflashing, with +Drive persistence and SETTINGS-at-boot bypass. SETTINGS > MODWERK exposes module switches, settings, load and pool memory. Kits retain four distinct effects in eight records, with DSP-load admission and temporary bypass guards. Linked VOICES 1–8 borrow the following tracks for overlapping tails/chords and distribute live chord recording. Set VOICES to 1 before saving or changing kits/projects to preserve the borrowed sounds.",
    "os": "**1.17** · 0.4.0 beta for USB machines, 0.3.0/0.3.1 and later for USB effects",
    "versions": [
      "1.17"
    ],
    "evidence": "0.4.0 beta base package 1e3cabea… uses Modwerk’s core interface 1.1. Upstream elekloader 1.2 and the gdeo607 1.3 fork are separate. On 18 Dec a unit booted the 0.4.0 candidate (release controller 3d09c70b), restored six package hashes including LOOP experimental.3, reinstalled LOOP and played A02 for about 65 seconds. USB identity/load replies matched during that take. Broader USB modes, sustained busy playback and recall remain open. Longer 20-minute USB tests used development controllers. On 16 Dec 0.3.1 (94259076) booted, switched animations, restored five effects and tried/undid Track Names. Its focused qualification is incomplete. On 0.3.0 the one-hour USB check used isolated notes while transport was stopped. Individual FX evidence remains scoped to its row. The site says downloads are enabled again with limited support.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Modwerk",
      "url": "https://modwerk.app/"
    },
    "links": [
      {
        "label": "Digitakt II SDK",
        "url": "https://github.com/repeat98/modwerk/tree/main/sdk/machines/digitakt-ii"
      },
      {
        "label": "0.4.0 beta package",
        "url": "https://github.com/repeat98/modwerk/blob/main/sdk/imports/modwerk-base-digitakt-ii-2026-12-18-usb-machines.json"
      },
      {
        "label": "0.4.0 USB machine and unit record",
        "url": "https://github.com/repeat98/modwerk/blob/main/docs/verification/2026-12-18-digitakt-ii-usb-identity.md"
      },
      {
        "label": "0.3.1 unit and qualification record",
        "url": "https://github.com/repeat98/modwerk/blob/main/docs/verification/2026-12-16-digitakt-ii-boot-animation.md"
      },
      {
        "label": "Linked voices limits",
        "url": "https://github.com/repeat98/modwerk/blob/main/sdk/machines/digitakt-ii/elekloader/modwerk/VOICES.md"
      }
    ],
    "alias": "Modwerk Digitakt II SDK",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "digitakt-mods-v1-0",
    "name": "digitakt-mods v1.0",
    "author": "hillzeealex",
    "kind": "Tool",
    "model": "Digitakt II",
    "family": "",
    "feature": "French-language installation guide and build-checked packs. The DT2 ZIP bundles toonst’s `perform-direct`, `perform-levels` and core 1.0.",
    "os": "**1.17**",
    "versions": [
      "1.17"
    ],
    "evidence": "The pack cites build verification. Device evidence is the upstream PERFORM KIT report.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "digitakt-mods v1.0",
      "url": "https://github.com/hillzeealex/digitakt-mods/releases/tag/v1.0"
    },
    "links": [
      {
        "label": "Illustrated guide",
        "url": "https://hillzeealex.github.io/digitakt-mods/"
      }
    ],
    "alias": "digitakt-mods v1.0",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "pluck",
    "name": "PLUCK",
    "author": "",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "digikit",
    "feature": "Karplus–Strong plucked string with decay, pick position, brightness and color.",
    "os": "1.17",
    "versions": [
      "1.17"
    ],
    "evidence": "October unit builds played and responded to controls. The test notes report crackling at high TUNE LFO depths. [Device runs](https://github.com/ElekLabs/digikit/blob/main/docs/findings/47-dt2-device-rungs.md) · [Coverage](https://github.com/ElekLabs/digikit/blob/main/docs/findings/56-module-coverage.md)",
    "proof": "Hardware reported",
    "source": {
      "label": "PLUCK",
      "url": "https://github.com/ElekLabs/digikit/tree/main/modules/machine/digikit/pluck"
    },
    "links": [],
    "alias": "PLUCK",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "shot",
    "name": "SHOT",
    "author": "",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "digikit",
    "feature": "Stereo sample machine with a 16-slot per-project pool, pitch with 3/8-semitone steps, START and END, forward/reverse playback and looping. Waveform page has marker-anchored zoom/pan, fine peak detail and START/END flags. The sample picker now uses YES to select a populated slot, opens the file browser on an empty/failed slot, and offers REPLACE, CLEAR and INFO for populated slots. The tune display marks fractional semitones with a dot.",
    "os": "1.17",
    "versions": [
      "1.17"
    ],
    "evidence": "The 3 Nov development branch ran on a unit. The author measured ten identical hits on a sweep and verified sample loading, playback modes and trim changes. Later waveform/SDK revisions have their own emulator tests. [Device report](https://github.com/ElekLabs/digikit/blob/main/docs/handovers/HANDOVER-2026-11-03-sampler-shot.md) Current source manifest is 0.1.1. The updated slot selection and tune UI have host/emulator fixtures. The 3 Nov run does not qualify those changes.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "SHOT",
      "url": "https://github.com/ElekLabs/digikit/tree/main/modules/machine/digikit/shot"
    },
    "links": [
      {
        "label": "Current controls and pool picker",
        "url": "https://github.com/ElekLabs/digikit/blob/main/modules/machine/digikit/shot/README.md"
      }
    ],
    "alias": "SHOT",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "tb303",
    "name": "TB303",
    "author": "Tom",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "digikit",
    "feature": "Open303 saw/square bass synth with resonant filter, accent and legato slide.",
    "os": "1.17",
    "versions": [
      "1.17"
    ],
    "evidence": "DSP output checked against the reference model on the emulated SHARC.",
    "proof": "Emulator or host tests",
    "source": {
      "label": "TB303",
      "url": "https://github.com/ElekLabs/digikit/tree/main/modules/machines/tb303"
    },
    "links": [],
    "alias": "TB303",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "analog",
    "name": "Analog",
    "author": "Fadedlimes",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "digikit",
    "feature": "Detuned oscillators with a morphing waveform, sub oscillator and wavefolder.",
    "os": "1.17",
    "versions": [
      "1.17"
    ],
    "evidence": "Emulator audio and module-loading tests. [Test notes](https://github.com/ElekLabs/digikit/blob/main/docs/findings/76-loadable-machines.md)",
    "proof": "Emulator or host tests",
    "source": {
      "label": "Analog",
      "url": "https://github.com/ElekLabs/digikit/tree/main/modules/machine/fadedlimes/analog"
    },
    "links": [],
    "alias": "Analog",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "bass-drum",
    "name": "Bass Drum",
    "author": "Fadedlimes",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "digikit",
    "feature": "FM kick with a pitch sweep and decaying modulation index.",
    "os": "1.17",
    "versions": [
      "1.17"
    ],
    "evidence": "Emulator audio and module-loading tests. [Test notes](https://github.com/ElekLabs/digikit/blob/main/docs/findings/76-loadable-machines.md)",
    "proof": "Emulator or host tests",
    "source": {
      "label": "Bass Drum",
      "url": "https://github.com/ElekLabs/digikit/tree/main/modules/machine/fadedlimes/bd"
    },
    "links": [],
    "alias": "Bass Drum",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "phase-dist",
    "name": "Phase Dist",
    "author": "Fadedlimes",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "digikit",
    "feature": "Phase-distortion synth with saw, pulse and resonant formant shapes.",
    "os": "1.17",
    "versions": [
      "1.17"
    ],
    "evidence": "Emulator audio and module-loading tests. [Test notes](https://github.com/ElekLabs/digikit/blob/main/docs/findings/76-loadable-machines.md)",
    "proof": "Emulator or host tests",
    "source": {
      "label": "Phase Dist",
      "url": "https://github.com/ElekLabs/digikit/tree/main/modules/machine/fadedlimes/pd"
    },
    "links": [],
    "alias": "Phase Dist",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "frequency-shifter",
    "name": "Frequency shifter",
    "author": "",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "digikit",
    "feature": "Frequency shift (about −2 kHz to +1.77 kHz) with smooth SHIFT and MIX. New SPREAD offsets left/right by up to 8 Hz; DRIFT sweeps the centre by up to 4 Hz; RATE sets 8–32-second drift cycles. FDBK recirculates the shifted signal through a filtered 55 ms delay (gain capped at 0.8). Send with per-track amounts or master insert; MIX is return level on send and dry/wet blend on master.",
    "os": "1.17",
    "versions": [
      "1.17"
    ],
    "evidence": "The module README labels it emulator-only. A dated branch report records both routing modes running on a real DT2 on 30 Oct after a DSP fix. [Device report](https://github.com/ElekLabs/digikit/blob/main/docs/findings/91-hardware-loop-ends-and-dsp-link-cache.md#4-the-dsp-link-cache-sequence-d) The added Spread, Drift/Rate and feedback have reference/SHARC-rig checks; no DT2 hardware acceptance for these additions was found. Older saved kits may open new controls nonzero; set SPREAD/DRIFT to 0 for the prior behavior.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Frequency shifter",
      "url": "https://github.com/ElekLabs/digikit/tree/main/modules/fx/digikit/freqshift"
    },
    "links": [],
    "alias": "Frequency shifter",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "overdrive-curves",
    "name": "Overdrive curves",
    "author": "",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "digikit",
    "feature": "Patch-time per-track **OVR TYPE** control with pre/post routing and seven extra saturation curves, including tube, fold and fuzz.",
    "os": "1.17",
    "versions": [
      "1.17"
    ],
    "evidence": "SHARC and device-emulator tests. The repository declares the DT2 adapter experimental.",
    "proof": "Emulator or host tests",
    "source": {
      "label": "Overdrive curves",
      "url": "https://github.com/ElekLabs/digikit/tree/main/modules/core/adapters/overdrive"
    },
    "links": [],
    "alias": "Overdrive curves",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "boot-screen",
    "name": "Boot screen",
    "author": "",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "digikit",
    "feature": "Upload, preview and choose `.dkbs` animations. The runtime supports REC-at-boot safe mode and an optional blank stock intro.",
    "os": "1.17",
    "versions": [
      "1.17"
    ],
    "evidence": "A real DT2 played the custom intro, retained the choice across power cycles and entered safe mode on 8 Nov. The author also tested the blank-intro patch. [Device report](https://github.com/ElekLabs/digikit/blob/main/docs/findings/117-boot-screens-stock-intro.md)",
    "proof": "Hardware reported",
    "source": {
      "label": "Boot screen",
      "url": "https://github.com/ElekLabs/digikit/tree/main/modules/tools/bootscreen"
    },
    "links": [],
    "alias": "Boot screen",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "fast-usb",
    "name": "Fast USB",
    "author": "",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "digikit",
    "feature": "Bulk USB sample upload to the +Drive with SysEx fallback. The optional takeover temporarily switches from USB AUDIO/MIDI to USB MIDI during a transfer. Current source first reserves its staging buffer from firmware heap memory and falls back when necessary. In AUDIO/MIDI, the bulk receive session reserves memory on demand and releases it after inactivity.",
    "os": "1.17",
    "versions": [
      "1.17"
    ],
    "evidence": "On 11 Nov a DT2 uploaded an 8 MB test file at 0.94 MB/s with verification versus 0.11 MB/s over SysEx in the initial comparison. Later speed work also ran on a unit. Repeated mode switching failed on hardware on 12 Nov, and the subsequent fix had emulator evidence. [Transfer runs](https://github.com/ElekLabs/digikit/blob/main/docs/plans/usb-fast-hardware.md#dt2-runs-2026-11-11) · [Mode switching](https://github.com/ElekLabs/digikit/blob/main/docs/findings/123-usb-takeover.md)",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Fast USB",
      "url": "https://github.com/ElekLabs/digikit/tree/main/modules/tools/usb-fast"
    },
    "links": [
      {
        "label": "Staging and platform limits",
        "url": "https://github.com/ElekLabs/digikit/blob/main/modules/tool/digikit/usb-fast/README.md"
      }
    ],
    "alias": "Fast USB",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "remote-control-debug-log-probe-collector",
    "name": "Remote control / Debug log / Probe collector",
    "author": "",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "digikit",
    "feature": "USB key/encoder input, runtime logging and DSP measurement.",
    "os": "1.17",
    "versions": [
      "1.17"
    ],
    "evidence": "Key presses, encoder turns and debug operations ran on a unit. The probe’s 31 Oct hardware test exposed a telemetry issue, with later work documented separately. [Remote evidence](https://github.com/ElekLabs/digikit/blob/main/docs/findings/114-stock-one-shot-playback.md) · [Probe evidence](https://github.com/ElekLabs/digikit/blob/main/docs/findings/101-module-step-word-on-hardware.md)",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Remote control",
      "url": "https://github.com/ElekLabs/digikit/tree/main/modules/tools/remote"
    },
    "links": [
      {
        "label": "Debug log",
        "url": "https://github.com/ElekLabs/digikit/tree/main/modules/tools/debug"
      },
      {
        "label": "Probe collector",
        "url": "https://github.com/ElekLabs/digikit/tree/main/modules/tools/probe"
      }
    ],
    "alias": "Remote control Debug log Probe collector",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "dt2-machine-lab",
    "name": "DT2 Machine Lab",
    "author": "lalzart",
    "kind": "Research",
    "model": "Digitakt II",
    "family": "",
    "feature": "**Sketch/BUF R8** has four volatile performance buffers, next-bar or immediate capture, stopped recording, automatic publication, live links or snapshot COPY/PASTE, and a red SONG recording light. **Managed Sketch** adds buffer settings, loading indicators, safe slot reservation, assignment, FREEZE and Sketchbook +Drive export. The combined source adds Capicola R2 for STRETCH and a selected-track keyboard arp that works with transport stopped. Earlier SINE/Plaits and Flex experiments are also documented.",
    "os": "**1.16**",
    "versions": [
      "1.16"
    ],
    "evidence": "The project records a 25 Oct user report for R8 on hardware. Managed Sketch and the corrected Capicola/ARP combination have emulator and native tests. Public source and build recipes are available.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "DT2 Machine Lab",
      "url": "https://github.com/lalzart/dt2-machine-lab/blob/main/docs/STATUS.md"
    },
    "links": [],
    "alias": "DT2 Machine Lab",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "dt2-capicola-retained-source",
    "name": "dt2-capicola retained source",
    "author": "hy3na-k1ng",
    "kind": "Research",
    "model": "Digitakt II",
    "family": "",
    "feature": "Standalone snapshot documents a per-track CAPI switch, independent pitch and time in STRETCH, interpolated REPITCH, tempo-synced REP/STR modes for SLICE and GRID, and up to 32 BARS. The Machine Lab integration uses the author’s STRETCH engine.",
    "os": "**1.16 and 1.17** in the standalone source documentation",
    "versions": [
      "1.16",
      "1.17"
    ],
    "evidence": "The original author reports testing on one unit, including a 1.17 diagnostic build. The original standalone repo did not resolve, and the linked source is the preserved snapshot.",
    "proof": "Hardware reported",
    "source": {
      "label": "dt2-capicola retained source",
      "url": "https://github.com/lalzart/dt2-machine-lab/tree/main/machines/capicola-reddit/upstream"
    },
    "links": [
      {
        "label": "Author’s hardware demo",
        "url": "https://www.reddit.com/r/Elektron/comments/1wyg27f/alternative_stretch_for_digitakt_2/"
      }
    ],
    "alias": "dt2-capicola retained source",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "all-in-one-development-checkpoint",
    "name": "All-in-One development checkpoint",
    "author": "Kári Garðarsson",
    "kind": "Research",
    "model": "Digitakt II",
    "family": "",
    "feature": "Keeps Plaits, Musical WAVE and zoom; adds SY FANG saw/pulse/sub bass with resonant filter, accent and glide, TWIN/FUSE/FUS2 repairs and A/B panel controls, and moves credits to Settings to retain stock intro timing.",
    "os": "**1.17**",
    "versions": [
      "1.17"
    ],
    "evidence": "Source publication. Exact combined candidate is unverified on hardware and requires staged inputs. The public All-in-One ZIP does not contain these changes.",
    "proof": "No unit test located",
    "source": {
      "label": "All-in-One development checkpoint",
      "url": "https://github.com/karigardarsson/digitakt-ii-research/tree/main/all-in-one"
    },
    "links": [],
    "alias": "All-in-One development checkpoint",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "digimod-advanced-stretching",
    "name": "digimod Advanced Stretching",
    "author": "endlea",
    "kind": "Research",
    "model": "Digitakt II",
    "family": "",
    "feature": "Experimental Signalsmith Stretch in the stock STRETCH machine, with SHORT for transients and HIGH for sustained material.",
    "os": "**1.16 development target**",
    "versions": [
      "1.16"
    ],
    "evidence": "Author reports emulator audio and a physical DSP performance failure: the implementation is too slow for real time on the unit. Excluded from the released five mods.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "digimod Advanced Stretching",
      "url": "https://github.com/endlea/digimod#what-were-working-on"
    },
    "links": [],
    "alias": "digimod Advanced Stretching",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "xslice",
    "name": "XSLICE",
    "author": "ElekLabs",
    "kind": "Research",
    "model": "Digitakt II",
    "family": "",
    "feature": "Early MANUAL SLICE clone exposing a dormant CFADE control.",
    "os": "**1.16** prototype with later **1.17** framework tests",
    "versions": [
      "1.16",
      "1.17"
    ],
    "evidence": "The knob and frame plumbing were demonstrated in emulation. The original prototype used an invalid ColdFire instruction on hardware, and the documented clone checks do not establish audible crossfade. [September handover](https://github.com/ElekLabs/digikit/blob/main/docs/handovers/HANDOVER-2026-09-22-machines-and-dsp-hooks.md)",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "XSLICE",
      "url": "https://github.com/ElekLabs/digikit/blob/main/docs/findings/02-machines-and-parameters.md"
    },
    "links": [],
    "alias": "XSLICE",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "cloudy-granular-engine",
    "name": "Cloudy granular engine",
    "author": "Fadedlimes",
    "kind": "Research",
    "model": "Digitakt II",
    "family": "",
    "feature": "Clouds-inspired granular DSP design and research into an extra machine slot.",
    "os": "**1.17** research",
    "versions": [
      "1.17"
    ],
    "evidence": "Design, architecture notes and a cold-boot failure post-mortem. The research repo has no working release or demonstrated granular audio on a unit.",
    "proof": "No unit test located",
    "source": {
      "label": "Cloudy granular engine",
      "url": "https://github.com/Fadedlimes/My-personal-Digitakt-II-reverse-engeneering-knowledge-base"
    },
    "links": [],
    "alias": "Cloudy granular engine",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "mezclando-extended",
    "name": "Mezclando extended",
    "author": "Oicul",
    "kind": "Research",
    "model": "Digitakt II",
    "family": "",
    "feature": "Planned DJ FX controls, track-level matching and pattern swapping.",
    "os": "**1.17** project",
    "versions": [
      "1.17"
    ],
    "evidence": "The author describes a separately shared development version. The public v1.0.0 asset documents the regular transition mode.",
    "proof": "No unit test located",
    "source": {
      "label": "Mezclando extended",
      "url": "https://github.com/Lucioic/mezclando#extended-version-in-development"
    },
    "links": [
      {
        "label": "FX page",
        "url": "https://github.com/Lucioic/mezclando#extended-version-in-development"
      }
    ],
    "alias": "Mezclando extended",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "digitakt-ii-firmware-research",
    "name": "Digitakt II firmware research",
    "author": "lalzart",
    "kind": "Research",
    "model": "Digitakt II",
    "family": "",
    "feature": "Maps update and boot, ColdFire/SHARC state exchange, sample resource ownership and transport, DSP audio/output routing, and parts of Overbridge.",
    "os": "**1.15C studied**",
    "versions": [
      "1.15C"
    ],
    "evidence": "Architecture documentation and board photos.",
    "proof": "Tool or documentation",
    "source": {
      "label": "Digitakt II firmware research",
      "url": "https://github.com/lalzart/digitakt-ii-firmware-research-public"
    },
    "links": [
      {
        "label": "Architecture documentation",
        "url": "https://github.com/lalzart/digitakt-ii-firmware-research-public/tree/main/docs/architecture"
      }
    ],
    "alias": "Digitakt II firmware research",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "elektron-emu",
    "name": "elektron-emu",
    "author": "xerydian",
    "kind": "Research",
    "model": "Digitakt II",
    "family": "",
    "feature": "VST3 running the real firmware, with virtual panel, audio and +Drive. Its engine is used by digimod’s Mac emulator.",
    "os": "The [standalone DT2 guide](https://github.com/xerydian/elektron-emu/tree/main/Digitakt-II) specifies **1.16**, Apple Silicon macOS or Windows.",
    "versions": [
      "1.16"
    ],
    "evidence": "Emulator.",
    "proof": "Emulator or host tests",
    "source": {
      "label": "elektron-emu",
      "url": "https://github.com/xerydian/elektron-emu"
    },
    "links": [],
    "alias": "elektron-emu",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "digislicer-v2-5",
    "name": "DIGISLICER v2.5",
    "author": "irpina",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Transient, grid and manual markers with waveform editing, +Drive slice layouts, trig-key playback and ping-pong. v2.5 adds forward time stretch with locks and LFO control, up to four stretched tracks at once.",
    "os": "1.53 / 1.54",
    "versions": [
      "1.53",
      "1.54"
    ],
    "evidence": "Release reports trying the exact files with digihealth on an MK1. The separate [Modwerk listing](https://modwerk.app/digitakt/module/digislicer/) describes its own older source pin.",
    "proof": "Hardware reported",
    "source": {
      "label": "DIGISLICER v2.5",
      "url": "https://github.com/irpina/digislicer/releases"
    },
    "links": [],
    "alias": "DIGISLICER v2.5"
  },
  {
    "id": "sample-snap-and-crossfade",
    "name": "Sample Snap and Crossfade",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Zero-crossing snap for start/end/loop markers and adjustable destructive-to-the-working-buffer loop crossfade in the recording editor with one undo.",
    "os": "1.53 / 1.54",
    "versions": [
      "1.53",
      "1.54"
    ],
    "evidence": "Author reports Core 2.1 build tested on MK1 on both versions, with save/load and a power cycle.",
    "proof": "Hardware reported",
    "source": {
      "label": "Sample Snap and Crossfade",
      "url": "https://modwerk.app/digitakt/module/sample-tools/"
    },
    "links": [],
    "alias": "Sample Snap and Crossfade"
  },
  {
    "id": "crossfader",
    "name": "Crossfader",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Equal-power mix between two groups of tracks and inputs. LEVEL or a MIDI CC moves the fader and the sends follow.",
    "os": "1.54",
    "versions": [
      "1.54"
    ],
    "evidence": "The combined LF03 precursor passed the author’s hardware checks. The standalone CF01 has emulator evidence.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Crossfader",
      "url": "https://modwerk.app/digitakt/module/crossfader/"
    },
    "links": [],
    "alias": "Crossfader"
  },
  {
    "id": "live-looper",
    "name": "Live Looper",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Captures a mono loop from the master or inputs, carries it across patterns and can save it through the trim editor. Tempo-following playback is available.",
    "os": "1.54",
    "versions": [
      "1.54"
    ],
    "evidence": "The author reports hardware testing of the combined LF03 and earlier standalone LL01 builds. The page describes current LL02 emulator checks.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Live Looper",
      "url": "https://modwerk.app/digitakt/module/live-looper/"
    },
    "links": [],
    "alias": "Live Looper"
  },
  {
    "id": "ram-record-and-playback",
    "name": "RAM Record and Playback",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "RAM-R1 records temporary mono master/input takes. RAM-P1 plays them with native sample controls.",
    "os": "1.53 / 1.54",
    "versions": [
      "1.53",
      "1.54"
    ],
    "evidence": "Author reports Core 2.1 hardware testing on MK1 including save/reload and a power cycle.",
    "proof": "Hardware reported",
    "source": {
      "label": "RAM Record and Playback",
      "url": "https://modwerk.app/digitakt/module/ram-machines/"
    },
    "links": [],
    "alias": "RAM Record and Playback"
  },
  {
    "id": "digi-expression",
    "name": "Digi Expression",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Per-track pitch bend, aftertouch, mod wheel, breath and velocity routing for external synths and audio tracks.",
    "os": "1.54",
    "versions": [
      "1.54"
    ],
    "evidence": "Upstream documents hardware testing of 0.12.4. The Modwerk page lists 0.13.0 experimental. [Upstream tests](https://github.com/tekomelu/Digi-Expression#status-and-tests)",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Digi Expression",
      "url": "https://modwerk.app/digitakt/module/midi-expression/"
    },
    "links": [],
    "alias": "Digi Expression"
  },
  {
    "id": "digisplash-v1-2",
    "name": "DigiSplash v1.2",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Custom boot artwork and animations, including the rare stock animation.",
    "os": "1.53",
    "versions": [
      "1.53"
    ],
    "evidence": "Release notes report a three-day hardware test across the MK1 Digitakt and Digitone builds.",
    "proof": "Hardware reported",
    "source": {
      "label": "DigiSplash v1.2",
      "url": "https://github.com/DigiAlchemydsp/DigiSplash/releases/tag/v1.2"
    },
    "links": [],
    "alias": "DigiSplash v1.2"
  },
  {
    "id": "digicandy-v1-0",
    "name": "DigiCandy v1.0",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Toggles a full-panel image overlay while playback continues.",
    "os": "1.53",
    "versions": [
      "1.53"
    ],
    "evidence": "Release reports a hardware test and documents a key retrigger issue.",
    "proof": "Hardware reported",
    "source": {
      "label": "DigiCandy v1.0",
      "url": "https://github.com/DigiAlchemydsp/DigiCandy/releases/tag/v1.0"
    },
    "links": [],
    "alias": "DigiCandy v1.0"
  },
  {
    "id": "dt-og",
    "name": "DT OG++",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Round-robin slices, POLY, internal MIDI loopback, Chain Recording, CFOO FM, portamento, legato and added filter/expression controls.",
    "os": "1.52A / 1.54",
    "versions": [
      "1.52A",
      "1.54"
    ],
    "evidence": "The active 1.54 source build has the full feature set. 1.52A is the earlier subset. See the build-specific notes.",
    "proof": "No unit test located",
    "source": {
      "label": "DT OG++",
      "url": "https://github.com/videomusik/dt_og_plus_plus"
    },
    "links": [],
    "alias": "DT OG++"
  },
  {
    "id": "vampire-manga-os",
    "name": "Vampire Manga OS",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "VM09 adds wavetable and drum machines, NEIGHBOR, DIGISLICER and a filter browser with an insert per track. B01 is a different build with three slots per track.",
    "os": "1.54 for VM09",
    "versions": [
      "1.54"
    ],
    "evidence": "VM09 release carries an author hardware claim alongside earlier emulator reports. The B01 README describes a public-testing build with hardware qualification open.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Vampire Manga OS",
      "url": "https://github.com/karlalex732-dotcom/VAMPIRE-MANGA-OS-for-Elektron-Digitakt-OG-and-Digitone-OG/releases/tag/VM09"
    },
    "links": [],
    "alias": "Vampire Manga OS"
  },
  {
    "id": "digi1-mods",
    "name": "digi1_mods",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Digi Mono synths, Digi Macro Plaits engines, DH-101, Digi Matrix LFO routing, Digi Utilities, Digi EQ and Digi Poly with voice borrowing. The repo retains the earlier [dt8poly](https://github.com/gdeo607/digi1_mods/tree/main/mods/dt8poly) and a Tone+FX port.",
    "os": "1.53 / 1.54, per asset",
    "versions": [
      "1.53",
      "1.54"
    ],
    "evidence": "Upstream table identifies which version of each mod ran on a unit. Several later versions have emulator evidence. [Modwerk Digi Poly build](https://modwerk.app/digitakt/module/digipoly/)",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "digi1_mods",
      "url": "https://github.com/gdeo607/digi1_mods#the-mods"
    },
    "links": [],
    "alias": "digi1_mods"
  },
  {
    "id": "digi-cmi",
    "name": "Digi CMI",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Fairlight-style eight-voice sample instrument using the MK1 audio tracks, with loop options, stereo spread and a wavetable made from the sample.",
    "os": "1.54",
    "versions": [
      "1.54"
    ],
    "evidence": "0.25 ran on the author’s unit on 12 Nov. The 0.26 voice-release fix has emulator evidence, with the DSP load effect awaiting a unit check. [Changelog](https://github.com/neutronrabbit/digicmi/blob/main/CHANGELOG.md)",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Digi CMI",
      "url": "https://github.com/neutronrabbit/digicmi"
    },
    "links": [],
    "alias": "Digi CMI"
  },
  {
    "id": "diginular-digigrain",
    "name": "diginular",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for diginular / digigrain. Two granular sample-playback projects. GRAIN in diginular supports up to eight windowed grains with spray and pitch spread.",
    "os": "1.54 / 1.53 respectively",
    "versions": [
      "1.54",
      "1.53"
    ],
    "evidence": "Shared audit notes for diginular / digigrain. diginular reports a physical run. digigrain documents emulator verification.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "diginular",
      "url": "https://github.com/Horhik/diginular"
    },
    "links": [],
    "alias": "diginular digigrain"
  },
  {
    "id": "reslicer-digipools",
    "name": "reslicer",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for reslicer / DigiPools. Beat-synced reslicing with shuffle, and a POOL machine that maps project samples across the chromatic keys, respectively.",
    "os": "reslicer 1.53 / 1.54 · DigiPools 1.54",
    "versions": [
      "1.53",
      "1.54",
      "1.54"
    ],
    "evidence": "Shared audit notes for reslicer / DigiPools. Public build recipes. Consult each project for its exact test scope.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "reslicer",
      "url": "https://github.com/tonyrewin/reslicer-digitakt"
    },
    "links": [],
    "alias": "reslicer DigiPools"
  },
  {
    "id": "digisophie-string-dt-fm",
    "name": "Digisophie",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for Digisophie / STRING / DT-FM. Metallic percussion, Karplus–Strong strings and a four-operator FM synth. These links lead to the original MK1 implementations.",
    "os": "1.53 / 1.54",
    "versions": [
      "1.53",
      "1.54"
    ],
    "evidence": "Shared audit notes for Digisophie / STRING / DT-FM. Author testing varies by version and machine. [Modwerk STRING](https://modwerk.app/digitakt/module/digistring/) documents its hardware-tested build.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Digisophie",
      "url": "https://github.com/soejrd/digisophie"
    },
    "links": [],
    "alias": "Digisophie STRING DT-FM"
  },
  {
    "id": "ob-1-modeldigi-x0x-say-it",
    "name": "OB-1",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for OB-1 / ModelDigi / x0x / SAY IT. OB-1 and Model D oscillator machines, 808/909 kick models and S.A.M. speech synthesis.",
    "os": "OB-1 1.53 / 1.54. Others 1.54.",
    "versions": [
      "1.53",
      "1.54",
      "1.54"
    ],
    "evidence": "Shared audit notes for OB-1 / ModelDigi / x0x / SAY IT. OB-1 publishes MK1 load measurements. x0x qualification is in progress. SAY IT documents emulator testing.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "OB-1",
      "url": "https://github.com/simonjohansson/elektrob-1"
    },
    "links": [],
    "alias": "OB-1 ModelDigi x0x SAY IT"
  },
  {
    "id": "neighbor-flex",
    "name": "NEIGHBOR",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for NEIGHBOR / Flex+. Route a track through another track’s processing, or route external/track audio with pitch shift and a scope.",
    "os": "NEIGHBOR 1.53 / 1.54 · Flex+ 1.54",
    "versions": [
      "1.53",
      "1.54",
      "1.54"
    ],
    "evidence": "Shared audit notes for NEIGHBOR / Flex+. Check the exact regular or FAST AUDIO asset and core requirements.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "NEIGHBOR",
      "url": "https://github.com/irpina/digineighbor"
    },
    "links": [],
    "alias": "NEIGHBOR Flex+"
  },
  {
    "id": "digifilter-filter-filter-fx",
    "name": "DigiFilter",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for DigiFilter / Filter+ / Filter+FX. Separate per-track filter/FX patches with six, 13 and seven modes respectively.",
    "os": "1.54 for the linked current MK1 builds",
    "versions": [
      "1.54"
    ],
    "evidence": "Shared audit notes for DigiFilter / Filter+ / Filter+FX. Per-project test evidence and CPU limits. The projects use overlapping filter selectors.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "DigiFilter",
      "url": "https://github.com/DigiAlchemydsp/DigiFilter"
    },
    "links": [],
    "alias": "DigiFilter Filter+ Filter+FX"
  },
  {
    "id": "tone-fx-pump",
    "name": "Tone+FX",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for Tone+FX / PUMP. Master effects and performance pages, and an SP-303 Vinyl Sim-style master compressor, respectively.",
    "os": "1.53 / 1.54",
    "versions": [
      "1.53",
      "1.54"
    ],
    "evidence": "Shared audit notes for Tone+FX / PUMP. PUMP author tested 1.54. Tone+FX has separate MK1 assets and version notes.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Tone+FX",
      "url": "https://github.com/DigiAlchemydsp/Tone-FX"
    },
    "links": [],
    "alias": "Tone+FX PUMP"
  },
  {
    "id": "digiseq-digisnake-direct-jump-trig-pages",
    "name": "DIGISEQ",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for DIGISEQ / DIGISNAKE / DIRECT JUMP / TRIG pages. Per-track alternative sequencers, next-step/next-bar pattern switching and a framework for TRIG-page generators. DIGISEQ includes SNAKE.",
    "os": "DIGISEQ / DIGISNAKE 1.53 / 1.54 · DIRECT JUMP 1.54 · TRIG pages 1.53",
    "versions": [
      "1.53",
      "1.54",
      "1.54",
      "1.53"
    ],
    "evidence": "Shared audit notes for DIGISEQ / DIGISNAKE / DIRECT JUMP / TRIG pages. Robbie reports MK1 runs for the 1.54 sequencer and switching mods. The TURING generator is referenced by TRIG pages and its linked repo did not resolve.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "DIGISEQ",
      "url": "https://github.com/ClaidArremer/digitakt-digiseq"
    },
    "links": [],
    "alias": "DIGISEQ DIGISNAKE DIRECT JUMP TRIG pages"
  },
  {
    "id": "sidecar-for-digitakt-digitakt-integrated-sidecar",
    "name": "Sidecar for Digitakt",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for Sidecar for Digitakt / Digitakt integrated sidecar. Expander control and a separate experiment with a Raspberry Pi TRX-B2 voice returned through a track.",
    "os": "1.53 / 1.54 for Sidecar · 1.54 for the integrated experiment",
    "versions": [
      "1.53",
      "1.54",
      "1.54"
    ],
    "evidence": "Shared audit notes for Sidecar for Digitakt / Digitakt integrated sidecar. Both report host/emulator work with physical Digitakt testing open.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Sidecar for Digitakt",
      "url": "https://github.com/trigcondition/sidecar-digitakt"
    },
    "links": [],
    "alias": "Sidecar for Digitakt Digitakt integrated sidecar"
  },
  {
    "id": "digihealth-digirta-digitakt-led-colours",
    "name": "digihealth",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for digihealth / digirta / Digitakt LED Colours. DSP acceleration and diagnostics, an octave-band analyser, and a saved LED theme editor with idle animations.",
    "os": "digihealth 1.53 / 1.54 · digirta 1.53 · LED Colours 1.54",
    "versions": [
      "1.53",
      "1.54",
      "1.53",
      "1.54"
    ],
    "evidence": "Shared audit notes for digihealth / digirta / Digitakt LED Colours. digihealth has hardware evidence. LED Colours is emulator-tested.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "digihealth",
      "url": "https://github.com/elekloader/digihealth"
    },
    "links": [],
    "alias": "digihealth digirta Digitakt LED Colours"
  },
  {
    "id": "cc-assignment-names-takt1ccname-cc-recall",
    "name": "CC Assignment Names",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for CC Assignment Names / takt1ccname / CC Recall. Two implementations of MIDI CC labeling, plus immediate re-sending of pattern CC values on reload or pattern change.",
    "os": "CC naming 1.53 / 1.54 · CC Recall 1.54",
    "versions": [
      "1.53",
      "1.54",
      "1.54"
    ],
    "evidence": "Shared audit notes for CC Assignment Names / takt1ccname / CC Recall. Mod-specific reports in the linked sources.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "CC Assignment Names",
      "url": "https://modwerk.app/digitakt/module/cc-names/"
    },
    "links": [],
    "alias": "CC Assignment Names takt1ccname CC Recall"
  },
  {
    "id": "digi-perform-euclidean-sequencing-midi-retrig-per-step-note-accumulator",
    "name": "Digi Perform",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for Digi Perform / Euclidean Sequencing / MIDI Retrig / Per-step Note Accumulator. Per-pattern macros, Euclidean rhythm generators, MIDI note repeats and per-step pitch accumulation.",
    "os": "1.53 / 1.54",
    "versions": [
      "1.53",
      "1.54"
    ],
    "evidence": "Shared audit notes for Digi Perform / Euclidean Sequencing / MIDI Retrig / Per-step Note Accumulator. The module pages record test scope and version-specific limits.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Digi Perform",
      "url": "https://modwerk.app/digitakt/module/digiperform/"
    },
    "links": [],
    "alias": "Digi Perform Euclidean Sequencing MIDI Retrig Per-step Note Accumulator"
  },
  {
    "id": "fx-track-input-pre-fader-sends-digichain",
    "name": "FX Track",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for FX Track / Input Pre-Fader Sends / digichain. MIDI control of FX, input sends independent of input level, and shared UI for Digi Mono and Digi Poly.",
    "os": "See each module. FX Track and Input Pre-Fader Sends target 1.54.",
    "versions": [
      "1.54"
    ],
    "evidence": "Shared audit notes for FX Track / Input Pre-Fader Sends / digichain. Check each module’s own report and conflicts.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "FX Track",
      "url": "https://modwerk.app/digitakt/module/fx-track/"
    },
    "links": [],
    "alias": "FX Track Input Pre-Fader Sends digichain"
  },
  {
    "id": "digidrum",
    "name": "Digidrum",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Early Machinedrum-inspired synth experiment.",
    "os": "1.53, alpha",
    "versions": [
      "1.53"
    ],
    "evidence": "Historical reference. The original repo did not resolve during this check. [Catalog record](https://github.com/70b185/Aggregat/blob/master/catalog/digitakt.md#digidrum)",
    "proof": "Historical",
    "source": {
      "label": "Digidrum",
      "url": "https://github.com/soejrd/digidrum"
    },
    "links": [],
    "alias": "Digidrum"
  },
  {
    "id": "modwerk-chord-arp",
    "name": "Chord Arp 0.1.1",
    "author": "",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "Modwerk",
    "feature": "Turns audio trigs into arpeggiated chords. Chord extensions through the 13th, thirteen note orders, trig-derived or fixed root, independent low/high octave limits, rhythm and groove, and per-trig chord, root and rhythm locks. SPAN and LATCH continue phrases through empty steps. Version 0.1.1 renames its draw export to avoid the Mute Latch linker collision; synthesis/sequencing behavior is unchanged. The rebuilt USB package keeps the panel open after pressing YES.",
    "os": "**1.17** · experimental",
    "versions": [
      "1.17"
    ],
    "evidence": "On 1 Dec Claptom-music reported image cd786737… passing on DT2 with Chord Arp 0.1.1, Mute Latch 0.1.0, Euclidean Scale 0.2.0 and Track Names 0.1.3: boot, all four pages, arpeggio, prepared mute transition while arp kept playing, and TYPE/ARP/playback after save/power-cycle. Other settings/locks were not rechecked on 0.1.1. Base d7ec4d3c; older base e88273ed loses Chord Arp archive data beside kit-data modules. Use the fixed reviewed base. Earlier QH17 evidence remains scoped to 0.1.0. On 18 Dec an owner tried the same-version rebuilt USB package (ef25f2ce…) on base 0.4.0. All four pages and encoders worked, including closing and reopening with values preserved. The mixed trial lost USB before Undo was confirmed. After reconnect the original set was back. Project recall, restart and base 0.3.0 were outside that trial.",
    "proof": "Hardware reported",
    "source": {
      "label": "Chord Arp 0.1.1",
      "url": "https://modwerk.app/digitakt-ii/module/chord-arp/"
    },
    "links": [
      {
        "label": "Detailed testing",
        "url": "https://github.com/repeat98/modwerk/blob/main/sdk/digitakt-ii/modules/chord-arp/TESTING.md"
      },
      {
        "label": "18 Dec rebuilt package test",
        "url": "https://github.com/repeat98/modwerk/blob/main/docs/verification/2026-12-14-digitakt-ii-usb-settings.md"
      }
    ],
    "alias": "Chord Arp 0.1.0 0.1.1 Mute Latch compatibility",
    "images": [
      {
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/main/sdk/digitakt-ii/modules/chord-arp/media/chord.png",
        "caption": "Project screenshot: Chord Arp 0.1.1 chord page in the digikit emulator."
      },
      {
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/main/sdk/digitakt-ii/modules/chord-arp/media/arp.png",
        "caption": "Project screenshot: Chord Arp 0.1.1 arp page in the digikit emulator."
      }
    ]
  },
  {
    "id": "modwerk-euclidean-scale",
    "name": "Euclidean Scale 0.2.1",
    "author": "",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "Modwerk",
    "feature": "Stock Euclidean audio notes follow the keyboard root and scale per track/pattern. Reroll repeatable melodies, set independent low/high octave bounds or AUTO, and preserve explicit trig overrides. Project save restores scale-follow, pitches and bounds. Version 0.2.1 preserves the rerolled melody when copying/pasting a pattern; rerolling the copy changes only the copy. Existing 0.2.0 melodies migrate without changing. The rebuilt USB package uses the active view to request redraws.",
    "os": "**1.17** · experimental",
    "versions": [
      "1.17"
    ],
    "evidence": "Author ES1 hardware report, 30 Nov (image 27cbb0e4…): old melodies kept, copied patterns kept the melody, rerolling copies left originals unchanged, and save/power-cycle retained both, beside Chord Arp and Track Names. Earlier O117 octave-bound and 44,392 ColdFire checks remain. No maximum-load/physical-timing pass; +Drive kit-load case and reroll counter wrap after 8,191 presses not tested. On 18 Dec an owner tried the same-version rebuilt USB package (25686d8a…) on base 0.4.0. SCF, LO and HI updated as the encoders turned during the mixed trial. The mixed trial lost USB before Undo was confirmed. After reconnect the original set was back. Project recall, restart and base 0.3.0 were outside that trial.",
    "proof": "Hardware reported",
    "source": {
      "label": "Euclidean Scale 0.2.1",
      "url": "https://modwerk.app/digitakt-ii/module/euclidean-scale/"
    },
    "links": [
      {
        "label": "Detailed testing",
        "url": "https://github.com/repeat98/modwerk/blob/main/sdk/digitakt-ii/modules/euclidean-scale/TESTING.md"
      },
      {
        "label": "18 Dec rebuilt package test",
        "url": "https://github.com/repeat98/modwerk/blob/main/docs/verification/2026-12-14-digitakt-ii-usb-settings.md"
      }
    ],
    "alias": "Euclidean Scale 0.2.0 0.2.1 copy paste melody",
    "images": [
      {
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/main/sdk/digitakt-ii/modules/euclidean-scale/media/euclidean-entry.png",
        "caption": "Project screenshot: Euclidean Scale 0.2.1 stock Euclidean entry page in the digikit emulator (ES1)."
      },
      {
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/main/sdk/digitakt-ii/modules/euclidean-scale/media/scf-rnn.png",
        "caption": "Project screenshot: Euclidean Scale 0.2.1 scale/reroll page in the digikit emulator (ES1)."
      }
    ]
  },
  {
    "id": "modwerk-mute-latch",
    "name": "Mute Latch 0.1.0",
    "author": "",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "Modwerk",
    "feature": "While holding FUNC, select PREP MUTES, then use PERFORM to arm them for the pattern wrap. Successive presses defer the change for one to four passes. The header shows armed state and passes left. Stock behavior is retained while stopped or without a selection. The USB package was rebuilt with the shared view fix.",
    "os": "**1.17** · experimental",
    "versions": [
      "1.17"
    ],
    "evidence": "Author informally reported the submitted package working on 16 November, including STOP while armed and 128 steps at 140 and 200 BPM. Changes follow the UI tick, so timing is not sample-accurate. Armed tracks are indicated by a header message. The change occurs on the second UI tick (about 30 Hz) of the first step. No armed-state trig LED display; FUNC+PERFORM is intercepted while active. On 1 Dec the four-module cd786737… image also passed prepared-mute switching while Chord Arp 0.1.1 kept playing; 0.1.0 Chord Arp had an export collision with Mute Latch. On 18 Dec an owner tried the same-version rebuilt USB package (ec893e28…) on base 0.4.0. MUTES ARMED appeared and the mute occurred at the pattern boundary during the mixed trial. The mixed trial lost USB before Undo was confirmed. After reconnect the original set was back. Project recall, restart and base 0.3.0 were outside that trial.",
    "proof": "Hardware reported",
    "source": {
      "label": "Mute Latch 0.1.0",
      "url": "https://modwerk.app/digitakt-ii/module/mute-latch/"
    },
    "links": [
      {
        "label": "18 Dec rebuilt package test",
        "url": "https://github.com/repeat98/modwerk/blob/main/docs/verification/2026-12-14-digitakt-ii-usb-settings.md"
      }
    ],
    "alias": "Mute Latch 0.1.0",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "modwerk-track-names",
    "name": "Track Names 0.1.3",
    "author": "",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "Modwerk",
    "feature": "Shows the first five characters of each track’s own name on Internal Mixer pages 2/5 and 3/5, with track numbers above the faders. Uses stock per-pattern names saved with the project. Native SETUP > RENAME supplies the names. PRESET defaults retain TRK labels; pop-ups remain above the labels. Drawing only, with no sequencer changes.",
    "os": "**1.17** · experimental",
    "versions": [
      "1.17"
    ],
    "evidence": "Author crisp909 reports about two hours on OS 1.17 with core 1.0 using the pinned 0.1.3 package. Names survived SAVE PROJECT and reload with PERFORM KIT off. PERFORM KIT on remains untested. Other mixer pages and pop-ups were checked. Emulator checks are also documented; no module screenshot is reproduced here. On 16 Dec the owner tried Track Names 0.1.3-experimental (60679644…) on installed 0.3.1 and undid it, restoring the five original modules. The trial did not Keep the package.",
    "proof": "Hardware reported",
    "source": {
      "label": "Track Names 0.1.3",
      "url": "https://modwerk.app/digitakt-ii/module/track-names/"
    },
    "links": [
      {
        "label": "0.3.1 Try/Undo report",
        "url": "https://github.com/repeat98/modwerk/blob/main/docs/verification/2026-12-16-digitakt-ii-boot-animation.md"
      }
    ],
    "alias": "Track Names 0.1.3",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "project-digigrain",
    "name": "digigrain",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for diginular / digigrain. Two granular sample-playback projects. GRAIN in diginular supports up to eight windowed grains with spray and pitch spread.",
    "os": "1.54 / 1.53 respectively",
    "versions": [
      "1.54",
      "1.53"
    ],
    "evidence": "Shared audit notes for diginular / digigrain. diginular reports a physical run. digigrain documents emulator verification.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "digigrain",
      "url": "https://github.com/lucykowal/digigrain"
    },
    "links": [],
    "alias": "diginular digigrain"
  },
  {
    "id": "project-digipools",
    "name": "DigiPools",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for reslicer / DigiPools. Beat-synced reslicing with shuffle, and a POOL machine that maps project samples across the chromatic keys, respectively.",
    "os": "reslicer 1.53 / 1.54 · DigiPools 1.54",
    "versions": [
      "1.53",
      "1.54",
      "1.54"
    ],
    "evidence": "Shared audit notes for reslicer / DigiPools. Public build recipes. Consult each project for its exact test scope.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "DigiPools",
      "url": "https://github.com/freeze157-prog/digipools"
    },
    "links": [],
    "alias": "reslicer DigiPools"
  },
  {
    "id": "project-string",
    "name": "STRING",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for Digisophie / STRING / DT-FM. Metallic percussion, Karplus–Strong strings and a four-operator FM synth. These links lead to the original MK1 implementations.",
    "os": "1.53 / 1.54",
    "versions": [
      "1.53",
      "1.54"
    ],
    "evidence": "Shared audit notes for Digisophie / STRING / DT-FM. Author testing varies by version and machine. [Modwerk STRING](https://modwerk.app/digitakt/module/digistring/) documents its hardware-tested build.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "STRING",
      "url": "https://github.com/Alez22/digistring"
    },
    "links": [],
    "alias": "Digisophie STRING DT-FM"
  },
  {
    "id": "project-dt-fm",
    "name": "DT-FM",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for Digisophie / STRING / DT-FM. Metallic percussion, Karplus–Strong strings and a four-operator FM synth. These links lead to the original MK1 implementations.",
    "os": "1.53 / 1.54",
    "versions": [
      "1.53",
      "1.54"
    ],
    "evidence": "Shared audit notes for Digisophie / STRING / DT-FM. Author testing varies by version and machine. [Modwerk STRING](https://modwerk.app/digitakt/module/digistring/) documents its hardware-tested build.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "DT-FM",
      "url": "https://github.com/mtalikka/DT-FM"
    },
    "links": [],
    "alias": "Digisophie STRING DT-FM"
  },
  {
    "id": "project-modeldigi",
    "name": "ModelDigi",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for OB-1 / ModelDigi / x0x / SAY IT. OB-1 and Model D oscillator machines, 808/909 kick models and S.A.M. speech synthesis.",
    "os": "OB-1 1.53 / 1.54. Others 1.54.",
    "versions": [
      "1.53",
      "1.54",
      "1.54"
    ],
    "evidence": "Shared audit notes for OB-1 / ModelDigi / x0x / SAY IT. OB-1 publishes MK1 load measurements. x0x qualification is in progress. SAY IT documents emulator testing.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "ModelDigi",
      "url": "https://github.com/simonjohansson/ModelDigi"
    },
    "links": [],
    "alias": "OB-1 ModelDigi x0x SAY IT"
  },
  {
    "id": "project-x0x",
    "name": "x0x",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for OB-1 / ModelDigi / x0x / SAY IT. OB-1 and Model D oscillator machines, 808/909 kick models and S.A.M. speech synthesis.",
    "os": "OB-1 1.53 / 1.54. Others 1.54.",
    "versions": [
      "1.53",
      "1.54",
      "1.54"
    ],
    "evidence": "Shared audit notes for OB-1 / ModelDigi / x0x / SAY IT. OB-1 publishes MK1 load measurements. x0x qualification is in progress. SAY IT documents emulator testing.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "x0x",
      "url": "https://github.com/simonjohansson/x0x"
    },
    "links": [],
    "alias": "OB-1 ModelDigi x0x SAY IT"
  },
  {
    "id": "project-say-it",
    "name": "SAY IT",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for OB-1 / ModelDigi / x0x / SAY IT. OB-1 and Model D oscillator machines, 808/909 kick models and S.A.M. speech synthesis.",
    "os": "OB-1 1.53 / 1.54. Others 1.54.",
    "versions": [
      "1.53",
      "1.54",
      "1.54"
    ],
    "evidence": "Shared audit notes for OB-1 / ModelDigi / x0x / SAY IT. OB-1 publishes MK1 load measurements. x0x qualification is in progress. SAY IT documents emulator testing.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "SAY IT",
      "url": "https://github.com/x2k77m1/sayit"
    },
    "links": [],
    "alias": "OB-1 ModelDigi x0x SAY IT"
  },
  {
    "id": "project-flex",
    "name": "Flex+",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for NEIGHBOR / Flex+. Route a track through another track’s processing, or route external/track audio with pitch shift and a scope.",
    "os": "NEIGHBOR 1.53 / 1.54 · Flex+ 1.54",
    "versions": [
      "1.53",
      "1.54",
      "1.54"
    ],
    "evidence": "Shared audit notes for NEIGHBOR / Flex+. Check the exact regular or FAST AUDIO asset and core requirements.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Flex+",
      "url": "https://github.com/DigiAlchemydsp/Flex-Plus"
    },
    "links": [],
    "alias": "NEIGHBOR Flex+"
  },
  {
    "id": "project-filter",
    "name": "Filter+",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for DigiFilter / Filter+ / Filter+FX. Separate per-track filter/FX patches with six, 13 and seven modes respectively.",
    "os": "1.54 for the linked current MK1 builds",
    "versions": [
      "1.54"
    ],
    "evidence": "Shared audit notes for DigiFilter / Filter+ / Filter+FX. Per-project test evidence and CPU limits. The projects use overlapping filter selectors.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Filter+",
      "url": "https://github.com/DigiAlchemydsp/FILTER-PLUS"
    },
    "links": [],
    "alias": "DigiFilter Filter+ Filter+FX"
  },
  {
    "id": "project-filter-fx",
    "name": "Filter+FX",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for DigiFilter / Filter+ / Filter+FX. Separate per-track filter/FX patches with six, 13 and seven modes respectively.",
    "os": "1.54 for the linked current MK1 builds",
    "versions": [
      "1.54"
    ],
    "evidence": "Shared audit notes for DigiFilter / Filter+ / Filter+FX. Per-project test evidence and CPU limits. The projects use overlapping filter selectors.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Filter+FX",
      "url": "https://github.com/DigiAlchemydsp/Filter-FX"
    },
    "links": [],
    "alias": "DigiFilter Filter+ Filter+FX"
  },
  {
    "id": "project-pump",
    "name": "PUMP",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "SP-303 Vinyl Sim-style master levelling compressor on main, headphone and USB output, replacing the stock compressor page. Standalone 1.4 remains available. GESTALT 1.0 integrates its successor with RADS distortion, WARM and gain reduction display and reads PUMP settings.",
    "os": "**1.53 / 1.54** · MK1 core 4.1",
    "versions": [
      "1.53",
      "1.54"
    ],
    "evidence": "The author reports MK1 1.54 hardware testing of PUMP. The included 1.53 build remains untested. The Mod Shop now offers the standalone 1.4 package pinned to d413873.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "PUMP",
      "url": "https://github.com/ClaidArremer/digitakt-pump"
    },
    "links": [
      {
        "label": "elekloader Mod Shop package",
        "url": "https://github.com/elekloader/shop/blob/main/catalog.json"
      }
    ],
    "alias": "Tone+FX PUMP",
    "images": [
      {
        "caption": "Project UI demo on Digitone MK1, shared PUMP page design.",
        "url": "https://raw.githubusercontent.com/ClaidArremer/digitakt-pump/d413873/docs/pump-page.gif"
      },
      {
        "caption": "Generic device photo of the stock Digitakt MK1 top panel, by Elektron.",
        "url": "https://altstrument.org/images/devices/elektron-digitakt.jpg"
      }
    ]
  },
  {
    "id": "project-digisnake",
    "name": "DIGISNAKE",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for DIGISEQ / DIGISNAKE / DIRECT JUMP / TRIG pages. Per-track alternative sequencers, next-step/next-bar pattern switching and a framework for TRIG-page generators. DIGISEQ includes SNAKE.",
    "os": "DIGISEQ / DIGISNAKE 1.53 / 1.54 · DIRECT JUMP 1.54 · TRIG pages 1.53",
    "versions": [
      "1.53",
      "1.54",
      "1.54",
      "1.53"
    ],
    "evidence": "Shared audit notes for DIGISEQ / DIGISNAKE / DIRECT JUMP / TRIG pages. Robbie reports MK1 runs for the 1.54 sequencer and switching mods. The TURING generator is referenced by TRIG pages and its linked repo did not resolve.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "DIGISNAKE",
      "url": "https://github.com/ClaidArremer/digitakt-digisnake"
    },
    "links": [],
    "alias": "DIGISEQ DIGISNAKE DIRECT JUMP TRIG pages"
  },
  {
    "id": "project-direct-jump",
    "name": "DIRECT JUMP",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for DIGISEQ / DIGISNAKE / DIRECT JUMP / TRIG pages. Per-track alternative sequencers, next-step/next-bar pattern switching and a framework for TRIG-page generators. DIGISEQ includes SNAKE.",
    "os": "DIGISEQ / DIGISNAKE 1.53 / 1.54 · DIRECT JUMP 1.54 · TRIG pages 1.53",
    "versions": [
      "1.53",
      "1.54",
      "1.54",
      "1.53"
    ],
    "evidence": "Shared audit notes for DIGISEQ / DIGISNAKE / DIRECT JUMP / TRIG pages. Robbie reports MK1 runs for the 1.54 sequencer and switching mods. The TURING generator is referenced by TRIG pages and its linked repo did not resolve.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "DIRECT JUMP",
      "url": "https://github.com/ClaidArremer/digitakt-directjump"
    },
    "links": [],
    "alias": "DIGISEQ DIGISNAKE DIRECT JUMP TRIG pages"
  },
  {
    "id": "project-trig-pages",
    "name": "TRIG pages",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for DIGISEQ / DIGISNAKE / DIRECT JUMP / TRIG pages. Per-track alternative sequencers, next-step/next-bar pattern switching and a framework for TRIG-page generators. DIGISEQ includes SNAKE.",
    "os": "DIGISEQ / DIGISNAKE 1.53 / 1.54 · DIRECT JUMP 1.54 · TRIG pages 1.53",
    "versions": [
      "1.53",
      "1.54",
      "1.54",
      "1.53"
    ],
    "evidence": "Shared audit notes for DIGISEQ / DIGISNAKE / DIRECT JUMP / TRIG pages. Robbie reports MK1 runs for the 1.54 sequencer and switching mods. The TURING generator is referenced by TRIG pages and its linked repo did not resolve.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "TRIG pages",
      "url": "https://github.com/digitaktplus/trig-pages"
    },
    "links": [],
    "alias": "DIGISEQ DIGISNAKE DIRECT JUMP TRIG pages"
  },
  {
    "id": "project-digitakt-integrated-sidecar",
    "name": "Digitakt integrated sidecar",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for Sidecar for Digitakt / Digitakt integrated sidecar. Expander control and a separate experiment with a Raspberry Pi TRX-B2 voice returned through a track.",
    "os": "1.53 / 1.54 for Sidecar · 1.54 for the integrated experiment",
    "versions": [
      "1.53",
      "1.54",
      "1.54"
    ],
    "evidence": "Shared audit notes for Sidecar for Digitakt / Digitakt integrated sidecar. Both report host/emulator work with physical Digitakt testing open.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Digitakt integrated sidecar",
      "url": "https://github.com/soejrd/digitakt-sidecar"
    },
    "links": [],
    "alias": "Sidecar for Digitakt Digitakt integrated sidecar"
  },
  {
    "id": "project-digirta",
    "name": "digirta",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for digihealth / digirta / Digitakt LED Colours. DSP acceleration and diagnostics, an octave-band analyser, and a saved LED theme editor with idle animations.",
    "os": "digihealth 1.53 / 1.54 · digirta 1.53 · LED Colours 1.54",
    "versions": [
      "1.53",
      "1.54",
      "1.53",
      "1.54"
    ],
    "evidence": "Shared audit notes for digihealth / digirta / Digitakt LED Colours. digihealth has hardware evidence. LED Colours is emulator-tested.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "digirta",
      "url": "https://github.com/Alez22/digirta"
    },
    "links": [],
    "alias": "digihealth digirta Digitakt LED Colours"
  },
  {
    "id": "project-digitakt-led-colours",
    "name": "Digitakt LED Colours",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for digihealth / digirta / Digitakt LED Colours. DSP acceleration and diagnostics, an octave-band analyser, and a saved LED theme editor with idle animations.",
    "os": "digihealth 1.53 / 1.54 · digirta 1.53 · LED Colours 1.54",
    "versions": [
      "1.53",
      "1.54",
      "1.53",
      "1.54"
    ],
    "evidence": "Shared audit notes for digihealth / digirta / Digitakt LED Colours. digihealth has hardware evidence. LED Colours is emulator-tested.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Digitakt LED Colours",
      "url": "https://github.com/ceredmeat/DIGITAKT-LED-COLORS"
    },
    "links": [],
    "alias": "digihealth digirta Digitakt LED Colours"
  },
  {
    "id": "project-takt1ccname",
    "name": "takt1ccname",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for CC Assignment Names / takt1ccname / CC Recall. Two implementations of MIDI CC labeling, plus immediate re-sending of pattern CC values on reload or pattern change.",
    "os": "CC naming 1.53 / 1.54 · CC Recall 1.54",
    "versions": [
      "1.53",
      "1.54",
      "1.54"
    ],
    "evidence": "Shared audit notes for CC Assignment Names / takt1ccname / CC Recall. Mod-specific reports in the linked sources.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "takt1ccname",
      "url": "https://github.com/triode-the-andrewsarchus/takt1ccname"
    },
    "links": [],
    "alias": "CC Assignment Names takt1ccname CC Recall"
  },
  {
    "id": "project-cc-recall",
    "name": "CC Recall",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for CC Assignment Names / takt1ccname / CC Recall. Two implementations of MIDI CC labeling, plus immediate re-sending of pattern CC values on reload or pattern change.",
    "os": "CC naming 1.53 / 1.54 · CC Recall 1.54",
    "versions": [
      "1.53",
      "1.54",
      "1.54"
    ],
    "evidence": "Shared audit notes for CC Assignment Names / takt1ccname / CC Recall. Mod-specific reports in the linked sources.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "CC Recall",
      "url": "https://modwerk.app/digitakt/module/cc-recall/"
    },
    "links": [],
    "alias": "CC Assignment Names takt1ccname CC Recall"
  },
  {
    "id": "project-euclidean-sequencing",
    "name": "Euclidean Sequencing",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for Digi Perform / Euclidean Sequencing / MIDI Retrig / Per-step Note Accumulator. Per-pattern macros, Euclidean rhythm generators, MIDI note repeats and per-step pitch accumulation.",
    "os": "1.53 / 1.54",
    "versions": [
      "1.53",
      "1.54"
    ],
    "evidence": "Shared audit notes for Digi Perform / Euclidean Sequencing / MIDI Retrig / Per-step Note Accumulator. The module pages record test scope and version-specific limits.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Euclidean Sequencing",
      "url": "https://modwerk.app/digitakt/module/euclidean/"
    },
    "links": [],
    "alias": "Digi Perform Euclidean Sequencing MIDI Retrig Per-step Note Accumulator"
  },
  {
    "id": "project-midi-retrig",
    "name": "MIDI Retrig",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for Digi Perform / Euclidean Sequencing / MIDI Retrig / Per-step Note Accumulator. Per-pattern macros, Euclidean rhythm generators, MIDI note repeats and per-step pitch accumulation.",
    "os": "1.53 / 1.54",
    "versions": [
      "1.53",
      "1.54"
    ],
    "evidence": "Shared audit notes for Digi Perform / Euclidean Sequencing / MIDI Retrig / Per-step Note Accumulator. The module pages record test scope and version-specific limits.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "MIDI Retrig",
      "url": "https://modwerk.app/digitakt/module/midi-retrig/"
    },
    "links": [],
    "alias": "Digi Perform Euclidean Sequencing MIDI Retrig Per-step Note Accumulator"
  },
  {
    "id": "project-per-step-note-accumulator",
    "name": "Per-step Note Accumulator",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for Digi Perform / Euclidean Sequencing / MIDI Retrig / Per-step Note Accumulator. Per-pattern macros, Euclidean rhythm generators, MIDI note repeats and per-step pitch accumulation.",
    "os": "1.53 / 1.54",
    "versions": [
      "1.53",
      "1.54"
    ],
    "evidence": "Shared audit notes for Digi Perform / Euclidean Sequencing / MIDI Retrig / Per-step Note Accumulator. The module pages record test scope and version-specific limits.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Per-step Note Accumulator",
      "url": "https://modwerk.app/digitakt/module/note-accumulator/"
    },
    "links": [],
    "alias": "Digi Perform Euclidean Sequencing MIDI Retrig Per-step Note Accumulator"
  },
  {
    "id": "project-input-pre-fader-sends",
    "name": "Input Pre-Fader Sends",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for FX Track / Input Pre-Fader Sends / digichain. MIDI control of FX, input sends independent of input level, and shared UI for Digi Mono and Digi Poly.",
    "os": "See each module. FX Track and Input Pre-Fader Sends target 1.54.",
    "versions": [
      "1.54"
    ],
    "evidence": "Shared audit notes for FX Track / Input Pre-Fader Sends / digichain. Check each module’s own report and conflicts.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Input Pre-Fader Sends",
      "url": "https://modwerk.app/digitakt/module/input-prefader/"
    },
    "links": [],
    "alias": "FX Track Input Pre-Fader Sends digichain"
  },
  {
    "id": "project-digichain",
    "name": "digichain",
    "author": "",
    "kind": "Firmware",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Shared audit notes for FX Track / Input Pre-Fader Sends / digichain. MIDI control of FX, input sends independent of input level, and shared UI for Digi Mono and Digi Poly.",
    "os": "See each module. FX Track and Input Pre-Fader Sends target 1.54.",
    "versions": [
      "1.54"
    ],
    "evidence": "Shared audit notes for FX Track / Input Pre-Fader Sends / digichain. Check each module’s own report and conflicts.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "digichain",
      "url": "https://modwerk.app/digitakt/module/digichain/"
    },
    "links": [],
    "alias": "FX Track Input Pre-Fader Sends digichain"
  },
  {
    "id": "elekloader-dt2-development",
    "name": "elekloader DT2 core 1.2 (released)",
    "author": "elekloader contributors",
    "kind": "Tool",
    "model": "Digitakt II",
    "family": "elekloader",
    "feature": "Development source adds frame values, key LEDs, project/kit data and value rows (1.1), then filesystem readiness, project-slot writes, save/load, crash and SysEx events, restart/tasks and filesystem/UI/SysEx exports for TELOS on-unit linking (1.2).",
    "os": "**1.17** · development source",
    "versions": [
      "1.17"
    ],
    "evidence": "Previously source-only 1.1/1.2 functionality now ships in elekloader 0.12.1 (4 Dec), with rebuilt core bytes. No exact new-core DT2 unit pass located. This upstream core is distinct from gdeo607’s 1.3 fork.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Released DT2 core 1.2",
      "url": "https://github.com/elekloader/elekloader/releases/tag/v0.12.1"
    },
    "links": [],
    "alias": "TELOS core-dt2 1.1 1.2",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "digikit-lfo-shapes-1",
    "name": "LFO Shapes 1",
    "author": "digikit",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "digikit",
    "feature": "Seven additional WAVE shapes on all three track LFOs: STP4 staircase, PULS 25% pulse, HSIN half-sine, ABSN rectified sine, SOFT square, DUCK and WOBL. Loaded from the card; requires the lfo service. Now available in the web Modules catalog as a tool. Shape keys retain their wave-number assignment across boots. With the module absent, a saved custom shape falls back to triangle. A missing LFO service shows ERR and runs RAND.",
    "os": "1.17",
    "versions": [
      "1.17"
    ],
    "evidence": "DT2 support and packing are documented. The published numerical output report shown is for the DN2 emulator. A hardware pass for this exact DT2 module was not located as of 27 Nov. Treat as experimental source/module, not a newly hardware-qualified build.",
    "proof": "Emulator or host tests",
    "source": {
      "label": "Module source and tests",
      "url": "https://github.com/ElekLabs/digikit/blob/main/modules/lfo-shape/digikit/lfo_shapes_1/README.md"
    },
    "links": [
      {
        "label": "Web module catalog",
        "url": "https://eleklabs.github.io/digikit/modules/"
      }
    ],
    "alias": "LFO Shapes 1",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "digikit-ascend",
    "name": "Ascend 0.1.0",
    "author": "digikit",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "digikit",
    "feature": "Send effect: stereo barber-pole phaser whose notches rise or fall continuously. RATE 0.04–0.30 Hz, DIR for direction or stopping the sweep, DENS for notch spacing, DEPTH and MIX return level.",
    "os": "**1.17** · experimental digikit runtime module",
    "versions": [
      "1.17"
    ],
    "evidence": "Added 28 Nov. SHARC-rig sound/send-adapter tests and DT2 emulator loading reported. Initial DT2 metadata capture was blocked at DSP_LOADING. On 29 Nov the ten hardware checks passed on Digitone II, not Digitakt II. No DT2 physical pass found.",
    "proof": "Emulator or host tests",
    "source": {
      "label": "Ascend 0.1.0",
      "url": "https://github.com/ElekLabs/digikit/tree/main/modules/fx/digikit/ascend"
    },
    "links": [],
    "alias": "Ascend 0.1.0",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "digikit-project-manager",
    "name": "Project manager 0.1.0",
    "author": "digikit",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "digikit",
    "feature": "SETTINGS > DIGIKIT > Project Manager shows the active project slot, name and digikit save state. Workbench lists projects, save stamps, recorded modules and saved module settings. Current source adds Raw hex/ASCII, decoded sections/checksum and Save selected exports of digikit .dkp files to the computer. Device inspection is read-only; these exports are digikit project data, not a complete stock sample/project backup. Current source pages through all modules recorded in a project instead of stopping at a single bounded reply.",
    "os": "**1.17** · experimental digikit runtime module",
    "versions": [
      "1.17"
    ],
    "evidence": "Experimental source and catalog module; host logic/UI tests. The USB target workflow using project-manager was demonstrated on DN2 on 29 Nov; DT2 project-flow checks are emulator evidence. No specific DT2 hardware acceptance located. The paged-list change has a UI test; no new DT2 hardware pass located.",
    "proof": "Emulator or host tests",
    "source": {
      "label": "Project manager 0.1.0",
      "url": "https://github.com/ElekLabs/digikit/tree/main/modules/tool/digikit/project-manager"
    },
    "links": [
      {
        "label": "Current DIGIKIT menu integration",
        "url": "https://github.com/ElekLabs/digikit/blob/main/runtime/apps/digikit-menu/README.md"
      }
    ],
    "alias": "Project manager 0.1.0",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "digikit-track-manager",
    "name": "Track manager 0.1.1",
    "author": "digikit",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "digikit",
    "feature": "SETTINGS > DIGIKIT > Track Manager provides an 8-column track grid, direct trig-key selection and a stock naming dialog up to 15 characters. Hold TRK+YES for the active track name hint. Names are a device-wide list in module settings for now, not per-project stock track names; distinct from Modwerk Track Names. Version 0.1.1 moves the name-hint shortcut to the runtime shortcut service and declares its action; naming behavior is unchanged.",
    "os": "**1.17** · experimental digikit runtime module",
    "versions": [
      "1.17"
    ],
    "evidence": "Cataloged experimental runtime module for DT2 1.17. Host tests cover names and cursor logic. No module-specific Digitakt II physical acceptance located.",
    "proof": "Emulator or host tests",
    "source": {
      "label": "Track manager 0.1.1",
      "url": "https://github.com/ElekLabs/digikit/tree/main/modules/tool/digikit/track-manager"
    },
    "links": [
      {
        "label": "Current DIGIKIT menu integration",
        "url": "https://github.com/ElekLabs/digikit/blob/main/runtime/apps/digikit-menu/README.md"
      }
    ],
    "alias": "Track manager 0.1.0 0.1.1",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "digitakt-ii-qol-1-0-0",
    "name": "Digitakt II QoL 1.0.0",
    "author": "Kári Garðarsson",
    "kind": "Firmware",
    "model": "Digitakt II",
    "family": "Digitakt II QoL",
    "feature": "18 opt-in switches: Smart Clipboard (copy type/source); Safe Paste with destination/source confirmation and native Undo; Safe Clear; Pattern Preview; Next Pattern Name; Direct PTN Jump; Dirty Pattern indicator; per-project Pattern Colors; per-project Track Colors; session-only Track Labels (5 characters); P-lock Colors; Microtiming Colors; Page Activity; MIDI Activity; Active LFO marks; Modified Param Dot; Real Units; Encoder Fine Mode. Additional actions set Piano/Piano C colors and compare saved/current ONESHOT STRT base values. All switches initially OFF; ON/OFF preferences persist. Direct jump is for single-pattern selections on internal clock; Song Mode, chains and external clock retain stock behavior. Track/pattern colors require a project saved to a +Drive slot. Windows x64 builder offers QoL alone, Sample Editing alone, or both. Combined edition adds 1–64× zoom/pan, SmartSlice, SampleLAB chop/trim/export and SLICE CFADE 0–127 (loop wrap, not cross-slice). Demo projects and CC0 CHOP ME break included.",
    "os": "**1.17** · Windows 10/11 x64 builder; exact stock input · macOS 15+ preview for Apple Silicon and Intel",
    "versions": [
      "1.17"
    ],
    "evidence": "Released 3 Dec. Author development-unit observations cover playback, P-lock/PAGE colors, Safe Paste cancellation/Undo and saved/current STRT comparison across several builds without instrument hash readback. Final QoL-only (be4b0135…) and combined (3e8b726e…) outputs were reproduced by the Windows EXE and checked in the emulator. Exact-final-build LEDs/OLED, persistence and A03 audibility still await physical records; one later combined development session had an empty T1 sample field and was silent. Sample-Editing-only remains byte-identical to the 5 Nov accepted hardware image (880d810f…). The 8 Dec macOS preview passed GUI, resource and invalid-input checks on both architectures. Exact stock-input output parity for that QoL preview remains pending. The 17 Dec standalone Sample Editing Pack has separate Mac validation.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Digitakt II QoL 1.0.0 release",
      "url": "https://github.com/karigardarsson/digitakt-ii-research/releases/tag/dt2-qol-v1.0.0"
    },
    "links": [
      {
        "label": "Full controls",
        "url": "https://github.com/karigardarsson/digitakt-ii-research/blob/main/qol/how-to.md"
      },
      {
        "label": "Verification and open checks",
        "url": "https://github.com/karigardarsson/digitakt-ii-research/blob/main/qol/VERIFICATION.md"
      },
      {
        "label": "QoL macOS preview and validation limits",
        "url": "https://github.com/karigardarsson/digitakt-ii-research/releases/tag/v1.0.0-macos-preview"
      }
    ],
    "alias": "QoL workflow clipboard safe paste clear colors dirty pattern fine encoder",
    "images": [
      {
        "url": "https://raw.githubusercontent.com/karigardarsson/digitakt-ii-research/dt2-qol-v1.0.0/qol/media/track-color-saved.png",
        "caption": "Project screenshot: QoL track-color editor, final combined build in the emulator."
      },
      {
        "url": "https://raw.githubusercontent.com/karigardarsson/digitakt-ii-research/dt2-qol-v1.0.0/qol/media/pattern-color-saved.png",
        "caption": "Project screenshot: QoL pattern-color editor, final combined build in the emulator."
      }
    ]
  },
  {
    "id": "telos-digitakt-ii",
    "name": "TELOS 0.4 — Digitakt II",
    "author": "elekloader",
    "kind": "Tool",
    "model": "Digitakt II",
    "family": "TELOS",
    "feature": "Flash a base once, then upload compatible .elemod/.modwerk files over USB and link enabled mods at boot. SETTINGS > MODS (TELOS) toggles modules and applies/restarts. Stores files at /telos/store on +Drive; projects remember their mod list and offer LOAD PROJECT MODS? when needed. Early-crash guard supplies a boot without mods. Store and project lists use files, not raw card sectors. Only compatible linker/table/resource combinations are accepted; it does not make arbitrary firmware patches interchangeable.",
    "os": "**1.17** · upstream core-dt2 **1.2+**, TELOS-aware builder",
    "versions": [
      "1.17"
    ],
    "evidence": "The official 0.4 DT2 README and shop entry retain emulator-only status. Upload/list, boot-link, toggling/restart, crash-guard and project-mod recall have emulator evidence. New community evidence from Advanced Sequencer reports 0.2.2 parameters/locks surviving TELOS reboot on 21 Dec and 0.2.3 pre-roll/live recording under TELOS store loading on 23 Dec. These are scoped dependent-project reports. TELOS’s 300-tick guard duration and the full stock modified-project prompt remain unverified. The renamed 0.2.6/Base Expander packages have separate loading acceptance open.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "TELOS Digitakt II documentation",
      "url": "https://github.com/elekloader/telos/tree/main/digitakt2"
    },
    "links": [
      {
        "label": "Release files",
        "url": "https://github.com/elekloader/telos/releases/tag/v0.4"
      },
      {
        "label": "Dependent project hardware and TELOS records",
        "url": "https://github.com/tnecul/dt2-advanced-sequencer/blob/main/docs/VERIFICATION.md"
      }
    ],
    "alias": "TELOS loader runtime flash once modules store",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "modwerk-airwindows-chorus",
    "name": "Air Chorus 0.1.0-experimental",
    "author": "Modwerk / repeat98",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "Modwerk",
    "feature": "Airwindows Chris Johnson Chorus with speed, range and depth for stereo widening. Send only; one instance. Assignments and settings follow the kit. Four distinct effects fit in eight kit slots: insert one, send two. Stop playback before saving the module set.",
    "os": "**1.17** · Modwerk 0.3.0/0.3.1 or later FX-capable base",
    "versions": [
      "1.17"
    ],
    "evidence": "Owner DT2 development-unit record, 12 Dec: A03, one instance, 61.30% mean / 65.23% peak total DSP, short playback on OS 1.17. Measurements used development controllers; the active-pattern test on the exact 0.3.0 release controller remains open. The 13 Dec package procedure checked software and package identity without a unit or emulator; it is not a new hardware pass. On 16 Dec the owner also reported this package restored and live after booting 0.3.1. That check covered restored state. Its individual audio performance measurements still come from the earlier development build.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Air Chorus",
      "url": "https://modwerk.app/digitakt-ii/module/airwindows-chorus/"
    },
    "links": [
      {
        "label": "Source / build requirements",
        "url": "https://github.com/repeat98/modwerk/tree/main/sdk/digitakt-ii/modules/airwindows-chorus"
      },
      {
        "label": "Exact package and hardware record",
        "url": "https://github.com/repeat98/modwerk/blob/main/sdk/digitakt-ii/modules/airwindows-chorus/TESTING.md"
      },
      {
        "label": "0.3.1 restoration test",
        "url": "https://github.com/repeat98/modwerk/blob/main/docs/verification/2026-12-16-digitakt-ii-boot-animation.md"
      }
    ],
    "alias": "Air Chorus Modwerk USB effect airwindows-chorus",
    "images": [
      {
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/1500a30a68f091074d7326d3a7adaf7daac2048f/sdk/digitakt-ii/modules/airwindows-chorus/media/controls.png",
        "caption": "Project screenshot: Air Chorus OLED captured over USB from development controller 92ea33af; not a photograph or a release-controller test."
      },
      {
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/1500a30a68f091074d7326d3a7adaf7daac2048f/sdk/digitakt-ii/modules/airwindows-chorus/media/thumbnail.svg",
        "caption": "Conceptual project artwork: Air Chorus catalog thumbnail; not a device screenshot or test evidence."
      }
    ]
  },
  {
    "id": "modwerk-fet76",
    "name": "FET76 0.1.0-experimental",
    "author": "Modwerk / repeat98",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "Modwerk",
    "feature": "Fast FET peak limiter with input/output, attack, release, ratio, wet/dry mix and revision selection. Track insert or send. Assignments and settings follow the kit. Four distinct effects fit in eight kit slots: insert one, send two. Stop playback before saving the module set.",
    "os": "**1.17** · Modwerk 0.3.0/0.3.1 or later FX-capable base",
    "versions": [
      "1.17"
    ],
    "evidence": "Owner DT2 development-unit record, 12 Dec: A03, one instance, 62.38% mean / 68.70% peak total DSP, short playback on OS 1.17. Measurements used development controllers; the active-pattern test on the exact 0.3.0 release controller remains open. The 13 Dec package procedure checked software and package identity without a unit or emulator; it is not a new hardware pass. On 16 Dec the owner also reported this package restored and live after booting 0.3.1. That check covered restored state. Its individual audio performance measurements still come from the earlier development build.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "FET76",
      "url": "https://modwerk.app/digitakt-ii/module/fet76/"
    },
    "links": [
      {
        "label": "Source / build requirements",
        "url": "https://github.com/repeat98/modwerk/tree/main/sdk/digitakt-ii/modules/fet76"
      },
      {
        "label": "Exact package and hardware record",
        "url": "https://github.com/repeat98/modwerk/blob/main/sdk/digitakt-ii/modules/fet76/TESTING.md"
      },
      {
        "label": "0.3.1 restoration test",
        "url": "https://github.com/repeat98/modwerk/blob/main/docs/verification/2026-12-16-digitakt-ii-boot-animation.md"
      }
    ],
    "alias": "FET76 Modwerk USB effect fet76",
    "images": [
      {
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/1500a30a68f091074d7326d3a7adaf7daac2048f/sdk/digitakt-ii/modules/fet76/media/controls.png",
        "caption": "Project screenshot: FET76 OLED captured over USB from development controller 92ea33af; not a photograph or a release-controller test."
      },
      {
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/1500a30a68f091074d7326d3a7adaf7daac2048f/sdk/digitakt-ii/modules/fet76/media/thumbnail.svg",
        "caption": "Conceptual project artwork: FET76 catalog thumbnail; not a device screenshot or test evidence."
      }
    ]
  },
  {
    "id": "modwerk-flanger",
    "name": "TZ Flanger 0.1.0-experimental",
    "author": "Modwerk / repeat98",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "Modwerk",
    "feature": "Through-zero flanging with speed, depth, feedback, manual centre, wet/dry mix, track-speed sync and polarity. Track insert or send. Assignments and settings follow the kit. Four distinct effects fit in eight kit slots: insert one, send two. Stop playback before saving the module set.",
    "os": "**1.17** · Modwerk 0.3.0/0.3.1 or later FX-capable base",
    "versions": [
      "1.17"
    ],
    "evidence": "Owner DT2 development-unit record, 12 Dec: A03, one instance, 62.78% mean / 69.35% peak total DSP, short playback on OS 1.17. Measurements used development controllers; the active-pattern test on the exact 0.3.0 release controller remains open. The 13 Dec package procedure checked software and package identity without a unit or emulator; it is not a new hardware pass. USB dropped after the takes; a power cycle restored communication. Cause was not established.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "TZ Flanger",
      "url": "https://modwerk.app/digitakt-ii/module/flanger/"
    },
    "links": [
      {
        "label": "Source / build requirements",
        "url": "https://github.com/repeat98/modwerk/tree/main/sdk/digitakt-ii/modules/flanger"
      },
      {
        "label": "Exact package and hardware record",
        "url": "https://github.com/repeat98/modwerk/blob/main/sdk/digitakt-ii/modules/flanger/TESTING.md"
      }
    ],
    "alias": "TZ Flanger Modwerk USB effect flanger",
    "images": [
      {
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/1500a30a68f091074d7326d3a7adaf7daac2048f/sdk/digitakt-ii/modules/flanger/media/controls.png",
        "caption": "Project screenshot: TZ Flanger OLED captured over USB from development controller 92ea33af; not a photograph or a release-controller test."
      },
      {
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/1500a30a68f091074d7326d3a7adaf7daac2048f/sdk/digitakt-ii/modules/flanger/media/thumbnail.svg",
        "caption": "Conceptual project artwork: TZ Flanger catalog thumbnail; not a device screenshot or test evidence."
      }
    ]
  },
  {
    "id": "modwerk-fuzzbox",
    "name": "Fuzzbox 0.1.0-experimental",
    "author": "Modwerk / repeat98",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "Modwerk",
    "feature": "Four fuzz voicings including sustain and octave-up; distortion, tone, output volume, wet/dry mix and sputtering decay. Track insert or send. Assignments and settings follow the kit. Four distinct effects fit in eight kit slots: insert one, send two. Stop playback before saving the module set.",
    "os": "**1.17** · Modwerk 0.3.0/0.3.1 or later FX-capable base",
    "versions": [
      "1.17"
    ],
    "evidence": "Owner DT2 development-unit record, 12 Dec: A03, one instance, 62.60% mean / 69.22% peak total DSP, short playback on OS 1.17. Measurements used development controllers; the active-pattern test on the exact 0.3.0 release controller remains open. The 13 Dec package procedure checked software and package identity without a unit or emulator; it is not a new hardware pass. On 16 Dec the owner also reported this package restored and live after booting 0.3.1. That check covered restored state. Its individual audio performance measurements still come from the earlier development build.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Fuzzbox",
      "url": "https://modwerk.app/digitakt-ii/module/fuzzbox/"
    },
    "links": [
      {
        "label": "Source / build requirements",
        "url": "https://github.com/repeat98/modwerk/tree/main/sdk/digitakt-ii/modules/fuzzbox"
      },
      {
        "label": "Exact package and hardware record",
        "url": "https://github.com/repeat98/modwerk/blob/main/sdk/digitakt-ii/modules/fuzzbox/TESTING.md"
      },
      {
        "label": "0.3.1 restoration test",
        "url": "https://github.com/repeat98/modwerk/blob/main/docs/verification/2026-12-16-digitakt-ii-boot-animation.md"
      }
    ],
    "alias": "Fuzzbox Modwerk USB effect fuzzbox",
    "images": [
      {
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/1500a30a68f091074d7326d3a7adaf7daac2048f/sdk/digitakt-ii/modules/fuzzbox/media/controls.png",
        "caption": "Project screenshot: Fuzzbox OLED captured over USB from development controller 92ea33af; not a photograph or a release-controller test."
      },
      {
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/1500a30a68f091074d7326d3a7adaf7daac2048f/sdk/digitakt-ii/modules/fuzzbox/media/thumbnail.svg",
        "caption": "Conceptual project artwork: Fuzzbox catalog thumbnail; not a device screenshot or test evidence."
      }
    ]
  },
  {
    "id": "modwerk-lofi2",
    "name": "LOFI2 0.1.0-experimental",
    "author": "Modwerk / repeat98",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "Modwerk",
    "feature": "Ring modulation or frequency shifting plus sample-rate and bit reduction. Frequency, mix, gain/feedback, high-shelf cut, range, mode and left/right ring phase; SRR and BRR still work at MIX 0. Track insert or send. Assignments and settings follow the kit. Four distinct effects fit in eight kit slots: insert one, send two. Stop playback before saving the module set.",
    "os": "**1.17** · Modwerk 0.3.0/0.3.1 or later FX-capable base",
    "versions": [
      "1.17"
    ],
    "evidence": "Owner DT2 development-unit record, 12 Dec: A03, one instance, 62.48% mean / 68.74% peak total DSP, short playback on OS 1.17. Measurements used development controllers; the active-pattern test on the exact 0.3.0 release controller remains open. The 13 Dec package procedure checked software and package identity without a unit or emulator; it is not a new hardware pass.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "LOFI2",
      "url": "https://modwerk.app/digitakt-ii/module/lofi2/"
    },
    "links": [
      {
        "label": "Source / build requirements",
        "url": "https://github.com/repeat98/modwerk/tree/main/sdk/digitakt-ii/modules/lofi2"
      },
      {
        "label": "Exact package and hardware record",
        "url": "https://github.com/repeat98/modwerk/blob/main/sdk/digitakt-ii/modules/lofi2/TESTING.md"
      }
    ],
    "alias": "LOFI2 Modwerk USB effect lofi2",
    "images": [
      {
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/1500a30a68f091074d7326d3a7adaf7daac2048f/sdk/digitakt-ii/modules/lofi2/media/controls.png",
        "caption": "Project screenshot: LOFI2 OLED captured over USB from development controller 92ea33af; not a photograph or a release-controller test."
      },
      {
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/1500a30a68f091074d7326d3a7adaf7daac2048f/sdk/digitakt-ii/modules/lofi2/media/thumbnail.svg",
        "caption": "Conceptual project artwork: LOFI2 catalog thumbnail; not a device screenshot or test evidence."
      }
    ]
  },
  {
    "id": "modwerk-mackity",
    "name": "Mackity 0.1.0-experimental",
    "author": "Modwerk / repeat98",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "Modwerk",
    "feature": "Airwindows mixing-desk input-stage saturation with TRIM drive and PAD level compensation. Track insert or send. Assignments and settings follow the kit. Four distinct effects fit in eight kit slots: insert one, send two. Stop playback before saving the module set.",
    "os": "**1.17** · Modwerk 0.3.0/0.3.1 or later FX-capable base",
    "versions": [
      "1.17"
    ],
    "evidence": "Owner DT2 development-unit record, 12 Dec: A03, one instance, 62.10% mean / 68.53% peak total DSP, short playback on OS 1.17. Measurements used development controllers; the active-pattern test on the exact 0.3.0 release controller remains open. The 13 Dec package procedure checked software and package identity without a unit or emulator; it is not a new hardware pass.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Mackity",
      "url": "https://modwerk.app/digitakt-ii/module/mackity/"
    },
    "links": [
      {
        "label": "Source / build requirements",
        "url": "https://github.com/repeat98/modwerk/tree/main/sdk/digitakt-ii/modules/mackity"
      },
      {
        "label": "Exact package and hardware record",
        "url": "https://github.com/repeat98/modwerk/blob/main/sdk/digitakt-ii/modules/mackity/TESTING.md"
      }
    ],
    "alias": "Mackity Modwerk USB effect mackity",
    "images": [
      {
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/1500a30a68f091074d7326d3a7adaf7daac2048f/sdk/digitakt-ii/modules/mackity/media/controls.png",
        "caption": "Project screenshot: Mackity OLED captured over USB from development controller 92ea33af; not a photograph or a release-controller test."
      },
      {
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/1500a30a68f091074d7326d3a7adaf7daac2048f/sdk/digitakt-ii/modules/mackity/media/thumbnail.svg",
        "caption": "Conceptual project artwork: Mackity catalog thumbnail; not a device screenshot or test evidence."
      }
    ]
  },
  {
    "id": "modwerk-midiverb",
    "name": "Midiverb I/II 0.1.0-experimental",
    "author": "Modwerk / repeat98",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "Modwerk",
    "feature": "225 Midiverb, Midiverb II and Midifex programs; bank, program, input level and wet/dry mix. Track insert or send. At most two instances, subject to measured DSP headroom; play the first for about five seconds before adding the second. Delay-to-Reverb routing allows serial processing with H. Assignments and settings follow the kit. Four distinct effects fit in eight kit slots: insert one, send two. Stop playback before saving the module set.",
    "os": "**1.17** · Modwerk 0.3.0/0.3.1 or later FX-capable base",
    "versions": [
      "1.17"
    ],
    "evidence": "Owner DT2 development-unit record, 12 Dec: A03, one instance, 67.81% mean / 74.45% peak total DSP, short playback on OS 1.17. Measurements used development controllers; the active-pattern test on the exact 0.3.0 release controller remains open. The 13 Dec package procedure checked software and package identity without a unit or emulator; it is not a new hardware pass. Two instances fit the lighter A04 but the busy A03 refused a second with DSP FULL +5%; the complete engine/program package comes from member storage, while public engine source excludes program data.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Midiverb I/II",
      "url": "https://modwerk.app/digitakt-ii/module/midiverb/"
    },
    "links": [
      {
        "label": "Source / build requirements",
        "url": "https://github.com/repeat98/modwerk/tree/main/sdk/digitakt-ii/modules/midiverb"
      },
      {
        "label": "Exact package and hardware record",
        "url": "https://github.com/repeat98/modwerk/blob/main/sdk/digitakt-ii/modules/midiverb/TESTING.md"
      }
    ],
    "alias": "Midiverb I/II Modwerk USB effect midiverb",
    "images": [
      {
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/1500a30a68f091074d7326d3a7adaf7daac2048f/sdk/digitakt-ii/modules/midiverb/media/controls.png",
        "caption": "Project screenshot: Midiverb I/II OLED captured over USB from development controller 92ea33af; not a photograph or a release-controller test."
      },
      {
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/1500a30a68f091074d7326d3a7adaf7daac2048f/sdk/digitakt-ii/modules/midiverb/media/thumbnail.svg",
        "caption": "Conceptual project artwork: Midiverb I/II catalog thumbnail; not a device screenshot or test evidence."
      }
    ]
  },
  {
    "id": "modwerk-phaser",
    "name": "Phaser 0.1.0-experimental",
    "author": "Modwerk / repeat98",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "Modwerk",
    "feature": "Four-, six-, eight- or twelve-stage phasing with speed, depth, bipolar feedback, centre, wet/dry mix and track-speed sync. Track insert or send. Assignments and settings follow the kit. Four distinct effects fit in eight kit slots: insert one, send two. Stop playback before saving the module set.",
    "os": "**1.17** · Modwerk 0.3.0/0.3.1 or later FX-capable base",
    "versions": [
      "1.17"
    ],
    "evidence": "Owner DT2 development-unit record, 12 Dec: A03, one instance, 62.24% mean / 68.76% peak total DSP, short playback on OS 1.17. Measurements used development controllers; the active-pattern test on the exact 0.3.0 release controller remains open. The 13 Dec package procedure checked software and package identity without a unit or emulator; it is not a new hardware pass. The earlier USB trials record an interruption and a successful repeat; no general USB stability claim follows.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Phaser",
      "url": "https://modwerk.app/digitakt-ii/module/phaser/"
    },
    "links": [
      {
        "label": "Source / build requirements",
        "url": "https://github.com/repeat98/modwerk/tree/main/sdk/digitakt-ii/modules/phaser"
      },
      {
        "label": "Exact package and hardware record",
        "url": "https://github.com/repeat98/modwerk/blob/main/sdk/digitakt-ii/modules/phaser/TESTING.md"
      }
    ],
    "alias": "Phaser Modwerk USB effect phaser",
    "images": [
      {
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/1500a30a68f091074d7326d3a7adaf7daac2048f/sdk/digitakt-ii/modules/phaser/media/controls.png",
        "caption": "Project screenshot: Phaser OLED captured over USB from development controller 92ea33af; not a photograph or a release-controller test."
      },
      {
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/1500a30a68f091074d7326d3a7adaf7daac2048f/sdk/digitakt-ii/modules/phaser/media/thumbnail.svg",
        "caption": "Conceptual project artwork: Phaser catalog thumbnail; not a device screenshot or test evidence."
      }
    ]
  },
  {
    "id": "modwerk-resonator",
    "name": "Resonator 0.1.0-experimental",
    "author": "Modwerk / repeat98",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "Modwerk",
    "feature": "Eight tuned partials with chord selection, pitch or Colundi scale degree, decay, tone, gain, wet/dry mix, body type, voice count and scale selection. Track insert or send. Assignments and settings follow the kit. Four distinct effects fit in eight kit slots: insert one, send two. Stop playback before saving the module set.",
    "os": "**1.17** · Modwerk 0.3.0/0.3.1 or later FX-capable base",
    "versions": [
      "1.17"
    ],
    "evidence": "Owner DT2 development-unit record, 12 Dec: A03, one instance, 62.28% mean / 68.65% peak total DSP, short playback on OS 1.17. Measurements used development controllers; the active-pattern test on the exact 0.3.0 release controller remains open. The 13 Dec package procedure checked software and package identity without a unit or emulator; it is not a new hardware pass.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Resonator",
      "url": "https://modwerk.app/digitakt-ii/module/resonator/"
    },
    "links": [
      {
        "label": "Source / build requirements",
        "url": "https://github.com/repeat98/modwerk/tree/main/sdk/digitakt-ii/modules/resonator"
      },
      {
        "label": "Exact package and hardware record",
        "url": "https://github.com/repeat98/modwerk/blob/main/sdk/digitakt-ii/modules/resonator/TESTING.md"
      }
    ],
    "alias": "Resonator Modwerk USB effect resonator",
    "images": [
      {
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/1500a30a68f091074d7326d3a7adaf7daac2048f/sdk/digitakt-ii/modules/resonator/media/controls.png",
        "caption": "Project screenshot: Resonator OLED captured over USB from development controller 92ea33af; not a photograph or a release-controller test."
      },
      {
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/1500a30a68f091074d7326d3a7adaf7daac2048f/sdk/digitakt-ii/modules/resonator/media/thumbnail.svg",
        "caption": "Conceptual project artwork: Resonator catalog thumbnail; not a device screenshot or test evidence."
      }
    ]
  },
  {
    "id": "modwerk-scat-johnson",
    "name": "Scat Johnson 0.1.0-experimental",
    "author": "Modwerk / repeat98",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "Modwerk",
    "feature": "Seeded 16-step cycle slicing/repeats with density, size, cycle length, gate, mix, mode, variation, pitch, reverse, filter and swap. Track insert only; captures up to one second of mono per track and follows track speed/note triggers. Swing and pattern-position behavior remain unverified. Assignments and settings follow the kit. Four distinct effects fit in eight kit slots: insert one, send two. Stop playback before saving the module set.",
    "os": "**1.17** · Modwerk 0.3.0/0.3.1 or later FX-capable base",
    "versions": [
      "1.17"
    ],
    "evidence": "Owner DT2 development-unit record, 12 Dec: A03, one instance, 62.75% mean / 69.63% peak total DSP, short playback on OS 1.17. Measurements used development controllers; the active-pattern test on the exact 0.3.0 release controller remains open. The 13 Dec package procedure checked software and package identity without a unit or emulator; it is not a new hardware pass.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Scat Johnson",
      "url": "https://modwerk.app/digitakt-ii/module/scat-johnson/"
    },
    "links": [
      {
        "label": "Source / build requirements",
        "url": "https://github.com/repeat98/modwerk/tree/main/sdk/digitakt-ii/modules/scat-johnson"
      },
      {
        "label": "Exact package and hardware record",
        "url": "https://github.com/repeat98/modwerk/blob/main/sdk/digitakt-ii/modules/scat-johnson/TESTING.md"
      }
    ],
    "alias": "Scat Johnson Modwerk USB effect scat-johnson",
    "images": [
      {
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/1500a30a68f091074d7326d3a7adaf7daac2048f/sdk/digitakt-ii/modules/scat-johnson/media/controls.png",
        "caption": "Project screenshot: Scat Johnson OLED captured over USB from development controller c6667539; not a photograph or a release-controller test."
      },
      {
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/1500a30a68f091074d7326d3a7adaf7daac2048f/sdk/digitakt-ii/modules/scat-johnson/media/thumbnail.svg",
        "caption": "Conceptual project artwork: Scat Johnson catalog thumbnail; not a device screenshot or test evidence."
      }
    ]
  },
  {
    "id": "modwerk-transient",
    "name": "Transient 0.1.0-experimental",
    "author": "Modwerk / repeat98",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "Modwerk",
    "feature": "Thresholdless transient shaping with attack, sustain, time, output and wet/dry mix. Track insert or send. Assignments and settings follow the kit. Four distinct effects fit in eight kit slots: insert one, send two. Stop playback before saving the module set.",
    "os": "**1.17** · Modwerk 0.3.0/0.3.1 or later FX-capable base",
    "versions": [
      "1.17"
    ],
    "evidence": "Owner DT2 development-unit record, 12 Dec: A03, one instance, 62.25% mean / 68.68% peak total DSP, short playback on OS 1.17. Measurements used development controllers; the active-pattern test on the exact 0.3.0 release controller remains open. The 13 Dec package procedure checked software and package identity without a unit or emulator; it is not a new hardware pass.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Transient",
      "url": "https://modwerk.app/digitakt-ii/module/transient/"
    },
    "links": [
      {
        "label": "Source / build requirements",
        "url": "https://github.com/repeat98/modwerk/tree/main/sdk/digitakt-ii/modules/transient"
      },
      {
        "label": "Exact package and hardware record",
        "url": "https://github.com/repeat98/modwerk/blob/main/sdk/digitakt-ii/modules/transient/TESTING.md"
      }
    ],
    "alias": "Transient Modwerk USB effect transient",
    "images": [
      {
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/1500a30a68f091074d7326d3a7adaf7daac2048f/sdk/digitakt-ii/modules/transient/media/controls.png",
        "caption": "Project screenshot: Transient OLED captured over USB from development controller 92ea33af; not a photograph or a release-controller test."
      },
      {
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/1500a30a68f091074d7326d3a7adaf7daac2048f/sdk/digitakt-ii/modules/transient/media/thumbnail.svg",
        "caption": "Conceptual project artwork: Transient catalog thumbnail; not a device screenshot or test evidence."
      }
    ]
  },
  {
    "id": "modwerk-tuned-comb",
    "name": "Tuned Comb 0.1.0-experimental",
    "author": "Modwerk / repeat98",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "Modwerk",
    "feature": "Pitched comb resonances with pitch, fine tuning, low-pass damping, feedback and wet/dry mix. Track insert or send. Assignments and settings follow the kit. Four distinct effects fit in eight kit slots: insert one, send two. Stop playback before saving the module set.",
    "os": "**1.17** · Modwerk 0.3.0/0.3.1 or later FX-capable base",
    "versions": [
      "1.17"
    ],
    "evidence": "Owner DT2 development-unit record, 12 Dec: A03, one instance, 62.66% mean / 69.03% peak total DSP, short playback on OS 1.17. Measurements used development controllers; the active-pattern test on the exact 0.3.0 release controller remains open. The 13 Dec package procedure checked software and package identity without a unit or emulator; it is not a new hardware pass.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Tuned Comb",
      "url": "https://modwerk.app/digitakt-ii/module/tuned-comb/"
    },
    "links": [
      {
        "label": "Source / build requirements",
        "url": "https://github.com/repeat98/modwerk/tree/main/sdk/digitakt-ii/modules/tuned-comb"
      },
      {
        "label": "Exact package and hardware record",
        "url": "https://github.com/repeat98/modwerk/blob/main/sdk/digitakt-ii/modules/tuned-comb/TESTING.md"
      }
    ],
    "alias": "Tuned Comb Modwerk USB effect tuned-comb",
    "images": [
      {
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/1500a30a68f091074d7326d3a7adaf7daac2048f/sdk/digitakt-ii/modules/tuned-comb/media/controls.png",
        "caption": "Project screenshot: Tuned Comb OLED captured over USB from development controller 92ea33af; not a photograph or a release-controller test."
      },
      {
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/1500a30a68f091074d7326d3a7adaf7daac2048f/sdk/digitakt-ii/modules/tuned-comb/media/thumbnail.svg",
        "caption": "Conceptual project artwork: Tuned Comb catalog thumbnail; not a device screenshot or test evidence."
      }
    ]
  },
  {
    "id": "modwerk-vca160",
    "name": "VCA160 0.1.0-experimental",
    "author": "Modwerk / repeat98",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "Modwerk",
    "feature": "VCA compression with signal-dependent attack/release; threshold, ratio, output, wet/dry mix and knee. Track insert or send. Assignments and settings follow the kit. Four distinct effects fit in eight kit slots: insert one, send two. Stop playback before saving the module set.",
    "os": "**1.17** · Modwerk 0.3.0/0.3.1 or later FX-capable base",
    "versions": [
      "1.17"
    ],
    "evidence": "Owner DT2 development-unit record, 12 Dec: A03, one instance, 62.05% mean / 68.40% peak total DSP, short playback on OS 1.17. Measurements used development controllers; the active-pattern test on the exact 0.3.0 release controller remains open. The 13 Dec package procedure checked software and package identity without a unit or emulator; it is not a new hardware pass. On 16 Dec the owner also reported this package restored and live after booting 0.3.1. That check covered restored state. Its individual audio performance measurements still come from the earlier development build.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "VCA160",
      "url": "https://modwerk.app/digitakt-ii/module/vca160/"
    },
    "links": [
      {
        "label": "Source / build requirements",
        "url": "https://github.com/repeat98/modwerk/tree/main/sdk/digitakt-ii/modules/vca160"
      },
      {
        "label": "Exact package and hardware record",
        "url": "https://github.com/repeat98/modwerk/blob/main/sdk/digitakt-ii/modules/vca160/TESTING.md"
      },
      {
        "label": "0.3.1 restoration test",
        "url": "https://github.com/repeat98/modwerk/blob/main/docs/verification/2026-12-16-digitakt-ii-boot-animation.md"
      }
    ],
    "alias": "VCA160 Modwerk USB effect vca160",
    "images": [
      {
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/1500a30a68f091074d7326d3a7adaf7daac2048f/sdk/digitakt-ii/modules/vca160/media/controls.png",
        "caption": "Project screenshot: VCA160 OLED captured over USB from development controller 92ea33af; not a photograph or a release-controller test."
      },
      {
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/1500a30a68f091074d7326d3a7adaf7daac2048f/sdk/digitakt-ii/modules/vca160/media/thumbnail.svg",
        "caption": "Conceptual project artwork: VCA160 catalog thumbnail; not a device screenshot or test evidence."
      }
    ]
  },
  {
    "id": "modwerk-vibrato",
    "name": "Vibrato 0.1.0-experimental",
    "author": "Modwerk / repeat98",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "Modwerk",
    "feature": "Pitch modulation with depth in cents, speed, slew, stereo width, mix and wobble/trill/stepped-random shapes. Track insert or send. Assignments and settings follow the kit. Four distinct effects fit in eight kit slots: insert one, send two. Stop playback before saving the module set.",
    "os": "**1.17** · Modwerk 0.3.0/0.3.1 or later FX-capable base",
    "versions": [
      "1.17"
    ],
    "evidence": "Owner DT2 development-unit record, 12 Dec: A03, one instance, 62.49% mean / 69.02% peak total DSP, short playback on OS 1.17. Measurements used development controllers; the active-pattern test on the exact 0.3.0 release controller remains open. The 13 Dec package procedure checked software and package identity without a unit or emulator; it is not a new hardware pass. On 16 Dec the owner also reported this package restored and live after booting 0.3.1. That check covered restored state. Its individual audio performance measurements still come from the earlier development build.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Vibrato",
      "url": "https://modwerk.app/digitakt-ii/module/vibrato/"
    },
    "links": [
      {
        "label": "Source / build requirements",
        "url": "https://github.com/repeat98/modwerk/tree/main/sdk/digitakt-ii/modules/vibrato"
      },
      {
        "label": "Exact package and hardware record",
        "url": "https://github.com/repeat98/modwerk/blob/main/sdk/digitakt-ii/modules/vibrato/TESTING.md"
      },
      {
        "label": "0.3.1 restoration test",
        "url": "https://github.com/repeat98/modwerk/blob/main/docs/verification/2026-12-16-digitakt-ii-boot-animation.md"
      }
    ],
    "alias": "Vibrato Modwerk USB effect vibrato",
    "images": [
      {
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/1500a30a68f091074d7326d3a7adaf7daac2048f/sdk/digitakt-ii/modules/vibrato/media/controls.png",
        "caption": "Project screenshot: Vibrato OLED captured over USB from development controller 92ea33af; not a photograph or a release-controller test."
      },
      {
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/1500a30a68f091074d7326d3a7adaf7daac2048f/sdk/digitakt-ii/modules/vibrato/media/thumbnail.svg",
        "caption": "Conceptual project artwork: Vibrato catalog thumbnail; not a device screenshot or test evidence."
      }
    ]
  },
  {
    "id": "digikit-mantra",
    "name": "Mantra 0.1.0",
    "author": "digikit",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "digikit",
    "feature": "Adds non-destructive generative rests to the programmed pattern. Every voice track can have its own on/off state, generator and values. Spiral shifts evenly spaced hits by the golden ratio, with density and offset. Gravity adds hits according to weighted quarter/offbeat/broken maps. Uses the real track length each pass where supported, with a 16-step fallback. An occupied track waits. Unload or switch a track off to restore all programmed trigs. The Workbench page shows track settings and current masks. TRK+PAGE opens the selected track’s on-device parameter page with ON, generator, parameter knobs, the current 16-step page, rests and playhead. The first pass now follows Mantra too, and grid recording shows rested trigs in dim red. Later masks are prepared one pass ahead. Late updates retain the current mask.",
    "os": "**1.17** · experimental `.dkm` module from development source; current digikit runtime/services required",
    "versions": [
      "1.17"
    ],
    "evidence": "Host logic and DT2/DN2 emulator audio regressions cover rested steps. The documented physical checklist for the Workbench and parameter page remains open. Experimental module source 0.1.0, with no tagged digikit firmware release.",
    "proof": "Emulator or host tests",
    "source": {
      "label": "Mantra",
      "url": "https://github.com/ElekLabs/digikit/tree/main/modules/tool/digikit/mantra"
    },
    "links": [
      {
        "label": "Source manifest / ports",
        "url": "https://github.com/ElekLabs/digikit/blob/main/modules/tool/digikit/mantra/module.toml"
      },
      {
        "label": "Hardware checklist and emulator scope",
        "url": "https://github.com/ElekLabs/digikit/blob/main/docs/HARDWARE-CHECKS.md#mantra-generative-rests-digitakt-ii-digitone-ii-syntakt"
      }
    ],
    "alias": "Mantra mantra",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "digikit-track-solo",
    "name": "Track solo 0.1.0",
    "author": "digikit",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "digikit",
    "feature": "Hold NO and press TRIG 1–16 to toggle track solos; several tracks can solo together. Other tracks skip their trigs, and no active solos restores all tracks. The shortcut consumes the stock selection action. Unload releases all tracks; state clears when the shortcuts/sequencer service reloads.",
    "os": "**1.17** · experimental `.dkm` module from development source; current digikit runtime/services required",
    "versions": [
      "1.17"
    ],
    "evidence": "Host logic tests and a scripted emulator/device audio regression fixture are in source. No explicit module-specific physical Digitakt II acceptance report located. No tagged digikit firmware release was located; module/source version 0.1.0 is not a tagged firmware release.",
    "proof": "Emulator or host tests",
    "source": {
      "label": "Track solo",
      "url": "https://github.com/ElekLabs/digikit/tree/main/modules/tool/digikit/track-solo"
    },
    "links": [
      {
        "label": "Source manifest / ports",
        "url": "https://github.com/ElekLabs/digikit/blob/main/modules/tool/digikit/track-solo/module.toml"
      }
    ],
    "alias": "Track solo track-solo",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "modwerk-loop",
    "name": "LOOP 0.1.0-experimental.4",
    "author": "repeat98",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "Modwerk",
    "feature": "Stereo/mono time-stretch machine with independent semitone TUNE. BEAT preserves transients, FLOW aligns longer grains, and GRAIN blends short grains. AUTO estimates BPM and bar count from trimmed sample duration, a BPM in the filename and project tempo. Waveform SRC page shows both estimates with source-BPM override, half/double time and manual lengths up to 128 bars. SAMP selects a project sample. PLAY runs the whole sample forward/reverse, once or looped. LEN and LEV set region length and level. HOLD catches a tunable 2.7–64 ms slice and resumes from that point when released. Loop modes sustain the default AHD envelope. Experimental.4 fixes cumulative tempo drift, fades the final block before a wrap/retrig and resets the interpolator on wrap. Internal grain fades smooth joins. The desktop reference also offers adjustable grain length and fade shape.",
    "os": "**1.17** · Modwerk **0.4.0 beta** with standalone USB machines",
    "versions": [
      "1.17"
    ],
    "evidence": "19 Dec experimental.4 (8e56fbd1…) passed SHARC-player seam and drift comparisons on bass/drum loops and 21 host tests. The author shipped this package with hardware acceptance open. 18 Dec physical playback, six-package restore and same-package reinstall were reported for experimental.3 (d4810532…) on 0.4.0 release controller 3d09c70b. The run covered roughly 65 seconds on A02. Earlier development recording lost USB.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "LOOP 0.1.0-experimental.4",
      "url": "https://modwerk.app/digitakt-ii/module/loop/"
    },
    "links": [
      {
        "label": "Source and controls",
        "url": "https://github.com/repeat98/modwerk/tree/main/sdk/digitakt-ii/modules/elastic"
      },
      {
        "label": "Package-specific testing",
        "url": "https://github.com/repeat98/modwerk/blob/main/sdk/digitakt-ii/modules/elastic/TESTING.md"
      }
    ],
    "alias": "LOOP 0.1.0-experimental.4",
    "images": [
      {
        "caption": "Project screenshot of LOOP’s SRC controls in the experimental.3 emulator capture.",
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/81c599197f1ac2b1c2cd6a626a2fb51ad5023cbb/sdk/digitakt-ii/modules/elastic/media/src.png"
      },
      {
        "caption": "Project screenshot of source BPM and bars on the LOOP waveform in the experimental.3 emulator capture.",
        "url": "https://raw.githubusercontent.com/repeat98/modwerk/81c599197f1ac2b1c2cd6a626a2fb51ad5023cbb/sdk/digitakt-ii/modules/elastic/media/wave.png"
      }
    ]
  },
  {
    "id": "mk1-delay-plus",
    "name": "DELAY+ 0.23",
    "author": "JohanStache",
    "kind": "Module",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Expands the stock delay with tape-motor TIME and a tempo grid with triplets. Page 2 adds resonant feedback, output-loop feedback, ducking/pump and rate, diffusion, lo-fi, age, feedback limiter, presets and FREEZE. Track 15 adds performance and automation pages, an FX LFO and trig-length delay throws with MUTE+. Default values reproduce stock delay.",
    "os": "**1.54** · MK1 core 4.3+ and seq-events",
    "versions": [
      "1.54"
    ],
    "evidence": "Author reports flashing and playing on Digitakt MK1 OS 1.54 in the Mod Shop. Released 16 Dec.",
    "proof": "Hardware reported",
    "source": {
      "label": "DELAY+ 0.23",
      "url": "https://github.com/JohanStache/delayplus-dt/releases/tag/v0.23"
    },
    "links": [
      {
        "label": "Project documentation",
        "url": "https://github.com/JohanStache/delayplus-dt"
      },
      {
        "label": "elekloader Mod Shop record",
        "url": "https://github.com/elekloader/shop/blob/main/catalog.json"
      }
    ],
    "alias": "DELAY+ 0.23",
    "images": [
      {
        "caption": "Project screenshot of the DELAY+ extra controls.",
        "url": "https://raw.githubusercontent.com/JohanStache/delayplus-dt/520fe5c53241d2bb576072d0484e3d7e21b5d957/docs/page2.png"
      },
      {
        "caption": "Project screenshot of track 15 delay LFO.",
        "url": "https://raw.githubusercontent.com/JohanStache/delayplus-dt/520fe5c53241d2bb576072d0484e3d7e21b5d957/docs/track15_lfo.png"
      }
    ]
  },
  {
    "id": "mk1-verb-plus",
    "name": "VERB+ 0.26.1",
    "author": "JohanStache",
    "kind": "Module",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Expands the stock reverb with tempo-synced pre-delay, size, diffusion, two-stage tail, width, lo-fi, beat pumping and rate, presets and FREEZE. Track 16 adds performance pages, locks and LFO modulation of reverb parameters. MUTE+ adds ring-out modes and trig-length reverb throws.",
    "os": "**1.54** · MK1 core 4.3+ and seq-events",
    "versions": [
      "1.54"
    ],
    "evidence": "19 Dec release reports flashed and played on MK1 1.54. Version 0.26.1 retags the same code as 0.26.",
    "proof": "Hardware reported",
    "source": {
      "label": "VERB+ 0.26.1",
      "url": "https://github.com/JohanStache/verbplus-dt/releases/tag/v0.26.1"
    },
    "links": [
      {
        "label": "Project documentation",
        "url": "https://github.com/JohanStache/verbplus-dt"
      },
      {
        "label": "elekloader Mod Shop record",
        "url": "https://github.com/elekloader/shop/blob/main/catalog.json"
      }
    ],
    "alias": "VERB+ 0.26.1",
    "images": [
      {
        "caption": "Project screenshot of VERB+ page 2.",
        "url": "https://raw.githubusercontent.com/JohanStache/verbplus-dt/8cb41da455f285a5710cb6499d3d73ee5c25478b/docs/page2.png"
      },
      {
        "caption": "Project screenshot of track 16 reverb performance controls.",
        "url": "https://raw.githubusercontent.com/JohanStache/verbplus-dt/8cb41da455f285a5710cb6499d3d73ee5c25478b/docs/track16_fltr.png"
      }
    ]
  },
  {
    "id": "mk1-mute-plus",
    "name": "MUTE+ 0.7",
    "author": "JohanStache",
    "kind": "Module",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Second TRIG page stores mute behavior per track and pattern. Audio tracks 1–8 offer STOCK, timed FADE, quick CUT and FILTER, a low-pass closing from 16 kHz to 150 Hz with a final fade. IN selects immediate return or a fade/filter reopening over TIME. Mute and unmute can wait for the next track sixteenth, beat or bar. Four choke groups cut other group members, with PRIO making one track cut the others while resisting their cuts and winning simultaneous trigs. DELAY+ on 15 and VERB+ on 16 retain RING, SHORT and KILL. Delay also offers LAST. THROW opens FX input only during the selected track’s trigs. MIDI tracks 9–14 use stock mute.",
    "os": "**1.54** · MK1 core 4.4+ and seq-events. DELAY+/VERB+ required for their FX-track features.",
    "versions": [
      "1.54"
    ],
    "evidence": "Released 25 Dec. Versions 0.5–0.7 have emulator evidence only, as stated by the author in the release and catalog. The earlier 0.4 was flashed and played on MK1 1.54. Its physical report does not qualify FILTER, quantized mute/unmute, choke groups or PRIO. Pattern save/reload verification remains open. Choke groups saved by the separate choke-dt mod require reassignment. Combining that old mod with MUTE+ is unsupported.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "MUTE+ 0.7",
      "url": "https://github.com/JohanStache/muteplus-dt/releases/tag/v0.7"
    },
    "links": [
      {
        "label": "Project documentation",
        "url": "https://github.com/JohanStache/muteplus-dt"
      },
      {
        "label": "elekloader Mod Shop record",
        "url": "https://github.com/elekloader/shop/blob/main/catalog.json"
      }
    ],
    "alias": "MUTE+ 0.7 quantized mutes choke groups priority",
    "images": [
      {
        "caption": "Project screenshot supplied by the MUTE+ author showing FILTER, fade-in and bar quantization. Capture method unspecified.",
        "url": "https://raw.githubusercontent.com/JohanStache/muteplus-dt/v0.7/docs/track1_filter.png"
      },
      {
        "caption": "Project screenshot supplied by the MUTE+ author showing choke-group priority. Capture method unspecified.",
        "url": "https://raw.githubusercontent.com/JohanStache/muteplus-dt/v0.7/docs/choke_prio.png"
      }
    ]
  },
  {
    "id": "mk1-glide",
    "name": "GLIDE 0.4",
    "author": "ClaidArremer",
    "kind": "Module",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Adds PORT and LEG to the audio TRIG page. Slides each note or only overlapping notes, with continuous sample/envelope playback in legato. Both controls support parameter locks, live recording and project persistence. Chromatic SLICE and DIGISEQ playback supported. NOTE slice selection should use PORT OFF.",
    "os": "**1.53 / 1.54** · MK1 core 4.1 and seq-events 0.2",
    "versions": [
      "1.53",
      "1.54"
    ],
    "evidence": "Mod Shop reports operation on MK1 1.54, including SLICE. A separate 1.53 package is provided. No matching 1.53 hardware report located.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "GLIDE 0.4",
      "url": "https://github.com/ClaidArremer/digitakt-glide/tree/b572e90eacef7d379b7d5a90ecc3bbeabfaf1b7d"
    },
    "links": [
      {
        "label": "Project documentation",
        "url": "https://github.com/ClaidArremer/digitakt-glide"
      },
      {
        "label": "elekloader Mod Shop record",
        "url": "https://github.com/elekloader/shop/blob/main/catalog.json"
      }
    ],
    "alias": "GLIDE 0.4",
    "images": [
      {
        "caption": "Generic device photo of the stock Digitakt MK1 top panel, by Elektron.",
        "url": "https://altstrument.org/images/devices/elektron-digitakt.jpg"
      },
      {
        "caption": "Generic device photo of the Digitakt MK1 rear panel at NAMM, Pete Brown, CC BY 2.0.",
        "url": "https://upload.wikimedia.org/wikipedia/commons/6/67/Elektron_Digitakt_-_rear_view_-_2017_NAMM_Show_%282017-01_by_Pete_Brown_%40_Flickr_32473074105%29.jpg"
      }
    ]
  },
  {
    "id": "mk1-mashup",
    "name": "MASHUP 0.8",
    "author": "ClaidArremer",
    "kind": "Module",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "FUNC+SAMPLING opens 16 performance keys over a rolling stereo master buffer. Quantized repeats, scramble, reverse, half time, acceleration/deceleration, rolls, backspin and tape start play while the pattern continues. Latch or combine effects. Six knobs shape pitch, filtering, stereo spread, gate, reverse probability and mix. It crossfades transitions and slices over 64 samples.",
    "os": "**1.54** · MK1 core 4.1",
    "versions": [
      "1.54"
    ],
    "evidence": "Mod Shop reports operation on Robbie’s MK1 running OS 1.54. Catalog package pinned to 9aa9ce8.",
    "proof": "Hardware reported",
    "source": {
      "label": "MASHUP 0.8",
      "url": "https://github.com/ClaidArremer/digitakt-mashup/tree/9aa9ce8bb2e8a417b58c59407fcb891750205ff4"
    },
    "links": [
      {
        "label": "Project documentation",
        "url": "https://github.com/ClaidArremer/digitakt-mashup"
      },
      {
        "label": "elekloader Mod Shop record",
        "url": "https://github.com/elekloader/shop/blob/main/catalog.json"
      }
    ],
    "alias": "MASHUP 0.8",
    "images": [
      {
        "caption": "Generic device photo of the stock Digitakt MK1 top panel, by Elektron.",
        "url": "https://altstrument.org/images/devices/elektron-digitakt.jpg"
      },
      {
        "caption": "Generic device photo of the Digitakt MK1 rear panel at NAMM, Pete Brown, CC BY 2.0.",
        "url": "https://upload.wikimedia.org/wikipedia/commons/6/67/Elektron_Digitakt_-_rear_view_-_2017_NAMM_Show_%282017-01_by_Pete_Brown_%40_Flickr_32473074105%29.jpg"
      }
    ]
  },
  {
    "id": "mk1-amp-plus",
    "name": "AMP+ 0.2",
    "author": "JohanStache",
    "kind": "Module",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Per-track AMP envelope shapes STK, LIN, EXP, LOG and PNCH. FUNC+A selects a curve and FUNC+B switches free vs tempo-synced hold. Hold follows one of 16 note values or NOTE. The display shows the actual curve and timing. Stock curve and free hold preserve stock behavior.",
    "os": "**1.54** · MK1 core 4.1",
    "versions": [
      "1.54"
    ],
    "evidence": "Author reports v0.2 running on MK1 1.54. Numerical curve and stock parity checks are emulator results.",
    "proof": "Hardware reported",
    "source": {
      "label": "AMP+ 0.2",
      "url": "https://github.com/JohanStache/amp-dt/releases/tag/v0.2"
    },
    "links": [
      {
        "label": "Project documentation",
        "url": "https://github.com/JohanStache/amp-dt"
      },
      {
        "label": "elekloader Mod Shop record",
        "url": "https://github.com/elekloader/shop/blob/main/catalog.json"
      }
    ],
    "alias": "AMP+ 0.2",
    "images": [
      {
        "caption": "Project screenshot of the EXP envelope and synced hold.",
        "url": "https://raw.githubusercontent.com/JohanStache/amp-dt/a771cabf71642d500f6517eb720b4e250781ef3e/docs/amp_picture_EXP_sync.png"
      },
      {
        "caption": "Project screenshot of the AMP controls with FUNC held.",
        "url": "https://raw.githubusercontent.com/JohanStache/amp-dt/a771cabf71642d500f6517eb720b4e250781ef3e/docs/amp_func_held.png"
      }
    ]
  },
  {
    "id": "mk1-lyra",
    "name": "LYRA 0.5",
    "author": "JohanStache",
    "kind": "Module",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Drone machine inspired by SOMA LYRA. Four cross-modulated oscillators in pairs, shape/drive, through-zero FM and a HYPER LFO with logic, sample-and-hold or chaos. Its own delay network provides pitch-dependent feedback, folding and self-modulated delay time. Pair adjacent tracks for eight oscillators and two cross-coupled delay networks.",
    "os": "**1.53 / 1.54** · MK1 core 3.0+ and machine-pages",
    "versions": [
      "1.53",
      "1.54"
    ],
    "evidence": "Author reports 0.4 running on MK1 1.54 and bit-identical output for 0.5. Exact 0.5 was checked in software. OS 1.53 has emulator evidence.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "LYRA 0.5",
      "url": "https://github.com/JohanStache/lyra-dt/releases/tag/v0.5"
    },
    "links": [
      {
        "label": "Project documentation",
        "url": "https://github.com/JohanStache/lyra-dt"
      },
      {
        "label": "elekloader Mod Shop record",
        "url": "https://github.com/elekloader/shop/blob/main/catalog.json"
      }
    ],
    "alias": "LYRA 0.5",
    "images": [
      {
        "caption": "Project screenshot of LYRA’s first SRC page.",
        "url": "https://raw.githubusercontent.com/JohanStache/lyra-dt/205d5cfd6bb2cac666a4814ca46945c60a7c96ff/docs/src_page1.png"
      },
      {
        "caption": "Project screenshot of LYRA’s second SRC page.",
        "url": "https://raw.githubusercontent.com/JohanStache/lyra-dt/205d5cfd6bb2cac666a4814ca46945c60a7c96ff/docs/src_page2.png"
      }
    ]
  },
  {
    "id": "mk1-gestalt",
    "name": "GESTALT 1.0",
    "author": "ClaidArremer",
    "kind": "Module",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "Replaces the stock master compressor with stereo RADS wavetable distortion into PUMP, an SP-303 Vinyl Sim-style levelling compressor. Two master pages include scopes and gain reduction. Affects main, phones and USB. Imports earlier PUMP settings. Combining the standalone PUMP package with GESTALT is unsupported.",
    "os": "**1.53 / 1.54** · MK1 core 4.1",
    "versions": [
      "1.53",
      "1.54"
    ],
    "evidence": "Mod Shop reports operation on Robbie’s MK1 running 1.54. Separate 1.53 asset is documented, with no matching hardware report located.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "GESTALT 1.0",
      "url": "https://github.com/ClaidArremer/digitakt-gestalt/tree/d81fc2589e2b772b09c157395af44a14b3becd7c"
    },
    "links": [
      {
        "label": "Project documentation",
        "url": "https://github.com/ClaidArremer/digitakt-gestalt"
      },
      {
        "label": "elekloader Mod Shop record",
        "url": "https://github.com/elekloader/shop/blob/main/catalog.json"
      }
    ],
    "alias": "GESTALT 1.0",
    "images": [
      {
        "caption": "Project screenshot of the RADS and PUMP master pages.",
        "url": "https://raw.githubusercontent.com/ClaidArremer/digitakt-gestalt/d81fc2589e2b772b09c157395af44a14b3becd7c/docs/gestalt-pages.png"
      },
      {
        "caption": "Generic device photo of the stock Digitakt MK1 top panel, by Elektron.",
        "url": "https://altstrument.org/images/devices/elektron-digitakt.jpg"
      }
    ]
  },
  {
    "id": "mk1-qol",
    "name": "Digitakt MK1 QoL 1.5.0",
    "author": "sumuglitch",
    "kind": "Module",
    "model": "Digitakt MK1",
    "family": "",
    "feature": "External TELOS module adds trig LED feedback for parameter locks, microtiming and condition/probability. Ordinary trigs retain their stock red.",
    "os": "**1.54** · MK1 core 4.5 and TELOS",
    "versions": [
      "1.54"
    ],
    "evidence": "Mod Shop reports hardware testing on MK1 OS 1.54. The v1.5.0 release asset is the installable .elemod.",
    "proof": "Hardware reported",
    "source": {
      "label": "Digitakt MK1 QoL 1.5.0",
      "url": "https://github.com/sumuglitch/digitakt-mk1-qol/releases/tag/v1.5.0"
    },
    "links": [
      {
        "label": "Project documentation",
        "url": "https://github.com/sumuglitch/digitakt-mk1-qol"
      },
      {
        "label": "elekloader Mod Shop record",
        "url": "https://github.com/elekloader/shop/blob/main/catalog.json"
      }
    ],
    "alias": "Digitakt MK1 QoL 1.5.0",
    "images": [
      {
        "caption": "Generic device photo of the stock Digitakt MK1 top panel, by Elektron.",
        "url": "https://altstrument.org/images/devices/elektron-digitakt.jpg"
      },
      {
        "caption": "Generic device photo of the Digitakt MK1 rear panel at NAMM, Pete Brown, CC BY 2.0.",
        "url": "https://upload.wikimedia.org/wikipedia/commons/6/67/Elektron_Digitakt_-_rear_view_-_2017_NAMM_Show_%282017-01_by_Pete_Brown_%40_Flickr_32473074105%29.jpg"
      }
    ]
  },
  {
    "id": "digikit-shortcut-manager",
    "name": "Shortcut Manager 0.1.0",
    "author": "digikit",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "digikit",
    "feature": "Lists every loaded module’s actions and changes their key combinations. Open DIGIKIT > Shortcut Manager, choose an action and record a hold-plus-press combination. Shows conflicts, stock-key usage, page-specific actions and overrides. Confirms stock-key reassignment, saves globally or for the current project, and resets an action to its module default. Workbench offers the same actions through key selectors, checks choices before saving and refreshes changes made from the panel. Reports missing projects, full tables, removed modules, wrong keys and card failures. Saved bindings work while the manager is unloaded.",
    "os": "**1.17** · experimental .dkm for current digikit runtime, UI and shortcuts service 0.13.3+",
    "versions": [
      "1.17"
    ],
    "evidence": "Host tests cover panel state, query handlers and initialization. Workbench tests use sample-device replies. Assembly tests exercise the real shortcuts service, while UI stories render sample states. No module-specific physical Digitakt II acceptance report located. The current module version is from development source.",
    "proof": "Emulator or host tests",
    "source": {
      "label": "Shortcut Manager",
      "url": "https://github.com/ElekLabs/digikit/tree/main/modules/tool/digikit/shortcut-manager"
    },
    "links": [
      {
        "label": "Manifest and ports",
        "url": "https://github.com/ElekLabs/digikit/blob/main/modules/tool/digikit/shortcut-manager/module.toml"
      },
      {
        "label": "Workbench page tests",
        "url": "https://github.com/ElekLabs/digikit/blob/main/modules/tool/digikit/shortcut-manager/tests/shortcut-manager.page.test.ts"
      }
    ],
    "alias": "Shortcut Manager remap keys bindings",
    "images": [
      {
        "caption": "Project screenshot of a host-rendered Digitakt II UI test fixture showing Shortcut Manager modules.",
        "url": "https://raw.githubusercontent.com/ElekLabs/digikit/f3c5da8b9d03741ae6f0e232167b9e6aee462b2c/sdk/stories/golden/dt2/shortcut-manager-device-modules.png"
      },
      {
        "caption": "Project screenshot of a host-rendered Digitakt II UI test fixture showing shortcut actions.",
        "url": "https://raw.githubusercontent.com/ElekLabs/digikit/f3c5da8b9d03741ae6f0e232167b9e6aee462b2c/sdk/stories/golden/dt2/shortcut-manager-device-actions.png"
      }
    ]
  },
  {
    "id": "digikit-module-compiler",
    "name": "Module Compiler 60c486a5056d",
    "author": "digikit",
    "kind": "Tool",
    "model": "Digitakt II",
    "family": "digikit",
    "feature": "Published WebAssembly module compiler built from GCC 16.2.0 and GNU binutils 2.47 for m68k-elf, targeting wasm32-wasip1. Digikit checkouts download the pinned package to compile module code. Release assets include the exact GCC/binutils/GMP/MPFR/MPC sources, build scripts and package checksum.",
    "os": "Build tool · DT2 runtime/modules currently target **1.17**",
    "versions": [
      "1.17"
    ],
    "evidence": "Published 28 Dec as a prerelease build tool. The current source pins the release archive and SHA-256. Hardware testing applies to firmware and modules produced with it. No device image is included.",
    "proof": "Emulator or host tests",
    "source": {
      "label": "Module compiler release",
      "url": "https://github.com/ElekLabs/digikit/releases/tag/module-compiler-60c486a5056d"
    },
    "links": [
      {
        "label": "Pinned compiler package",
        "url": "https://github.com/ElekLabs/digikit/blob/main/tools/patchkit/gcc-wasm.release.json"
      }
    ],
    "alias": "digikit wasm GCC binutils compiler build tool",
    "images": []
  },
  {
    "id": "advanced-sequencer-0-2-6",
    "name": "Advanced Sequencer 0.2.6-experimental",
    "author": "tnecul",
    "kind": "Module",
    "model": "Digitakt II",
    "family": "Advanced Sequencer",
    "feature": "Adds a Playhead page to per-track sequencer setup for all 16 tracks and up to 128 steps. Six playback directions FWD, REV, PEN, BRN, RND and SHUF, with direction-specific WRAP, EDGE, probability, memory or shuffle-block controls. Per-track OFFSET, WINDOW, STRIDE, clock division, SWING and RESET at pattern reset, pattern change or FREE. Supports pause/resume and per-step PLAY, PARAM and DIVIDE locks with a UI lock indicator and red PAGE LED. Playhead settings and locks travel with pattern/project save, copy and paste. The 0.2.2 fix preserves locks after TELOS boot. 0.2.3 fixes pre-roll and live recording into the resolved Playhead step while retaining microtiming. 0.2.4 aligns grid LEDs with the sounding step. 0.2.5 prevents RESET=FREE / PTN CHG boundaries resetting or skipping a step. 0.2.6 moves the shared dependency to standalone Base Expander.",
    "os": "**1.17** · released elekloader v0.12.1 / core-dt2 1.2 and dt2-base-expander 0.2.0. Optional TELOS 0.4 store loading.",
    "versions": [
      "1.17"
    ],
    "evidence": "Released 25 Dec. Tester lucent reported 0.2.5 with advanced-sequencer-base 0.1.2 working on DT2 1.17 on 24 Dec, specifically the FREE/PTN CHG boundary fix. The 0.2.6 patched image is byte-identical (db5fb96a…). Its new companion/package IDs and TELOS loading were verified in the emulator and linker, with separate physical testing open. Earlier reports cover 0.2.0 functions and persistence on 21 Dec, 0.2.2 TELOS lock persistence on 21 Dec, and 0.2.3 pre-roll/live recording plus 0.2.4 LED tracking on 23 Dec. Stock-grid P-lock dots are not implemented. Migration of older saved slots containing raw v3 blocks remains open.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "Advanced Sequencer 0.2.6-experimental",
      "url": "https://github.com/tnecul/dt2-advanced-sequencer/releases/tag/v0.2.6-experimental"
    },
    "links": [
      {
        "label": "Controls and build requirements",
        "url": "https://github.com/tnecul/dt2-advanced-sequencer"
      },
      {
        "label": "Version-scoped verification",
        "url": "https://github.com/tnecul/dt2-advanced-sequencer/blob/main/docs/VERIFICATION.md"
      },
      {
        "label": "Hardware-reported 0.2.5 packages",
        "url": "https://github.com/tnecul/dt2-advanced-sequencer/releases/tag/v0.2.5-experimental"
      }
    ],
    "alias": "Advanced Sequencer 0.2.6-experimental",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  },
  {
    "id": "dt2-base-expander-0-2-0",
    "name": "DT2 Base Expander 0.2.0",
    "author": "tnecul",
    "kind": "Tool",
    "model": "Digitakt II",
    "family": "Advanced Sequencer",
    "feature": "Shared runtime companion for elekloader DT2 mods. Provides per-pattern data-block registration, pattern-tail reservation/adoption, a project directory, loader staging, stock row-index rebuild and note-pool mirroring. Advanced Sequencer consumes its shared ABI. Released as BASE-XPAND for TELOS. It extends official core-dt2 1.2 for dependent modules.",
    "os": "**1.17** · official core-dt2 1.2 / elekloader v0.12.1. TELOS 0.4 optional.",
    "versions": [
      "1.17"
    ],
    "evidence": "Released 25 Dec with package b3a460fb…. Compiled base code continues advanced-sequencer-base 0.1.2, which ran with Advanced Sequencer 0.2.5 on DT2 on 24 Dec. The newly named package and BASE-XPAND TELOS title have emulator/linker and readiness checks. Separate physical package-loading acceptance remains open.",
    "proof": "Mixed or build-specific",
    "source": {
      "label": "DT2 Base Expander 0.2.0",
      "url": "https://github.com/tnecul/dt2-base-expander/releases/tag/v0.2.0"
    },
    "links": [
      {
        "label": "Shared companion documentation",
        "url": "https://github.com/tnecul/dt2-base-expander"
      },
      {
        "label": "Build and TELOS verification",
        "url": "https://github.com/tnecul/dt2-base-expander/blob/main/docs/VERIFICATION.md"
      }
    ],
    "alias": "DT2 Base Expander 0.2.0",
    "images": [
      {
        "url": "https://altstrument.org/images/devices/elektron-digitakt-ii.webp",
        "caption": "Generic device photo: stock Digitakt II top panel; does not show this mod."
      },
      {
        "url": "https://medias.audiofanzine.com/images/normal/elektron-digitakt-ii-6070465.jpg",
        "caption": "Generic device photo: stock Digitakt II rear panel; does not show this mod."
      }
    ]
  }
];
