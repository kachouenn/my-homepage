export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-8">
      <h1 className="text-5xl font-bold text-blue-600">こんにちは！</h1>
      <p className="mt-6 text-lg text-gray-700">
        daikimmのホームページへようこそ 🚀
      </p>
      <p className="mt-2 text-gray-600">Next.js と Tailwind CSS で作りました！</p>
      
      <div className="mt-8 flex gap-4">
        <a
          href="/about"
          className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700"
        >
          About ページ
        </a>
        <a
          href="/contact"
          className="px-4 py-2 rounded-xl bg-gray-200 text-gray-800 hover:bg-gray-300"
        >
          Contact ページ
        </a>
      </div>
    </main>
  );
}
