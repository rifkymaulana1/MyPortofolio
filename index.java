// Fungsi untuk membuka popup modal sertifikat
function bukaModal(namaGambar, judulSertifikat) {
    const modal = document.getElementById("modalSertifikat");
    const modalImg = document.getElementById("modalImg");
    const modalTitle = document.getElementById("modalTitle");

    modal.style.display = "flex";
    modalTitle.innerText = judulSertifikat;
    
    // Catatan: masukkan file gambar asli Anda ke folder yang sama, 
    // lalu ganti parameter di HTML dengan nama file gambar Anda.
    modalImg.src = namaGambar; 
}

// Fungsi untuk menutup popup modal
function tutupModal() {
    const modal = document.getElementById("modalSertifikat");
    modal.style.display = "none";
}

// Menutup modal otomatis jika pengguna mengklik area luar gambar
window.onclick = function(event) {
    const modal = document.getElementById("modalSertifikat");
    if (event.target == modal) {
        modal.style.display = "none";
    }
}