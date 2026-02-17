// lib/books.ts
export type Book = {
  id: string;
  title: string;
  author?: string;
    owned: boolean;       // 持ってるかどうか
  tags?: string[];      // 本棚用タグ
};

export async function getBooks(): Promise<Book[]> {
  // 今はモック（あとでDB/APIに差し替える）
  return [
    {
      id: "1",
      title: "コンビニ人間",
      author: "村田沙耶香",
      owned: true,
      tags: ["純文学"],
    },
    {
      id: "2",
      title: "海辺のカフカ",
      author: "村上春樹",
      owned: false,
    },
    {
      id: "3",
      title: "嫌われる勇気",
      author: "岸見一郎 / 古賀史健",
      owned: true,
      tags: ["自己啓発"],
    },
    {
      id: "4",
      title: "ノルウェイの森",
      author: "村上春樹",
      owned: false,
    },
  ];
}
