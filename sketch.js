let colors = ['#023e8a', '#0077b6', '#0096c7', '#00b4d8', '#48cae4', '#90e0ef', '#ade8f4', '#caf0f8'];

function setup() {
  createCanvas(windowWidth, windowHeight);
  background('#03045e');
}

function draw() {
  // 1. 計算顏色漸層
  let pct = constrain(mouseX / width, 0, 1);
  let colorIndex = pct * (colors.length - 1);
  let index1 = floor(colorIndex);
  let index2 = ceil(colorIndex);
  let lerpAmount = colorIndex - index1;

  let c1 = color(colors[index1]);
  let c2 = color(colors[index2]);
  let finalColor = lerpColor(c1, c2, lerpAmount);

  // 2. 設定邊框與填充
  stroke(255);          // 設定邊框顏色為白色 (也可以用 '#ffffff')
  strokeWeight(3);      // 設定邊框粗細為 3 像素
  fill(finalColor);     // 填充我們算好的漸層色
  
  // 3. 畫出圓形
  ellipse(mouseX, mouseY, 100, 100);
}