// src/components/menubar.tsx
import Link from "next/link";

export default function MenuBar() {
  return (
    <nav className="w-full bg-[#3b2f2f]">
      <div className="mx-auto w-full max-w-3xl px-6">
        <div className="flex h-10 items-center text-sm">
          <Link href="/books" className="text-[#faf7f2] hover:opacity-80">
            一覧
          </Link>
          <span className="mx-4 h-4 w-px bg-[#faf7f2]/40" />
          <Link href="/mybooks" className="text-[#faf7f2] hover:opacity-80">
            本棚
          </Link>
            <span className="mx-4 h-4 w-px bg-[#faf7f2]/40" />
          <Link href="/new" className="text-[#faf7f2] hover:opacity-80">
            本を追加
          </Link>
          <span className="mx-4 h-4 w-px bg-[#faf7f2]/40" />
          <Link href="/mypage" className="text-[#faf7f2] hover:opacity-80">
            マイページ
          </Link>
          <span className="mx-4 h-4 w-px bg-[#faf7f2]/40" />
          <Link href="/settings" className="text-[#faf7f2] hover:opacity-80">
            設定
          </Link>
        </div>
      </div>
    </nav>
  );
}
