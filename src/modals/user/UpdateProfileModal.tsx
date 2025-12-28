import { useState } from "react";
import { toast } from "react-toastify";
import Modal from "../../components/Modal";
import TextInput from "../../components/TextInput";
import type { User } from "../../types/user";

interface UpdateProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  onSuccess: (user: User) => void;
}

function UpdateProfileForm({
  user,
  onClose,
  onSuccess,
}: {
  user: User;
  onClose: () => void;
  onSuccess: (user: User) => void;
}) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !email.trim()) {
      toast.warning("Vui lòng điền đầy đủ thông tin");
      return;
    }

    const updatedUser: User = {
      ...user,
      name: name.trim(),
      email: email.trim(),
    };

    onSuccess(updatedUser);
    toast.success("Đã cập nhật thông tin thành công!");
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <TextInput
        label="Tên"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Nhập tên của bạn"
        required
      />

      <TextInput
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Nhập email của bạn"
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

export default function UpdateProfileModal({
  isOpen,
  onClose,
  user,
  onSuccess,
}: UpdateProfileModalProps) {
  if (!user) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Cập nhật thông tin" size="md">
      <UpdateProfileForm key={user.id} user={user} onClose={onClose} onSuccess={onSuccess} />
    </Modal>
  );
}

