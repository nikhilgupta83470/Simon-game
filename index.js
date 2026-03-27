let gameseq = [];
let started = false;
let userseq = [];
level = 0;
let btn = ["red", "blue", "orange", "yellow"];
let h4 = document.querySelector("h4");
document.addEventListener("keypress", function () {
  if (started == false) {
    console.log("started");
    started = true;
    levelup();
  }
});
function levelup() {
  userseq = [];
  level++;
  h4.innerText = `level ${level}`;
  let buttnind = Math.floor(Math.random() * 3);
  let colorbtn = btn[buttnind];
  let randombtn = document.querySelector(`.${colorbtn}`);
  flashbtn(randombtn);
  // console.log(buttnind);
  // console.log(colorbtn);
  // console.log(randombtn);
  gameseq.push(colorbtn);
  console.log(gameseq);
}
function flashbtn(btn) {
  btn.classList.add("flash");
  setTimeout(function () {
    btn.classList.remove("flash");
  }, 250);
}
function checkans(idx) {
  let body = document.querySelector("body");
  if (userseq[idx] === gameseq[idx]) {
    if (userseq.length == gameseq.length) {
      setTimeout(levelup, 1000);
    }
  } else {
    h4.innerHTML = `game over your score is <b>${level}</b><br> press any key to start the game`;
    setTimeout(function () {
      setTimeout(function () {
        body.classList.add("bodyy");
        setTimeout(function () {
          body.classList.remove("bodyy");
        }, 500);
      });
    }, 500);
    restart();
  }
}
function btnpress() {
  // console.log(this, "a ");
  let btn = this;
  userflashbtn(btn);
  let usercolor = btn.getAttribute("id");
  userseq.push(usercolor);
  console.log(userseq);
  checkans(userseq.length - 1);
}
let allbtn = document.querySelectorAll(".btn");
for (btnn of allbtn) {
  btnn.addEventListener("click", btnpress);
}
function userflashbtn(btn) {
  btn.classList.add("userflash");
  setTimeout(function () {
    btn.classList.remove("userflash");
  }, 250);
}
function restart() {
  gameseq = [];
  userseq = [];
  level = 0;
  started = false;
}
