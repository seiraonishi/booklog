import { getBooks } from "@/app/lib/books";
import Link from "next/link";


type Props = {
  params: { id: string };
};

export default async function BookDetailPage({ params }: Props) {
  const books = await getBooks();
  const book = books.find((b) => b.id === params.id);

  if (!book) {
    return (
      <div className="mx-auto max-w-6xl text-center">
        <p className="text-sm text-neutral-600">本が見つかりません</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-6 pt-0">
<div className="mb-6 flex items-start justify-between">
  <Link
    href="/books"
    className="text-sm underline text-neutral-700 hover:opacity-80"
  >
    ← 一覧へ戻る
  </Link>

  <div className="text-center flex-1">
    <h1 className="text-xl font-semibold">{book.title}</h1>
    {book.author ? (
      <p className="text-sm text-neutral-600">{book.author}</p>
    ) : null}
  </div>

  {/* 右側バランス用の空div */}
  <div className="w-24" />
</div>

      <div className="mx-auto max-w-md rounded-lg border border-neutral-300 bg-white p-6">
        <p className="text-sm text-neutral-700">
          ここに詳細情報を追加していく予定
        </p>
      </div>
      </div>
      );
}
