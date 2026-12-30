
// Buka undangan
function bukaUndangan() {
    document.getElementById("cover").style.opacity = "0";

    setTimeout(() => {
        document.getElementById("cover").style.display = "none";
        document.getElementById("main-content").style.display = "block";

        document.getElementById("musik").play().catch(() => {});
    }, 800);
}

// Countdown acara
const tanggalAcara = new Date("2027-01-11T09:00:00+08:00").getTime();

function updateCountdown() {
    const sekarang = new Date().getTime();
    const selisih = tanggalAcara - sekarang;

    if (selisih <= 0) {
        document.querySelector(".timer").innerHTML =
            "<h3>Hari Bahagia Telah Tiba ❤️</h3>";
        return;
    }

    const hari = Math.floor(selisih / (1000 * 60 * 60 * 24));
    const jam = Math.floor(
        (selisih % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );
    const menit = Math.floor(
        (selisih % (1000 * 60 * 60)) /
        (1000 * 60)
    );
    const detik = Math.floor(
        (selisih % (1000 * 60)) / 1000
    );

    document.getElementById("days").innerText = hari;
    document.getElementById("hours").innerText = jam;
    document.getElementById("minutes").innerText = menit;
    document.getElementById("seconds").innerText = detik;
}

updateCountdown();
setInterval(updateCountdown, 1000);


// Musik
function toggleMusic() {
    const musik = document.getElementById("musik");

    if (musik.paused) {
        musik.play();
    } else {
        musik.pause();
    }
}


// RSVP WhatsApp
function kirimRSVP() {
    const nama = document.getElementById("nama").value.trim();
    const kehadiran = document.getElementById("kehadiran").value;

    if (nama === "") {
        alert("Silakan masukkan nama Anda!");
        return;
    }

    const nomorWA = "082346773324";

    const pesan =
        `Halo, saya ${nama}. Konfirmasi kehadiran: ${kehadiran}. Terima kasih.`;

    const url = `https://wa.me/${nomorWA}?text=${encodeURIComponent(pesan)}`;

    window.open(url, "_blank");
}

// Ganti dengan URL Web App Google Apps Script milikmu
const urlRSVP = "https://script.google.com/macros/s/AKfycbzCO9ywcDH7ibHK38LYmdNBHX5MgjMzkvVpcqMXkhKltUR8yhowzA47RSihybBSuP3CVw/exec";

// Kirim konfirmasi ke Google Sheets
function kirimRSVP() {
    const nama = document.getElementById("nama").value.trim();
    const kehadiran = document.getElementById("kehadiran").value;

    if (nama === "") {
        alert("Silakan masukkan nama Anda!");
        return;
    }

    const data = new URLSearchParams();
    data.append("nama", nama);
    data.append("kehadiran", kehadiran);

    fetch(urlRSVP, {
        method: "POST",
        mode: "no-cors",
        body: data
    })
    .then(() => {
        alert("Terima kasih! Konfirmasi Anda telah dikirim.");
        document.getElementById("nama").value = "";

        setTimeout(muatRSVP, 2000);
    })
    .catch(() => {
        alert("Terjadi kesalahan. Silakan coba kembali.");
    });
}


// Tampilkan semua konfirmasi kehadiran
function muatRSVP() {
    const daftar = document.getElementById("daftar-rsvp");

    const callbackName = "tampilkanRSVP";

    window[callbackName] = function(data) {
        daftar.innerHTML = "";

        if (data.length === 0) {
            daftar.textContent = "Belum ada konfirmasi kehadiran.";
            return;
        }

        data.reverse().forEach(item => {
            const balon = document.createElement("div");
            balon.className = "balon-rsvp";

            const nama = document.createElement("strong");
            nama.textContent = item.nama;

            const status = document.createElement("p");
            status.textContent =
                item.kehadiran.toLowerCase().includes("tidak")
                ? "🙏 Maaf, tidak bisa hadir"
                : "❤️ Insyaallah hadir";

            balon.appendChild(nama);
            balon.appendChild(status);
            daftar.appendChild(balon);
        });
    };

    const script = document.createElement("script");
    script.src = urlRSVP +
        "?callback=" + callbackName +
        "&waktu=" + Date.now();

    script.onerror = function() {
        daftar.textContent =
            "Belum dapat memuat data konfirmasi.";
    };

    document.body.appendChild(script);
    script.onload = function() {
        script.remove();
    };
}

// Muat daftar ketika halaman dibuka
muatRSVP();

// Perbarui daftar secara berkala setiap 10 detik
setInterval(muatRSVP, 10000);
