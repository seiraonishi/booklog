"use client";

import { Star, Pencil } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

type Props = {
  id: string;
  title: string;
  author?: string | null;
};

export default function BookDetailCard({ id,title, author }: Props) {
  // ✅ いまは仮state（あとでDBに繋ぐ）
  const [statusLabel] = useState<"未読" | "読書中" | "読了">("読書中");
  const [isFavorite, setIsFavorite] = useState(false);
  const [memo] = useState(
    "ここにメモが入る想定。まずは表示枠を作って、あとで編集できるようにする。"
  );

  return (
    <div className="relative mx-auto max-w-md rounded-lg border border-neutral-300 bg-white p-6">
      <Link
  href={`/books/${id}/edit`}
  className="absolute right-3 top-3 rounded-full p-2"
  aria-label="編集"
>
  <Pencil size={18} className="text-neutral-500" />
</Link>

      {/* 基本情報 */}
      <div>
        <p className="text-xs text-neutral-500">タイトル</p>
        <p className="mt-1 text-sm font-medium text-neutral-900">{title}</p>

        {author ? (
          <>
            <p className="mt-4 text-xs text-neutral-500">著者</p>
            <p className="mt-1 text-sm text-neutral-800">{author}</p>
          </>
        ) : null}
      </div>

      <hr className="my-5 border-neutral-200" />

      {/* ステータス + ⭐️ */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-neutral-500">ステータス</p>
          <p className="mt-1 text-sm text-neutral-800">{statusLabel}</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-neutral-500">お気に入り</span>

          <button
            type="button"
            onClick={() => setIsFavorite((v) => !v)}
            aria-label={isFavorite ? "お気に入り解除" : "お気に入りに追加"}
            className="rounded p-1 "
          >
            <Star
              size={20}
              className={
                isFavorite
        ? "fill-yellow-400 text-yellow-400"
      : "text-neutral-400"
              }
            />
          </button>
        </div>
      </div>

      <hr className="my-5 border-neutral-200" />

      {/* 日付（仮） */}
      <div className="flex items-center justify-between text-xs text-neutral-500">
        <span>登録日：—</span>
        <span>更新日：—</span>
      </div>

      <hr className="my-5 border-neutral-200" />

      {/* メモ */}
      <div>
        <p className="text-xs text-neutral-500">メモ</p>
        <p className="mt-2 whitespace-pre-wrap text-sm text-neutral-800">
          {memo}
        </p>

        <button
          type="button"
          className="mt-4 inline-flex items-center rounded-md border border-neutral-300 px-3 py-1.5 text-sm text-neutral-700 hover:bg-neutral-50"
        >
          編集（準備中）
        </button>
      </div>
    </div>
  );
}