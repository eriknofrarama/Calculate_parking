// function untuk menghitung biaya parkir Motorcyle
function calculateMotorcyle(hours) {
  if (hours <= 0) return 0; // Kalau Input Jam tidak valid
  let biaya = 2000; // jam pertama
  if (hours > 1) {
    biaya += (hours - 1) * 1000; // jam berikutnya
  }
  return biaya;
}

// fungsi untuk menghitung parkir mobil
function calculateCar(hours) {
  if (hours <= 0) return 0;
  let biaya = 5000; // jam pertama
  if (hours > 1) {
    biaya += (hours - 1) * 2000; // jam berikutnya
  }
  return biaya;
}

// Perhitungan dari soal
const motorJam = [1, 2, 3, 4]; // 3 Motor
const mobilJam = [1, 2]; // 2 Mobil

// Hitung Total Motor
let totalMotor = motorJam.reduce(
  (acc, jam) => acc + calculateMotorcyle(jam),
  0
);

// Hitung Total Mobil
let totalMobil = mobilJam.reduce((acc, jam) => acc + calculateCar(jam), 0);

// hitung total Pendapatan
let totalPendapatan = totalMotor + totalMobil;

console.log("Total Motor", totalMotor);
console.log("Total Mobil", totalMobil);
console.log("Total Pendatan", totalPendapatan);
