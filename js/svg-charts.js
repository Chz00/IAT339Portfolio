// Part 1: charts drawn by hand with SVG shapes

const SVG_NS = "http://www.w3.org/2000/svg";

// Bar chart: Pokemon card sales by year
const salesData = [
    { year: 2015, value: 1500 },
    { year: 2016, value: 2100 },
    { year: 2017, value: 2300 },
    { year: 2018, value: 2500 },
    { year: 2019, value: 2900 },
    { year: 2020, value: 3800 },
    { year: 2021, value: 9200 },
    { year: 2022, value: 9700 },
    { year: 2023, value: 8900 },
    { year: 2024, value: 10500 }
];

const svg = document.getElementById("chart");

const barWidth = 60;
const maxHeight = 300;
const spacing = 80;
const maxValue = Math.max(...salesData.map(d => d.value));

for (let i = 0; i < salesData.length; i++) {
    const data = salesData[i];

    const barHeight = (data.value / maxValue) * maxHeight;
    const x = 50 + (i * spacing);
    const y = 350 - barHeight;

    const rect = document.createElementNS(SVG_NS, "rect");
    rect.setAttribute("x", x);
    rect.setAttribute("y", y);
    rect.setAttribute("width", barWidth);
    rect.setAttribute("height", barHeight);
    rect.setAttribute("fill", "#B3263A");

    svg.appendChild(rect);

    const yearText = document.createElementNS(SVG_NS, "text");
    yearText.setAttribute("x", x + barWidth / 2);
    yearText.setAttribute("y", 380);
    yearText.setAttribute("text-anchor", "middle");
    yearText.setAttribute("fill", "#9A98A0");
    yearText.textContent = data.year;
    svg.appendChild(yearText);

    const valueText = document.createElementNS(SVG_NS, "text");
    valueText.setAttribute("x", x + barWidth / 2);
    valueText.setAttribute("y", y - 10);
    valueText.setAttribute("text-anchor", "middle");
    valueText.setAttribute("fill", "#E6E4E1");
    valueText.setAttribute("font-size", "12");
    valueText.textContent = data.value + "M";
    svg.appendChild(valueText);
}

// Axis lines: drawn after the bars so they sit on top of the bars' bottom edges
const baseline = 350;
const axisLeft = 40;
const axisRight = 50 + (salesData.length - 1) * spacing + barWidth + 10;

function addAxisLine(x1, y1, x2, y2) {
    const line = document.createElementNS(SVG_NS, "line");
    line.setAttribute("x1", x1);
    line.setAttribute("y1", y1);
    line.setAttribute("x2", x2);
    line.setAttribute("y2", y2);
    line.setAttribute("stroke", "#9A98A0");
    line.setAttribute("stroke-width", 2);
    svg.appendChild(line);
}

addAxisLine(axisLeft, baseline, axisRight, baseline); // x-axis (bottom)

// Tree: built only from rectangles and circles
const treeSvg = document.getElementById("tree");

function addShape(type, attributes) {
    const shape = document.createElementNS(SVG_NS, type);
    for (const name in attributes) {
        shape.setAttribute(name, attributes[name]);
    }
    treeSvg.appendChild(shape);
}

addShape("rect",   { x: 425, y: 200, width: 50, height: 150, fill: "#8B4513" }); // trunk
addShape("circle", { cx: 450, cy: 150, r: 80, fill: "#228B22" });                // main leaves
addShape("circle", { cx: 380, cy: 170, r: 50, fill: "#2E8B57" });                // left
addShape("circle", { cx: 520, cy: 170, r: 50, fill: "#2E8B57" });                // right
addShape("circle", { cx: 450, cy: 90,  r: 40, fill: "#2E8B57" });                // top
addShape("rect",   { x: 0, y: 350, width: 900, height: 50, fill: "#8B7355" });   // ground

for (let i = 0; i < 15; i++) {                                                     // grass
    addShape("circle", { cx: 100 + (i * 50), cy: 345, r: 8, fill: "#90EE90" });
}
