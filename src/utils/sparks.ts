export function emitWandSparks(x: number, y: number, colorOverride?: string) {
  if (document.body.hasAttribute('data-low-resource')) return;
  const palette = colorOverride
    ? [colorOverride, '#fff5d6', '#f2cf66']
    : ['#ebd089', '#f9e6bc', '#c9a24b', '#ffffff'];

  for (let i = 0; i < 11; i++) {
    const spark = document.createElement('span');
    spark.className = 'wand-spark';
    const angle = (Math.PI * 2 * i) / 11 + (Math.random() - 0.5) * 0.4;
    const dist = 22 + Math.random() * 26;
    const tx = `${(Math.cos(angle) * dist).toFixed(1)}px`;
    const ty = `${(Math.sin(angle) * dist).toFixed(1)}px`;
    const col = palette[i % palette.length];
    spark.style.left = `${x - 3}px`;
    spark.style.top = `${y - 3}px`;
    spark.style.background = col;
    spark.style.boxShadow = `0 0 8px ${col}`;
    spark.style.setProperty('--tx', tx);
    spark.style.setProperty('--ty', ty);
    document.body.appendChild(spark);
    window.setTimeout(() => spark.remove(), 600);
  }
}
