# TH01 — Giao diện ứng dụng ghi chú đa màn hình (React Native)

 ## đường dẫn tham khảo React Native

- React Native Docs:https://snack.expo.dev/@nguyen2006/note-app

## Mục tiêu & tính năng chính

- **Tối thiểu 3 màn hình chức năng:**
  - **Danh sách ghi chú (`NoteListScreen`):** hiển thị danh sách ghi chú bằng `FlatList`, trạng thái rỗng (`ListEmptyComponent`) và nút thêm ghi chú mới.
  - **Chi tiết ghi chú (`NoteDetailScreen`):** hiển thị ngày cập nhật, tiêu đề, nội dung đầy đủ trong `ScrollView`, hỗ trợ chuyển sang chỉnh sửa hoặc xóa ghi chú.
  - **Biểu mẫu thêm / sửa ghi chú (`NoteFormScreen`):** nhập tiêu đề và nội dung, kiểm tra dữ liệu rỗng, tự động cập nhật ngày theo định dạng `vi-VN`, hỗ trợ `KeyboardAvoidingView`.
- **Component tái sử dụng:**
  - `NoteCard`: thẻ hiển thị tóm tắt ghi chú (giới hạn dòng tiêu đề/nội dung, ngày cập nhật, hiệu ứng chạm).
  - `CustomButton`: nút bấm đa biến thể (`primary`, `danger`, `outline`) và hỗ trợ ghi đè style.
- **Điều hướng & tương thích đa nền tảng:** dùng `@react-navigation/native-stack` truyền `noteId` / `note` qua `route.params`; hộp thoại xác nhận xóa có nhánh `Platform.OS === 'web'` (`window.confirm`) và native (`Alert.alert`) để hoạt động ổn định trên iOS, Android và Web.

## Cấu trúc thư mục

```text
note-app/
├── components/
│   ├── NoteCard.js
│   └── CustomButton.js
├── screens/
│   ├── NoteListScreen.js
│   ├── NoteDetailScreen.js
│   └── NoteFormScreen.js
├── data/
│   └── initialNotes.js
├── App.js
└── README.md
