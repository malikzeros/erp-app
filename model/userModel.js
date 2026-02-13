/**
 * Fungsi untuk mengambil daftar user dari internet
 */
export const fetchUsersFromAPI = async () => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    // Validasi apakah respon berhasil (status 200-299)
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Gagal mengambil data:", error);
    return []; // Kembalikan array kosong jika error agar aplikasi tidak crash
  }
};
