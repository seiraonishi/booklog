export default function MyPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <header className="mb-6 text-center">
        <h1 className="text-xl font-semibold">マイページ</h1>
        <p className="text-sm text-neutral-600">
          ユーザー情報
        </p>
      </header>

      <div className="mx-auto max-w-md rounded-lg border border-neutral-300 bg-white p-6">
        <div className="mb-4">
          <p className="text-xs text-neutral-500">名前</p>
          <p className="text-base font-medium">ごろう</p>
        </div>

        <div className="mb-4">
          <p className="text-xs text-neutral-500">メールアドレス</p>
          <p className="text-base">seira@example.com</p>
        </div>

        <div>
          <p className="text-xs text-neutral-500">登録日</p>
          <p className="text-base">2026/01/30</p>
        </div>
      </div>
    </div>
  );
}
