const base = {
  temp: 18,
  feelsLike: 14,
  bridge: 12,
  outside: 15,
  indoor: 20,
};

const form = document.getElementById("flowForm");

function setBars(values) {
  const max = 25;
  document.getElementById("bridgeBar").style.width = `${(values.bridge / max) * 100}%`;
  document.getElementById("outsideBar").style.width = `${(values.outside / max) * 100}%`;
  document.getElementById("indoorBar").style.width = `${(values.indoor / max) * 100}%`;

  document.getElementById("bridgeTemp").textContent = `${values.bridge}℃`;
  document.getElementById("outsideTemp").textContent = `${values.outside}℃`;
  document.getElementById("indoorTemp").textContent = `${values.indoor}℃`;
}

function updateRecommendation(values) {
  const delta = values.feelsLike - values.temp;
  const deltaText = delta >= 0 ? `+${delta}` : `${delta}`;
  document.getElementById("feelsLikeText").textContent = `体感：${values.feelsLike}℃（${deltaText}℃）`;

  const actions = [];
  if (values.feelsLike <= 14) actions.push("羽織りはマスト");
  if (values.outside - values.indoor <= -4) actions.push("脱ぎ着しやすい服");
  if (values.bridge <= 13) actions.push("風を防げる素材");
  if (actions.length === 0) actions.push("薄手の長袖でOK");

  const list = document.getElementById("actionList");
  list.innerHTML = "";
  actions.forEach((text) => {
    const li = document.createElement("li");
    li.textContent = text;
    list.appendChild(li);
  });

  const strategy = values.bridge <= 13 ? "調整前提 + 防風対策" : "体温調整しやすい重ね着";
  document.getElementById("strategyText").textContent = strategy;

  const outfit = values.feelsLike <= 15
    ? "長袖 + 軽アウター（脱げる構成）"
    : "長袖シャツ + 薄手カーディガン";
  document.getElementById("outfitText").textContent = outfit;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const selectedEnv = [...form.querySelectorAll('input[name="environment"]:checked')].map((el) => el.value);
  const selectedTiming = [...form.querySelectorAll('input[name="timing"]:checked')].map((el) => el.value);
  const movement = form.querySelector('input[name="movement"]:checked').value;

  const values = { ...base };

  if (selectedEnv.includes("bridge")) {
    values.bridge -= 2;
    values.feelsLike -= 1;
  }
  if (selectedEnv.includes("shade")) values.outside -= 1;
  if (selectedEnv.includes("sunny")) {
    values.outside += 1;
    values.feelsLike += 1;
  }
  if (selectedEnv.includes("indoor")) values.indoor += 1;

  if (movement === "bike") {
    values.bridge -= 1;
    values.feelsLike -= 1;
  }
  if (movement === "still") values.feelsLike -= 2;

  if (selectedTiming.includes("morning-cold")) values.feelsLike -= 1;
  if (selectedTiming.includes("noon-hot")) values.feelsLike += 2;
  if (selectedTiming.includes("evening-cold")) values.feelsLike -= 1;

  setBars(values);
  updateRecommendation(values);
});

setBars(base);
updateRecommendation(base);
