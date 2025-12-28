import { useState } from "react";
import { toast } from "react-toastify";
import { Edit, KeyRound, User as UserIcon } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import AppLayout from "../components/AppLayout";
import UpdateProfileModal from "../modals/user/UpdateProfileModal";
import ResetPasswordModal from "../modals/user/ResetPasswordModal";

export default function Profile() {
  const { user, updateProfile, updatePassword } = useAuth();
  const [isUpdateProfileOpen, setIsUpdateProfileOpen] = useState(false);
  const [isResetPasswordOpen, setIsResetPasswordOpen] = useState(false);

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const handleUpdateProfile = (updatedUser: typeof user) => {
    if (!updatedUser) return;
    try {
      updateProfile(updatedUser);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Cập nhật thất bại");
    }
  };

  const handleResetPassword = (currentPassword: string, newPassword: string) => {
    try {
      updatePassword(currentPassword, newPassword);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Đổi mật khẩu thất bại");
    }
  };

  if (!user) return null;

  return (
    <AppLayout>
      <div className="max-w-3xl">
        <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 px-6 py-8">
            <div className="flex items-center gap-6">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
                />
              ) : (
                <div className="w-24 h-24 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                  {getInitials(user.name)}
                </div>
              )}
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 mb-1">{user.name}</h1>
                <p className="text-gray-600 mb-2">{user.email}</p>
                <span className="inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full bg-indigo-100 text-indigo-800 capitalize">
                  {user.role}
                </span>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="p-6">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <UserIcon className="w-5 h-5 text-indigo-600" />
                Thông tin cá nhân
              </h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Tên</p>
                    <p className="text-base font-medium text-gray-900">{user.name}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Email</p>
                    <p className="text-base font-medium text-gray-900">{user.email}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Vai trò</p>
                    <p className="text-base font-medium text-gray-900 capitalize">{user.role}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Ngày tạo tài khoản</p>
                    <p className="text-base font-medium text-gray-900">
                      {user.createdAt ? new Date(user.createdAt).toLocaleDateString("vi-VN", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      }) : "-"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3 pt-6 border-t border-gray-200">
              <button
                onClick={() => setIsUpdateProfileOpen(true)}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition-colors font-medium"
              >
                <Edit className="w-4 h-4" />
                Cập nhật thông tin
              </button>
              <button
                onClick={() => setIsResetPasswordOpen(true)}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors font-medium"
              >
                <KeyRound className="w-4 h-4" />
                Đổi mật khẩu
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <UpdateProfileModal
        isOpen={isUpdateProfileOpen}
        onClose={() => setIsUpdateProfileOpen(false)}
        user={user}
        onSuccess={handleUpdateProfile}
      />

      <ResetPasswordModal
        isOpen={isResetPasswordOpen}
        onClose={() => setIsResetPasswordOpen(false)}
        onSuccess={handleResetPassword}
      />
    </AppLayout>
  );
}
