//variables//
var change=50;
var intervalidID;
 var image = document.getElementById("johnny");
//fuction to start song and move image down//
function start() {
    let song = document.getElementById("audio");
    song.play();
   var image = document.getElementById("johnny");
    document.getElementById("downButton").disabled = true;
    document.getElementById("upButton").disabled = false;
    image.style.top = 0;
     intervalidID=setInterval(moveImage, 500);
     
}
//function to stop song and reset image position//
function stop() {
    let song = document.getElementById("audio");
    song.pause();
    document.getElementById("downButton").disabled = false;
    document.getElementById("upButton").disabled = true;
    clearInterval(intervalidID);
    intervalidID=setInterval(moveUp, 500);
}
function moveImage() {
//function to move image down//
    var image = document.getElementById("johnny");
    image.style.top = change + "px";
    change = change + 10;
}
//function to reset image position//
function moveUp() {
    var image = document.getElementById("johnny");
    image.style.top = change + "px";
    change = change - 10;
}