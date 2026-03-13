import { getBooks } from "@/app/lib/books";
import { notFound } from "next/navigation";
import Link from "next/link";
import EditForm from "./EditForm";

type Props = {
  params: { id: string };
};

export default async function BookEditPage({ params }: Props) {
  const books = await getBooks();
  const book = books.find((b) => b.id === params.id);

  if (!book) return notFound();

  return (
    <div className="mx-auto max-w-6xl px-6 pt-0">
      {/* ✅ 詳細ページと同じヘッダー */}
      <div className="mb-6 flex items-start justify-between">
        <Link
          href="/books"
          className="text-sm underline text-neutral-700 hover:opacity-80"
        >
          ← 一覧へ戻る
        </Link>

        <div className="text-center flex-1">
          <h1 className="text-xl font-semibold">編集</h1>
          {book.title ? (
            <p className="text-sm text-neutral-600">{book.title}</p>
          ) : null}
        </div>

        <div className="w-24" />
      </div>

      <EditForm
        book={{
          id: book.id,
          title: book.title,
          author: book.author ?? "",
          status: "読書中",
          favorite: false,
          memo:
            "ここにメモが入る想定。まずは編集UIを作って、あとで保存できるようにする。",
        }}
      />
    </div>
  );
}