import Queue from "./Queue";
const canvas: HTMLCanvasElement = document.createElement("canvas");

canvas.height = 500;
canvas.width = 820;

const WIDTH = 20;
const HEIGHT = 20;

let grid: number[][] = Array.from({ length: canvas.width / WIDTH }, () =>
  Array(canvas.height / HEIGHT).fill(0),
);

const GOALX = grid.length - 2;
const GOALY = grid[0].length - 2;

// add to the body
document.body.appendChild(canvas);


const ctx = canvas.getContext("2d")!;
canvas.style = "border: 2px #272727 solid";

// HUD
const performancetime = document.createElement("p")
performancetime.textContent = "Run your algorithm to measure!"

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

function generateCells(cw: number, ch: number, w: number, l: number) {
  // j height i width
  for (let j: number = 0; j < ch / l; j++) {
    for (let i: number = 0; i < cw / w; i++) {
      if (i == 0 || i == cw / w - 1) {
        grid[i][j] = 1;
      } else if (j == 0 || j == ch / l - 1) {
        grid[i][j] = 1;
      } else if (i % 2 == 0 && j % 2 == 0) {
        grid[i][j] = 1;
        let x: number = getRandomInt(4);
        if (x == 0) {
          grid[i - 1][j] = 1;
        } else if (x == 1) {
          grid[i][j - 1] = 1;
        } else if (x == 2) {
          grid[i + 1][j] = 1;
        } else {
          grid[i][j + 1] = 1;
        }
      } else {
        ctx.strokeRect(i * w, j * l, w, l);
      }
    }
  }
}

function drawCells(cw: number, ch: number, w: number, l: number) {
  // j height i width
  for (let j: number = 0; j < ch / l; j++) {
    for (let i: number = 0; i < cw / w; i++) {
      if (grid[i][j] == 1) {
        fillCell(i * w, j * l, w, l, "black");
      } else {
        fillCell(i * w, j * l, w, l, "white");
      }
    }
  }
}

// search algorithms
let gridcp: number[][];
let abort: boolean = false;
// this comes from is a copy of again, grid but it stores where the grid comes from
// 1-> UP 2-> Down 3-> LEFT 4-> RIGHT
let comesfrom: number[][];

function depthFirstSearch(cellx: number, celly: number) {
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
    if (cellx == GOALX && celly == GOALY) {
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
      depthFirstSearch(cellx + 1, celly);
      depthFirstSearch(cellx - 1, celly);
      depthFirstSearch(cellx, celly + 1);
      depthFirstSearch(cellx, celly - 1);
    }
  } else {
    return;
  }
}

function BFS(cellx: number, celly: number) {
  let Qx = new Queue();
  Qx.insert(cellx);
  let Qy = new Queue();
  Qy.insert(celly);
  while (!Qx.isEmpty()) {
    let currentx: number = Qx.remove() ?? 0;
    let currenty: number = Qy.remove() ?? 0;

    if (gridcp[currentx][currenty] == 1) {
      continue;
    }
    if (currentx == cellx && currenty == celly) {
      fillCell(cellx * WIDTH, celly * HEIGHT, WIDTH, HEIGHT, "blue");
    }
    if (currentx < gridcp.length - 1) {
      // where it comes from:
      if (gridcp[currentx + 1][currenty] == 0) {
        Qx.insert(currentx + 1);
        Qy.insert(currenty);
        comesfrom[currentx + 1][currenty] = 3;
        gridcp[currentx + 1][currenty] = 2;
      }
    }
    if (currentx > 0) {
      if (gridcp[currentx - 1][currenty] == 0) {
        Qx.insert(currentx - 1);
        Qy.insert(currenty);
        comesfrom[currentx - 1][currenty] = 4;
        gridcp[currentx - 1][currenty] = 2;
      }
    }
    if (currenty > 0) {
      // check for below cell if it isn't visited
      if (gridcp[currentx][currenty - 1] == 0) {
        Qx.insert(currentx);
        Qy.insert(currenty - 1);
        comesfrom[currentx][currenty - 1] = 2;
        gridcp[currentx][currenty - 1] = 2;
      }
    }
    if (currenty < gridcp[0].length - 1) {
      // check for above cell if it is visited
      if (gridcp[currentx][currenty + 1] == 0) {
        Qx.insert(currentx);
        Qy.insert(currenty + 1);
        comesfrom[currentx][currenty + 1] = 1;
        gridcp[currentx][currenty + 1] = 2;
      }
    }
  }
}

function dijkstra() {
  let distance: number[][] = grid.map((cols, index) => {
    return cols.map((rows, rowsindex) => {
      return Infinity;
    });
  });
  let unvisited:number[][] = []

  distance[1][1] = 0;
  let i: number = 1;
  let j: number = 1;
  unvisited.push([i,j])
  
  while (!(unvisited.length== 0)) {
    // compare the distance between the two cells and sort in sc
    unvisited.sort((a,b) => distance[a[0]][a[1]] - distance[b[0]][b[1]])
    let d = unvisited.shift()!
    i = d![0]
    j = d![1]
    // update the distance
    let current:number = distance[i][j]
    if( i<grid.length-1){
      if(gridcp[i+1][j] == 0 && distance[i+1][j] > 1+current){
        unvisited.push([i+1,j])
        distance[i+1][j] = 1 + current
        comesfrom[i+1][j] = 3
      }
    }
    if(i-1>=0){
      if(gridcp[i-1][j] == 0 && distance[i-1][j] > 1+current){
        unvisited.push([i-1,j])
        distance[i-1][j] = 1 + current
        comesfrom[i-1][j] = 4
      }
    }
    if( j<grid[0].length-1){
      if(gridcp[i][j+1] == 0  && distance[i][j+1] > 1+current){
        unvisited.push([i,j+1])
        distance[i][j+1] = 1 + current
        comesfrom[i][j+1] = 1
      }
    }
    if( j-1>=0){
      if(gridcp[i][j-1] == 0 && distance[i][j-1] > 1+current){
        unvisited.push([i,j-1])
        distance[i][j-1] = 1 + current
        comesfrom[i][j-1] = 2
      }
    }
    gridcp[i][j] = 2

  }
}

