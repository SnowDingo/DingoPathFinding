
export const canvas: HTMLCanvasElement = document.createElement("canvas");
canvas.height = 500;
canvas.width = 820;

export const ctx = canvas.getContext("2d")!;
canvas.style = "border: 2px #272727 solid";



export function fillCell(x: number, y: number, w: number, l: number, color?: string) {
  if (color) {
    ctx.fillStyle = color;
  }
  ctx.fillRect(x, y, w, l);
}