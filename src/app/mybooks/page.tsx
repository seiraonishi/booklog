import { getBooks } from "@/app/lib/books";
import { BookCard } from "@/app/books/components/book_card";

export default async function BooksPage() {
  const books = await getBooks();
  const ownedBooks = books.filter((book) => book.owned);

  return (
    <div className="mx-auto max-w-6xl">
      <header className="mb-4">
        <h1 className="text-center text-xl font-semibold">本棚</h1>
        <p className="text-center text-sm text-neutral-600">所持している本を表示</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ownedBooks.map((book) => (
  <BookCard key={book.id} book={book} variant="shelf" />
  ))}
      </div>

      {ownedBooks.length === 0 ? (
        <p className="mt-6 text-sm text-neutral-600">まだ本がありません</p>
      ) : null}
    </div>
  );
}