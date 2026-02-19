import generateFibonacci from "./fibonacci.js";

const canvas = document.getElementById('canvas');
const canvasHeight = canvas.height;
const context = canvas.getContext('2d');

const sequence = generateFibonacci(8).reverse();

context.lineWidth = 3;
context.fill = 'black';
context.font = "bold 48px serif";

context.strokeRect(0, 0, canvasHeight, canvasHeight);
context.fillText(
      sequence[0], 
      canvasHeight * 0.5, 
      canvasHeight * 0.5
    )
let lastCoords = [0, 0, canvasHeight, canvasHeight];
let newCoords;

for (let i = 1; i < sequence.length; i++) {
  if (i % 4 === 1) {
    newCoords = [
      lastCoords[0] + lastCoords[2],
      lastCoords[1],
      canvasHeight * sequence[i] / sequence[0],
      canvasHeight * sequence[i] / sequence[0]
    ];
    context.strokeRect(...newCoords);
  } else if (i % 4 == 2) {
    newCoords = [
      lastCoords[0] + (lastCoords[2] - canvasHeight * sequence[i] / sequence[0]),
      lastCoords[1] + canvasHeight * sequence[i - 1] / sequence[0],
      canvasHeight * sequence[i] / sequence[0],
      canvasHeight * sequence[i] / sequence[0]
    ];
    context.strokeRect(...newCoords);
  } else if (i % 4 == 3) {
    newCoords = [
      lastCoords[0] - canvasHeight * sequence[i] / sequence[0],
      lastCoords[1] + (lastCoords[3] - canvasHeight * sequence[i] / sequence[0]),
      canvasHeight * sequence[i] / sequence[0],
      canvasHeight * sequence[i] / sequence[0]
    ];
    context.strokeRect(...newCoords);
  } else {
    newCoords = [
      lastCoords[0],
      lastCoords[1] - canvasHeight * sequence[i] / sequence[0],
      canvasHeight * sequence[i] / sequence[0],
      canvasHeight * sequence[i] / sequence[0]
    ];
    context.strokeRect(...newCoords);
  }
  context.font = `bold ${128 * sequence[i] / sequence[0]}px serif`;
  context.fillText(
      sequence[i], 
      newCoords[0] + canvasHeight * sequence[i] / sequence[0] * 0.5, 
      newCoords[1] + canvasHeight * sequence[i] / sequence[0] * 0.5
    )
  lastCoords = newCoords;

}