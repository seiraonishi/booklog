import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { BookCard } from "./BookCard";

const mockBook = {
  id: "1",
  title: "React入門",
  author: "山田太郎",
  owned: true,
};

describe("BookCard", () => {
  it("タイトルが表示される", () => {
    render(<BookCard book={mockBook} variant="list" />);
    expect(screen.getByText("React入門")).toBeInTheDocument();
  });

  it("著者が表示される", () => {
    render(<BookCard book={mockBook} variant="list" />);
    expect(screen.getByText("山田太郎")).toBeInTheDocument();
  });

  it("著者がないときもタイトルは表示される", () => {
    const bookWithoutAuthor = {
      id: "2",
      title: "Next.js入門",
      owned: true,
    };

    render(<BookCard book={bookWithoutAuthor} variant="list" />);
    expect(screen.getByText("Next.js入門")).toBeInTheDocument();
  });

  it("お気に入りボタンが表示される", () => {
    render(<BookCard book={mockBook} variant="list" />);
    expect(screen.getByRole("button")).toBeInTheDocument();
  });
});