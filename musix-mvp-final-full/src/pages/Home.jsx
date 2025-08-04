export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center text-center p-10">
      <img src="/src/assets/singer.png" alt="Singer" className="max-w-xs mb-8 rounded-lg" />
      <h1 className="text-5xl font-extrabold mb-4">
        Play Music <span className="text-red-500">Freely</span>
      </h1>
      <p className="mb-6 max-w-xl">
        Platform streaming musik bebas royalti untuk pelaku usaha. Didirikan oleh <strong>Roy Nando</strong>.
      </p>
      <a
        href="/playlist"
        className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-semibold"
      >
        Coba Sekarang
      </a>
    </section>
  );
}
