export default function NewBookPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <header className="mb-6 text-center">
        <h1 className="text-xl font-semibold">本を追加</h1>
        <p className="text-sm text-neutral-600">
          本の情報を入力してください
        </p>
      </header>

      <div className="mx-auto max-w-md rounded-lg border border-neutral-300 bg-white p-6">
        {/* タイトル */}
        <div className="mb-4">
          <label className="mb-1 block text-xs text-neutral-500">
            タイトル
          </label>
          <input
            type="text"
            placeholder="本のタイトル"
            className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-400"
          />
        </div>

        {/* 著者 */}
        <div className="mb-6">
          <label className="mb-1 block text-xs text-neutral-500">
            著者
          </label>
          <input
            type="text"
            placeholder="著者名"
            className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-400"
          />
        </div>

        {/* ボタン */}
        <button
          type="button"
          className="w-full rounded-md bg-[#3b2f2f] py-2 text-sm font-medium text-[#faf7f2] hover:opacity-90"
        >
          追加する
        </button>
      </div>
    </div>
  );
}
