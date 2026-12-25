// Portfolio viewer. All measurements and decisions are from local synthetic runs.
const $ = (id) => document.getElementById(id);
const qs = new URLSearchParams(location.search);
const br = (qs.get("lang") || navigator.language)
  .toLowerCase()
  .startsWith("pt");
const t = (pt, en) => (br ? pt : en);
const num = (v, places = 2) => v.toFixed(places).replace(".", t(",", "."));
const text = (id, value) => {
  $(id).textContent = value;
};
const time = (seconds) =>
  [Math.floor(seconds / 60), seconds % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
const copy = {
  category: t(
    "CarScan   /   Protótipo de monitoramento veicular",
    "CarScan   /   Vehicle condition monitoring prototype",
  ),
  headline: t(
    "Quando duas sessões são comparáveis?",
    "When can we compare two sessions?",
  ),
  intro: t(
    "Desenvolvi o CarScan para acompanhar o mesmo veículo ao longo do tempo. Explore três sessões sintéticas e veja como a API lida com mudanças de sinal e de contexto.",
    "I built CarScan to track the same vehicle over time. Explore three synthetic sessions to see how the API handles a change in the signal and a change in operating conditions.",
  ),
  language: t("EN", "PT"),
  signal: t(
    "Correção de combustível de longo prazo (LTFT)",
    "Long-term fuel trim (LTFT)",
  ),
  tag: t("Dados sintéticos", "Synthetic data"),
  scrub: t("Percorrer as 40 amostras da sessão", "Inspect all 40 samples"),
  footnote: t(
    "Cada ponto representa uma leitura a cada 15 segundos em marcha lenta com motor aquecido. Nas sessões com tendência, as faixas destacam as seis primeiras e as seis últimas amostras usadas pela regra.",
    "One reading every 15 seconds at warm idle. In sessions with a trend alert, the shaded regions mark the first and last six samples used by the rule.",
  ),
  compare: t("E se o ar-condicionado mudar?", "What if the A/C changes?"),
  explain: t(
    "Agora compare a sessão de referência com a de tendência. Estes quatro testes da API foram gravados separadamente. Escolha uma condição para ver a resposta.",
    "Now compare the reference and drift sessions. These four API checks were recorded separately. Pick a condition to see its result.",
  ),
  built: t("O que desenvolvi", "What I built"),
  contribution: t(
    "Um protótipo em Python com FastAPI e SQLAlchemy. Ele decodifica respostas OBD-II em modo de leitura, armazena amostras por sessão, registra a evidência dos alertas e acompanha intervenções de manutenção.",
    "A Python prototype with FastAPI and SQLAlchemy. It decodes read-only OBD-II responses, stores samples by session, records evidence behind alerts and tracks maintenance interventions.",
  ),
  method: t("O que foi testado", "What was tested"),
  limits: t(
    "Os 15 testes da v0.2 passaram localmente. Esta página de portfólio reproduz registros gerados pela API em ambiente local. As regras são experimentais, sem validação em veículo real ou previsão de falhas.",
    "All 15 tests in v0.2 passed locally. This portfolio page displays records from local API runs. The rules are experimental. They have no field validation and do not predict failures.",
  ),
  rules: t("Regras em Python ↗", "Python rules ↗"),
  comparecode: t("API de comparação ↗", "Comparison API ↗"),
  tests: t("Testes ↗", "Tests ↗"),
  data: t("Dados em JSON ↗", "Recorded JSON ↗"),
};
document.documentElement.lang = t("pt-BR", "en");
for (const [key, value] of Object.entries(copy)) text(key, value);
$("language").setAttribute(
  "aria-label",
  t("Read in English", "Ler em português"),
);
$("language").hreflang = t("en", "pt-BR");
const sessionNames = [
  t("Referência", "Reference"),
  t("Tendência", "Drift"),
  t("Tendência + P0171", "Drift + P0171"),
];
const checks = [
  ["same", t("Mesmas condições", "Same conditions")],
  ["ac", t("Ar-condicionado diferente", "Different A/C state")],
  ["short", t("Só 5 amostras", "Only 5 samples")],
  ["other", t("Outro regime", "Different regime")],
];
let selected = ["0", "1", "2"].includes(qs.get("session"))
  ? Number(qs.get("session"))
  : 1;
let chosen = checks.findIndex(([key]) => key === qs.get("check"));
if (chosen < 0) chosen = 0;
const palette = ["#346bb7", "#007864", "#ad5721"];
function renderButtons(id, labels, groupLabel, onPick) {
  $(id).setAttribute("aria-label", groupLabel);
  labels.forEach((label, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.onclick = () => onPick(i);
    $(id).append(b);
  });
}
function selectButtons(id, active) {
  Array.from($(id).children).forEach((btn, i) =>
    btn.setAttribute("aria-pressed", String(i === active)),
  );
}
function updateLinks() {
  const path = (language) =>
    "?lang=" +
    language +
    "&session=" +
    selected +
    "&check=" +
    checks[chosen][0];
  $("language").href = path(t("en", "pt"));
  history.replaceState(null, "", path(t("pt", "en")));
}
const svg = $("chart");
function draw(tag, attrs, label) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [name, value] of Object.entries(attrs))
    el.setAttribute(name, String(value));
  if (label != null) el.textContent = label;
  svg.append(el);
  return el;
}
const x = (i) => 48 + (570 * i) / 39;
const y = (v) => 190 - v * 7;
function drawPlot(row) {
  svg.replaceChildren();
  svg.setAttribute(
    "aria-label",
    sessionNames[selected] + t(" · LTFT em %", " · LTFT in %"),
  );
  if (row.trend.delta_pp)
    for (const n of [0, 34])
      draw("rect", {
        x: x(n),
        y: 15,
        width: x(5) - x(0),
        height: 175,
        fill: "#e1f5ef",
      });
  for (const v of [0, 5, 10, 15, 20, 25]) {
    draw("line", { x1: 48, y1: y(v), x2: 618, y2: y(v), stroke: "#dce5ee" });
    draw("text", { x: 39, y: y(v) + 5, "text-anchor": "end" }, v + "%");
  }
  for (const i of [0, 10, 20, 30, 39])
    draw("text", { x: x(i), y: 216, "text-anchor": "middle" }, time(i * 15));
  const stroke = palette[selected];
  draw("polyline", {
    points: row.ltft.map((v, i) => x(i) + "," + y(v)).join(" "),
    fill: "none",
    stroke,
    "stroke-width": 3,
    "stroke-linejoin": "round",
  });
  row.ltft.forEach((v, i) =>
    draw("circle", { cx: x(i), cy: y(v), r: 2.6, fill: stroke }),
  );
  draw("line", {
    id: "cursor",
    y1: 15,
    y2: 190,
    stroke: "#476074",
    "stroke-dasharray": "4 4",
  });
  draw("circle", {
    id: "focus",
    r: 6,
    fill: stroke,
    stroke: "white",
    "stroke-width": 2,
  });
  text("key", sessionNames[selected]);
}
function metrics(label, value) {
  const dt = document.createElement("dt"),
    dd = document.createElement("dd");
  dt.textContent = label;
  dd.textContent = value;
  $("metrics").append(dt, dd);
}
function start(data) {
  function inspect() {
    const i = Number($("slider").value);
    const value = data.runs[selected].ltft[i];
    const stamp = time(i * data.intervalSeconds) + " · " + num(value) + "%";
    text("sample", stamp);
    $("slider").setAttribute("aria-valuetext", stamp);
    for (const k of ["x1", "x2"]) $("cursor").setAttribute(k, x(i));
    $("focus").setAttribute("cx", x(i));
    $("focus").setAttribute("cy", y(value));
  }
  function session(i) {
    selected = i;
    const row = data.runs[i];
    selectButtons("sessions", i);
    drawPlot(row);
    inspect();
    $("metrics").replaceChildren();
    const trend = row.trend;
    text("window", t("Nesta sessão", "Within this session"));
    if (trend.delta_pp) {
      text("delta", "+" + num(trend.delta_pp) + t(" p.p.", " pp"));
      metrics(
        t("Média das 6 primeiras", "First 6 mean"),
        num(trend.early_pct) + "%",
      );
      metrics(
        t("Média das 6 últimas", "Last 6 mean"),
        num(trend.late_pct) + "%",
      );
    } else {
      text("delta", t("Sem alerta", "No alert"));
      metrics(t("Amostras válidas", "Valid samples"), row.comparable);
      metrics(t("Alertas", "Findings"), row.rules.length);
    }
    text(
      "finding",
      [
        t(
          "Nenhuma regra disparou nesta sessão. Isso não atesta a condição de um veículo real.",
          "No rule fired in this session. This does not establish the health of a real vehicle.",
        ),
        t(
          "LTFT-TREND disparou pela elevação da média, mesmo sem um código de falha registrado.",
          "LTFT-TREND flagged the rise in the average, even without a recorded fault code.",
        ),
        t(
          "A API registrou a tendência e o código P0171 como duas evidências distintas. Nenhuma delas identifica a causa.",
          "The API recorded the trend and P0171 as separate findings. Neither identifies the root cause.",
        ),
      ][i],
    );
    updateLinks();
  }
  function compare(i) {
    chosen = i;
    const item = data.comparisons[checks[i][0]];
    selectButtons("conditions", i);
    $("decision").className = item.comparable ? "pass" : "refuse";
    text(
      "verdict",
      item.comparable
        ? t("Comparação aceita", "Comparison accepted")
        : t("Comparação recusada", "Comparison declined"),
    );
    const ltft = item.metrics?.ltft_pct;
    text(
      "reason",
      item.comparable
        ? t(
            "As médias de LTFT das sessões completas foram " +
              num(ltft.left, 3) +
              "% e " +
              num(ltft.right, 3) +
              "%. Ambas têm 40 leituras em marcha lenta com motor aquecido e ar-condicionado desligado.",
            "Full-session LTFT averages were " +
              num(ltft.left, 3) +
              "% and " +
              num(ltft.right, 3) +
              "%. Both sessions have 40 warm-idle samples with the A/C off.",
          )
        : [
            null,
            t(
              "Os mesmos 40 valores da sessão de tendência foram reenviados com o ar-condicionado marcado como ligado. A API recusou comparar uma sessão com ar ligado e outra com ar desligado.",
              "The same 40 drift readings were resubmitted with the A/C marked as on. The API declined to compare an A/C-on session to an A/C-off session.",
            ),
            t(
              "Com apenas cinco leituras na segunda sessão, a API não atingiu o mínimo de 12 amostras válidas por métrica.",
              "The second session contained only five readings. This fell short of the 12 valid samples required per metric.",
            ),
            t(
              "O regime informado na segunda sessão mudou. O serviço recusou a comparação mesmo com as mesmas 40 leituras.",
              "The second session was assigned a different operating regime. The service declined the comparison even with the same 40 readings.",
            ),
          ][i],
    );
    updateLinks();
  }
  renderButtons("sessions", sessionNames, t("Sessões", "Sessions"), session);
  renderButtons(
    "conditions",
    checks.map((x) => x[1]),
    t("Comparações gravadas", "Recorded comparisons"),
    compare,
  );
  $("slider").oninput = inspect;
  svg.onclick = (e) => {
    const bounds = svg.getBoundingClientRect();
    $("slider").value = Math.round(
      ((((e.clientX - bounds.left) * 640) / bounds.width - 48) * 39) / 570,
    );
    inspect();
  };
  session(selected);
  compare(chosen);
}
try {
  const res = await fetch("./sessions.json");
  if (!res.ok) throw Error();
  start(await res.json());
} catch {
  text(
    "intro",
    t(
      "Não foi possível carregar as sessões. Veja o arquivo JSON abaixo.",
      "Unable to load sessions. See the JSON file below.",
    ),
  );
}
