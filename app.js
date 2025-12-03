import { musicList } from "./data.js";
let audio = document.getElementById("audio");
let musicBody = document.getElementById("musicBody");
let play = document.getElementsByClassName("btns")[1];
let pause = document.getElementsByClassName("btns")[2];
let forward = document.getElementsByClassName("btns")[3];
let backward = document.getElementsByClassName("btns")[0];
let range = document.getElementById("range");
let time = document.getElementById("time");
let i = 0;
window.addEventListener("DOMContentLoaded", () => {
  addUi(i);
});
function addUi(i) {
  musicBody.innerHTML = `
  <img
            src="./images/${musicList[i].imagePath}"
            alt=""
            class="w-[150px] h-[150px] rounded-[50%] object-cover"
          />
          <div class="w-full">
            <marquee
              direction="right"
              class="text-[#f55693] text-center text-[18px] mt-[10px]"
              >${musicList[i].musicName}</marquee
            >
            <p class="text-[gray] text-[12px] font-[600]">${musicList[i].artistName}</p>
          </div>
  `;
  audio.src = `./audios/${musicList[i].musicPath}`;
  range.max = musicList[i].duration;
}

play.addEventListener("click", () => {
  audio.play();
  play.style = "display:none";
  pause.style = "display:inline";
});

pause.addEventListener("click", () => {
  audio.pause();
  play.style = "display:inline";
  pause.style = "display:none";
});

forward.addEventListener("click", () => {
  if (i == 3) {
    i = 0;
  } else {
    i++;
  }
  addUi(i);
  audio.play();
  play.style = "display:none";
  pause.style = "display:inline";
});
backward.addEventListener("click", () => {
  if (i == 0) {
    i = 3;
  } else {
    i--;
  }
  addUi(i);
  audio.play();
  play.style = "display:none";
  pause.style = "display:inline";
});
range.addEventListener("change", () => {
  audio.currentTime = range.value;
  audio.play();
  play.style = "display:none";
  pause.style = "display:inline";
});
audio.addEventListener("timeupdate", () => {
  range.value = audio.currentTime;
  let min = Math.trunc(audio.currentTime / 60);
  let sec = Math.trunc(audio.currentTime % 60);
  time.innerHTML =` ${min < 10 ? "0" + min : min}:${sec < 10 ? "0" + sec : sec}`
});
audio.addEventListener("ended", () => {
  if (i == 3) {
    i = 0;
  } else {
    i++;
  }
  addUi(i);
  audio.play();
  play.style = "display:none";
  pause.style = "display:inline";
});
