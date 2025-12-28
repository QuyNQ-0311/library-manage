import { useEffect, useMemo, useState } from "react";
import { Plus, Eye, Edit, Trash2 } from "lucide-react";
import type { Book } from "../types/book";
import { getBooks, setBooks } from "../services/dataService";
import AppLayout from "../components/AppLayout";
import SearchInput from "../components/SearchInput";
import ViewBookModal from "../modals/book/ViewBookModal";
import CreateBookModal from "../modals/book/CreateBookModal";
import EditBookModal from "../modals/book/EditBookModal";
import DeleteBookModal from "../modals/book/DeleteBookModal";

export default function Dashboard() {
  const [books, setBooksState] = useState<Book[]>(() => getBooks());
  const [q, setQ] = useState("");
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  useEffect(() => {
    setBooks(books);
  }, [books]);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return books;
    return books.filter(
      (b) => b.title.toLowerCase().includes(s) || b.author.toLowerCase().includes(s)
    );
  }, [books, q]);

  const handleViewBook = (book: Book) => {
    setSelectedBook(book);
    setIsViewModalOpen(true);
  };

  const handleEditBook = (book: Book) => {
    setSelectedBook(book);
    setIsEditModalOpen(true);
  };

  const handleDeleteBook = (book: Book) => {
    setSelectedBook(book);
    setIsDeleteModalOpen(true);
  };

  const confirmDeleteBook = () => {
    if (!selectedBook) return;
    setBooksState(books.filter((b) => b.id !== selectedBook.id));
    setSelectedBook(null);
  };

  const handleCreateBook = (newBook: Book) => {
    setBooksState([newBook, ...books]);
  };

  const handleUpdateBook = (updatedBook: Book) => {
    setBooksState(books.map((b) => (b.id === updatedBook.id ? updatedBook : b)));
    setSelectedBook(null);
  };

  const columns = [
    { key: "stt", label: "STT", align: "left" as const },
    { key: "title", label: "Tên sách", align: "left" as const },
    { key: "author", label: "Tác giả", align: "left" as const },
    { key: "status", label: "Trạng thái", align: "left" as const },
    { key: "createdAt", label: "Ngày tạo", align: "left" as const },
    { key: "actions", label: "Hành động", align: "right" as const },
  ];

  const renderCell = (book: Book, column: string, index: number) => {
    switch (column) {
      case "stt":
        return (
          <div className="text-sm font-medium text-gray-500">{index + 1}</div>
        );
      case "title":
        return <div className="text-sm font-semibold text-gray-900">{book.title}</div>;
      case "author":
        return <div className="text-sm text-gray-600">{book.author}</div>;
      case "status":
        return (
          <span
            className={`inline-flex items-center px-3 py-1 text-xs font-medium rounded-full transition-all ${
              book.isBorrowed
                ? "bg-orange-50 text-orange-700 border border-orange-200"
                : "bg-green-50 text-green-700 border border-green-200"
            }`}
          >
            {book.isBorrowed ? "Đang mượn" : "Sẵn sàng"}
          </span>
        );
      case "createdAt":
        return (
          <div className="text-sm text-gray-500">
            {new Date(book.createdAt).toLocaleDateString("vi-VN")}
          </div>
        );
      case "actions":
        return (
          <div className="flex items-center justify-end gap-3">
            <button
              onClick={() => handleViewBook(book)}
              type="button"
              title="Xem chi tiết"
              className="p-1.5 rounded-lg hover:bg-gray-100 transition-all duration-200"
            >
              <Eye className="w-4 h-4 text-gray-600 hover:text-indigo-600 transition-colors" />
            </button>
            <button
              onClick={() => handleEditBook(book)}
              type="button"
              title="Sửa thông tin"
              className="p-1.5 rounded-lg hover:bg-indigo-50 transition-all duration-200"
            >
              <Edit className="w-4 h-4 text-indigo-600 hover:text-indigo-700 transition-colors" />
            </button>
            <button
              onClick={() => handleDeleteBook(book)}
              type="button"
              title="Xóa sách"
              className="p-1.5 rounded-lg hover:bg-red-50 transition-all duration-200"
            >
              <Trash2 className="w-4 h-4 text-red-600 hover:text-red-700 transition-colors" />
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <AppLayout>
      <div className="flex items-end justify-between gap-3 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold">Quản lý thư viện</h1>
          <p className="text-sm text-gray-600 mt-1">CRUD đơn giản bằng localStorage</p>
        </div>

        <div className="flex items-center gap-3">
          <SearchInput
            placeholder="Tìm theo tên sách/tác giả..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />

          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="rounded-xl bg-indigo-600 text-white px-4 py-2 flex items-center gap-2 hover:bg-indigo-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Thêm sách
          </button>
        </div>
      </div>

      <div className="mt-5 rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            <p className="text-sm">Chưa có sách nào.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-gray-50 to-gray-100/50">
                <tr>
                  {columns.map((col) => (
                    <th
                      key={col.key}
                      className={`px-6 py-4 text-xs font-semibold text-gray-700 uppercase tracking-wider ${
                        col.align === "right" ? "text-right" : "text-left"
                      }`}
                    >
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {filtered.map((book, index) => (
                  <tr
                    key={book.id}
                    className="hover:bg-indigo-50/30 transition-all duration-200 ease-in-out"
                  >
                    {columns.map((col) => (
                      <td
                        key={col.key}
                        className={`px-6 py-5 whitespace-nowrap ${
                          col.align === "right" ? "text-right" : ""
                        }`}
                      >
                        {renderCell(book, col.key, index)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modals */}
      <ViewBookModal
        isOpen={isViewModalOpen}
        onClose={() => {
          setIsViewModalOpen(false);
          setSelectedBook(null);
        }}
        book={selectedBook}
      />

      <CreateBookModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSuccess={handleCreateBook}
      />

      <EditBookModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedBook(null);
        }}
        book={selectedBook}
        onSuccess={handleUpdateBook}
      />

      <DeleteBookModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setSelectedBook(null);
        }}
        book={selectedBook}
        onConfirm={confirmDeleteBook}
      />
    </AppLayout>
  );
}
