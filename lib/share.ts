export type Entry = {
  expression: string;
  value: string;
  comment: string;
  mode: number;
};
export async function card(entry: Entry, persona: string) {
  await document.fonts.ready;
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 900;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#faf6eb";
  ctx.fillRect(0, 0, 1200, 900);
  ctx.fillStyle = "#20261b";
  ctx.beginPath();
  ctx.roundRect(54, 54, 1092, 792, 66);
  ctx.fill();
  ctx.fillStyle = "#d8edb6";
  ctx.beginPath();
  ctx.roundRect(60, 60, 1080, 774, 60);
  ctx.fill();
  ctx.fillStyle = "#20261b";
  function line(s: string, y: number, size: number) {
    do {
      ctx.font = "700 " + size-- + 'px "Space Grotesk Variable", sans-serif';
    } while (ctx.measureText(s).width > 950 && size > 12);
    ctx.fillText(s, 124, y, 950);
  }
  line("Overthinking Calculator", 164, 48);
  line(entry.expression + " =", 298, 54);
  line(entry.value, 466, 146);
  let row = "",
    y = 590;
  for (const word of entry.comment.split(" ")) {
    if ((row + word).length > 39) {
      line(row, y, 44);
      row = "";
      y += 54;
    }
    row += word + " ";
  }
  line(row, y, 44);
  line("— " + persona, 772, 34);
  return canvas.toDataURL();
}
