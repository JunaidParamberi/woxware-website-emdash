// Fallback photo for a case study that has no screenshot, chosen by its sector.
const photos: [RegExp, string][] = [
	[/construct|contract/i, "/media/case-construction.jpg"],
	[/clinic|health|medical|hospital/i, "/media/case-clinic.jpg"],
	[/manpower|staffing|recruit/i, "/media/office-before.jpg"],
];

export function sectorPhoto(sector?: string | null): string | undefined {
	if (!sector) return undefined;
	return photos.find(([re]) => re.test(sector))?.[1];
}
