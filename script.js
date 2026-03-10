const video = document.getElementById("camera");

navigator.mediaDevices.getUserMedia({
video: true
})
.then(stream => {
video.srcObject = stream;
})
.catch(err => {
console.log("Camera error:", err);
});
const capture = document.getElementById("capture");
const preview = document.getElementById("preview");

let photos = [];

capture.onclick = () => {

startCountdown(()=>{

takePhoto();

});

};

let canvas = document.createElement("canvas");
canvas.width = 300;
canvas.height = 300;

let ctx = canvas.getContext("2d");

ctx.filter = video.style.filter;

ctx.drawImage(video,0,0,300,300);

let img = canvas.toDataURL("image/png");

photos.push(img);

let image = document.createElement("img");
image.src = img;

preview.appendChild(image);

function createCollage(){

let canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");

canvas.width = 600;
canvas.height = 600;

for(let i=0;i<photos.length;i++){

let img = new Image();
img.src = photos[i];

img.onload = () => {

ctx.drawImage(img,0,i*200,200,200);

}

}

}
download.onclick = () => {

createCollage();

let link = document.createElement("a");

link.download = "collage.png";

link.href = canvas.toDataURL();

link.click();

}

navigator.mediaDevices.getUserMedia({
video:true
})
.then(stream=>{
video.srcObject = stream;
});

function applyFilter(type){

if(type==="normal"){
video.style.filter = "none";
}

if(type==="vintage"){
video.style.filter = "sepia(60%) contrast(120%) brightness(110%)";
}

if(type==="retro"){
video.style.filter = "sepia(40%) hue-rotate(-10deg) contrast(140%)";
}

if(type==="bw"){
video.style.filter = "grayscale(100%) contrast(120%)";
}

if(type==="warm"){
video.style.filter = "sepia(30%) saturate(140%)";
}

if(type==="dreamy"){
video.style.filter = "brightness(110%) blur(1px) saturate(120%)";
}

if(type==="pastel"){
video.style.filter = "brightness(120%) saturate(80%) contrast(90%)";
}

if(type==="moody"){
video.style.filter = "brightness(70%) contrast(150%)";
}

if(type==="film"){
video.style.filter = "contrast(120%) sepia(20%) brightness(105%)";
}

if(type==="pink"){
video.style.filter = "hue-rotate(300deg) saturate(120%)";
}

}
function downloadCollage(){

const canvas=document.getElementById("collageCanvas");
const ctx=canvas.getContext("2d");

canvas.width=820;
canvas.height=820;

ctx.fillStyle="white";
ctx.fillRect(0,0,820,820);

let img1=new Image();
let img2=new Image();
let img3=new Image();
let img4=new Image();

img1.src=photos[0];
img2.src=photos[1];
img3.src=photos[2];
img4.src=photos[3];

img1.onload=()=>ctx.drawImage(img1,10,10,390,390);
img2.onload=()=>ctx.drawImage(img2,420,10,390,390);
img3.onload=()=>ctx.drawImage(img3,10,420,390,390);
img4.onload=()=>ctx.drawImage(img4,420,420,390,390);

setTimeout(()=>{

let link=document.createElement("a");
link.download="pinterest_collage.png";
link.href=canvas.toDataURL();
link.click();

},500);

}
function startCountdown(callback){

let counter = 3;

const countdown = document.getElementById("countdown");

let interval = setInterval(()=>{

countdown.innerText = counter;

counter--;

if(counter < 0){

clearInterval(interval);
countdown.innerText = "";
callback();

}

},1000);

}
function startCountdown(callback){

let counter = 3;

const countdown = document.getElementById("countdown");

let interval = setInterval(()=>{

countdown.innerText = counter;

counter--;

if(counter < 0){

clearInterval(interval);
countdown.innerText = "";
callback();

}

},1000);

}
function takePhoto(){

let canvas = document.createElement("canvas");
canvas.width = 300;
canvas.height = 300;

let ctx = canvas.getContext("2d");

ctx.filter = video.style.filter;

ctx.drawImage(video,0,0,300,300);

let img = canvas.toDataURL("image/png");

photos.push(img);

let image = document.createElement("img");
image.src = img;

preview.appendChild(image);

}
function autoBooth(){

let count = 0;

let booth = setInterval(()=>{

startCountdown(()=>{

takePhoto();

});

count++;

if(count === 4){
clearInterval(booth);
}

},4000);

}
function layout1(){

const canvas = document.getElementById("collageCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 600;
canvas.height = 600;

let img1 = new Image();
let img2 = new Image();
let img3 = new Image();
let img4 = new Image();

img1.src = photos[0];
img2.src = photos[1];
img3.src = photos[2];
img4.src = photos[3];

img1.onload = () => ctx.drawImage(img1,0,0,300,300);
img2.onload = () => ctx.drawImage(img2,300,0,300,300);
img3.onload = () => ctx.drawImage(img3,0,300,300,300);
img4.onload = () => ctx.drawImage(img4,300,300,300,300);

}