function clear() {
  for (let j: number = 0; j < canvas.width / WIDTH; j++) {
    for (let i: number = 0; i < canvas.height / HEIGHT; i++) {
      fillCell(j * WIDTH, i * HEIGHT, WIDTH, HEIGHT, "white");
      grid[j][i] = 0;
    }
  }
  gridcp = Array.from(grid);
}

function generate() {
  clear();
  generateCells(820, 500, WIDTH, HEIGHT);
  resetgrid();
}
function resetgrid() {
  drawCells(820, 500, WIDTH, HEIGHT);
  gridcp = grid.map((cols, index) => {
    return cols.map((rows, rowsindex) => {
      return grid[index][rowsindex];
    });
  });
  comesfrom = Array.from({ length: canvas.width / WIDTH }, () =>
    Array(canvas.height / HEIGHT).fill(0),
  );

  fillCell(20, 20, WIDTH, HEIGHT, "blue");
  fillCell(820 - 40, 500 - 40, WIDTH, HEIGHT, "green");
}

function trace() {
  let i = GOALX;
  let j = GOALY;
  // this has to be OR from De Morgan's law
  while (!(i == 1 && j == 1)) {
    fillCell(i * WIDTH, j * HEIGHT, WIDTH, HEIGHT, "red");
    if (i == GOALX && j == GOALY) {
      fillCell(GOALX * WIDTH, GOALY * HEIGHT, WIDTH, HEIGHT, "green");
    }
    if (comesfrom[i][j] == 1) {
      j -= 1;
    } else if (comesfrom[i][j] == 2) {
      j += 1;
    } else if (comesfrom[i][j] == 3) {
      i -= 1;
    } else if (comesfrom[i][j] == 4) {
      i += 1;
    }
  }
}

const button1: HTMLButtonElement = document.createElement("button");
button1.textContent = "DFS search";
button1.type = "button";
button1.addEventListener("click", (event: MouseEvent) => {
  button2.disabled = true;
  abort = false;
  resetgrid();
  let start = performance.now()
  depthFirstSearch(1, 1);
  let end = performance.now()
  performancetime.textContent = (end-start).toFixed(2).toString() + "ms"
  button2.disabled = false;
});

const button2: HTMLButtonElement = document.createElement("button");
button2.textContent = "Reset";
button2.type = "button";
button2.addEventListener("click", (event: MouseEvent) => {
  button1.disabled = true;
  abort = false;
  generate();
  button1.disabled = false;
});

// clear button
const clearbtn: HTMLButtonElement = document.createElement("button");
clearbtn.textContent = "Clear";
clearbtn.type = "button";
clearbtn.addEventListener("click", (event: MouseEvent) => {
  clearbtn.disabled = true;
  abort = false;
  resetgrid()
  clearbtn.disabled = false;
});


const bfsbtn: HTMLButtonElement = document.createElement("button");
bfsbtn.textContent = "BFS search";
bfsbtn.type = "button";
bfsbtn.addEventListener("click", (event: MouseEvent) => {
  button2.disabled = true;
  abort = false;
  resetgrid();
  let start = performance.now()
  BFS(1, 1);
  let end = performance.now()
  trace();
  performancetime.textContent = (end-start).toFixed(2).toString() + "ms"
  button2.disabled = false;
});
const dijkbtn: HTMLButtonElement = document.createElement("button");
dijkbtn.textContent = "Dijkstra's algorithm";
dijkbtn.type = "button";
dijkbtn.addEventListener("click", (event: MouseEvent) => {
  button2.disabled = true;
  abort = false;
  resetgrid();
  let start = performance.now()
  dijkstra();
  let end = performance.now()
  trace();
  performancetime.textContent = (end-start).toFixed(2).toString() + "ms"
  button2.disabled = false;
});

const container = document.createElement('div')
container.id = "buttons"


canvas.addEventListener("click" , (e:MouseEvent) => {
  const area = canvas.getBoundingClientRect()
  // mouse's click location subtracted left and top because those are the locations they start
  const clickx = (e.clientX-area.left) *(canvas.width/area.width)
  const clicky = (e.clientY-area.top) * (canvas.height/area.height)
  // convert to i and j Divide the click location canvas cordinate by the pixel per grid
  const whichi = Math.floor(clickx/(canvas.width/41))
  const whichj = Math.floor(clicky/(canvas.height/25))
  if(whichi != 0 && whichi != grid.length-1 && whichj!=0 && whichj != grid[0].length-1){
  if(grid[whichi][whichj] ==1 ){
    grid[whichi][whichj] = 0
    fillCell(WIDTH*whichi,HEIGHT*whichj,WIDTH, HEIGHT,"white")
  }else if(grid[whichi][whichj] ==0 ){
    grid[whichi][whichj] = 1
    fillCell(WIDTH*whichi,HEIGHT*whichj,WIDTH, HEIGHT,"black")
  }
  }
})


container.append(button1,bfsbtn,dijkbtn,clearbtn,button2);
document.body.appendChild(performancetime)
document.body.appendChild(container)
generate();
