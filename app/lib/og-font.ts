// Fetches a Google Font's TTF bytes at build time, for use with ImageResponse
// (satori needs the raw font data, not a CSS @font-face reference).
export async function loadGoogleFont(family: string, weight: number, text: string) {
  const css = await fetch(
    `https://fonts.googleapis.com/css2?family=${family}:wght@${weight}&text=${encodeURIComponent(text)}`,
  ).then((res) => res.text());

  const match = css.match(/src: url\(([^)]+)\) format\('(?:opentype|truetype)'\)/);
  if (!match) throw new Error(`Could not find a font source for ${family}`);

  const response = await fetch(match[1]);
  return response.arrayBuffer();
}
