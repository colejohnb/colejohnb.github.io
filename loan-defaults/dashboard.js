"use strict";

const ages = ["<25", "25-34", "35-44", "45-54", "55-64", "65-74", ">74"];
const amountBands = ["Q1", "Q2", "Q3", "Q4"];
const number = new Intl.NumberFormat("en-US");
const percent = new Intl.NumberFormat("en-US", {
  style: "percent", minimumFractionDigits: 2, maximumFractionDigits: 2
});
const regionSelector = document.getElementById("region");
const ruleSelector = document.getElementById("rule");
const segmentBody = document.getElementById("segments");

function setOptions(select, labels) {
  for (const label of labels) {
    const option = document.createElement("option");
    option.value = label;
    option.textContent = label;
    select.append(option);
  }
}

function renderSegments() {
  const selected = regionSelector.value;
  const matches = loanDefaults.groups.filter(([region]) => region === selected);
  const groups = new Map(matches.map(([, age, band, count, defaults]) =>
    [`${age}/${band}`, {count, defaults}]
  ));
  const rows = ages.map(age => {
    const row = document.createElement("tr");
    const heading = document.createElement("th");
    heading.scope = "row";
    heading.textContent = age.replace("-", "–");
    row.append(heading);
    for (const band of amountBands) {
      const cell = document.createElement("td");
      const group = groups.get(`${age}/${band}`);
      if (group) {
        const rate = group.defaults / group.count;
        const value = document.createElement("strong");
        const counts = document.createElement("span");
        cell.dataset.visible = "true";
        cell.style.setProperty("--rate", rate * 100);
        value.textContent = percent.format(rate);
        counts.textContent = `${number.format(group.defaults)} / ${number.format(group.count)}`;
        cell.append(value, counts);
      } else {
        cell.textContent = "—";
        cell.setAttribute("aria-label", "Fewer than 100 records or no records");
      }
      row.append(cell);
    }
    return row;
  });
  segmentBody.replaceChildren(...rows);
  document.getElementById("region-status").textContent = matches.length
    ? `${matches.length} groups shown for ${selected}.`
    : `No groups have at least 100 records in ${selected}.`;
}

function renderRules() {
  const [, count, defaults] = loanDefaults.rules[ruleSelector.selectedIndex];
  document.getElementById("count").textContent = number.format(count);
  document.getElementById("defaults").textContent = number.format(defaults);
  document.getElementById("rate").textContent = percent.format(defaults / count);
}

setOptions(regionSelector, loanDefaults.regions);
setOptions(ruleSelector, loanDefaults.rules.map(([label]) => label));
regionSelector.addEventListener("change", renderSegments);
ruleSelector.addEventListener("change", renderRules);
renderSegments();
renderRules();
