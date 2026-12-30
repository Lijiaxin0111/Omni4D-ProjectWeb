window.EAGER4D_HISTORY = {
  "nodes": [
    {
      "label": "Articulated grasp",
      "parent": 9
    },
    {
      "label": "Joint depth",
      "parent": 9
    },
    {
      "label": "Curved channels",
      "parent": 6
    },
    {
      "label": "Flexible openings",
      "parent": 6
    },
    {
      "label": "Closed courses",
      "parent": 6
    },
    {
      "label": "Liquid levels",
      "parent": 12
    },
    {
      "label": "Surface contact",
      "parent": -1
    },
    {
      "label": "Enclosure breakup",
      "parent": 12
    },
    {
      "label": "Flame and smoke",
      "parent": 12
    },
    {
      "label": "Moving assemblies",
      "parent": -1
    },
    {
      "label": "Assembly collapse",
      "parent": 6
    },
    {
      "label": "Strand breakup",
      "parent": 6
    },
    {
      "label": "Overlapping effects",
      "parent": -1
    },
    {
      "label": "Landmark layout",
      "parent": -1
    },
    {
      "label": "Fixture heights",
      "parent": 13
    },
    {
      "label": "Sequential tipping",
      "parent": 6
    },
    {
      "label": "Coating and drips",
      "parent": 12
    },
    {
      "label": "Suspended motion",
      "parent": 6
    }
  ],
  "rounds": [
    {
      "counts": [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0
      ],
      "created": [],
      "attached": [],
      "revised": [],
      "records": 0,
      "classes": 0,
      "shared": 0,
      "attempts": 0,
      "title": "Empty graph",
      "note": "The agent starts with a search policy and no inherited classes. Each training scene contributes three attempts."
    },
    {
      "counts": [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        1,
        1,
        0,
        0,
        0
      ],
      "created": [
        13,
        14,
        9
      ],
      "attached": [],
      "revised": [],
      "records": 3,
      "classes": 3,
      "shared": 0,
      "attempts": 3,
      "scene": "1",
      "title": "Robot and fixtures",
      "note": "Use fixed landmarks to check the tool tip between poses. Compare fixture heights in the same camera view."
    },
    {
      "counts": [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        2,
        0,
        0,
        1,
        2,
        1,
        0,
        0,
        0
      ],
      "created": [
        12
      ],
      "attached": [
        9,
        13
      ],
      "revised": [],
      "records": 6,
      "classes": 4,
      "shared": 2,
      "attempts": 6,
      "scene": "2",
      "title": "Burst of flame",
      "note": "Track the luminous flame and diffuse smoke separately, even when their outlines overlap."
    },
    {
      "counts": [
        0,
        1,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        3,
        0,
        0,
        1,
        3,
        1,
        0,
        0,
        0
      ],
      "created": [
        1
      ],
      "attached": [
        9,
        13
      ],
      "revised": [],
      "records": 9,
      "classes": 5,
      "shared": 2,
      "attempts": 9,
      "scene": "3",
      "title": "Articulated arm",
      "note": "Compare joint depth estimates while keeping the observed 2D joints fixed."
    },
    {
      "counts": [
        0,
        2,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        4,
        0,
        0,
        1,
        4,
        1,
        0,
        0,
        0
      ],
      "created": [],
      "attached": [
        9,
        1,
        13
      ],
      "revised": [],
      "records": 12,
      "classes": 5,
      "shared": 3,
      "attempts": 12,
      "scene": "4",
      "title": "Arm and blocks",
      "note": "Check the gripper between poses against fixed landmarks. Reuse the joint-depth class from round 3."
    },
    {
      "counts": [
        0,
        2,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        4,
        0,
        0,
        2,
        5,
        1,
        0,
        0,
        0
      ],
      "created": [
        8
      ],
      "attached": [
        12,
        13
      ],
      "revised": [
        12
      ],
      "records": 15,
      "classes": 6,
      "shared": 4,
      "attempts": 15,
      "scene": "5",
      "title": "Birthday candles",
      "note": "Separate the instant a flame goes out from the slower fading of smoke."
    },
    {
      "counts": [
        0,
        2,
        0,
        0,
        0,
        0,
        1,
        0,
        1,
        4,
        0,
        0,
        2,
        6,
        1,
        0,
        0,
        0
      ],
      "created": [
        6
      ],
      "attached": [
        13
      ],
      "revised": [],
      "records": 17,
      "classes": 7,
      "shared": 4,
      "attempts": 18,
      "scene": "6",
      "title": "Tennis balls",
      "note": "Compare smooth and linear paths through the same ball positions near racket contact."
    },
    {
      "counts": [
        0,
        2,
        0,
        0,
        0,
        0,
        2,
        0,
        1,
        4,
        0,
        0,
        2,
        7,
        1,
        1,
        0,
        0
      ],
      "created": [
        15
      ],
      "attached": [
        6,
        13
      ],
      "revised": [],
      "records": 20,
      "classes": 8,
      "shared": 5,
      "attempts": 21,
      "scene": "7",
      "title": "Domino chain",
      "note": "Follow the tipping front from one tile to the next. Check when each tile starts moving."
    },
    {
      "counts": [
        0,
        2,
        0,
        0,
        0,
        0,
        3,
        0,
        1,
        4,
        0,
        0,
        2,
        8,
        1,
        1,
        0,
        1
      ],
      "created": [
        17
      ],
      "attached": [
        6,
        13
      ],
      "revised": [],
      "records": 23,
      "classes": 9,
      "shared": 5,
      "attempts": 24,
      "scene": "8",
      "title": "Swinging weights",
      "note": "Compare horizontal travel with swing angle. Check the height of each weight between turns."
    },
    {
      "counts": [
        0,
        2,
        0,
        0,
        0,
        1,
        3,
        0,
        1,
        4,
        0,
        0,
        3,
        9,
        1,
        1,
        0,
        1
      ],
      "created": [
        5
      ],
      "attached": [
        12,
        13
      ],
      "revised": [
        12
      ],
      "records": 26,
      "classes": 10,
      "shared": 5,
      "attempts": 27,
      "scene": "9",
      "title": "Draining vessel",
      "note": "Follow the liquid level where it meets the vessel wall. Inspect the jet separately."
    },
    {
      "counts": [
        0,
        2,
        0,
        0,
        0,
        1,
        3,
        0,
        1,
        4,
        0,
        0,
        4,
        10,
        1,
        1,
        1,
        1
      ],
      "created": [
        16
      ],
      "attached": [
        12,
        13
      ],
      "revised": [],
      "records": 29,
      "classes": 11,
      "shared": 5,
      "attempts": 30,
      "scene": "10",
      "title": "Cake coating",
      "note": "Check sideways spread and downward drips separately against the fixed cake outline."
    },
    {
      "counts": [
        0,
        2,
        0,
        0,
        0,
        1,
        4,
        1,
        1,
        4,
        0,
        0,
        5,
        10,
        1,
        1,
        1,
        1
      ],
      "created": [
        7
      ],
      "attached": [
        6,
        12
      ],
      "revised": [],
      "records": 32,
      "classes": 12,
      "shared": 5,
      "attempts": 33,
      "scene": "11",
      "title": "Egg impact",
      "note": "Follow the shell from its last intact outline to individual fragments. Check the spreading contents separately."
    },
    {
      "counts": [
        0,
        2,
        0,
        0,
        0,
        1,
        4,
        1,
        1,
        4,
        0,
        0,
        6,
        11,
        1,
        1,
        1,
        1
      ],
      "created": [],
      "attached": [
        12,
        13
      ],
      "revised": [],
      "records": 34,
      "classes": 12,
      "shared": 5,
      "attempts": 36,
      "scene": "12",
      "title": "Liquid in a glass",
      "note": "Distinguish the shifting outline of liquid from the motion of persistent features."
    },
    {
      "counts": [
        0,
        2,
        0,
        0,
        0,
        1,
        4,
        1,
        1,
        4,
        0,
        0,
        7,
        12,
        1,
        1,
        1,
        1
      ],
      "created": [],
      "attached": [
        12,
        13
      ],
      "revised": [
        12
      ],
      "records": 36,
      "classes": 12,
      "shared": 5,
      "attempts": 39,
      "scene": "13",
      "title": "Candle flame",
      "note": "Check when bright regions appear and fade. Separate changes in area from motion across the scene."
    },
    {
      "counts": [
        0,
        2,
        1,
        0,
        0,
        1,
        5,
        1,
        1,
        4,
        0,
        0,
        7,
        13,
        1,
        1,
        1,
        1
      ],
      "created": [
        2
      ],
      "attached": [
        6,
        13
      ],
      "revised": [
        6
      ],
      "records": 39,
      "classes": 13,
      "shared": 5,
      "attempts": 42,
      "scene": "14",
      "title": "Marble channels",
      "note": "Use stationary channel edges to identify which passage each marble follows through a bend."
    },
    {
      "counts": [
        0,
        2,
        1,
        0,
        0,
        1,
        6,
        1,
        1,
        4,
        0,
        0,
        7,
        14,
        1,
        2,
        1,
        1
      ],
      "created": [],
      "attached": [
        6,
        15,
        13
      ],
      "revised": [
        15
      ],
      "records": 42,
      "classes": 13,
      "shared": 6,
      "attempts": 45,
      "scene": "15",
      "title": "Tipping tiles",
      "note": "Revisit the tipping class from round 7. Compare the order of neighboring falls and the final poses."
    },
    {
      "counts": [
        0,
        2,
        1,
        1,
        0,
        1,
        7,
        1,
        1,
        4,
        0,
        0,
        7,
        15,
        1,
        2,
        1,
        1
      ],
      "created": [
        3
      ],
      "attached": [
        6,
        13
      ],
      "revised": [],
      "records": 45,
      "classes": 14,
      "shared": 6,
      "attempts": 48,
      "scene": "16",
      "title": "Basketball net",
      "note": "Follow the ball through the opening while tracking how the net deforms around it."
    },
    {
      "counts": [
        0,
        2,
        1,
        1,
        0,
        1,
        8,
        1,
        1,
        4,
        1,
        0,
        7,
        16,
        1,
        2,
        1,
        1
      ],
      "created": [
        10
      ],
      "attached": [
        6,
        13
      ],
      "revised": [],
      "records": 48,
      "classes": 15,
      "shared": 6,
      "attempts": 51,
      "scene": "17",
      "title": "Collapsing structure",
      "note": "Check the changing silhouette separately from the motion of individual blocks as the structure folds."
    },
    {
      "counts": [
        0,
        2,
        1,
        1,
        0,
        1,
        9,
        1,
        1,
        5,
        1,
        0,
        7,
        17,
        1,
        2,
        1,
        1
      ],
      "created": [],
      "attached": [
        6,
        9,
        13
      ],
      "revised": [],
      "records": 51,
      "classes": 15,
      "shared": 6,
      "attempts": 54,
      "scene": "18",
      "title": "Ball and paddle",
      "note": "Compare the paddle tip with fixed landmarks, then follow the ball through approach and separation."
    },
    {
      "counts": [
        0,
        2,
        1,
        1,
        0,
        1,
        10,
        1,
        1,
        6,
        1,
        1,
        7,
        18,
        1,
        2,
        1,
        1
      ],
      "created": [
        11
      ],
      "attached": [
        6,
        9,
        13
      ],
      "revised": [
        9
      ],
      "records": 55,
      "classes": 16,
      "shared": 6,
      "attempts": 57,
      "scene": "19",
      "title": "Falling strand",
      "note": "Locate the first separation and follow the lower bend before inspecting the growing pile."
    },
    {
      "counts": [
        1,
        2,
        1,
        1,
        0,
        1,
        10,
        1,
        1,
        7,
        1,
        1,
        7,
        19,
        1,
        2,
        1,
        1
      ],
      "created": [
        0
      ],
      "attached": [
        9,
        13
      ],
      "revised": [],
      "records": 58,
      "classes": 17,
      "shared": 6,
      "attempts": 60,
      "scene": "20",
      "title": "Robotic grasp",
      "note": "Check when the fingers close around the object and whether the object travels with the gripper."
    },
    {
      "counts": [
        1,
        2,
        1,
        1,
        1,
        1,
        11,
        1,
        1,
        7,
        1,
        1,
        7,
        20,
        1,
        2,
        1,
        1
      ],
      "created": [
        4
      ],
      "attached": [
        6,
        13
      ],
      "revised": [],
      "records": 61,
      "classes": 18,
      "shared": 6,
      "attempts": 63,
      "scene": "21",
      "title": "Closed track",
      "note": "Follow one object past landmarks in order. A return to the starting point alone cannot establish its path."
    },
    {
      "counts": [
        1,
        2,
        1,
        1,
        1,
        1,
        12,
        1,
        1,
        7,
        1,
        1,
        7,
        20,
        1,
        2,
        1,
        1
      ],
      "created": [],
      "attached": [
        6
      ],
      "revised": [],
      "records": 62,
      "classes": 18,
      "shared": 6,
      "attempts": 66,
      "scene": "22",
      "title": "Dart impact",
      "note": "Use the contact class from round 6. Check the dart’s approach, overlap with the target and any visible reversal."
    }
  ]
};
