'use client';

import { useState } from 'react';

import type { SketchGateProps } from '@/types/sketch';

import { SketchCanvas } from './sketch-canvas';
import { SketchHint } from './sketch-figure';
import { SketchLayerView } from './sketch-layer';
import { SketchRun } from './sketch-run';

const percent = (value: number, total: number) => `${(value / total) * 100}%`;

/**
 * A chain of conditions a request must pass. Tap a row to make it false,
 * then run: the request stops at the first one that fails. Changing a row
 * clears the last run, so the drawing never shows a stale result.
 */
export const SketchGate = ({
	width,
	height,
	label,
	base,
	token,
	rows,
	timelines,
	runLabel,
	prompt,
}: SketchGateProps) => {
	const [off, setOff] = useState<readonly boolean[]>(() =>
		rows.map(() => false)
	);
	// `run` is the replay key; `stopAt` is the outcome of the run on screen,
	// or undefined when nothing is shown.
	const [run, setRun] = useState(0);
	const [stopAt, setStopAt] = useState<number>();

	const firstOff = off.indexOf(true);
	const outcome = firstOff === -1 ? rows.length : firstOff;
	const timeline = stopAt === undefined ? undefined : timelines[stopAt];
	const anyOff = firstOff !== -1;

	const toggle = (index: number) => {
		setOff(off.map((value, at) => (at === index ? !value : value)));
		setStopAt(undefined);
	};

	const start = () => {
		setStopAt(outcome);
		setRun(run + 1);
	};

	const reset = () => {
		setOff(rows.map(() => false));
		setStopAt(undefined);
	};

	const overlay = rows.map((row, index) => (
		<button
			aria-label={`${row.label}: ${off[index] ? 'false' : 'true'}`}
			aria-pressed={off[index]}
			className="sketch-target"
			key={row.label}
			onClick={() => toggle(index)}
			style={{
				left: percent(row.hit.x, width),
				top: percent(row.hit.y, height),
				width: percent(row.hit.w, width),
				height: percent(row.hit.h, height),
			}}
			type="button"
		/>
	));

	return (
		<>
			<SketchCanvas
				height={height}
				label={label}
				overlay={overlay}
				width={width}
			>
				<SketchLayerView layer={base} />
				{rows.map((row, index) =>
					off[index] ? (
						<SketchLayerView
							className="sketch-enter"
							key={row.label}
							layer={row.struck}
						/>
					) : null
				)}
				{timeline ? (
					<SketchRun key={run} timeline={timeline} token={token} />
				) : null}
			</SketchCanvas>
			<SketchHint>
				<button className="sketch-button" onClick={start} type="button">
					{runLabel}
				</button>
				{anyOff || timeline ? (
					<button
						className="sketch-button"
						onClick={reset}
						type="button"
					>
						Reset
					</button>
				) : null}
				{timeline ? (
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
