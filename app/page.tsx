export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-4xl font-bold mb-6">
        Start building your own website
      </h1>

      <a
        href="/builder"
        className="px-6 py-3 bg-black text-white rounded-lg text-lg hover:bg-gray-800"
      >
        Start Building
      </a>
    </main>
  );
}
