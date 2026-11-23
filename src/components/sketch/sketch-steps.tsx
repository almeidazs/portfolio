'use client';

import { useState } from 'react';

import type { SketchStepsProps } from '@/types/sketch';

import { SketchCanvas } from './sketch-canvas';
import { SketchHint } from './sketch-figure';
import { SketchLayerView } from './sketch-layer';

/** Reveals a drawing one step at a time: "Step through it." */
export const SketchSteps = ({
	width,
	height,
	label,
	base,
	steps,
}: SketchStepsProps) => {
	const [shown, setShown] = useState(0);
	const done = shown >= steps.length;

	return (
		<>
			<SketchCanvas height={height} label={label} width={width}>
				<SketchLayerView layer={base} />
				{steps.slice(0, shown).map((step, index) => (
					<SketchLayerView
						// The newest step draws itself; earlier ones stay put.
						className={
							index === shown - 1 ? 'sketch-enter' : undefined
						}
						key={step.note}
						layer={step.layer}
					/>
				))}
			</SketchCanvas>
			<SketchHint>
				<span aria-live="polite" className="text-text min-w-0 flex-1">
					{shown === 0
						? 'Step through it.'
						: `${shown}/${steps.length} · ${steps[shown - 1]?.note}`}
				</span>
				{shown > 0 ? (
					<button
						className="sketch-button"
						onClick={() => setShown(shown - 1)}
						type="button"
					>
						Back
					</button>
				) : null}
				<button
					className="sketch-button"
					onClick={() => setShown(done ? 0 : shown + 1)}
					type="button"
				>
					{done ? 'Again' : 'Next →'}
				</button>
			</SketchHint>
		</>
	);
};
