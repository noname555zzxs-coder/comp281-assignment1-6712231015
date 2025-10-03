const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");

// ตัวแปรสำหรับ animation
let clouds = [{x:50,y:80},{x:300,y:120},{x:600,y:60}]; // เมฆ
let riverOffset = 0; // ใช้เลื่อนลายเส้นน้ำ
let sunHue = 40; // สีพระอาทิตย์ (เปลี่ยนตามเวลา)

// ฟังก์ชันวาดภูเขา
function drawMountain(x1, y1, x2, y2, x3, y3, color) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

// ฟังก์ชันวาดต้นไม้
function drawTree(x, y) {
  // ลำต้น
  ctx.fillStyle = "#8B4513";
  ctx.fillRect(x - 7, y, 14, 50);
  // ใบไม้
  ctx.beginPath();
  ctx.arc(x, y, 25, 0, Math.PI * 2);
  ctx.arc(x - 20, y + 10, 20, 0, Math.PI * 2);
  ctx.arc(x + 20, y + 10, 20, 0, Math.PI * 2);
  ctx.fillStyle = "green";
  ctx.fill();
}

// ฟังก์ชันวาดบ้าน
function drawHouse() {
  ctx.fillStyle = "#FFD700"; // ผนัง
  ctx.fillRect(120, 330, 120, 70);

  // หลังคา
  ctx.beginPath();
  ctx.moveTo(120, 330);
  ctx.lineTo(180, 270);
  ctx.lineTo(240, 330);
  ctx.closePath();
  ctx.fillStyle = "#8B0000";
  ctx.fill();

  // ประตู
  ctx.fillStyle = "#654321";
  ctx.fillRect(165, 360, 30, 40);
}

// ฟังก์ชันวาดเมฆ
function drawCloud(x, y) {
  ctx.beginPath();
  ctx.arc(x, y, 20, 0, Math.PI * 2);
  ctx.arc(x+25, y+10, 25, 0, Math.PI * 2);
  ctx.arc(x+55, y, 20, 0, Math.PI * 2);
  ctx.fillStyle = "white";
  ctx.fill();
}

// ฟังก์ชันวาดแม่น้ำ
function drawRiver() {
  ctx.beginPath();
  ctx.moveTo(0, 420);
  ctx.bezierCurveTo(200, 400, 400, 600, 900, 500);
  ctx.lineTo(900, 600);
  ctx.lineTo(0, 600);
  ctx.closePath();
  ctx.fillStyle = "#1E90FF";
  ctx.fill();

  // เส้นน้ำไหล (ใช้ offset)
  ctx.strokeStyle = "rgba(255,255,255,0.5)";
  ctx.lineWidth = 2;
  ctx.setLineDash([20, 15]);
  ctx.lineDashOffset = -riverOffset;
  ctx.beginPath();
  ctx.moveTo(0, 480);
  ctx.bezierCurveTo(200, 470, 400, 570, 900, 530);
  ctx.stroke();
  ctx.setLineDash([]);
}

// ฟังก์ชันวาดทั้งหมด
function drawScene() {
  // วาดท้องฟ้า (ไล่สี)
  let skyGradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
  skyGradient.addColorStop(0, "#87CEEB");
  skyGradient.addColorStop(1, "#ffffff");
  ctx.fillStyle = skyGradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // วาดพระอาทิตย์ (เปลี่ยนสี)
  ctx.beginPath();
  ctx.arc(120, 100, 60, 0, Math.PI * 2);
  ctx.fillStyle = `hsl(${sunHue},100%,50%)`;
  ctx.fill();
  ctx.strokeStyle = "orange";
  ctx.lineWidth = 4;
  ctx.stroke();

  // วาดเมฆ
  clouds.forEach(c=>{
    drawCloud(c.x, c.y);
  });

  // วาดภูเขา
  drawMountain(50, 400, 250, 150, 450, 400, "#556B2F");
  drawMountain(300, 400, 550, 120, 800, 400, "#6B8E23");

  // วาดท้องนา
  ctx.fillStyle = "#7CFC00";
  ctx.fillRect(0, 400, canvas.width, 150);

  // วาดต้นไม้
  drawTree(700, 370);
  drawTree(760, 380);
  drawTree(820, 360);

  // วาดบ้าน
  drawHouse();

  // วาดแม่น้ำ
  drawRiver();
}

// ฟังก์ชันอัปเดต animation
function update() {
  // เมฆลอย
  clouds.forEach(c => {
    c.x += 0.3;
    if(c.x > canvas.width+60) c.x = -60; // วนกลับ
  });

  // น้ำไหล
  riverOffset += 1;

  // สีพระอาทิตย์เปลี่ยน (วนไปกลับ)
  sunHue += 0.2;
  if(sunHue > 60) sunHue = 40;
}

// loop
function loop() {
  update();
  drawScene();
  requestAnimationFrame(loop);
}

loop(); // เริ่ม animation
