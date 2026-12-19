import {
  DIAGRAM_LAYOUTS,
  type DiagramLayoutName,
} from './architecture-diagram-layouts'

const NODE_HALF = 13
const PULSE_STEP_SECONDS = 0.9

function toPath(points: [number, number][]) {
  return points
    .map(([x, y], index) => `${index === 0 ? 'M' : 'L'}${x} ${y}`)
    .join(' ')
}

function isBelow(labels: string, y: number, height: number) {
  return labels === 'below' || (labels === 'auto' && y > height / 2)
}

interface ArchitectureDiagramProps {
  layout: DiagramLayoutName
  className?: string
}

/**
 * Blueprint-style client -> API -> queue -> services -> database lines, in
 * turquoise. Purely decorative: hidden from assistive tech. The pulse is a
 * brighter copy of each line that fades in and out in sequence (opacity only);
 * with reduced motion it stays invisible and only the static drawing is left.
 */
export function ArchitectureDiagram({
  layout,
  className,
}: ArchitectureDiagramProps) {
  const { width, height, nodes, edges, labels } = DIAGRAM_LAYOUTS[layout]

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

      <g strokeWidth="2.5">
        {edges.map((points, index) => (
          <path
            key={toPath(points)}
            d={toPath(points)}
            className="animate-diagram-pulse opacity-0 motion-reduce:animate-none"
            style={{ animationDelay: `${index * PULSE_STEP_SECONDS}s` }}
          />
        ))}
      </g>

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
    </svg>
  )
}
