"use strict";

const byId = id => document.getElementById(id);
const attributes = ["vigor", "destreza", "agilidad", "ingenio", "presencia", "voluntad"];
const labels = ["Vigor", "Destreza", "Agilidad", "Ingenio", "Presencia", "Voluntad"];
const ranks = {
  secuaz: { name: "Secuaz", points: 5, max: 2, wounds: 3, pa: 4, uses: 2, traits: 9 },
  teniente: { name: "Teniente", points: 7, max: 3, wounds: 4, pa: 6, uses: 3, traits: 12 },
  jefe: { name: "Jefe", points: 10, max: 4, wounds: 5, pa: 8, uses: 4, traits: 18 },
  lider: { name: "Líder", points: 15, max: 5, wounds: 5, pa: 10, uses: 5, traits: 22 }
};
const templates = {
  descompuesto: { name: "Infeccioso descompuesto", stats: [4, 3, 3, 5, 3, 1, 2, 2, 5], abilities: "Virulento: sus ataques cuerpo a cuerpo con más de 3 aciertos exigen Voluntad (2); si falla, se roba carta de infección.\nMorder: cuerpo a cuerpo.\nAbalanzarse: si recorre más de 4 casillas, ataque contra Vigor o Destreza; si gana, causa 1 HL y agarra." },
  sirena: { name: "Sirena", stats: [6, 3, 4, 4, 4, 1, 2, 2, 5], abilities: "Quebrar Voluntad: los objetivos con Voluntad 2 o menos tienen desventaja al ser atacados.\nCanto de sirena: imita brevemente una voz humana; se descubre con Presencia enfrentada.\nOnda sónica: alcance efectivo 6; no causa heridas graves.\nAlarma: una vez por combate; tirada de Presencia. Con 1–2 aciertos acude 1 larvado, con 3–4 acuden 2 y con 5–6 acuden 3." },
  golem: { name: "Golem", stats: [6, 3, 3, 10, 5, 2, 1, 4, 4], abilities: "Golpes demoledores: los objetivos golpeados quedan ralentizados hasta el final de su siguiente ronda.\nMetabolismo regenerativo: al final de su turno, Defensa; con más de 2 aciertos sana 1 HL.\nMazazo: cuerpo a cuerpo.\nTemblor: objetivos a una casilla tiran Agilidad (3) o quedan tumbados." },
  cazador: { name: "Cazador", stats: [6, 4, 6, 7, 4, 2, 3, 4, 6], abilities: "Temor: un objetivo golpeado tiene desventaja en su siguiente tirada de Agilidad para esquivar al cazador.\nTrepador: no reduce velocidad al escalar o nadar; salta hasta 10 metros.\nRasgar: una HG causa hemorragia.\nLanzar ácido: alcance 4–6, no causa HG y el objetivo pierde 1 PA." },
  lapa: { name: "Lapa", stats: [6, 0, 0, 2, 1, 2, 1, 0, 0], abilities: "Sin extremidades: solo sufre heridas leves y no puede moverse.\nInhibir: ataque a distancia de alcance 10 contra Voluntad; si falla, el objetivo pierde 4 PA en su siguiente turno y sufre 1 HL." },
  neonato: { name: "Infeccioso neonato", stats: [5, 3, 1, 4, 4, 1, 3, 1, 6], abilities: "Virulento: sus ataques cuerpo a cuerpo con más de 3 aciertos exigen Voluntad (2); si falla, se roba carta de infección.\nAnsia: en el primer ataque contra un enemigo puede convertir dados según las casillas no recorridas.\nMorder: puede cambiar un fallo por un neutro una vez por ataque." }
};
const larvaFields = ["attack", "defense", "senses", "wounds", "ud", "infection", "pa-a", "pa-d", "pa-m"];
const taras = [
  "Abnegado", "Asmático", "Autoinmune", "Débil", "Déficit de atención",
  "Despistado", "Hipocondríaco", "Impulsivo", "Lisiado", "Mala vista",
  "Malos pulmones", "Miedica", "Orgulloso", "Parasitado", "Pesadillas",
  "Quejica", "Recuerdos dolorosos", "Reflejos lentos", "Refractario", "Torpe"
];
const form = byId("creator");
const sheet = byId("sheet");
let previousMode = "";

function option(value, text) {
  const element = document.createElement("option");
  element.value = value;
  element.textContent = text;
  return element;
}

Object.entries(templates).forEach(([key, value]) => byId("template").append(option(key, value.name)));

function isLarva() {
  const kind = byId("kind").value;
  return (kind === "boss" && byId("boss-type").value === "larva") ||
    (kind === "npc" && byId("npc-type").value === "larva");
}

