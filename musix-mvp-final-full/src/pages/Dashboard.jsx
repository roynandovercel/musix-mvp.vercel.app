export default function Dashboard() {
  return (
    <div className="p-10">
      <h2 className="text-3xl font-bold mb-4">Dashboard</h2>
      <p>Selamat datang di MusiX.</p>
      <a
        href="/sertifikat.pdf"
        className="text-red-400 underline"
        target="_blank"
        rel="noopener noreferrer"
      >
        Unduh Sertifikat Lisensi
      </a>
    </div>
  );
}
