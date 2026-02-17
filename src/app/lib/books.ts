// lib/books.ts
export type Book = {
  id: string;
  title: string;
  author?: string;
};

export async function getBooks(): Promise<Book[]> {
  // 今はモック（あとでDB/APIに差し替える）
  return [
    { id: "1", title: "コンビニ人間", author: "村田沙耶香" },
    { id: "2", title: "海辺のカフカ", author: "村上春樹" },
    { id: "3", title: "嫌われる勇気", author: "岸見一郎 / 古賀史健" },
  ];
}
