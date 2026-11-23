'use client';

import { useState } from 'react';

import type { SketchTravelProps } from '@/types/sketch';

import { SketchCanvas } from './sketch-canvas';
import { SketchHint } from './sketch-figure';
import { SketchLayerView } from './sketch-layer';
import { SketchRun } from './sketch-run';

/**
 * "Send a change.": an envelope runs the drawing, and can be made to fail.
 * Flipping the failure clears the last run, so it never shows a stale trip.
 */
export const SketchTravel = ({
	width,
	height,
	label,
	base,
	token,
	ok,
	failing,
	sendLabel,
	failLabel,
	prompt,
}: SketchTravelProps) => {
	const [fail, setFail] = useState(false);
	// `run` is the replay key; `shown` says whether a trip is on screen.
	const [run, setRun] = useState(0);
	const [shown, setShown] = useState(false);
	const timeline = fail ? failing : ok;

	const send = () => {
		setShown(true);
		setRun(run + 1);
	};

	const toggleFail = () => {
		setFail(!fail);
		setShown(false);
	};

	return (
		<>
			<SketchCanvas height={height} label={label} width={width}>
				<SketchLayerView layer={base} />
				{shown ? (
					<SketchRun key={run} timeline={timeline} token={token} />
				) : null}
			</SketchCanvas>
			<SketchHint>
				<button className="sketch-button" onClick={send} type="button">
					{sendLabel}
				</button>
				<button
					aria-pressed={fail}
					className="sketch-button"
					onClick={toggleFail}
					type="button"
				>
					{failLabel}: {fail ? 'on' : 'off'}
				</button>
				{shown ? (
					<span
						aria-live="polite"
						className="sketch-result text-text basis-full"
						key={run}
						style={{ animationDelay: `${timeline.durationMs}ms` }}
					>
						{timeline.result}
					</span>
				) : (
					<span className="basis-full">{prompt}</span>
				)}
			</SketchHint>
		</>
	);
};