function loadTemplate() {
  const template = templates[byId("template").value];
  larvaFields.forEach((field, index) => { byId(`larva-${field}`).value = template.stats[index]; });
  byId("larva-abilities").value = template.abilities;
}

function numbers(ids) {
  return ids.map(id => {
    const field = byId(id);
    return field.value.trim() === "" ? NaN : Number(field.value);
  });
}

function validNumbers(values, minimum, maximum) {
  return values.every(value => Number.isInteger(value) && value >= minimum && value <= maximum);
}

function lines(id) {
  return byId(id).value.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
}

function currentRank() {
  return ranks[byId("rank").value];
}

function updateMode() {
  const kind = byId("kind").value;
  const larva = isLarva();
  const mode = `${kind}-${larva}`;
  if (mode !== previousMode) {
    const keys = kind === "boss" ? ["jefe", "lider"] : ["secuaz", "teniente", "jefe", "lider"];
    const current = byId("rank").value;
    byId("rank").replaceChildren(...keys.map(key => option(key, ranks[key].name)));
    if (keys.includes(current)) byId("rank").value = current;
    previousMode = mode;
  }
  byId("boss-type-field").hidden = kind !== "boss";
  byId("npc-type-field").hidden = kind !== "npc";
  byId("rank-field").hidden = kind === "player" || larva;
  byId("template-field").hidden = !larva;
  byId("human-fields").hidden = larva;
  byId("larva-fields").hidden = !larva;
  byId("player-fields").hidden = kind !== "player";
  byId("npc-traits-field").hidden = kind === "player" || larva;
  byId("tara-field").hidden = !byId("tara-enabled").checked;
  byId("tara-action").hidden = !byId("tara-enabled").checked;
  const rank = currentRank();
  const max = kind === "player" ? 3 : rank.max;
  attributes.forEach(id => { byId(id).max = max; });
  byId("attribute-help").textContent = kind === "player"
    ? "Reparte exactamente 7 puntos iniciales, con un máximo de 3 por atributo."
    : `Reparte exactamente ${rank.points} puntos, con un máximo de ${rank.max} por atributo.`;
  byId("notes-help").textContent = kind === "player"
    ? "Anota el equipo y su coste. Las compras y los efectos de rasgos y taras deben revisarse manualmente."
    : larva ? "Añade cambios u observaciones para este larvado."
      : `El rango dispone de ${rank.traits} puntos para rasgos y virtudes. Anótalos y comprueba su coste manualmente.`;
  updateTotals();
}

function updateTotals() {
  const base = numbers(attributes);
  const total = base.every(Number.isFinite) ? base.reduce((a, b) => a + b, 0) : "—";
  byId("attribute-total").textContent = `Puntos repartidos: ${total}.`;
  const upgrades = numbers(attributes.map(id => `up-${id}`));
  const pa = numbers(["pa-up"])[0];
  const money = numbers(["money-xp"])[0];
  const xp = 16 + base[4] + (byId("tara-enabled").checked ? 9 : 0);
  const spent = upgrades.reduce((a, b) => a + b, 0) * 5 + pa * 5 + money +
    lines("grade-1").length * 3 + lines("grade-2").length * 6 + lines("grade-3").length * 9;
  byId("xp-total").textContent = Number.isFinite(xp) && Number.isFinite(spent)
    ? `XP inicial: ${xp} · Gastada: ${spent} · Restante: ${xp - spent}.`
    : "Introduce valores numéricos válidos para calcular la experiencia.";
}

function clearResult() {
  sheet.replaceChildren();
  const paragraph = document.createElement("p");
  paragraph.textContent = "Completa los datos y pulsa «Generar ficha».";
  sheet.append(paragraph);
  byId("print").hidden = true;
  byId("errors").hidden = true;
}

function addText(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  sheet.append(element);
}

function addList(items) {
  const list = document.createElement("ul");
  items.forEach(item => {
    const entry = document.createElement("li");
    entry.textContent = item;
    list.append(entry);
  });
  sheet.append(list);
}

