// Fallback photo for a case study that has no screenshot, chosen by its sector.
const photos: [RegExp, string][] = [
	[/construct|contract/i, "/media/case-construction.jpg"],
	[/clinic|health|medical|hospital/i, "/media/case-clinic.jpg"],
	[/trading|warehouse|logistic|distribut|wholesale/i, "/media/hero-warehouse.jpg"],
	[/manpower|staffing|recruit|hr\b/i, "/media/hero-hr.jpg"],
];

export function sectorPhoto(sector?: string | null): string | undefined {
	if (!sector) return undefined;
	return photos.find(([re]) => re.test(sector))?.[1];
}
