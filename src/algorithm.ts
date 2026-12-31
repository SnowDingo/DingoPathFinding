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


export function dijkstra(gridcp:number[][],grid:number[][],comesfrom:number[][]) {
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