import { toast } from "react-toastify";
import { AlertTriangle } from "lucide-react";
import Modal from "../../components/Modal";
import type { Book } from "../../types/book";

interface DeleteBookModalProps {
  isOpen: boolean;
  onClose: () => void;
  book: Book | null;
  onConfirm: () => void;
}

export default function DeleteBookModal({ isOpen, onClose, book, onConfirm }: DeleteBookModalProps) {
  const handleConfirm = () => {
    if (!book) return;
    onConfirm();
    toast.success(`Đã xóa sách "${book.title}" thành công!`);
    onClose();
  };

  if (!book) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Xóa sách" size="sm">
      <div className="space-y-4">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Xác nhận xóa sách</h3>
            <p className="text-sm text-gray-600">
              Bạn có chắc chắn muốn xóa sách <span className="font-semibold">"{book.title}"</span>?
              Hành động này không thể hoàn tác.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Hủy
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="px-4 py-2 rounded-xl bg-red-600 text-white hover:bg-red-700 transition-colors"
          >
            Xóa
          </button>
        </div>
      </div>
    </Modal>
  );
}

