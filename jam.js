function updateJam() {
    const n = new Date();

    let j = n.getHours() % 12 || 12;
    let m = n.getMinutes();
    let d = n.getSeconds();
    let f = n.getHours() >= 12 ? "PM" : "AM";

    j = j < 10 ? "0" + j : j;
    m = m < 10 ? "0" + m : m;
    d = d < 10 ? "0" + d : d;

    document.getElementById("jam").innerHTML =
        j + ":" + m + ":" + d + " " + f;

    let hari = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
    let bulan = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Ags","Sep","Okt","Nov","Des"];
    let pasaran = ["Wage","Kliwon","Legi","Pahing","Pon"];

    let base = new Date(1970,0,1);
    let selisih = Math.floor((n - base) / 86400000);

    document.getElementById("tanggal").innerHTML =
        hari[n.getDay()] + " " +
        pasaran[selisih % 5] + ", " +
        n.getDate() + " " +
        bulan[n.getMonth()] + " " +
        n.getFullYear();
}

setInterval(updateJam, 1000);
updateJam();