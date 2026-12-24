export type DiagramLayoutName = 'frame' | 'band' | 'compact'

export interface DiagramNode {
  id: string
  label: string
  x: number
  y: number
}

interface DiagramLayout {
  /** `below` keeps labels clear of whatever covers the area above a node;
   * `auto` puts them outside the drawing's horizontal middle */
  labels: 'above' | 'below' | 'auto'
  width: number
  height: number
  nodes: DiagramNode[]
  /** orthogonal polylines, in the order the pulse walks them */
  edges: [x: number, y: number][][]
}

// client -> API -> service -> queue -> service -> database, drawn three times
// from the same chain. `frame` is the 640 x 480 drawing behind the brass frame: it stays on
// the sides and along the bottom edge, where the frame and the gears leave
// room. `band` is the wide strip behind the highlighted quote. `compact` is the
// same quote's drawing when the screen is too narrow for `band`: two short rows
// that sit above the text instead of behind it.
export const DIAGRAM_LAYOUTS: Record<DiagramLayoutName, DiagramLayout> = {
  frame: {
    labels: 'below',
    width: 640,
    height: 480,
    nodes: [
      { id: 'client', label: 'CLIENTE', x: 38, y: 306 },
      { id: 'api', label: 'API', x: 38, y: 396 },
      { id: 'service-a', label: 'SERVIÇO', x: 214, y: 452 },
      { id: 'queue', label: 'FILA', x: 426, y: 452 },
      { id: 'service-b', label: 'SERVIÇO', x: 520, y: 452 },
      { id: 'database', label: 'BANCO', x: 612, y: 452 },
    ],
    edges: [
      [
        [38, 306],
        [38, 396],
      ],
      [
        [38, 396],
        [38, 452],
        [214, 452],
      ],
      [
        [214, 452],
        [426, 452],
      ],
      [
        [426, 452],
        [520, 452],
      ],
      [
        [520, 452],
        [612, 452],
      ],
    ],
  },
  band: {
    labels: 'auto',
    width: 1200,
    height: 260,
    nodes: [
      { id: 'client', label: 'CLIENTE', x: 140, y: 36 },
      { id: 'api', label: 'API', x: 420, y: 36 },
      { id: 'service-a', label: 'SERVIÇO', x: 700, y: 36 },
      { id: 'queue', label: 'FILA', x: 980, y: 36 },
      { id: 'service-b', label: 'SERVIÇO', x: 800, y: 224 },
      { id: 'database', label: 'BANCO', x: 400, y: 224 },
    ],
    edges: [
      [
        [140, 36],
        [420, 36],
      ],
      [
        [420, 36],
        [700, 36],
      ],
      [
        [700, 36],
        [980, 36],
      ],
      [
        [980, 36],
        [1100, 36],
        [1100, 224],
        [800, 224],
      ],
      [
        [800, 224],
        [400, 224],
      ],
    ],
  },
  compact: {
    labels: 'auto',
    width: 300,
    height: 130,
    nodes: [
      { id: 'client', label: 'CLIENTE', x: 40, y: 36 },
      { id: 'api', label: 'API', x: 140, y: 36 },
      { id: 'service-a', label: 'SERVIÇO', x: 240, y: 36 },
      { id: 'queue', label: 'FILA', x: 240, y: 94 },
      { id: 'service-b', label: 'SERVIÇO', x: 140, y: 94 },
      { id: 'database', label: 'BANCO', x: 40, y: 94 },
    ],
    edges: [
      [
        [40, 36],
        [140, 36],
      ],
      [
        [140, 36],
        [240, 36],
      ],
      [
        [240, 36],
        [280, 36],
        [280, 94],
        [240, 94],
      ],
      [
        [240, 94],
        [140, 94],
      ],
      [
        [140, 94],
        [40, 94],
      ],
    ],
  },
}
