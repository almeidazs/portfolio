'use client';

import { useState } from 'react';

import type { SketchTapProps } from '@/types/sketch';

import { SketchCanvas } from './sketch-canvas';
import { SketchHint } from './sketch-figure';
import { SketchLayerView } from './sketch-layer';

const percent = (value: number, total: number) => `${(value / total) * 100}%`;

/**
 * "Tap a box.": the chosen piece and its connections light up. Each box has
 * a transparent HTML button over it, so it is reachable by keyboard and
 * announced as a toggle.
 */
export const SketchTap = ({
	width,
	height,
	label,
	nodes,
	edges,
	prompt,
}: SketchTapProps) => {
	const [active, setActive] = useState<string>();
	const touches = (edge: SketchTapProps['edges'][number]) =>
		edge.from === active || edge.to === active;
	const linked = new Set(
		edges.flatMap((edge) => (touches(edge) ? [edge.from, edge.to] : []))
	);
	const lit = (id: string) =>
		active === undefined || id === active || linked.has(id);
	const note = nodes.find((node) => node.id === active)?.note;

	const overlay = nodes.map((node) => (
		<button
			aria-label={node.label}
			aria-pressed={active === node.id}
			className="sketch-target"
			key={node.id}
			onClick={() => setActive(active === node.id ? undefined : node.id)}
			style={{
				left: percent(node.hit.x, width),
				top: percent(node.hit.y, height),
				width: percent(node.hit.w, width),
				height: percent(node.hit.h, height),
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
				{edges.map((edge) => (
					<SketchLayerView
						className={`sketch-dim ${active === undefined || touches(edge) ? '' : 'is-dim'}`}
						key={`${edge.from}-${edge.to}`}
						layer={edge.layer}
					/>
				))}
				{nodes.map((node) => (
					<SketchLayerView
						className={`sketch-dim ${lit(node.id) ? '' : 'is-dim'}`}
						key={node.id}
						layer={node.layer}
					/>
				))}
			</SketchCanvas>
			<SketchHint>
				<span
					aria-live="polite"
					className={note ? 'text-text' : undefined}
				>
					{note ?? prompt}
				</span>
			</SketchHint>
		</>
	);
};
