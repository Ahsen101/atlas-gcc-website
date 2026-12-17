// Visible photo credits for credited stock/Commons photos used outside the detail pages
// (same strings as src/content/<service>.json `attribution`; full list on /credits/).
export const PHOTO_CREDITS: Record<string, string> = {
  '/images/details/environmental/environmental-baseline-studies-ebs.jpg': "Photo: BLM Alaska, Public domain, via Wikimedia Commons",
  '/images/details/environmental/environmental-site-assessment-esa.jpg': "Photo: U.S. Army Corps of Engineers Savannah District, Public domain, via Wikimedia Commons (marking blurred)",
  '/images/details/geological-mapping/core-logging-classification.jpg': "Photo: Geoz, Public domain, via Wikimedia Commons",
  '/images/details/geological-mapping/dam-site-geology.jpg': "Photo: U.S. Army Corps of Engineers Sacramento District, Public domain, via Wikimedia Commons",
  '/images/details/geological-mapping/geomorphological-surveys.jpg': "Photo: Willem van Aken, CSIRO, CC BY 3.0, via Wikimedia Commons",
  '/images/details/health-safety/field-supervision-programs.jpg': "Photo: Mikael Blomkvist, Pexels License, via Pexels",
  '/images/details/surveys/aerial-topographic-surveys.jpg': "Photo: U.S. Air Force photo by Tech. Sgt. Nicolas Erwin, Public domain, via Wikimedia Commons",
  '/images/details/surveys/as-built-verification.jpg': "Photo: Dr. Schorsch, CC BY-SA 3.0, via Wikimedia Commons",
  '/images/details/surveys/gps-gis-mapping.jpg': "Photo: SweetCanadianMullet, CC BY 4.0, via Wikimedia Commons (marking blurred)",
  '/images/details/surveys/single-beam-echo-sounding.jpg': "Photo: U.S. Army photo by Captain Ander Thompson, Public domain, via Wikimedia Commons",
};

export const creditFor = (src?: string): string | undefined => (src ? PHOTO_CREDITS[src] : undefined);
