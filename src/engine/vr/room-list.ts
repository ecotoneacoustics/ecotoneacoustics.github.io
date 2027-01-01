/* VR page: the rooms one can visit, what can be changed in them, and the looks they come with. Only data, for the page and for the 3D. */

import { BASE, LIMIT } from '@/engine/vr/own-size'
import type { Dict } from '@/engine/types'

// metres in the plan of each room, as places in the building
const theatre = (x, y, z) => [44.66 + x, z - 0.3, -11.48 - y],
  office = (x, y, z) => [53.38 + y, z - 0.3, x - 28.08],
  classroom = (x, y, z) => [75.375 - x, z - 0.3, y - 19.3]
/** the room itself, in the list of rooms one can visit */
const OWN_ROOM: Dict = {
  title: 'Your Room',
  still: [0.847, 0.831, 0.784],
  along: 1,
  extra: [],
  size: [...BASE],
  limit: LIMIT,
  yarn: 0.74,
  table: [-1.05, 1.05, -0.41, 0.51, 0.85],
  box: [
    [0, 0, 0],
    [0, 0, 0],
  ],
  stand: [0, 1, 2, 3].map(() => [
    [0, 1.6, 0],
    [0, 1.2, 0],
  ]),
  groups: [
    { id: 'floor', name: 'Floor', surfaces: [['Carpet_Office', 0]], from: ['carpets', 'laminate-floor'] },
    {
      id: 'walls',
      name: 'Feature wall',
      from: ['fabric-panel', 'felt-panel', 'slatted-timber', 'grooved-timber', 'perforated-timber', 'woodwool-board'],
      pieces: {
        'fabric-panel': /^New_panels/,
        'felt-panel': /^New_panels/,
        'grooved-timber': /^New_panels/,
        'perforated-timber': /^New_panels/,
        'woodwool-board': /^New_panels/,
        'slatted-timber': /^New_battens/,
      },
      surfaces: [
        ['Top_A', 0],
        ['Top_B', 1],
        ['Top_C', 2],
        ['Chair_A', 0],
        ['Chair_B', 0, 0.5],
      ],
    },
    {
      id: 'ceiling',
      name: 'Ceiling',
      from: ['mineral-tile', 'felt-baffle', 'slatted-timber', 'woodwool-board', 'metal-tile'],
      pieces: {
        'mineral-tile': /^New_tiles/,
        'metal-tile': /^New_tiles/,
        'woodwool-board': /^New_tiles/,
        'felt-baffle': /^New_baffles/,
        'slatted-timber': /^New_slats/,
      },
      surfaces: [
        ['Top_New', 0],
        ['Top_New_B', 1],
        ['Top_D', 0],
        ['Top_Timber', 0, 0.45],
      ],
    },
    { id: 'paint', name: 'Wall colour', surfaces: [['Paint_White', 0]], from: ['paint'] },
  ],
  looks: [
    ['Calm', { floor: 'linen sand', walls: 'felt-panel mist', ceiling: 'mineral-tile white', paint: 'paint chalk' }],
    [
      'Boardroom',
      { floor: 'arcs petrol', walls: 'slatted-timber walnut', ceiling: 'felt-baffle graphite', paint: 'paint linen' },
    ],
    [
      'Warm',
      { floor: 'laminate-floor oak', walls: 'fabric-panel sand', ceiling: 'slatted-timber oak', paint: 'paint chalk' },
    ],
  ],
}
/* surfaces: what of the room belongs to a choice, with the shade each of them takes. from: the products one can choose, in this order. ceiling: which pieces hang there for a product
     stand: places to stand, eye and the point one looks at. still: colour of the ceiling where a painted wall meets it. along: which way boards and lines run */
