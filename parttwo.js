const fs = require('fs');
const { createCanvas } = require('canvas');


let inputOne = fs.readFileSync('input.txt', 'utf-8')
    .split('\n')
    .map(line => line.trim());

input = inputOne.map(line => {
    const [x, y] = line.split(",").map(Number);
    return `${x / 10},${y / 10}`; // divide by 10 or more to save compute when drawing
});




let points = input.map(p => p.split(',').map(Number));


let maxX = Math.ceil(Math.max(...points.map(p => p[0])));
let maxY = Math.ceil(Math.max(...points.map(p => p[1])));



const canvas = createCanvas((maxX + 1), (maxY + 1));
const ctx = canvas.getContext('2d');


ctx.fillStyle = 'black';
ctx.fillRect(0, 0, canvas.width, canvas.height);

// draw full grid of dots
ctx.fillStyle = 'lightgrey';
const gap = 200
for (let x = 0; x <= maxX; x += gap) {
    for (let y = 0; y <= maxY; y += gap) {
        ctx.fillRect(x, canvas.height - (y), 20, 20); // small dot
    }
}


// Draw # (black square) for actual points
ctx.fillStyle = 'red';
const pointSize = 120;

for (let i = 0; i < points.length; i++) {
    const [x, y] = points[i];

    const drawX = Math.round(x);
    const drawY = Math.round(canvas.height - y);



    ctx.font = `${pointSize / 2}px monospace`;


    if (i % 2 === 0) {
        ctx.fillStyle = 'rgba(0, 128, 0, 0.8)';
    } else {
        ctx.fillStyle = 'rgba(0, 0, 255, 0.5)';
    }

    ctx.fillText(i, drawX, drawY);
    ctx.fillStyle = 'rgba(212, 217, 85, 1)';
    ctx.fillText(".", drawX, drawY);

    // // for drawing boundary
    // if (i > 0) {
    //     const [prevX, prevY] = points[i - 1];
    //     const lineStartX = Math.round(prevX);
    //     const lineStartY = Math.round(canvas.height - prevY);

    //     ctx.strokeStyle = "red";
    //     ctx.lineWidth = 12;

    //     ctx.beginPath();
    //     ctx.moveTo(lineStartX, lineStartY);
    //     ctx.lineTo(drawX, drawY);
    //     ctx.stroke();
    // }

}



// Save image
const out = fs.createWriteStream('input.png');
const stream = canvas.createPNGStream();
stream.pipe(out);
out.on('finish', () => console.log('Image saved!'));


// After checking the image try calculating area of the index you picked
let point1 = inputOne[217].split(",").map(Number);
let point2 = inputOne[248].split(",").map(Number);

width = Math.abs(point1[0] - point2[0])
height = Math.abs(point1[1] - point2[1])
area = (width + 1) * (height + 1)
console.log("Your area:", area)