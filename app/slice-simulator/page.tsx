import type { Metadata } from "next";
import { SliceSimulator, SliceSimulatorParams, getSlices } from "@prismicio/next";
import { SliceZone } from "@prismicio/react";

import { components } from "../../slices";

// Página interna de Prismic: que Google no la indexe.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function SliceSimulatorPage({
	searchParams,
}: SliceSimulatorParams) {
	const { state } = await searchParams
	const slices = getSlices(state);

	return (
		<SliceSimulator>
			<SliceZone slices={slices} components={components} />
		</SliceSimulator>
	);
}