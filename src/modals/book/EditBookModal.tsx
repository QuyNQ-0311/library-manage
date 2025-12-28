import { useState } from "react";
import { toast } from "react-toastify";
import Modal from "../../components/Modal";
import TextInput from "../../components/TextInput";
import type { Book } from "../../types/book";

interface EditBookModalProps {
  isOpen: boolean;
  onClose: () => void;
  book: Book | null;
  onSuccess: (book: Book) => void;
}

function EditBookForm({ book, onClose, onSuccess }: { book: Book; onClose: () => void; onSuccess: (book: Book) => void }) {
  const [title, setTitle] = useState(book.title);
  const [author, setAuthor] = useState(book.author);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !author.trim()) {
      toast.warning("Vui lòng điền đầy đủ thông tin sách");
      return;
    }

    const updatedBook: Book = {
      ...book,
      title: title.trim(),
      author: author.trim(),
    };

    onSuccess(updatedBook);
    toast.success(`Đã cập nhật sách "${updatedBook.title}" thành công!`);
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
        <TextInput
          label="Tên sách"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nhập tên sách"
          required
        />

        <TextInput
          label="Tác giả"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="Nhập tên tác giả"
          required
        />

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Hủy
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
          >
            Cập nhật
          </button>
        </div>
    </form>
  );
}

export default function EditBookModal({ isOpen, onClose, book, onSuccess }: EditBookModalProps) {
  if (!book) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Sửa thông tin sách" size="md">
      <EditBookForm key={book.id} book={book} onClose={onClose} onSuccess={onSuccess} />
    </Modal>
  );
}

