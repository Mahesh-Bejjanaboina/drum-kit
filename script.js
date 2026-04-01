var numberOfDrums = document.querySelectorAll(".drum").length;
for (var i = 0; i < numberOfDrums; i++) {
  document.querySelectorAll(".drum")[i].addEventListener("click", function () {
    var buttonInnerHTML = this.innerHTML;
    makeSound(buttonInnerHTML);
    buttonAnimation(buttonInnerHTML);
  });
}
document.addEventListener("keypress", function (event) {
  makeSound(event.key);
  buttonAnimation(event.key);
});

function makeSound(key) {
  switch (key) {
    case "w":
      var band = new Audio("audio/band.mp3");
      band.play();
      break;
    case "a":
      var snare = new Audio("audio/snare.mp3");
      snare.play();
      break;
    case "s":
      var tish = new Audio("audio/tish.mp3");
      tish.play();
      break;
    case "d":
      var bass = new Audio("audio/bass.mp3");
      bass.play();
      break;
    case "j":
      var plate = new Audio("audio/plate.mp3");
      plate.play();
      break;
    case "k":
      var joke = new Audio("audio/drumjoke.mp3");
      joke.play();
      break;
    case "l":
      var shaker = new Audio("audio/shaker.mp3");
      shaker.play();
      break;
    default:
      console.log(buttonInnerHTML);
      break;
  }
}

function buttonAnimation(currentKey) {
  document.querySelector("." + currentKey).classList.add("press");
  setTimeout(function () {
    document.querySelector("." + currentKey).classList.remove("press");
  }, 100);
}
