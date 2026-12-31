import { GOALX, GOALY, HEIGHT, WIDTH } from "./constants";
import Queue from "./Queue";
import { fillCell } from "./render";

let abort:boolean  = false
export function depthFirstSearch(cellx: number, celly: number,grid:number[][],gridcp:number[][]) {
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
      depthFirstSearch(cellx + 1, celly,grid,gridcp);
      depthFirstSearch(cellx - 1,  celly,grid,gridcp);
      depthFirstSearch(cellx, celly + 1, grid,gridcp);
      depthFirstSearch(cellx, celly - 1,grid,gridcp);
    }
  } else {
    return;
  }
}


export function BFS(cellx: number, celly: number,gridcp:number[][],comesfrom:number[][]) {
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