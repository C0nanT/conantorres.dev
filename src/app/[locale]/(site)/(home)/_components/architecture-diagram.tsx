import {
  DIAGRAM_LAYOUTS,
  type DiagramLayoutName,
  type DiagramNode,
} from './architecture-diagram-layouts'

const NODE_HALF = 13
const DOT_TRAVEL_SECONDS = 6
const DOT_QUEUE_WAIT_SECONDS = 2

function toPath(points: [number, number][]) {
  return points
    .map(([x, y], index) => `${index === 0 ? 'M' : 'L'}${x} ${y}`)
    .join(' ')
}

/** Share of the route's length covered when it first reaches `target` */
function progressAt(points: [number, number][], target: DiagramNode) {
  let total = 0
  let reached: number | undefined
  let [previousX, previousY] = points[0] ?? [0, 0]

  for (const [x, y] of points) {
    total += Math.hypot(x - previousX, y - previousY)
    if (reached === undefined && x === target.x && y === target.y) {
      reached = total
    }
    previousX = x
    previousY = y
  }

  return (reached ?? 0) / total
}

function isBelow(labels: string, y: number, height: number) {
  return labels === 'below' || (labels === 'auto' && y > height / 2)
}

interface ArchitectureDiagramProps {
  layout: DiagramLayoutName
  className?: string
}

/**
 * Blueprint-style client -> API -> service -> queue -> service -> database
 * lines, in turquoise. Purely decorative: hidden from assistive tech. A dot walks the
 * whole chain along the dashed lines, going into each node and out the other side,
 * and waits inside the queue while a spinner turns there; with reduced motion both
 * are hidden and only the static drawing is left.
 */
export function ArchitectureDiagram({
  layout,
  className,
}: ArchitectureDiagramProps) {
  const { width, height, nodes, edges, labels } = DIAGRAM_LAYOUTS[layout]

  // um caminho só, para a bolinha percorrer as arestas em sequência
  const points = edges.flat()
  const queue = nodes.find((node) => node.id === 'queue')
  const queueProgress = queue ? progressAt(points, queue) : 0
  const loopSeconds = DOT_TRAVEL_SECONDS + DOT_QUEUE_WAIT_SECONDS
  const arrival = (queueProgress * DOT_TRAVEL_SECONDS) / loopSeconds
  const departure = arrival + DOT_QUEUE_WAIT_SECONDS / loopSeconds

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      fill="none"
      stroke="hsl(var(--detail))"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <g strokeWidth="1" strokeOpacity="0.55" strokeDasharray="5 4">
        {edges.map((points) => (
          <path key={toPath(points)} d={toPath(points)} />
        ))}
      </g>

      {/* antes dos nós: entra por um lado de cada caixa e sai pelo outro */}
      <circle
        r="4"
        fill="hsl(var(--detail))"
        stroke="none"
        className="motion-reduce:hidden"
      >
        <animateMotion
          path={toPath(points)}
          dur={`${loopSeconds}s`}
          calcMode="linear"
          keyPoints={`0;${queueProgress};${queueProgress};1`}
          keyTimes={`0;${arrival};${departure};1`}
          repeatCount="indefinite"
        />
      </circle>

      <g strokeWidth="1.25">
        {nodes.map((node) => (
          <g key={node.id}>
            <rect
              x={node.x - NODE_HALF}
              y={node.y - NODE_HALF}
              width={NODE_HALF * 2}
              height={NODE_HALF * 2}
              rx="4"
              fill="hsl(var(--background))"
            />
            <rect
              x={node.x - 5}
              y={node.y - 5}
              width="10"
              height="10"
              rx="2"
              strokeOpacity="0.6"
            />
            <text
              x={node.x}
              y={
                isBelow(labels, node.y, height)
                  ? node.y + NODE_HALF + 12
                  : node.y - NODE_HALF - 6
              }
              textAnchor="middle"
              fill="hsl(var(--detail))"
              stroke="none"
              fontSize="10"
              letterSpacing="1.5"
              fontFamily="ui-monospace, monospace"
            >
              {node.label}
            </text>
          </g>
        ))}
      </g>

      {/* loading na fila, no mesmo ciclo da bolinha: só enquanto ela espera */}
      {queue && (
        <g
          transform={`translate(${queue.x} ${queue.y})`}
          opacity="0"
          className="motion-reduce:hidden"
        >
          <animate
            attributeName="opacity"
            values="0;1;0"
            keyTimes={`0;${arrival};${departure}`}
            calcMode="discrete"
            dur={`${loopSeconds}s`}
            repeatCount="indefinite"
          />
          {/* cobre o quadrado interno do nó */}
          <circle r="9" fill="hsl(var(--background))" stroke="none" />
          <circle r="7" strokeWidth="2" strokeOpacity="0.25" />
          <path d="M0 -7A7 7 0 0 1 7 0" strokeWidth="2">
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0"
              to="360"
              dur="0.8s"
              repeatCount="indefinite"
            />
          </path>
        </g>
      )}
    </svg>
  )
}
