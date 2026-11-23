import type { SketchRunProps } from '@/types/sketch';

import { SketchLayerView } from './sketch-layer';

/**
 * Plays one timeline. The token rides a SMIL `animateMotion` (key points and
 * times hold it still during waits); each event is a layer whose CSS
 * animation is delayed to its moment. Mount it with a new `key` to replay.
 */
export const SketchRun = ({ timeline, token }: SketchRunProps) => (
	<>
		{timeline.events.map((event) => (
			<SketchLayerView
				className={`sketch-event sketch-event-${event.kind}`}
				key={event.id}
				layer={event.layer}
				style={{ '--at': `${event.atMs}ms` }}
			/>
		))}
		<g className="sketch-token">
			<SketchLayerView layer={token} />
			<animateMotion
				// SMIL counts `begin` from page load, so an element added later would
				// start already finished; begin it when it mounts.
				begin="indefinite"
				calcMode="linear"
				dur={`${timeline.durationMs}ms`}
				fill="freeze"
				keyPoints={timeline.keyPoints}
				keyTimes={timeline.keyTimes}
				path={timeline.path}
				ref={(element) => {
					if (element instanceof SVGAnimationElement) {
						element.beginElement();
					}
				}}
			/>
		</g>
	</>
);
