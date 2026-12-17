const canvas: HTMLCanvasElement = document.createElement("canvas");

canvas.height = 500;
canvas.width = 820;


// add to the body
document.body.appendChild(canvas);

const ctx = canvas.getContext("2d")!;
canvas.style = "border: 2px #272727 solid";

function fillCell(x:number,y:number,w:number,l:number,color?:string){
  if(color){
  ctx.fillStyle = color
  }
  ctx.fillRect(x,y,w,l)
}

function getRandomInt(max:number) {
  return Math.floor(Math.random() * max);
}

function drawCells(cw:number,ch:number,w:number,l:number ){
  // j height i width
  for (let j: number = 0; j < (ch/l); j++) {
    for (let i: number = 0; i < (cw/w);i++) {
      if(i ==0 || i == (cw/w-1)){
        fillCell(i*w,j*l,w,l)
      }else if (j==0 || j == (ch/l -1)){
        fillCell(i*w,j*l,w,l)
      }else if (i % 2==0 && j%2 ==0){
        fillCell(i*w,j*l,w,l)
        let x:number = getRandomInt(4)
        if(x ==0){
          fillCell(i*w-w,j*l,w,l)
        }else if(x==1){
          fillCell(i*w,j*l-l,w,l)
        }else if(x==2){
          fillCell(i*w+w,j*l,w,l)
        }else{
          fillCell(i*w,j*l+l,w,l)
        }
      }else{
      ctx.strokeRect(i * w, j*l, w, l);
      }
    }
  }
}

drawCells(820,500,20,20)

// here we will use stick method to generate random maze

fillCell(20,20,20,20,"blue")
fillCell(820-40,500-40,20,20,"blue")
