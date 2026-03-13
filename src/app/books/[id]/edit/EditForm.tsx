"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Status = "未読" | "読書中" | "読了";

type BookForEdit = {
  id: string;
  title: string;
  author: string;
  status: Status;
  favorite: boolean;
  memo: string;
};

const inputClass =
  "w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-400";
const labelClass = "mb-1 block text-xs text-neutral-500";

export default function EditForm({ book }: { book: BookForEdit }) {
  const router = useRouter();

  const [title, setTitle] = useState(book.title);
  const [author, setAuthor] = useState(book.author);
  const [status, setStatus] = useState<Status>(book.status);
  const [favorite, setFavorite] = useState(book.favorite);
  const [memo, setMemo] = useState(book.memo);

  const onSave = async () => {
    console.log("save", { id: book.id, title, author, status, favorite, memo });
    router.push(`/books/${book.id}`);
    router.refresh();
  };

  return (
    <div className="mx-auto max-w-md rounded-lg border border-neutral-300 bg-white p-6">
      {/* タイトル */}
      <div className="mb-4">
        <label className={labelClass}>タイトル</label>
        <input
          type="text"
          className={inputClass}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      {/* 著者 */}
      <div className="mb-4">
        <label className={labelClass}>著者</label>
        <input
          type="text"
          className={inputClass}
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="（任意）"
        />
      </div>

      {/* ステータス */}
      <div className="mb-4">
        <label className={labelClass}>ステータス</label>
        <select
          className={inputClass}
          value={status}
          onChange={(e) => setStatus(e.target.value as Status)}
        >
          <option value="未読">未読</option>
          <option value="読書中">読書中</option>
          <option value="読了">読了</option>
        </select>
      </div>

      {/* お気に入り */}
      <div className="mb-4">
        <label className={labelClass}>お気に入り</label>
        <label className="flex items-center gap-2 text-sm text-neutral-700">
          <input
            type="checkbox"
            checked={favorite}
            onChange={(e) => setFavorite(e.target.checked)}
          />
          お気に入りにする
        </label>
      </div>

      {/* メモ */}
      <div className="mb-6">
        <label className={labelClass}>メモ</label>
        <textarea
          className={`${inputClass} min-h-[120px]`}
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
        />
      </div>

      {/* ボタン */}
      <div className="space-y-2">
        <button
          type="button"
          onClick={onSave}
          className="w-full rounded-md bg-[#3b2f2f] py-2 text-sm font-medium text-[#faf7f2] hover:opacity-90"
        >
          保存する
        </button>

        <button
          type="button"
          onClick={() => router.push(`/books/${book.id}`)}
          className="w-full rounded-md border border-neutral-300 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
        >
          キャンセル
        </button>
      </div>
    </div>
  );
}