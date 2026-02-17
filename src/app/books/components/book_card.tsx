"use client";

import type { Book } from "@/app/lib/books";
import { useState } from "react";
import { Star } from "lucide-react";
import Link from "next/link";

export function BookCard({ book }: { book: Book }) {
  const [favorite, setFavorite] = useState(false);
  return (
    <Link href={`/books/${book.id}`} className="block">
<div className="relative rounded-lg border p-4 hover:bg-neutral-50">
        <div className="font-medium">{book.title}</div>
        {book.author ? (
          <div className="text-sm text-neutral-600">{book.author}</div>
        ) : null}


<button
            type="button"
            onClick={(e) => {
              e.preventDefault(); // 詳細ページ遷移を止める
              setFavorite((v) => !v);
            }}
            className="absolute right-2 top-1 rounded p-1 text-lg hover:bg-neutral-100"
          >
            <Star
  size={18}
  className={
    favorite
      ? "fill-yellow-400 text-yellow-400"
      : "text-neutral-400"
  }
/>
          </button>
                </div>
    </Link>
  );
}
