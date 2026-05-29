const fingers = [
  { name: "엄지", score: 5 },
  { name: "검지", score: -3 },
  { name: "중지", score: -5 },
  { name: "약지", score: 0 },
  { name: "깨기", score: 3 }
];

function playGame() {
  const name = document.getElementById("playerName").value.trim();
  const sentence = document.getElementById("sentence").value;

  if (name === "") {
    alert("이름을 입력해줘!");
    return;
  }

  if (sentence.trim() === "") {
    alert("문장을 입력해줘!");
    return;
  }

  const cleaned = sentence.replace(/[ ,.?!]/g, "");
  const count = cleaned.length;

  let alive = [...fingers];
  let processHTML = `
    <div class="fingerBox">
      입력한 문장 글자 수: <strong>${count}</strong>
    </div>
  `;

  while (alive.length > 1) {
    let outIndex = count % alive.length;

    if (outIndex === 0) {
      outIndex = alive.length;
    }

    const outFinger = alive[outIndex - 1];

    processHTML += `
      <div class="fingerBox out">
        ${alive.length}개 중 ${outIndex}번째 손가락 아웃 → ${outFinger.name}
      </div>
    `;

    alive.splice(outIndex - 1, 1);
  }

  const winner = alive[0];

  document.getElementById("process").innerHTML = processHTML;
  document.getElementById("result").innerHTML = `
    <div class="fingerBox win">
      최종 손가락: ${winner.name}<br>
      점수: ${winner.score}점
    </div>
  `;

  saveRanking(name, winner.name, winner.score);

  document.getElementById("menu").classList.add("hidden");
  document.getElementById("ranking").classList.add("hidden");
  document.getElementById("game").classList.remove("hidden");
}

function saveRanking(name, finger, score) {
  let rankings = JSON.parse(localStorage.getItem("fingerRankings")) || [];

  rankings.push({
    name: name,
    finger: finger,
    score: score
  });

  rankings.sort((a, b) => b.score - a.score);

  localStorage.setItem("fingerRankings", JSON.stringify(rankings));
}

function showRanking() {
  const rankings = JSON.parse(localStorage.getItem("fingerRankings")) || [];
  const rankingList = document.getElementById("rankingList");

  rankingList.innerHTML = "";

  if (rankings.length === 0) {
    rankingList.innerHTML = "<p>아직 랭킹이 없어!</p>";
  } else {
    rankings.forEach(rank => {
      rankingList.innerHTML += `
        <div class="rankItem">
          <strong>${rank.name}</strong><br>
          ${rank.finger} / ${rank.score}점
        </div>
      `;
    });
  }

  document.getElementById("menu").classList.add("hidden");
  document.getElementById("game").classList.add("hidden");
  document.getElementById("ranking").classList.remove("hidden");
}

function clearRanking() {
  localStorage.removeItem("fingerRankings");
  showRanking();
}

function goMenu() {
  document.getElementById("game").classList.add("hidden");
  document.getElementById("ranking").classList.add("hidden");
  document.getElementById("menu").classList.remove("hidden");
}

document.addEventListener("keydown", function(event) {
  if (event.key === "Escape") {
    goMenu();
  }
});