function validate() {
  const errors = [];
  const kind = byId("kind").value;
  const name = byId("name").value.trim();
  if (!name) errors.push("Escribe un nombre para la ficha.");
  if (isLarva()) {
    if (!validNumbers(numbers(larvaFields.map(field => `larva-${field}`)), 0, 99)) errors.push("Los valores del larvado deben ser números enteros entre 0 y 99.");
    return errors;
  }
  const rank = currentRank();
  const base = numbers(attributes);
  const max = kind === "player" ? 3 : rank.max;
  const expected = kind === "player" ? 7 : rank.points;
  if (!validNumbers(base, 0, max)) errors.push(`Los atributos iniciales deben ser enteros entre 0 y ${max}.`);
  else if (base.reduce((a, b) => a + b, 0) !== expected) errors.push(`Reparte exactamente ${expected} puntos de atributos.`);
  if (kind === "player") {
    const upgrades = numbers(attributes.map(id => `up-${id}`));
    const [pa, money] = numbers(["pa-up", "money-xp"]);
    if (!validNumbers(upgrades, 0, 5) || !validNumbers([pa], 0, 4) || !validNumbers([money], 0, 30)) {
      errors.push("Las mejoras, los PA y la XP invertida en dinero deben ser enteros dentro de los límites indicados.");
    } else {
      if (base.some((value, index) => value + upgrades[index] > 5)) errors.push("Ningún atributo final puede superar 5.");
      const counts = [1, 2, 3].map(grade => lines(`grade-${grade}`).length);
      if (counts.some((count, index) => count > [4, 3, 2][index])) errors.push("Máximo de rasgos y virtudes: 4 de grado 1, 3 de grado 2 y 2 de grado 3.");
      const available = 16 + base[4] + (byId("tara-enabled").checked ? 9 : 0);
      const spent = upgrades.reduce((a, b) => a + b, 0) * 5 + pa * 5 + money + counts[0] * 3 + counts[1] * 6 + counts[2] * 9;
      if (spent > available) errors.push(`No hay XP suficiente: has gastado ${spent} de ${available}.`);
    }
    if (byId("tara-enabled").checked) {
      const tara = byId("tara").value.trim();
      if (!tara) errors.push("Anota la tara obtenida aleatoriamente antes de sumar sus 9 XP.");
      const index = taras.findIndex(name => name.toLocaleLowerCase("es") === tara.toLocaleLowerCase("es"));
      if (index !== -1 && validNumbers(base, 0, 3) && validNumbers(upgrades, 0, 5)) {
        const final = base.map((value, i) => value + upgrades[i]);
        if (mustRerollTara(index + 1, final)) errors.push("La tara indicada exige repetir la tirada con los valores actuales de energía.");
      }
      if (index === 17 && pa > 0) errors.push("La tara Reflejos lentos impide tener más de 6 PA.");
    }
  }
  return errors;
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const errors = validate();
  if (errors.length) {
    byId("errors").textContent = errors.join(" ");
    byId("errors").hidden = false;
    return;
  }
  byId("errors").hidden = true;
  sheet.replaceChildren();
  addText("h3", byId("name").value.trim());
  if (byId("description").value.trim()) addText("p", byId("description").value.trim());
  if (isLarva()) {
    const values = numbers(larvaFields.map(field => `larva-${field}`));
    addText("p", `${byId("kind").value === "boss" ? "Boss" : "PNJ"} larvado · Plantilla: ${templates[byId("template").value].name}. Valores editables por el máster.`);
    addList([`Ataque ${values[0]} · Defensa ${values[1]} · Sentidos ${values[2]}`, `Heridas ${values[3]} · UD ${values[4]} · Infección ${values[5]}`, `PA A ${values[6]} · D ${values[7]} · M ${values[8]}`]);
    addText("h3", "Habilidades y ataques");
    addText("p", byId("larva-abilities").value.trim() || "Sin anotaciones.");
  } else {
    const player = byId("kind").value === "player";
    const rank = currentRank();
    const base = numbers(attributes);
    const upgrades = player ? numbers(attributes.map(id => `up-${id}`)) : [0, 0, 0, 0, 0, 0];
    const final = base.map((value, index) => value + upgrades[index]);
    const physical = Math.min(10, 3 + final[0] + final[1] + final[2]);
    const mental = Math.min(10, 3 + final[3] + final[4] + final[5]);
    addText("p", player ? "Personaje jugador" : `${byId("kind").value === "boss" ? "Boss humano" : "PNJ humano"} · ${rank.name}`);
    addText("h3", "Atributos");
    addList(final.map((value, index) => `${labels[index]}: ${value}`));
    addText("h3", "Valores derivados");
    addList([`Energía física: ${physical} · Energía mental: ${mental}`, `Heridas: ${(player ? 6 : rank.wounds) + final[0]} · UD: ${3 + Math.ceil(final[5] / 2)}`, `PA: ${player ? 6 + Number(byId("pa-up").value) : rank.pa}`, ...(player ? [] : [`Usos de energía: ${rank.uses} dentro y ${rank.uses} fuera del turno`, `Rasgos y virtudes: ${rank.traits} puntos; comprobar manualmente.`])]);
    if (player) {
      addText("h3", "Experiencia y dinero");
      addText("p", `${byId("xp-total").textContent} Dinero inicial: ${25 + 4 * Number(byId("money-xp").value)} $ antes de compras.`);
      if (byId("tara-enabled").checked) addText("p", `Tara indicada: ${byId("tara").value.trim()} (comprueba sus efectos y condiciones).`);
      [1, 2, 3].forEach(grade => {
        const selected = lines(`grade-${grade}`);
        if (selected.length) { addText("h3", `Rasgos y virtudes · grado ${grade}`); addList(selected); }
      });
    } else if (byId("npc-traits").value.trim()) {
      addText("h3", "Rasgos y virtudes");
      addText("p", byId("npc-traits").value.trim());
    }
  }
  if (byId("notes").value.trim()) { addText("h3", "Equipo y notas"); addText("p", byId("notes").value.trim()); }
  addText("p", "Ficha base: revisa efectos, equipo, costes y condiciones especiales en el manual.");
  byId("print").hidden = false;
});

