let namaDepan, namaBelakang, namaLengkap;

document.getElementById("tombol-submit").onclick = function () {
  namaDepan = document.getElementById("nama-depan").value;
  namaBelakang = document.getElementById("nama-belakang").value;
  namaLengkap = namaDepan + " " + namaBelakang;
  console.log(namaLengkap);

  document.getElementById("nama-lengkap").textContent = namaLengkap;
};
