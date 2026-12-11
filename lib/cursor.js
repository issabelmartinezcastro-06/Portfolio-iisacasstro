// Rodillo que sustituye al puntero solo sobre el local de la portada, con el color del bote.
const INK = "#17131f";

export function setRollerColor(color) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 14 14' shape-rendering='crispEdges'><path d='M1 2h10v5H1z' fill='${color}' stroke='${INK}' stroke-width='.9'/><path d='M11 4.5h2v4H7.5v2' fill='none' stroke='${INK}'/><path d='M6.5 10h2v4h-2z' fill='${INK}'/></svg>`;
  document.documentElement.style.setProperty(
    "--cursor-roller",
    `url("data:image/svg+xml,${encodeURIComponent(svg)}") 12 9, crosshair`,
  );
}
