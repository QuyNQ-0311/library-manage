import Modal from "../../components/Modal";
import type { Book } from "../../types/book";

interface ViewBookModalProps {
  isOpen: boolean;
  onClose: () => void;
  book: Book | null;
}

export default function ViewBookModal({ isOpen, onClose, book }: ViewBookModalProps) {
  if (!book) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Chi tiết sách" size="md">
      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium text-gray-500">Tên sách</label>
          <p className="mt-1 text-base text-gray-900 font-semibold">{book.title}</p>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-500">Tác giả</label>
          <p className="mt-1 text-base text-gray-900">{book.author}</p>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-500">Trạng thái</label>
          <div className="mt-1">
            <span
              className={`inline-flex items-center px-3 py-1 text-sm font-medium rounded-full ${
                book.isBorrowed
                  ? "bg-orange-50 text-orange-700 border border-orange-200"
                  : "bg-green-50 text-green-700 border border-green-200"
              }`}
            >
              {book.isBorrowed ? "Đang mượn" : "Sẵn sàng"}
            </span>
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-500">Ngày tạo</label>
          <p className="mt-1 text-base text-gray-900">
            {new Date(book.createdAt).toLocaleString("vi-VN")}
          </p>
        </div>
      </div>
    </Modal>
  );
}