form.addEventListener("input", event => {
  if (event.target.id === "tara") byId("tara-roll-result").textContent = "";
  updateMode();
  clearResult();
});
form.addEventListener("change", event => {
  if (event.target.id === "template") loadTemplate();
  updateMode();
  clearResult();
});
form.addEventListener("reset", () => {
  setTimeout(() => { previousMode = ""; byId("tara-roll-result").textContent = ""; loadTemplate(); updateMode(); clearResult(); }, 0);
});
byId("print").addEventListener("click", () => window.print());

function randomAvailable() {
  return Boolean(window.crypto && typeof window.crypto.getRandomValues === "function");
}

function rollDie(sides) {
  const limit = Math.floor(4294967296 / sides) * sides;
  const value = new Uint32Array(1);
  do {
    window.crypto.getRandomValues(value);
  } while (value[0] >= limit);
  return value[0] % sides + 1;
}

function mustRerollTara(number, values) {
  const physical = Math.min(10, 3 + values[0] + values[1] + values[2]);
  const mental = Math.min(10, 3 + values[3] + values[4] + values[5]);
  return (number === 5 && mental === 3) ||
    (number === 11 && physical === 3) ||
    ((number === 8 || number === 15) && Math.min(physical, mental) === 3);
}

byId("dice-form").addEventListener("submit", event => {
  event.preventDefault();
  const count = numbers(["dice-count"])[0];
  const sides = numbers(["dice-sides"])[0];
  const result = byId("dice-result");
  if (!Number.isInteger(count) || count < 1 || count > 20 || ![6, 12, 20].includes(sides)) {
    result.textContent = "Selecciona un dado válido y una cantidad entera entre 1 y 20.";
    return;
  }
  if (!randomAvailable()) {
    result.textContent = "No se puede tirar: este navegador no ofrece un generador aleatorio compatible.";
    return;
  }
  const rolls = Array.from({ length: count }, () => rollDie(sides));
  const total = rolls.reduce((sum, value) => sum + value, 0);
  let summary = `${count}d${sides}: ${rolls.join(", ")}. Suma: ${total}.`;
  if (sides === 6) {
    const successes = rolls.filter(value => value >= 5).length;
    const failures = rolls.filter(value => value <= 2).length;
    const neutral = count - successes - failures;
    summary += ` Dados normales: ${successes} aciertos, ${failures} fallos y ${neutral} neutros; resultado: ${successes - failures}. No incluye dados de esperanza ni de caos.`;
  }
  result.textContent = summary;
});

byId("roll-tara").addEventListener("click", () => {
  const result = byId("tara-roll-result");
  const base = numbers(attributes);
  const upgrades = numbers(attributes.map(id => `up-${id}`));
  if (!validNumbers(base, 0, 3) || base.reduce((sum, value) => sum + value, 0) !== 7 ||
      !validNumbers(upgrades, 0, 5) || base.some((value, index) => value + upgrades[index] > 5)) {
    result.textContent = "Antes de tirar, reparte los 7 puntos y comprueba los límites de atributos y mejoras.";
    return;
  }
  if (!randomAvailable()) {
    result.textContent = "No se puede tirar: este navegador no ofrece un generador aleatorio compatible.";
    return;
  }
  const values = base.map((value, index) => value + upgrades[index]);
  const rolls = [];
  let number;
  do {
    number = rollDie(20);
    rolls.push(number);
  } while (mustRerollTara(number, values));
  byId("tara").value = taras[number - 1];
  byId("tara").dispatchEvent(new Event("input", { bubbles: true }));
  result.textContent = `1d20: ${rolls.join(", ")}. Tara: ${taras[number - 1]}.` +
    (rolls.length > 1 ? " Se repitió la tirada según las condiciones del manual." : "") +
    (number === 18 ? " Esta tara limita los PA a 6." : "");
});

loadTemplate();
updateMode();
