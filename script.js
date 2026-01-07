let changer = document.getElementById("color-change")
changer.addEventListener("click", function(){
let red = Math.floor(Math.random ()* 256)
let blue = Math.floor(Math.random() * 256)
let green = Math.floor(Math.random() * 256)
let colorstring = "rgb(" + red + "," + green + "," + blue + ")"
console.log(colorstring)
document.body.style.backgroundColor = colorstring
let totalcolor = document.getElementById("colordisplay")
totalcolor.textContent = colorstring
})

let resetbtn = document.getElementById("Reset")
resetbtn.addEventListener("click", function resetcolor() {
 let red = 255
 let blue = 255
 let green = 255
let white = "rgb(" + red + "," + blue + "," + green + ")"
document.body.style.backgroundColor = white
})




// let username = window.prompt("what is your username")
// console.log(username)