export const ROOMS: Dict = {
  auditorium: {
    title: 'Auditorium',
    hall: true,
    yarn: 0.24,
    still: [0.06, 0.08, 0.114],
    along: 0,
    box: [
      [-2.4, 0, -17.4],
      [27.8, 9.5, 8.8],
    ],
    stand: [
      [
        [14.2, 4.6, 3.6],
        [14, 3.2, -14],
      ],
      [
        [4.4, 3.3, -2.2],
        [17, 3.2, -13],
      ],
      [
        [13.9, 2.5, -13.4],
        [14, 4.4, 8],
      ],
      [
        [23.4, 5.6, 5.6],
        [9, 2.6, -12],
      ],
    ],
    groups: [
      { id: 'floor', name: 'Carpet', surfaces: [['Carpet', 0]], from: ['carpets'] },
      {
        id: 'walls',
        name: 'Wall panels',
        surfaces: [
          ['Oak_Wall', 0],
          ['Oak_Perforated', 0],
        ],
        from: ['grooved-timber', 'perforated-timber'],
      },
      { id: 'ceiling', name: 'Ceiling', surfaces: [['Oak_Fin', 0]], from: ['slatted-timber'] },
      { id: 'seats', name: 'Seats', seats: true, surfaces: [], from: ['seats'] },
    ],
    lights: [
      ['Hall', 0, 0.85],
      ['Walls', 1, 1],
      ['Ceiling', 2, 1],
      ['Stage', 3, 1],
    ],
    looks: [
      [
        'As built',
        { floor: 'velour navy', walls: 'grooved-timber oak', ceiling: 'slatted-timber oak', seats: 'seats graphite' },
      ],
      [
        'Dark and warm',
        { floor: 'arcs wine', walls: 'grooved-timber walnut', ceiling: 'slatted-timber walnut', seats: 'seats wine' },
      ],
      [
        'Light and calm',
        { floor: 'arcs petrol', walls: 'perforated-timber oak', ceiling: 'slatted-timber ash', seats: 'seats petrol' },
      ],
    ],
  },
  theatre: {
    title: 'Mini Theatre',
    yarn: 0.32,
    still: [0.0194, 0.0203, 0.0242],
    along: 1,
    extra: ['panels'],
    stand: [
      [theatre(-2.42, 0.5, 1.96), theatre(1.0, 7.0, 1.55)],
      [theatre(0, 3.15, 1.62), theatre(0, 8, 1.5)],
      [theatre(1.5, 6.5, 1.55), theatre(-1.9, 0.6, 1.3)],
      [theatre(2.5, 3.2, 1.6), theatre(-3.2, 4.2, 1.35)],
    ],
    groups: [
      { id: 'floor', name: 'Floor', surfaces: [['Carpet_Dark', 0]], from: ['carpets', 'laminate-floor'] },
      {
        id: 'walls',
        name: 'Wall panels',
        surfaces: [
          ['Fabric_Sand', 0],
          ['Fabric_Brown', 1],
        ],
        from: ['fabric-panel', 'grooved-timber', 'perforated-timber', 'felt-panel', 'woodwool-board'],
      },
      { id: 'timber', name: 'Slatted wall', surfaces: [['Walnut_Room', 0]], from: ['slatted-timber'] },
      {
        id: 'ceiling',
        name: 'Ceiling',
        from: ['slatted-timber', 'fabric-panel', 'felt-panel'],
        pieces: { 'slatted-timber': /^Lid_Slat/, 'fabric-panel': /^New_panels/, 'felt-panel': /^New_panels/ },
        surfaces: [
          ['Top_Timber', 0],
          ['Top_New', 0],
          ['Top_New_B', 1],
        ],
      },
      { id: 'paint', name: 'Wall colour', surfaces: [['Paint_Dark', 0]], from: ['paint'] },
      { id: 'seats', name: 'Seats', surfaces: [['Leather', 0]], from: ['leather'] },
    ],
    lights: [
      ['Room', 0, 1],
      ['Screen', 3, 1],
    ],
    looks: [
      [
        'As built',
        {
          floor: 'velour navy',
          walls: 'fabric-panel sand',
          timber: 'slatted-timber walnut',
          ceiling: 'slatted-timber walnut',
          paint: 'paint night',
          seats: 'leather tan',
        },
      ],
      [
        'Deep and quiet',
        {
          floor: 'arcs petrol',
          walls: 'fabric-panel graphite',
          timber: 'slatted-timber graphite',
          ceiling: 'fabric-panel graphite',
          paint: 'paint night',
          seats: 'leather black',
        },
      ],
      [
        'Warm timber',
        {
          floor: 'arcs wine',
          walls: 'grooved-timber walnut',
          timber: 'slatted-timber oak',
          ceiling: 'slatted-timber oak',
          paint: 'paint graphite',
          seats: 'leather sand',
        },
      ],
    ],
  },
  office: {
    title: 'Office',
    wall: 'office-divided',
    still: [0.847, 0.831, 0.784],
    along: 0,
    extra: ['tiles', 'slats'],
    stand: [
      [office(9.42, 0.5, 1.6), office(3.6, 7.4, 1.6)],
      [office(1.5, 1.35, 1.6), office(9.4, 6.6, 1.5)],
      [office(5.3, 6.6, 1.6), office(5.0, 0.4, 1.6)],
      [office(6.0, 1.0, 1.6), office(11, 5.6, 1.5)],
    ],
    groups: [
      { id: 'floor', name: 'Floor', surfaces: [['Carpet_Office', 0]], from: ['carpets', 'laminate-floor'] },
      {
        id: 'walls',
        name: 'Wall panels',
        surfaces: [
          ['Felt_Sage', 0],
          ['Felt_Grey', 1],
          ['Felt_Pale', 2],
        ],
        from: ['felt-panel', 'fabric-panel', 'woodwool-board', 'grooved-timber', 'perforated-timber'],
      },
      {
        id: 'timber',
        name: 'Slatted wall',
        surfaces: [
          ['Oak_Warm', 0],
          ['Oak_Light', 0],
        ],
        from: ['slatted-timber'],
      },
      {
        id: 'ceiling',
        name: 'Ceiling',
        from: ['felt-baffle', 'mineral-tile', 'metal-tile', 'slatted-timber'],
        pieces: {
          'felt-baffle': /^Baffle_/,
          'mineral-tile': /^New_tiles/,
          'metal-tile': /^New_tiles/,
          'slatted-timber': /^New_slats/,
        },
        surfaces: [
          ['Top_A', 0],
          ['Top_B', 1],
          ['Top_C', 1],
          ['Top_New', 0],
        ],
      },
      { id: 'paint', name: 'Wall colour', surfaces: [['Paint_White', 0]], from: ['paint'] },
    ],
    looks: [
      [
        'As built',
        {
          floor: 'linen graphite',
          walls: 'felt-panel mist',
          timber: 'slatted-timber oak',
          ceiling: 'felt-baffle sage',
          paint: 'paint chalk',
        },
      ],
      [
        'Light and calm',
        {
          floor: 'linen sand',
          walls: 'felt-panel moss',
          timber: 'slatted-timber ash',
          ceiling: 'mineral-tile white',
          paint: 'paint linen',
        },
      ],
      [
        'Dark timber',
        {
          floor: 'strata graphite',
          walls: 'grooved-timber walnut',
          timber: 'slatted-timber walnut',
          ceiling: 'slatted-timber walnut',
          paint: 'paint mist',
        },
      ],
    ],
  },
  classroom: {
    title: 'Classroom',
    still: [0.847, 0.831, 0.784],
    along: 0,
    extra: ['tiles', 'slats'],
    stand: [
      [classroom(8.88, 0.5, 1.68), classroom(3.6, 8.0, 1.75)],
      [classroom(9.4, 9.0, 1.68), classroom(1.0, 3.2, 1.6)],
      [classroom(1.1, 1.2, 1.68), classroom(8.6, 9.6, 1.7)],
      [classroom(5.2, 9.3, 1.68), classroom(4.6, 0.4, 1.6)],
    ],
    groups: [
      { id: 'floor', name: 'Floor', surfaces: [['Oak_Floor', 0]], from: ['laminate-floor', 'carpets'] },
      {
        id: 'walls',
        name: 'Wall panels',
        surfaces: [
          ['Felt_Ochre', 0],
          ['Felt_Mist', 1],
          ['Felt_Cream', 2],
        ],
        from: ['felt-panel', 'woodwool-board', 'fabric-panel', 'grooved-timber', 'perforated-timber'],
      },
      { id: 'timber', name: 'Slatted wall', surfaces: [['Oak_Light', 0]], from: ['slatted-timber'] },
      {
        id: 'ceiling',
        name: 'Ceiling',
        from: ['felt-panel', 'mineral-tile', 'woodwool-board', 'slatted-timber'],
        pieces: {
          'felt-panel': /^Disc_\d/,
          'mineral-tile': /^New_tiles/,
          'woodwool-board': /^New_tiles/,
          'slatted-timber': /^New_slats/,
        },
        surfaces: [
          ['Top_A', 2],
          ['Top_B', 1],
          ['Top_C', 0],
          ['Top_D', 1],
          ['Top_New', 0],
        ],
      },
      { id: 'paint', name: 'Wall colour', surfaces: [['Paint_White', 0]], from: ['paint'] },
    ],
    looks: [
      [
        'As built',
        {
          floor: 'laminate-floor oak',
          walls: 'felt-panel mist',
          timber: 'slatted-timber oak',
          ceiling: 'felt-panel mist',
          paint: 'paint chalk',
        },
      ],
      [
        'Soft floor',
        {
          floor: 'grid petrol',
          walls: 'woodwool-board white',
          timber: 'slatted-timber oak',
          ceiling: 'mineral-tile white',
          paint: 'paint mist',
        },
      ],
      [
        'Warm and natural',
        {
          floor: 'herring sand',
          walls: 'felt-panel ochre',
          timber: 'slatted-timber ash',
          ceiling: 'woodwool-board natural',
          paint: 'paint linen',
        },
      ],
    ],
  },
  own: OWN_ROOM,
}
