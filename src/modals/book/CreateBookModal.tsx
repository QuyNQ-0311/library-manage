import { useState } from "react";
import { toast } from "react-toastify";
import Modal from "../../components/Modal";
import TextInput from "../../components/TextInput";
import type { Book } from "../../types/book";

interface CreateBookModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (book: Book) => void;
}

export default function CreateBookModal({ isOpen, onClose, onSuccess }: CreateBookModalProps) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !author.trim()) {
      toast.warning("Vui lòng điền đầy đủ thông tin sách");
      return;
    }

    const newBook: Book = {
      id: crypto.randomUUID(),
      title: title.trim(),
      author: author.trim(),
      isBorrowed: false,
      createdAt: new Date().toISOString(),
    };

    onSuccess(newBook);
    toast.success(`Đã thêm sách "${newBook.title}" thành công!`);
    setTitle("");
    setAuthor("");
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Thêm sách mới" size="md">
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
            Thêm sách
          </button>
        </div>
      </form>
    </Modal>
  );
}

