// src/components/header.tsx
import { Search } from "lucide-react";

export default function Header() {
  return (
    <header className="w-full border-b border-neutral-300 bg-transparent">
      <div className="mx-auto w-full max-w-3xl px-6 py-6">

        {/* Title */}
        <h1 className="text-center text-xl font-semibold tracking-wide text-neutral-800">
          BOOKLOG
        </h1>

        {/* Search */}
      {/* Search */}
<div className="relative mt-4">
  <input
    type="text"
    placeholder="タイトル・著者で検索"
    className="
      w-full
      rounded-md
      border border-neutral-300
      bg-white
      py-3
      pl-4
      pr-10
      text-sm
      text-neutral-900
      placeholder:text-neutral-400
      focus:outline-none
      focus:ring-2
      focus:ring-neutral-400
    "
  />

  <Search
    size={18}
    className="
      pointer-events-none
      absolute
      right-3
      top-1/2
      -translate-y-1/2
      text-neutral-400
    "
  />
  
</div>
</div>
    </header>
  );
}
