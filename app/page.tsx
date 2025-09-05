export default function Home() {
  return (
    <main className="flex flex-col items-center min-h-screen bg-gray-50 p-8">
      {/* タイトル */}
      <h1 className="text-4xl font-bold text-blue-600 mb-6">自己紹介ページ</h1>

      {/* プロフィールカード */}
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-2xl">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">プロフィール</h2>
        <ul className="space-y-3 text-gray-700">
          <li>
            <span className="font-bold">名前：</span> 長谷川　陽太
          </li>
          <li>
            <span className="font-bold">部活：</span> 帰宅部部　（部長　全国大会出場経験あり）
          </li>
          <li>
            <span className="font-bold">出身地：</span> 岐阜市
          </li>
          <li>
            <span className="font-bold">好きな食べ物：</span> 苺、ハンバーグ
          </li>
          <li>
            <span className="font-bold">好きなゲーム：</span> 卓球　（彼女と一緒にやる限定）
          </li>
          <li>
            <span className="font-bold">好きなアニメ：</span> きんいろモザイク　（九条カレン）
          </li>
        </ul>
      </div>

      {/* フッター */}
      <footer className="mt-8 text-gray-500">
        © 2025 Daiki Nobumune
      </footer>
    </main>
  );
}
