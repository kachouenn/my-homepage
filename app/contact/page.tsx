export default function Contact() {
  return (
    <main className="flex flex-col items-center min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-blue-600 mb-6">連絡先ページ</h1>
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md">
        <ul className="space-y-4 text-gray-700">
          <li>
            <span className="font-bold">メール：</span>
            <a href="mailto:example@example.com" className="text-blue-600 hover:underline">
              example@example.com
            </a>
          </li>
          <li>
            <span className="font-bold">電話：</span>
            <a href="tel:090-1234-5678" className="text-blue-600 hover:underline">
              090-1234-5678
            </a>
          </li>
          <li>
            <span className="font-bold">Discord：</span> YotaHasegawa#1234
          </li>
        </ul>
      </div>
    </main>
  );
}
