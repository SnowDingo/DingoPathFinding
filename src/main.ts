const canvas: HTMLCanvasElement = document.createElement("canvas");

canvas.height = 500;
canvas.width = 820;

const WIDTH = 20;
const HEIGHT = 20;

let grid: number[][] = Array.from({ length: canvas.width / WIDTH }, () =>
  Array(canvas.height / HEIGHT).fill(0),
);

// add to the body
document.body.appendChild(canvas);

const ctx = canvas.getContext("2d")!;
canvas.style = "border: 2px #272727 solid";

function fillCell(x: number, y: number, w: number, l: number, color?: string) {
  if (color) {
    ctx.fillStyle = color;
  }
  ctx.fillRect(x, y, w, l);
}

// helper functions
function getRandomInt(max: number) {
  return Math.floor(Math.random() * max);
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));


function drawCells(cw: number, ch: number, w: number, l: number) {
  // j height i width
  for (let j: number = 0; j < ch / l; j++) {
    for (let i: number = 0; i < cw / w; i++) {
      if (i == 0 || i == cw / w - 1) {
        fillCell(i * w, j * l, w, l,"black");
        grid[i][j] = 1;
      } else if (j == 0 || j == ch / l - 1) {
        fillCell(i * w, j * l, w, l,"black");
        grid[i][j] = 1;
      } else if (i % 2 == 0 && j % 2 == 0) {
        fillCell(i * w, j * l, w, l,"black");
        grid[i][j] = 1;
        let x: number = getRandomInt(4);
        if (x == 0) {
          fillCell(i * w - w, j * l, w, l,"black");
          grid[i - 1][j] = 1;
        } else if (x == 1) {
          fillCell(i * w, j * l - l, w, l,"black");
          grid[i][j - 1] = 1;
        } else if (x == 2) {
          fillCell(i * w + w, j * l, w, l,"black");
          grid[i + 1][j] = 1;
        } else {
          fillCell(i * w, j * l + l, w, l,"black");
          grid[i][j + 1] = 1;
        }
      } else {
        ctx.strokeRect(i * w, j * l, w, l);
      }
    }
  }
}

drawCells(820, 500, WIDTH, HEIGHT);

// here we will use stick method to generate random maze

fillCell(20, 20, WIDTH, HEIGHT, "blue");
fillCell(820 - 40, 500 - 40, WIDTH, HEIGHT, "blue");

// search algorithms
let gridcp:number[][]
let abort: boolean = false;
async function depthFirstSearch(cellx: number, celly: number) {
  await wait(10);
  if (
    cellx >= 0 &&
    celly >= 0 &&
    cellx < grid.length &&
    celly < grid[0].length
  ) {
    if (gridcp[cellx][celly] == 2 || gridcp[cellx][celly] == 1 || abort) {
      return;
    } else {
      gridcp[cellx][celly] = 2;
    }
    if (cellx == grid.length - 2 && celly == grid[0].length - 2) {
      abort = true;
      return;
    } else if (grid[cellx][celly] == 1) {
      return;
    } else {
      if (cellx == 1 && celly == 1) {
        fillCell(cellx * WIDTH, celly * HEIGHT, WIDTH, HEIGHT, "blue");
      } else {
        fillCell(cellx * WIDTH, celly * HEIGHT, WIDTH, HEIGHT, "yellow");
      }

      // Right left top and down
      await depthFirstSearch(cellx + 1, celly);
      await depthFirstSearch(cellx - 1, celly);
      await depthFirstSearch(cellx, celly + 1);
      await depthFirstSearch(cellx, celly - 1);
    }
  } else {
    return;
  }
}

function clear(){
  
  for (let j:number = 0; j<canvas.width/WIDTH; j++){
    for (let i:number = 0; i<canvas.height/HEIGHT; i++){
    fillCell(j*WIDTH,i*HEIGHT,WIDTH,HEIGHT,"white")
    grid[j][i] =0
  }
  }
  gridcp = Array.from(grid)
}

function resetgrid(){
  gridcp = grid.map((cols,index) => {return cols.map((rows,rowsindex) => {return grid[index][rowsindex] })})
}

const button1: HTMLButtonElement = document.createElement("button");
button1.textContent = "Backtracing path finding algorithm";
button1.type = "button";
button1.addEventListener("click", (event: MouseEvent) => {
  button2.disabled = true
  button1.textContent = "Watch as it goes!!";
  abort = false;
  resetgrid()
  depthFirstSearch(1, 1);
  button2.disabled = false
});

const button2: HTMLButtonElement = document.createElement("button");
button2.textContent = "Reset";
button2.type = "button";
button2.addEventListener("click", (event: MouseEvent) => {
  button1.disabled = true
  abort = false;
  clear()
  drawCells(820, 500, WIDTH, HEIGHT);

  // here we will use stick method to generate random maze

  fillCell(20, 20, WIDTH, HEIGHT, "blue");
  fillCell(820 - 40, 500 - 40, WIDTH, HEIGHT, "blue");
  resetgrid()
  button1.disabled = false
});

document.body.appendChild(button1);
document.body.appendChild(button2)