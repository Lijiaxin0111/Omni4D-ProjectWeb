window.OMNI_CASES = [
  {
    "key": "splash-compare",
    "title": "Droplet impact",
    "category": "Fluids",
    "checkpoint": "A7",
    "events": [
      1.3333,
      1.8333,
      3.5333
    ],
    "duration": 4.966666666666667,
    "fps": 30.0,
    "group": "object",
    "split": "Additional example",
    "note": "EAGER4D at A7 reconstructs a rounded splash rim, while Dream-RSI produces sharper peaks. At 3.533 s, EAGER4D also preserves the bulb-shaped tip of the rising water column, which is missing in Dream-RSI.",
    "methods": [
      {
        "label": "Astra · A0",
        "kind": "baseline",
        "src": "assets/cases/splash-compare/astra.mp4",
        "poster": "assets/cases/splash-compare/astra.jpg"
      },
      {
        "label": "Dream-RSI · A7",
        "kind": "baseline",
        "src": "assets/cases/splash-compare/dream-rsi.mp4",
        "poster": "assets/cases/splash-compare/dream-rsi.jpg"
      },
      {
        "label": "EAGER4D · A7",
        "kind": "ours",
        "src": "assets/cases/splash-compare/eager4d.mp4",
        "poster": "assets/cases/splash-compare/eager4d.jpg"
      }
    ],
    "highlights": [
      {
        "id": "splash-rim",
        "label": "Rounded splash rim",
        "time": 1.3333,
        "baseline": "Dream-RSI · A7",
        "description": "EAGER4D reconstructs a rounded splash rim, while Dream-RSI produces sharper peaks."
      },
      {
        "id": "column-tip",
        "label": "Water-column tip",
        "time": 3.5333,
        "baseline": "Dream-RSI · A7",
        "description": "EAGER4D preserves the bulb-shaped tip of the rising water column, which is missing in Dream-RSI."
      }
    ],
    "comparisonNote": ""
  },
  {
    "key": "domino-chain",
    "title": "Rigid-body tumbling",
    "category": "Collapse",
    "checkpoint": "A22",
    "events": [
      0.3,
      1.8667,
      2.6333
    ],
    "duration": 3.1,
    "fps": 30.0,
    "group": "object",
    "split": "Benchmark test",
    "note": "At 1.867 s, the EAGER4D domino remains tilted, while Dream-RSI shows an almost horizontal pose.",
    "methods": [
      {
        "label": "Astra · A0",
        "kind": "baseline",
        "src": "assets/cases/domino-chain/astra.mp4",
        "poster": "assets/cases/domino-chain/astra.jpg"
      },
      {
        "label": "Dream-RSI · A22",
        "kind": "baseline",
        "src": "assets/cases/domino-chain/dream-rsi.mp4",
        "poster": "assets/cases/domino-chain/dream-rsi.jpg"
      },
      {
        "label": "EAGER4D · A22",
        "kind": "ours",
        "src": "assets/cases/domino-chain/eager4d.mp4",
        "poster": "assets/cases/domino-chain/eager4d.jpg"
      }
    ],
    "highlights": [
      {
        "id": "tipping-pose",
        "label": "Intermediate tipping pose",
        "time": 1.8667,
        "baseline": "Dream-RSI · A22",
        "description": "EAGER4D remains tilted, while Dream-RSI shows an almost horizontal pose."
      }
    ],
    "comparisonNote": "This is a local motion comparison. Dream-RSI has higher whole-clip Dynamic IoU and GeoPhys on this scene."
  },
  {
    "key": "pendulum",
    "title": "Pendulum",
    "category": "Mechanisms",
    "checkpoint": "A22",
    "events": [
      1.6,
      4,
      6.4
    ],
    "duration": 7.966666666666667,
    "fps": 30.0,
    "group": "object",
    "split": "Benchmark test",
    "note": "Compare the motion of the pendulum and its attachments.",
    "methods": [
      {
        "label": "Astra · A0",
        "kind": "baseline",
        "src": "assets/cases/pendulum/astra.mp4",
        "poster": "assets/cases/pendulum/astra.jpg"
      },
      {
        "label": "Dream-RSI · A22",
        "kind": "baseline",
        "src": "assets/cases/pendulum/dream-rsi.mp4",
        "poster": "assets/cases/pendulum/dream-rsi.jpg"
      },
      {
        "label": "EAGER4D · A22",
        "kind": "ours",
        "src": "assets/cases/pendulum/eager4d.mp4",
        "poster": "assets/cases/pendulum/eager4d.jpg"
      }
    ],
    "highlights": [
      {
        "id": "spring",
        "label": "Spring and attachments",
        "time": 4.0,
        "baseline": "Astra · A0",
        "description": "Compare the spring and the rod attachment points."
      }
    ],
    "comparisonNote": "A0 has a higher whole-clip GeoPhys score on this scene."
  },
  {
    "key": "tennis",
    "title": "Tennis balls",
    "category": "Collision & rolling",
    "checkpoint": "A5",
    "events": [
      1.6,
      4.0,
      6.5
    ],
    "duration": 8.1,
    "fps": 30.0,
    "group": "object",
    "split": "Training",
    "note": "Rigid interaction. EAGER4D at A5.",
    "methods": [
      {
        "label": "EAGER4D · A5",
        "kind": "ours",
        "src": "assets/cases/tennis/eager4d.mp4",
        "poster": "assets/cases/tennis/eager4d.jpg"
      }
    ]
  },
  {
    "key": "domino",
    "title": "Domino pyramid",
    "category": "Collapse",
    "checkpoint": "A7",
    "events": [
      0.8,
      2.1,
      3.4
    ],
    "duration": 4.2,
    "fps": 30.0,
    "group": "object",
    "split": "Additional example",
    "note": "Rigid interaction. EAGER4D at A7.",
    "methods": [
      {
        "label": "EAGER4D · A7",
        "kind": "ours",
        "src": "assets/cases/domino/eager4d.mp4",
        "poster": "assets/cases/domino/eager4d.jpg"
      }
    ]
  },
  {
    "key": "egg",
    "title": "Egg cracks",
    "category": "Fracture",
    "checkpoint": "A10",
    "events": [
      1.2,
      3,
      4.7
    ],
    "duration": 5.922583333333333,
    "fps": 23.976023976023978,
    "group": "object",
    "split": "Training",
    "note": "Rigid to granular state transition. EAGER4D at A10.",
    "methods": [
      {
        "label": "EAGER4D · A10",
        "kind": "ours",
        "src": "assets/cases/egg/eager4d.mp4",
        "poster": "assets/cases/egg/eager4d.jpg"
      }
    ]
  },
  {
    "key": "splash",
    "title": "Drop splash",
    "category": "Fluids",
    "checkpoint": "A15",
    "events": [
      1.3333,
      1.8333,
      3.5333
    ],
    "duration": 4.966666666666667,
    "fps": 30.0,
    "group": "object",
    "split": "Additional example",
    "note": "Fluid interaction. EAGER4D at A15.",
    "methods": [
      {
        "label": "EAGER4D · A15",
        "kind": "ours",
        "src": "assets/cases/splash/eager4d.mp4",
        "poster": "assets/cases/splash/eager4d.jpg"
      }
    ]
  },
  {
    "key": "mousetrap",
    "title": "Mouse trap",
    "category": "Mechanisms",
    "checkpoint": "A0",
    "events": [
      0.8,
      3.2,
      5.5
    ],
    "duration": 6.25,
    "fps": 24.0,
    "group": "object",
    "split": "Benchmark test",
    "note": "Initial Astra reconstruction at A0. This example has no evolved result for comparison.",
    "methods": [
      {
        "label": "Astra · A0",
        "kind": "baseline",
        "src": "assets/cases/mousetrap/astra.mp4",
        "poster": "assets/cases/mousetrap/astra.jpg"
      }
    ]
  },
  {
    "key": "citrus",
    "title": "Citrus plunge",
    "category": "Fluids",
    "checkpoint": "A22",
    "events": [
      0.667333,
      3.545208,
      6.131125
    ],
    "duration": 9.968291666666666,
    "fps": 23.976023976023978,
    "group": "object",
    "split": "Additional example",
    "note": "Observe the fruit surfaces, rising bubbles and changing water surface.",
    "methods": [
      {
        "label": "Astra · A0",
        "kind": "baseline",
        "src": "assets/cases/citrus/astra.mp4",
        "poster": "assets/cases/citrus/astra.jpg"
      },
      {
        "label": "Dream-RSI · A22",
        "kind": "baseline",
        "src": "assets/cases/citrus/dream-rsi.mp4",
        "poster": "assets/cases/citrus/dream-rsi.jpg"
      },
      {
        "label": "EAGER4D · A22",
        "kind": "ours",
        "src": "assets/cases/citrus/eager4d.mp4",
        "poster": "assets/cases/citrus/eager4d.jpg"
      }
    ]
  },
  {
    "key": "shatter",
    "title": "Shatter",
    "category": "Fracture",
    "checkpoint": "A22",
    "events": [
      0.917583,
      3.545208,
      4.838167
    ],
    "duration": 5.797458333333333,
    "fps": 23.976023976023978,
    "group": "object",
    "split": "Benchmark test",
    "note": "Observe how the plate fragments rotate and spread after impact.",
    "methods": [
      {
        "label": "Astra · A0",
        "kind": "baseline",
        "src": "assets/cases/shatter/astra.mp4",
        "poster": "assets/cases/shatter/astra.jpg"
      },
      {
        "label": "Dream-RSI · A22",
        "kind": "baseline",
        "src": "assets/cases/shatter/dream-rsi.mp4",
        "poster": "assets/cases/shatter/dream-rsi.jpg"
      },
      {
        "label": "EAGER4D · A22",
        "kind": "ours",
        "src": "assets/cases/shatter/eager4d.mp4",
        "poster": "assets/cases/shatter/eager4d.jpg"
      }
    ]
  },
  {
    "key": "cascade",
    "title": "Chain reaction",
    "category": "Collapse",
    "checkpoint": "A22",
    "events": [
      1.333333,
      4.3,
      7.066667
    ],
    "duration": 9.033333333333333,
    "fps": 30.0,
    "group": "object",
    "split": "Additional example",
    "note": "Follow the domino front and the progressive collapse of the surrounding structure.",
    "methods": [
      {
        "label": "Astra · A0",
        "kind": "baseline",
        "src": "assets/cases/cascade/astra.mp4",
        "poster": "assets/cases/cascade/astra.jpg"
      },
      {
        "label": "Dream-RSI · A22",
        "kind": "baseline",
        "src": "assets/cases/cascade/dream-rsi.mp4",
        "poster": "assets/cases/cascade/dream-rsi.jpg"
      },
      {
        "label": "EAGER4D · A22",
        "kind": "ours",
        "src": "assets/cases/cascade/eager4d.mp4",
        "poster": "assets/cases/cascade/eager4d.jpg"
      }
    ]
  },
  {
    "key": "die",
    "title": "Spinning die",
    "category": "Collision & rolling",
    "checkpoint": "A22",
    "events": [
      0.433333,
      1.4,
      2.333333
    ],
    "duration": 2.6666666666666665,
    "fps": 30.0,
    "group": "object",
    "split": "Additional example",
    "note": "Follow the edges and recessed dots as the die changes orientation.",
    "methods": [
      {
        "label": "Astra · A0",
        "kind": "baseline",
        "src": "assets/cases/die/astra.mp4",
        "poster": "assets/cases/die/astra.jpg"
      },
      {
        "label": "Dream-RSI · A22",
        "kind": "baseline",
        "src": "assets/cases/die/dream-rsi.mp4",
        "poster": "assets/cases/die/dream-rsi.jpg"
      },
      {
        "label": "EAGER4D · A22",
        "kind": "ours",
        "src": "assets/cases/die/eager4d.mp4",
        "poster": "assets/cases/die/eager4d.jpg"
      }
    ]
  },
  {
    "key": "water",
    "title": "Water vortex",
    "category": "Fluids",
    "checkpoint": "A22",
    "events": [
      0.5005,
      3.3033,
      5.5055
    ],
    "duration": 6.639966666666667,
    "fps": 29.97002997002997,
    "group": "object",
    "split": "Additional example",
    "note": "Observe the twisting flow and the shape of the vortex. This sequence is shown at a reduced frame rate.",
    "methods": [
      {
        "label": "Astra · A0",
        "kind": "baseline",
        "src": "assets/cases/water/astra.mp4",
        "poster": "assets/cases/water/astra.jpg"
      },
      {
        "label": "Dream-RSI · A22",
        "kind": "baseline",
        "src": "assets/cases/water/dream-rsi.mp4",
        "poster": "assets/cases/water/dream-rsi.jpg"
      },
      {
        "label": "EAGER4D · A22",
        "kind": "ours",
        "src": "assets/cases/water/eager4d.mp4",
        "poster": "assets/cases/water/eager4d.jpg"
      }
    ]
  },
  {
    "key": "marbles",
    "title": "Spiral race",
    "category": "Collision & rolling",
    "checkpoint": "A13",
    "events": [
      0.666667,
      2.0,
      3.8
    ],
    "duration": 5.2,
    "fps": 30.0,
    "group": "object",
    "split": "Training",
    "note": "Follow the marbles along the spiral tracks and compare occlusion at different heights.",
    "methods": [
      {
        "label": "EAGER4D · A13",
        "kind": "ours",
        "src": "assets/cases/marbles/eager4d.mp4",
        "poster": "assets/cases/marbles/eager4d.jpg"
      }
    ]
  },
  {
    "key": "net",
    "title": "Through the net",
    "category": "Deformation",
    "checkpoint": "A15",
    "events": [
      1.960292,
      2.711042,
      3.628625
    ],
    "duration": 7.465791666666666,
    "fps": 23.976023976023978,
    "group": "object",
    "split": "Training",
    "note": "Observe the net stretching and recovering as the ball passes through the hoop.",
    "methods": [
      {
        "label": "EAGER4D · A15",
        "kind": "ours",
        "src": "assets/cases/net/eager4d.mp4",
        "poster": "assets/cases/net/eager4d.jpg"
      }
    ]
  },
  {
    "key": "pendulums",
    "title": "Pendulum wave",
    "category": "Mechanisms",
    "checkpoint": "A7",
    "events": [
      0.3003,
      1.2012,
      2.068733
    ],
    "duration": 2.5025,
    "fps": 29.97002997002997,
    "group": "object",
    "split": "Training",
    "note": "Compare the changing phases and spacing of the pendulum wave.",
    "methods": [
      {
        "label": "EAGER4D · A7",
        "kind": "ours",
        "src": "assets/cases/pendulums/eager4d.mp4",
        "poster": "assets/cases/pendulums/eager4d.jpg"
      }
    ]
  }
];
