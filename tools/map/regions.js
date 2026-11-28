// Wayfarer's Tales - map regions, painted in tools/map/index.html (see README.md).
// Notes are yours; proposal / final / status are filled in with Claude.
window.WT_REGIONS = {
    "version":  1,
    "grid":  200,
    "savedAt":  "2026-11-28T14:05:33.429Z",
    "regions":  [
                    {
                        "id":  "rmwtkep3lgh9",
                        "zone":  1429,
                        "name":  "Northshire river",
                        "note":  "probably clear water",
                        "status":  "approved",
                        "color":  "#1972e6",
                        "cells":  "aqf.1.5g.1.1.2.5f.5.5e.5.5f.4.5g.4.5g.4.5h.3.5h.3.5h.3.5h.3.5h.2.5i.2.5i.2.5i.2.5i.1.5j.1.5j.1.5i.2.5h.3.5h.2.5h.3.5g.3.5f.4.5g.3.5g.3.5h.2.5i.1.5j.1.5i.2.5i.2.5i.2.5i.1.5h.2.5i.2.5i.2.5i.2.5i.2.5i.2.5i.2.5h.2.5i.2.5i.2.5i.2.5i.1.5j.1.5j.1.d1j",
                        "proposal":  "Kind: river · Air: as the zone · Water: about 8°C (2°C colder than the zone\u0027s water, running down from the hills) · Outdoors only\n\nLines (drafts):\n1. (now and then) « Un petit « plouf » vous fait tourner la tête : un poisson vient de sauter. L\u0027air sent la mousse humide. »\n   \"A small splash makes you turn your head: a fish just jumped. The air smells of damp moss.\"\n2. (while swimming) « L\u0027eau froide file entre vos doigts, et de petits poissons s\u0027écartent devant vous. »\n   \"The cold water slips between your fingers, and little fish dart out of your way.\"",
                        "final":  {
                                      "kind":  "river",
                                      "water":  -2,
                                      "lines":  [
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "indoors":  false
                                                                 },
                                                        "fr":  "Un petit « plouf » vous fait tourner la tête : un poisson vient de sauter. L\u0027air sent la mousse humide.",
                                                        "en":  "A small splash makes you turn your head: a fish just jumped. The air smells of damp moss."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "swimming":  true
                                                                 },
                                                        "fr":  "L\u0027eau froide file entre vos doigts, et de petits poissons s\u0027écartent devant vous.",
                                                        "en":  "The cold water slips between your fingers, and little fish dart out of your way."
                                                    }
                                                ]
                                  }
                    },
                    {
                        "id":  "rmwtktapd0u4",
                        "zone":  1429,
                        "name":  "Murloc lake",
                        "note":  "Fishermen are trying to catch fish but the murloc are eating the fish first, i think. they also made little camps and they steal shiny things (probably the baits used by the fishermen?). it should probably smell like fish",
                        "status":  "approved",
                        "color":  "#6119e6",
                        "cells":  "h7d.1.5j.2.5i.2.5i.2.5h.2.5i.2.5i.2.5i.2.5h.2.5i.2.5i.2.5i.2.5i.2.5i.5.5e.8.6.7.4y.9.5.9.4x.a.3.a.4w.p.4v.p.4v.p.4v.p.4v.p.4w.o.4w.o.4x.n.50.j.52.h.56.d.5a.9.5e.4.969",
                        "proposal":  "Kind: lake · Water: automatic (about 10°C) · Outdoors only\n\nLines (drafts):\n1. (while moving) « Le lac sent le poisson et la vase, et une grenouille se tait d\u0027un coup à votre approche. »\n   \"The lake smells of fish and silt, and a frog falls silent as you come near.\"\n2. (only when a murloc is in view: new condition) « Une odeur d\u0027écailles mouillées et de poisson pas très frais flotte autour des murlocs. Gardez un œil sur vos affaires : tout ce qui brille les attire. »\n   \"A smell of wet scales and not-so-fresh fish hangs around the murlocs. Keep an eye on your things: anything shiny draws them.\"\n\nQuestion: where do the fishermen stand? Paint a small region there (or note their names): then a line about them can be true.",
                        "final":  {
                                      "kind":  "lake",
                                      "lines":  [
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "indoors":  false,
                                                                     "moving":  true
                                                                 },
                                                        "fr":  "Le lac sent le poisson et la vase, et une grenouille se tait d\u0027un coup à votre approche.",
                                                        "en":  "The lake smells of fish and silt, and a frog falls silent as you come near."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "near":  [
                                                                                  "murloc"
                                                                              ]
                                                                 },
                                                        "fr":  "Une odeur d\u0027écailles mouillées et de poisson pas très frais flotte autour des murlocs. Gardez un œil sur vos affaires : tout ce qui brille les attire.",
                                                        "en":  "A smell of wet scales and not-so-fresh fish hangs around the murlocs. Keep an eye on your things: anything shiny draws them."
                                                    }
                                                ]
                                  }
                    },
                    {
                        "id":  "rmwxh3ocdwvz",
                        "zone":  1429,
                        "name":  "Cultivated fields",
                        "note":  "There are pumpkins and boars foraging. ",
                        "status":  "approved",
                        "color":  "#e67519",
                        "cells":  "nep.4.5f.6.5d.8.5c.8.5c.8.5c.9.5a.a.5b.9.5b.9.5b.9.5b.8.5d.7.5e.5.8y.4.5f.6.5d.7.c.4.4x.8.a.6.4w.8.a.7.4v.8.9.8.4v.8.9.9.4u.7.a.9.4v.6.a.9.4v.5.b.9.5b.9.5b.9.5c.7.5d.7.5e.5.36a",
                        "proposal":  "Kind: farm · Air: as the zone · Outdoors only\n\nLines (drafts):\n1. (now and then) « L\u0027air sent la terre retournée et le foin coupé. »\n   \"The air smells of turned earth and cut hay.\"\n2. (while moving) « Un corbeau s\u0027envole d\u0027un sillon en croassant, dérangé par votre passage. »\n   \"A crow takes off from a furrow, cawing, disturbed as you pass.\"\n3. (only when a boar is in view) « On entend les sangliers renifler et grogner en retournant la terre. »\n   \"You can hear the boars snuffling and grunting as they root up the soil.\"\n4. (pumpkin patch) « Une odeur douceâtre de courge trop mûre monte d\u0027entre les larges feuilles. »\n   \"A sweetish smell of overripe squash rises from among the broad leaves.\"\n\nThe pumpkins aren\u0027t everywhere in this big region: paint a separate small \"Pumpkin patch\" region where they are, and line 4 goes there.",
                        "final":  {
                                      "kind":  "farm",
                                      "lines":  [
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "indoors":  false
                                                                 },
                                                        "fr":  "L\u0027air sent la terre retournée et le foin coupé.",
                                                        "en":  "The air smells of turned earth and cut hay."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "indoors":  false,
                                                                     "moving":  true
                                                                 },
                                                        "fr":  "Un corbeau s\u0027envole d\u0027un sillon en croassant, dérangé par votre passage.",
                                                        "en":  "A crow takes off from a furrow, cawing, disturbed as you pass."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "near":  [
                                                                                  "sanglier",
                                                                                  "boar"
                                                                              ]
                                                                 },
                                                        "fr":  "On entend les sangliers renifler et grogner en retournant la terre.",
                                                        "en":  "You can hear the boars snuffling and grunting as they root up the soil."
                                                    }
                                                ]
                                  }
                    },
                    {
                        "id":  "rmwxh5fpwfmv",
                        "zone":  1429,
                        "name":  "Vinyard",
                        "note":  "There are vines with fresh grapes (probably insects too, a sweet smell of ripe grapes). And Defias thugs",
                        "status":  "approved",
                        "color":  "#e6197c",
                        "cells":  "e4j.1.5i.3.5g.5.5f.6.5d.8.5c.8.5c.8.5c.7.5e.6.5e.6.5f.4.5h.2.f1f",
                        "proposal":  "Kind: vineyard · Air: as the zone · Outdoors only\n\nLines (drafts):\n1. (now and then) « Entre les rangs flotte une odeur de raisin trop mûr, presque de vin. »\n   \"Between the rows hangs a smell of overripe grapes, almost of wine.\"\n2. (by day, warm and dry) « Des guêpes bourdonnent autour des grappes, ivres de sucre. »\n   \"Wasps buzz around the bunches, drunk on sugar.\"\n3. (only when Defias are in view) « Une odeur de tabac froid traîne entre les rangs : les Défias ne sont pas loin. »\n   \"A smell of stale tobacco lingers between the rows: the Defias aren\u0027t far.\"",
                        "final":  {
                                      "kind":  "vineyard",
                                      "lines":  [
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "indoors":  false
                                                                 },
                                                        "fr":  "Entre les rangs flotte une odeur de raisin trop mûr, presque de vin.",
                                                        "en":  "Between the rows hangs a smell of overripe grapes, almost of wine."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "indoors":  false,
                                                                     "night":  false,
                                                                     "weather":  "clear",
                                                                     "airAbove":  16
                                                                 },
                                                        "fr":  "Des guêpes bourdonnent autour des grappes, ivres de sucre.",
                                                        "en":  "Wasps buzz around the bunches, drunk on sugar."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "near":  [
                                                                                  "défias",
                                                                                  "defias"
                                                                              ]
                                                                 },
                                                        "fr":  "Une odeur de tabac froid traîne entre les rangs : les Défias ne sont pas loin.",
                                                        "en":  "A smell of stale tobacco lingers between the rows: the Defias aren\u0027t far."
                                                    }
                                                ]
                                  }
                    },
                    {
                        "id":  "rmwxh7reakql",
                        "zone":  1429,
                        "name":  "Logging camp",
                        "note":  "Smells like freshly cut wood",
                        "status":  "approved",
                        "color":  "#79400c",
                        "cells":  "i6f.5.5e.7.5c.9.5b.a.5a.c.57.e.56.f.55.g.54.h.53.i.52.i.51.j.51.j.51.j.51.j.51.i.52.i.52.i.52.h.54.d.57.c.59.a.5a.a.5c.7.5f.3.8z8",
                        "proposal":  "Kind: camp (logging) · Air: as the zone · Outdoors only\n\nLines (drafts):\n1. (now and then) « L\u0027air sent la résine et la sciure, et une fine poussière de bois vous chatouille le nez. »\n   \"The air smells of resin and sawdust, and a fine wood dust tickles your nose.\"\n\nQuestion: what else is there? Log piles, a sawmill, lumberjacks at work? Each thing you\u0027ve seen can give a sound or a smell.",
                        "final":  {
                                      "kind":  "logging camp",
                                      "lines":  [
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "indoors":  false
                                                                 },
                                                        "fr":  "L\u0027air sent la résine et la sciure, et une fine poussière de bois vous chatouille le nez.",
                                                        "en":  "The air smells of resin and sawdust, and a fine wood dust tickles your nose."
                                                    }
                                                ]
                                  }
                    },
                    {
                        "id":  "rmwxtbcxg6dy",
                        "zone":  1431,
                        "name":  "Stitches road",
                        "note":  "the main road, where Stitches (big elite skull lvl undead boss) roams towards Darkshire. It\u0027s very dark, a few sparse lanterns light the stone paved road. we can hear crows and owls, and wood creaking, wolves howling. it probably smells like dirt. There are also dead trees around, and spider nests and silk hanging from the trees, slowly swinging with the wind.",
                        "status":  "approved",
                        "color":  "#e6194b",
                        "cells":  "gs5.1.5j.1.5i.2.5i.2.5h.2.2v.3.2k.2.2u.7.2g.2.2u.9.2e.3.2s.4.5.3.2d.2.2s.4.7.4.28.5.2o.6.a.6.24.5.2n.7.d.6.1o.6.6.5.2o.4.1.1.h.5.1l.h.2r.1.o.4.1i.5.3.8.3j.5.1f.3.3z.6.1b.2.43.9.14.3.47.8.11.4.49.8.z.2.4g.4.x.2.4j.4.u.3.4k.4.t.2.4n.7.n.3.4o.d.f.3.4q.f.a.4.4w.4.1.6.8.4.56.3.6.3.59.3.3.4.5b.3.2.3.5d.7.5e.5.9hd",
                        "photos":  [
                                       "rmwxtbcxg6dy-mwxtq42v04.jpg"
                                   ],
                        "proposal":  "Kind: road through the woods · Air: as the zone · Outdoors only\n\nLines (drafts):\n1. (while moving) « Un fil de soie invisible vous colle au visage. Vous l\u0027arrachez d\u0027un geste, sans trop vouloir savoir d\u0027où il pend. »\n   \"An invisible thread of silk sticks to your face. You brush it off, rather not knowing where it hangs from.\"\n2. (now and then, no storm) « Une chouette hulule juste au-dessus de vous. Le bois mort grince, alors que l\u0027air ne bouge pas. »\n   \"An owl hoots right above you. The dead wood creaks, though the air is perfectly still.\"\n3. (now and then: here the distance is the point) « Au loin, un loup hurle. Un deuxième lui répond, plus près. »\n   \"Far off, a wolf howls. A second one answers, closer.\"\n4. (only when Stitches is in view: new condition) « Une puanteur de chair morte et de vieux fil poisseux flotte autour du géant recousu, et le sol tremble sous ses pas. »\n   \"A stench of dead flesh and old, sticky thread hangs around the stitched giant, and the ground shakes under his steps.\"",
                        "final":  {
                                      "kind":  "road",
                                      "lines":  [
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "indoors":  false,
                                                                     "moving":  true
                                                                 },
                                                        "fr":  "Un fil de soie invisible vous colle au visage. Vous l\u0027arrachez d\u0027un geste, sans trop vouloir savoir d\u0027où il pend.",
                                                        "en":  "An invisible thread of silk sticks to your face. You brush it off, rather not knowing where it hangs from."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "indoors":  false,
                                                                     "weather":  "clear"
                                                                 },
                                                        "fr":  "Une chouette hulule juste au-dessus de vous. Le bois mort grince, alors que l\u0027air ne bouge pas.",
                                                        "en":  "An owl hoots right above you. The dead wood creaks, though the air is perfectly still."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "indoors":  false
                                                                 },
                                                        "fr":  "Au loin, un loup hurle. Un deuxième lui répond, plus près.",
                                                        "en":  "Far off, a wolf howls. A second one answers, closer."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "near":  [
                                                                                  412
                                                                              ]
                                                                 },
                                                        "fr":  "Une puanteur de chair morte et de vieux fil poisseux flotte autour du géant recousu, et le sol tremble sous ses pas.",
                                                        "en":  "A stench of dead flesh and old, sticky thread hangs around the stitched giant, and the ground shakes under his steps."
                                                    }
                                                ]
                                  }
                    },
                    {
                        "id":  "rmwxtqbk8l52",
                        "zone":  1431,
                        "name":  "Raven hill",
                        "note":  "An abandoned little village with a stone statue in the middle, covered with ivy or moss. the lanterns are turned off and are swinging with the wind. There is nobody, no enemy, no other npc than Jitters and he is friendly.\nInside the homes it\u0027s all broken, spider webs and bones, broken windows, empty fireplaces.\nThere could be flies",
                        "status":  "approved",
                        "color":  "#3cb44b",
                        "cells":  "gul.5.5f.6.5d.8.5c.8.5c.8.5b.9.5b.8.5c.7.5e.5.5f.5.5h.1.cgx",
                        "photos":  [
                                       "rmwxtqbk8l52-mwxtsfps9p.jpg",
                                       "rmwxtqbk8l52-mwxtvdf2a4.jpg"
                                   ],
                        "proposal":  "Kind: abandoned village · Air: as the zone · New flag \"abandoned\": the cosy lines for stepping inside (\"calm and peaceful\") never play here\n\nLines (drafts):\n1. (stepping into a house) « Une odeur de poussière froide et de bois pourri vous saisit, et le plancher gémit sous vos pas. »\n   \"A smell of cold dust and rotten wood grips you, and the floorboards groan under your feet.\"\n2. (outdoors, now and then) « Une lanterne éteinte grince au bout de sa chaîne. Personne n\u0027est venu la rallumer depuis longtemps. »\n   \"An unlit lantern creaks at the end of its chain. No one has come to light it in a long time.\"\n3. (not cold) « Des mouches bourdonnent autour de vous, lourdes et lentes. Vous préférez ne pas chercher ce qui les attire. »\n   \"Flies buzz around you, heavy and slow. You\u0027d rather not look for what draws them.\"",
                        "final":  {
                                      "kind":  "abandoned village",
                                      "abandoned":  true,
                                      "lines":  [
                                                    {
                                                        "on":  "goIn",
                                                        "fr":  "Une odeur de poussière froide et de bois pourri vous saisit, et le plancher gémit sous vos pas.",
                                                        "en":  "A smell of cold dust and rotten wood grips you, and the floorboards groan under your feet."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "indoors":  false
                                                                 },
                                                        "fr":  "Une lanterne éteinte grince au bout de sa chaîne. Personne n\u0027est venu la rallumer depuis longtemps.",
                                                        "en":  "An unlit lantern creaks at the end of its chain. No one has come to light it in a long time."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "airAbove":  12
                                                                 },
                                                        "fr":  "Des mouches bourdonnent autour de vous, lourdes et lentes. Vous préférez ne pas chercher ce qui les attire.",
                                                        "en":  "Flies buzz around you, heavy and slow. You\u0027d rather not look for what draws them."
                                                    }
                                                ]
                                  }
                    },
                    {
                        "id":  "rmwxu3y98kl8",
                        "zone":  1431,
                        "name":  "Watch camp",
                        "note":  "A little camp with wardens of the watch. it\u0027s crude, there is a campfire and a lot of torches, so it could be warmer than the rest of the area. ",
                        "status":  "approved",
                        "color":  "#4363d8",
                        "cells":  "kfu.2.5h.4.5g.5.5f.5.5f.4.5h.3.9nf",
                        "photos":  [
                                       "rmwxu3y98kl8-mwxu5pz9d2.jpg"
                                   ],
                        "proposal":  "Kind: camp (the Night Watch) · Air: +3°C (the campfire and the torches) · Outdoors only\n\nLines (drafts):\n1. (now and then) « La chaleur du feu vous gagne les joues, et l\u0027odeur de la fumée et de la poix des torches vous pique le nez. »\n   \"The warmth of the fire reaches your cheeks, and the smell of smoke and torch pitch stings your nose.\"\n2. (calm, no crowd) « Le feu crépite, et le bois humide siffle en brûlant. »\n   \"The fire crackles, and the damp wood hisses as it burns.\"",
                        "final":  {
                                      "kind":  "camp",
                                      "air":  3,
                                      "lines":  [
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "indoors":  false
                                                                 },
                                                        "fr":  "La chaleur du feu vous gagne les joues, et l\u0027odeur de la fumée et de la poix des torches vous pique le nez.",
                                                        "en":  "The warmth of the fire reaches your cheeks, and the smell of smoke and torch pitch stings your nose."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "indoors":  false,
                                                                     "calm":  true
                                                                 },
                                                        "fr":  "Le feu crépite, et le bois humide siffle en brûlant.",
                                                        "en":  "The fire crackles, and the damp wood hisses as it burns."
                                                    }
                                                ]
                                  }
                    },
                    {
                        "id":  "rmwxu9icjqog",
                        "zone":  1431,
                        "name":  "Rotten orchard",
                        "note":  "An orchard with rows of dead trees. In the center there is an even bigger tree, dead too. Not a single leaf on these trees, and there are a lot of worgens roaming. They took the abandoned farm for themselves, and even made camps in the middle of the orchard, under the bigger tree",
                        "status":  "approved",
                        "color":  "#f58231",
                        "cells":  "kgv.2.5f.6.5e.8.5b.a.5a.a.59.b.58.d.57.d.56.e.55.f.55.f.54.g.54.g.54.g.55.f.55.f.56.e.56.e.57.d.59.b.5a.9.5e.5.75g",
                        "photos":  [
                                       "rmwxu9icjqog-mwxuivrksw.jpg",
                                       "rmwxu9icjqog-mwxujczm3w.jpg"
                                   ],
                        "proposal":  "Kind: orchard (dead) · Air: as the zone · Outdoors only. \"Le Verger pourrissant\" is also a sub-zone in game: the region adds the worgen camps under the big tree.\n\nLines (drafts):\n1. (now and then) « L\u0027herbe sent la pomme pourrie, une odeur sucrée et aigre qui vous colle à la gorge. »\n   \"The grass smells of rotten apples, a sweet and sour smell that sticks in your throat.\"\n2. (while moving) « Une pomme ratatinée roule sous votre pied. »\n   \"A shrivelled apple rolls under your foot.\"\n3. (only when a worgen is in view) « Une odeur de fourrure mouillée et de sang séché flotte entre les arbres. Les worgens ont fait de ce verger le leur. »\n   \"A smell of wet fur and dried blood hangs between the trees. The worgens have made this orchard their own.\"",
                        "final":  {
                                      "kind":  "orchard",
                                      "lines":  [
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "indoors":  false
                                                                 },
                                                        "fr":  "L\u0027herbe sent la pomme pourrie, une odeur sucrée et aigre qui vous colle à la gorge.",
                                                        "en":  "The grass smells of rotten apples, a sweet and sour smell that sticks in your throat."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "indoors":  false,
                                                                     "moving":  true,
                                                                     "onFoot":  true
                                                                 },
                                                        "fr":  "Une pomme ratatinée roule sous votre pied.",
                                                        "en":  "A shrivelled apple rolls under your foot."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "near":  [
                                                                                  "plaie-de-nuit",
                                                                                  "nightbane"
                                                                              ]
                                                                 },
                                                        "fr":  "Une odeur de fourrure mouillée et de sang séché flotte entre les arbres. Les worgens ont fait de ce verger le leur.",
                                                        "en":  "A smell of wet fur and dried blood hangs between the trees. The worgens have made this orchard their own."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "indoors":  false
                                                                 },
                                                        "fr":  "Le vent apporte une fumée qui sent le poil brûlé et l\u0027os calciné. Mieux vaut ne pas se demander ce que brûlent les worgens.",
                                                        "en":  "The wind carries a smoke that smells of burnt hair and bone. Better not to wonder what the worgens are burning."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "fire":  true
                                                                 },
                                                        "fr":  "Parmi les braises, une forme noircie : un os, fendu par la chaleur.",
                                                        "en":  "Among the embers, a blackened shape: a bone, cracked by the heat."
                                                    }
                                                ]
                                  }
                    },
                    {
                        "id":  "rmwxuy72n0kd",
                        "zone":  1431,
                        "name":  "Darkshire",
                        "note":  "It has a central stone paved square with a fountain with no water in it. There is a blacksmith, and the mayor\u0027s office probably, which has a big clock. the inn is lively and warm with a fireplace running, and lit with a lot of candles",
                        "status":  "approved",
                        "color":  "#911eb4",
                        "cells":  "doz.1.5i.3.5g.5.5f.7.5d.7.5d.8.5b.9.5b.9.5b.9.5c.8.5c.8.5e.5.fgw",
                        "photos":  [
                                       "rmwxuy72n0kd-mwxuztjypc.jpg",
                                       "rmwxuy72n0kd-mwxv0els76.jpg"
                                   ],
                        "proposal":  "Kind: village · Air: as the zone\n\nLines (drafts):\n1. (outdoors, on the hour of the game clock: new trigger) « La grande horloge sonne l\u0027heure. Les coups résonnent longtemps sur la place. »\n   \"The great clock strikes the hour. The chimes ring out over the square for a long time.\"\n2. (outdoors, now and then) « Le tintement régulier d\u0027un marteau sur l\u0027enclume monte de la forge. »\n   \"The steady ring of a hammer on the anvil rises from the forge.\"\n3. (inside the inn: replaces the two current lines, which say the inn is dim and hushed) « La chaleur de l\u0027âtre vous enveloppe, avec l\u0027odeur de la cire chaude, de la bière et du bois qui brûle. Ici, on en oublierait presque la nuit du dehors. »\n   \"The warmth of the hearth wraps around you, with the smell of warm wax, beer and burning wood. In here, you could almost forget the night outside.\"\n4. (idea, new trigger: when the town crier shouts that Stitches is coming) « Autour de la place, des volets claquent et quelqu\u0027un pousse un verrou en hâte. »\n   \"Around the square, shutters bang shut and someone hurriedly slides a bolt.\"",
                        "final":  {
                                      "kind":  "village",
                                      "lines":  [
                                                    {
                                                        "on":  "hour",
                                                        "when":  {
                                                                     "indoors":  false
                                                                 },
                                                        "fr":  "La grande horloge sonne l\u0027heure. Les coups résonnent longtemps sur la place.",
                                                        "en":  "The great clock strikes the hour. The chimes ring out over the square for a long time."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "indoors":  false
                                                                 },
                                                        "fr":  "Le tintement régulier d\u0027un marteau sur l\u0027enclume monte de la forge.",
                                                        "en":  "The steady ring of a hammer on the anvil rises from the forge."
                                                    },
                                                    {
                                                        "on":  "yell",
                                                        "when":  {
                                                                     "indoors":  false,
                                                                     "yeller":  [
                                                                                    "crieur public",
                                                                                    "town crier"
                                                                                ]
                                                                 },
                                                        "fr":  "Autour de la place, des volets claquent et quelqu\u0027un pousse un verrou en hâte.",
                                                        "en":  "Around the square, shutters bang shut and someone hurriedly slides a bolt."
                                                    }
                                                ]
                                  }
                    },
                    {
                        "id":  "rmwxv5othh95",
                        "zone":  1431,
                        "name":  "Pumpking patch",
                        "note":  "a few sparse pumpkins growing, not many leaves, a scarecrow in the middle, some chickens pecking and a wooden windmill creaking ",
                        "status":  "approved",
                        "color":  "#42d4f4",
                        "cells":  "fux.3.5g.5.5e.6.5e.6.5e.6.5e.6.5e.6.5e.6.5f.5.5h.3.dm3",
                        "photos":  [
                                       "rmwxv5othh95-mwxv6v33hh.jpg",
                                       "rmwxv5othh95-mwxv77tjgn.jpg"
                                   ],
                        "proposal":  "Kind: farm (pumpkin patch) · Air: as the zone · Outdoors only\n\nLines (drafts):\n1. (now and then) « L\u0027air sent la terre froide et la courge qui commence à pourrir. »\n   \"The air smells of cold earth and squash beginning to rot.\"\n2. (now and then) « Le vieux moulin grince au-dessus du champ, un long gémissement de bois sec. »\n   \"The old windmill creaks above the field, a long groan of dry wood.\"\n3. (only when a chicken is in view) « On entend les poules caqueter et gratter la terre entre les rangs. »\n   \"You can hear the chickens clucking and scratching at the soil between the rows.\"",
                        "final":  {
                                      "kind":  "farm (pumpkins)",
                                      "lines":  [
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "indoors":  false
                                                                 },
                                                        "fr":  "L\u0027air sent la terre froide et la courge qui commence à pourrir.",
                                                        "en":  "The air smells of cold earth and squash beginning to rot."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "indoors":  false
                                                                 },
                                                        "fr":  "Le vieux moulin grince au-dessus du champ, un long gémissement de bois sec.",
                                                        "en":  "The old windmill creaks above the field, a long groan of dry wood."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "near":  [
                                                                                  "poule",
                                                                                  "chicken"
                                                                              ]
                                                                 },
                                                        "fr":  "On entend les poules caqueter et gratter la terre entre les rangs.",
                                                        "en":  "You can hear the chickens clucking and scratching at the soil between the rows."
                                                    }
                                                ]
                                  }
                    },
                    {
                        "id":  "rmwxznu5foqt",
                        "zone":  1440,
                        "name":  "Ruines de Chimétoile",
                        "note":  "gloomy, there  is a donut shaped lake with an island in the middle, with ancient ruins (elven?).  The ground is mostly moss, more than the other places in ashenvale, and there are moss elementals roaming.",
                        "status":  "approved",
                        "color":  "#e6194b",
                        "cells":  "jsx.4.5f.6.5d.8.5b.a.5a.a.5a.b.58.c.58.c.58.b.59.b.59.b.5a.9.5c.7.5f.4.91v",
                        "photos":  [
                                       "rmwxznu5foqt-mwxzopx9hu.jpg"
                                   ],
                        "final":  {
                                      "kind":  "mossy ruins",
                                      "air":  -2,
                                      "lines":  [
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "indoors":  false,
                                                                     "moving":  true,
                                                                     "onFoot":  true
                                                                 },
                                                        "fr":  "La mousse est si épaisse ici que vos pas ne font aucun bruit.",
                                                        "en":  "The moss is so thick here that your steps make no sound."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "indoors":  false,
                                                                     "moving":  true,
                                                                     "onFoot":  true
                                                                 },
                                                        "fr":  "Des grenouilles se taisent à votre approche, puis reprennent derrière vous.",
                                                        "en":  "Frogs fall silent as you approach, then start up again behind you."
                                                    }
                                                ]
                                  }
                    },
                    {
                        "id":  "rmwy0fkvm5f3",
                        "zone":  1431,
                        "name":  "Tranquil gardens cemetery",
                        "note":  "Very gloomy and misty graveyard with lit torches, skeletons roaming around and a ghoul in the building. There are many tombstones with \"tombeline\" plant growing.",
                        "status":  "approved",
                        "color":  "#f032e6",
                        "cells":  "khr.2.5g.6.5d.8.5b.a.5a.a.5a.a.59.c.58.c.58.c.59.b.5a.a.5a.a.5b.8.5d.6.5f.3.87i",
                        "photos":  [
                                       "rmwy0fkvm5f3-mwy0g4ona6.jpg",
                                       "rmwy0fkvm5f3-mwy0hpqw2i.jpg"
                                   ],
                        "final":  {
                                      "kind":  "cemetery",
                                      "air":  -2,
                                      "lines":  [
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "indoors":  false
                                                                 },
                                                        "fr":  "Dans la terre retournée des tombes, des asticots se tortillent.",
                                                        "en":  "In the turned earth of the graves, maggots wriggle."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "indoors":  false
                                                                 },
                                                        "fr":  "La brume vous laisse une humidité froide sur la peau, et un goût de terre dans la bouche.",
                                                        "en":  "The mist leaves a cold damp on your skin, and a taste of earth in your mouth."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "indoors":  false
                                                                 },
                                                        "fr":  "La tombeline dégage une odeur de terre mouillée, celle des tombes fraîchement creusées.",
                                                        "en":  "The grave moss gives off a smell of wet earth, the smell of freshly dug graves."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "near":  [
                                                                                  "squelette",
                                                                                  "skeleton"
                                                                              ]
                                                                 },
                                                        "fr":  "Un squelette passe tout près : ses os grincent comme une vieille porte.",
                                                        "en":  "A skeleton passes close by: its bones creak like an old door."
                                                    }
                                                ]
                                  }
                    },
                    {
                        "id":  "rmx0acq2s65i",
                        "zone":  1431,
                        "name":  "Ogre cave",
                        "note":  "It should be hot in here. There is meat hanging from iron hooks. There are little smoke coming from the earth (little volcanoes or something?) and it is lit by many torches",
                        "status":  "approved",
                        "color":  "#bfef45",
                        "cells":  "nnx.1.5i.3.5h.4.5g.4.5g.5.5f.5.5f.5.5f.4.5g.4.5h.2.5t5",
                        "photos":  [
                                       "rmx0acq2s65i-mx0aewxcyp.jpg",
                                       "rmx0acq2s65i-mx0afhcyd8.jpg"
                                   ],
                        "final":  {
                                      "kind":  "ogre cave",
                                      "air":  8,
                                      "lines":  [
                                                    {
                                                        "on":  "ambient",
                                                        "fr":  "Des mouches tournent autour de la viande suspendue aux crochets, dans un bourdonnement lourd.",
                                                        "en":  "Flies circle the meat hanging from the hooks, with a heavy buzz."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "fr":  "Des bouffées tièdes montent des fissures du sol, avec une odeur de soufre.",
                                                        "en":  "Warm puffs rise from cracks in the ground, smelling of sulphur."
                                                    }
                                                ]
                                  }
                    },
                    {
                        "id":  "rmx0amavcxx9",
                        "zone":  1431,
                        "name":  "Catacombs",
                        "note":  "",
                        "status":  "approved",
                        "color":  "#fabed4",
                        "cells":  "adi.2.5i.3.5g.4.5g.4.5g.4.5g.3.5i.2.jk8",
                        "photos":  [
                                       "rmx0amavcxx9-mx0ammsr1f.jpg",
                                       "rmx0amavcxx9-mx0amx29qb.jpg"
                                   ],
                        "final":  {
                                      "kind":  "catacombs",
                                      "air":  -4,
                                      "lines":  [
                                                    {
                                                        "on":  "ambient",
                                                        "fr":  "L\u0027air froid sent la terre et la chair gâtée. Les goules ne sont jamais loin, et leur odeur non plus.",
                                                        "en":  "The cold air smells of earth and rotten flesh. The ghouls are never far, and neither is their smell."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "fr":  "Des racines percent la voûte et vous frôlent les cheveux, froides et humides.",
                                                        "en":  "Roots poke through the ceiling and brush your hair, cold and damp."
                                                    }
                                                ]
                                  }
                    },
                    {
                        "id":  "rmx0cw05v2ls",
                        "zone":  1431,
                        "name":  "Little patch of mushrooms",
                        "note":  "Just a little patch of mushrooms next to the path that i found cool.",
                        "status":  "approved",
                        "color":  "#469990",
                        "cells":  "9dc.1.5j.2.5h.3.5h.3.5i.2.kvi",
                        "photos":  [
                                       "rmx0cw05v2ls-mx0cwehu2z.jpg"
                                   ],
                        "final":  {
                                      "kind":  "mushrooms",
                                      "lines":  [
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "indoors":  false
                                                                 },
                                                        "fr":  "Une odeur de sous-bois humide monte des champignons. Une limace y a laissé sa trace argentée.",
                                                        "en":  "A smell of damp undergrowth rises from the mushrooms. A slug has left its silvery trail across them."
                                                    }
                                                ]
                                  }
                    },
                    {
                        "id":  "rmx0f5c31iyb",
                        "zone":  1455,
                        "name":  "Tinker Town",
                        "note":  "Gnome district with giant cogs moving in the middle, steampunk pipes and big pumps, barrels of oil. The floor is metal, everything is metal. There is a firework vendor, alchemy and engineering masters. It\u0027s pretty far from the forge so maybe it could be less hot in here (currently is 28°C)",
                        "status":  "approved",
                        "color":  "#e6194b",
                        "cells":  "d2e.3.5h.3.5h.4.5g.5.5f.a.53.7.1.a.52.i.51.k.4z.l.2.1.4w.l.1.3.4v.p.4v.p.4u.q.4u.p.4v.p.4v.o.4x.m.4z.l.50.k.51.3.1.g.56.f.55.f.54.g.53.h.52.h.52.f.55.6.1.7.56.5.3.5.58.3.dh6",
                        "photos":  [
                                       "rmx0f5c31iyb-mx0f67z8je.jpg",
                                       "rmx0f5c31iyb-mx0f8zy08k.jpg"
                                   ],
                        "final":  {
                                      "kind":  "gnome district",
                                      "air":  -6,
                                      "lines":  [
                                                    {
                                                        "on":  "ambient",
                                                        "fr":  "Le vacarme ne s\u0027arrête jamais : cliquetis, sifflements, coups de marteau. Il faut presque crier pour s\u0027entendre.",
                                                        "en":  "The din never stops: clanking, hissing, hammering. You almost have to shout to hear yourself."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "fr":  "Le sol de métal vibre sous vos pieds, et le grondement des engrenages vous résonne jusque dans les dents.",
                                                        "en":  "The metal floor shakes under your feet, and the grinding of the cogs rattles right into your teeth."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "fr":  "Une odeur d\u0027huile de machine et de cuivre chaud vous colle aux vêtements.",
                                                        "en":  "A smell of machine oil and hot copper clings to your clothes."
                                                    }
                                                ]
                                  }
                    },
                    {
                        "id":  "rmx0faduxnfr",
                        "zone":  1455,
                        "name":  "Military ward center",
                        "note":  "Steaming hot coals in the middle, temperature should rise",
                        "status":  "approved",
                        "color":  "#3cb44b",
                        "cells":  "luq.5.5e.8.5b.a.59.c.57.d.57.e.56.e.55.g.54.g.54.g.54.g.54.g.54.g.54.g.55.f.55.f.55.f.56.e.56.e.56.d.57.b.5a.9.5c.8.5d.5.5gh",
                        "final":  {
                                      "kind":  "coals",
                                      "air":  6,
                                      "lines":  [
                                                    {
                                                        "on":  "ambient",
                                                        "fr":  "Une escarbille saute des braises et grésille sur la pierre, tout près de votre pied.",
                                                        "en":  "A spark jumps from the coals and sizzles out on the stone, right by your foot."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "fr":  "La chaleur des braises vous sèche les lèvres.",
                                                        "en":  "The heat of the coals dries your lips."
                                                    }
                                                ]
                                  }
                    },
                    {
                        "id":  "rmx0fdputxqo",
                        "zone":  1455,
                        "name":  "Center of the great forge",
                        "note":  "I think it should be near 50°C around here",
                        "status":  "approved",
                        "color":  "#4363d8",
                        "cells":  "b1b.1.5i.3.5g.6.5d.7.5c.9.5a.b.58.c.58.c.57.d.57.c.58.c.57.d.57.c.57.d.57.d.57.c.57.d.57.c.57.d.58.c.58.b.5a.9.5b.9.5c.7.5d.6.5e.5.5g.4.ftg",
                        "photos":  [
                                       "rmx0fdputxqo-mx0fei73js.jpg"
                                   ],
                        "final":  {
                                      "kind":  "forge",
                                      "air":  20,
                                      "lines":  [
                                                    {
                                                        "on":  "ambient",
                                                        "fr":  "Une fine poussière de suie se dépose sur vos mains. Ici, même l\u0027air a un goût de métal.",
                                                        "en":  "A fine dust of soot settles on your hands. Here, even the air tastes of metal."
                                                    }
                                                ]
                                  }
                    },
                    {
                        "id":  "rmx0flbl8fjp",
                        "zone":  1455,
                        "name":  "The grid",
                        "note":  "You walk on metal threads right above lava. It\u0027s hot, and impressive",
                        "status":  "approved",
                        "color":  "#f58231",
                        "cells":  "azr.1.5j.1.5i.2.5i.2.5i.2.5i.1.5i.2.5i.2.5i.2.5i.2.5i.2.5i.2.5i.2.5i.2.5h.3.5h.2.5i.2.5i.2.5i.2.5i.2.5i.2.5i.2.5i.2.5i.2.5i.2.5i.2.5i.2.5i.2.5i.2.5i.2.5i.2.5i.2.5j.1.5j.2.5i.2.5i.2.5i.2.5j.1.5j.1.5j.1.5j.2.5i.2.5i.2.5i.2.5i.2.5j.1.5j.1.5j.2.5i.2.5i.2.5j.1.rt.2.5i.2.5i.2.5i.2.5j.2.5i.2.5j.2.5i.2.5j.2.5i.2.5j.2.5i.1.ma.1.5j.2.5i.2.5j.2.5i.3.5i.2.5j.2.5j.3.5h.3.5i.2.gr.1.5i.3.5i.3.5i.3.5i.3.5i.4.5h.4.5i.4.5h.5.5h.6.5g.7.5f.a.8.1.54.g.58.c.565",
                        "photos":  [
                                       "rmx0flbl8fjp-mx0hfkjym0.jpg"
                                   ],
                        "final":  {
                                      "kind":  "grid over lava",
                                      "air":  15,
                                      "lines":  [
                                                    {
                                                        "on":  "ambient",
                                                        "fr":  "Une bouffée d\u0027air brûlant monte entre les barreaux et vous sèche les yeux.",
                                                        "en":  "A gust of scorching air rises between the bars and dries your eyes."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "moving":  true,
                                                                     "onFoot":  true,
                                                                     "boots":  true
                                                                 },
                                                        "fr":  "La chaleur du fer traverse vos {boots}.",
                                                        "en":  "The heat of the iron comes through your {boots}."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "moving":  true,
                                                                     "onFoot":  true,
                                                                     "boots":  false
                                                                 },
                                                        "fr":  "Le fer est brûlant sous vos pieds nus : vous pressez le pas.",
                                                        "en":  "The iron is scorching under your bare feet: you walk faster."
                                                    }
                                                ]
                                  }
                    },
                    {
                        "id":  "rmx0frl4smtx",
                        "zone":  1455,
                        "name":  "The mystic ward",
                        "note":  "Could be fresher, there is a basin in the middle",
                        "status":  "approved",
                        "color":  "#911eb4",
                        "cells":  "2zd.2.5g.7.5c.9.5b.a.59.b.59.c.57.d.57.d.56.e.55.f.54.g.53.h.51.j.4z.l.4y.l.4y.l.4y.m.4x.m.4y.l.4y.m.4y.m.4y.l.4z.l.4z.l.4z.k.50.k.50.j.52.h.53.g.55.c.59.6.5g.2.n3u",
                        "photos":  [
                                       "rmx0frl4smtx-mx0fse1t2h.jpg",
                                       "rmx0frl4smtx-mx0fspgpqo.jpg"
                                   ],
                        "final":  {
                                      "kind":  "mystic ward",
                                      "air":  -8,
                                      "lines":  [
                                                    {
                                                        "on":  "ambient",
                                                        "fr":  "Un léger crépitement de magie flotte dans l\u0027air et vous fait dresser les poils des bras.",
                                                        "en":  "A faint crackle of magic hangs in the air and makes the hair on your arms stand up."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "fr":  "Le grondement des forges s\u0027efface en un murmure lointain. Vous vous entendez enfin penser.",
                                                        "en":  "The rumble of the forges fades to a distant murmur. At last you can hear yourself think."
                                                    }
                                                ]
                                  }
                    },
                    {
                        "id":  "rmx0ftmhkkrm",
                        "zone":  1455,
                        "name":  "Forlorn cavern",
                        "note":  "Maybe the freshest place. Lit by braseros but is crude and dark and there is water.",
                        "status":  "approved",
                        "color":  "#42d4f4",
                        "cells":  "2jk.c.52.3.1.f.4z.m.4y.m.4x.n.4x.n.4x.n.4x.n.4x.m.4z.l.4z.k.51.d.57.c.58.c.58.c.57.d.57.c.58.c.58.c.58.c.58.c.58.c.58.b.59.b.59.b.59.a.5a.9.5c.8.5d.6.o00",
                        "photos":  [
                                       "rmx0ftmhkkrm-mx0fufm9yb.jpg"
                                   ],
                        "final":  {
                                      "kind":  "cavern",
                                      "air":  -12,
                                      "lines":  [
                                                    {
                                                        "on":  "ambient",
                                                        "fr":  "Une goutte d\u0027eau glacée tombe de la voûte et vous coule dans le cou.",
                                                        "en":  "An icy drop falls from the ceiling and runs down your neck."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "fr":  "Ça sent la roche humide. La chaleur des braseros ne va guère plus loin que leur lumière.",
                                                        "en":  "It smells of damp rock. The braziers\u0027 warmth barely reaches past their light."
                                                    }
                                                ]
                                  }
                    },
                    {
                        "id":  "rmx0h9bvyqzm",
                        "zone":  1455,
                        "name":  "The library",
                        "note":  "quiet, there are books everywhere, with many stories we can actually read. ",
                        "status":  "approved",
                        "color":  "#f032e6",
                        "cells":  "29y.4.5f.6.5e.7.5c.9.5b.9.5b.9.5a.a.5a.a.5b.9.5b.9.5b.8.5c.8.5d.6.5f.4.qku",
                        "photos":  [
                                       "rmx0h9bvyqzm-mx0h9zwo2w.jpg"
                                   ],
                        "final":  {
                                      "kind":  "library",
                                      "lines":  [
                                                    {
                                                        "on":  "ambient",
                                                        "fr":  "Ça sent le vieux papier, le cuir des reliures et l\u0027huile de lampe. Même vos pas semblent baisser la voix.",
                                                        "en":  "It smells of old paper, leather bindings and lamp oil. Even your footsteps seem to lower their voice."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "still":  true
                                                                 },
                                                        "fr":  "Vous ouvrez un livre au hasard : une chronique des premiers rois nains. Vous en lisez trois pages avant de vous rappeler que la route vous attend.",
                                                        "en":  "You open a book at random: a chronicle of the first dwarven kings. You read three pages before you remember the road is waiting."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "still":  true
                                                                 },
                                                        "fr":  "Vous suivez du doigt une vieille carte de Khaz Modan, couverte de notes à l\u0027encre pâlie. Tant d\u0027endroits que vous n\u0027avez pas encore vus…",
                                                        "en":  "You trace an old map of Khaz Modan with your finger, covered in notes in faded ink. So many places you haven\u0027t seen yet…"
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "still":  true
                                                                 },
                                                        "fr":  "Un livre attire votre regard, puis un autre. Vous pourriez passer des jours ici, rien qu\u0027à lire.",
                                                        "en":  "One book catches your eye, then another. You could spend days here, just reading."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "when":  {
                                                                     "calm":  true
                                                                 },
                                                        "fr":  "Quelque part, une page se tourne. Puis le silence revient.",
                                                        "en":  "Somewhere, a page turns. Then the silence returns."
                                                    }
                                                ]
                                  }
                    },
                    {
                        "id":  "rmx0hbmphinf",
                        "zone":  1455,
                        "name":  "Archaeology district",
                        "note":  "There are relics, skeletons, very precious things from the past.",
                        "status":  "approved",
                        "color":  "#bfef45",
                        "cells":  "k8.3.5g.5.5e.7.5d.7.5c.9.5b.a.5a.b.59.b.59.c.58.d.58.d.57.e.57.e.59.b.59.c.59.b.5a.b.5a.a.5a.b.5b.a.5a.a.5b.a.5b.a.5a.a.5b.a.5a.a.5b.a.5b.9.5b.a.5b.9.5b.a.5b.9.5c.9.5b.9.5c.8.5c.9.5c.8.5c.8.5c.9.5c.8.5c.9.5c.8.5c.8.5c.9.5c.8.5c.8.5c.9.5c.8.5c.8.5c.9.5c.8.5c.8.5c.9.5c.8.5c.8.5c.8.5d.7.5d.7.5e.5.5f.5.5h.1.l0s",
                        "photos":  [
                                       "rmx0hbmphinf-mx0hc48idm.jpg",
                                       "rmx0hbmphinf-mx0hdcnuk4.jpg"
                                   ],
                        "final":  {
                                      "kind":  "relics",
                                      "lines":  [
                                                    {
                                                        "on":  "ambient",
                                                        "fr":  "Le marbre des socles est frais sous votre main. Les os qui y reposent ont attendu des siècles qu\u0027on les retrouve.",
                                                        "en":  "The marble of the plinths is cool under your hand. The bones resting on them waited centuries to be found."
                                                    },
                                                    {
                                                        "on":  "ambient",
                                                        "fr":  "Une fine poussière de fouille recouvre tout, jusqu\u0027au petit pinceau oublié au bord d\u0027un socle.",
                                                        "en":  "A fine dust from the digs covers everything, down to a small brush forgotten on the edge of a plinth."
                                                    }
                                                ]
                                  }
                    }
                ],
    "checkpoints":  [
                        {
                            "zone":  1431,
                            "x":  30.2,
                            "y":  58.8,
                            "label":  "photo: Stitches road"
                        },
                        {
                            "zone":  1431,
                            "x":  19.5,
                            "y":  59.5,
                            "label":  "photo: Raven Hill"
                        },
                        {
                            "zone":  1431,
                            "x":  18.1,
                            "y":  55.2,
                            "label":  "photo: Raven Hill, inside a house"
                        },
                        {
                            "zone":  1431,
                            "x":  45.3,
                            "y":  66.4,
                            "label":  "photo: Watch camp"
                        },
                        {
                            "zone":  1431,
                            "x":  65.7,
                            "y":  71,
                            "label":  "photo: Rotten orchard"
                        },
                        {
                            "zone":  1431,
                            "x":  74.5,
                            "y":  46.8,
                            "label":  "photo: Darkshire square"
                        },
                        {
                            "zone":  1431,
                            "x":  74,
                            "y":  45.2,
                            "label":  "photo: Darkshire inn"
                        },
                        {
                            "zone":  1431,
                            "x":  75.2,
                            "y":  55.5,
                            "label":  "photo: pumpkin patch"
                        }
                    ]
};
