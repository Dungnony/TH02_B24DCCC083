# TH02 - React + TypeScript (Axios, React Router)

Bài thực hành gồm 3 component trong **một project**. Tất cả viết bằng **TypeScript**, dùng **axios** và **react-router-dom**.

## Cấu trúc & Chức năng

- **Bài 1** (`/bai1`): Ứng dụng thời tiết — gọi `https://wttr.in/<tenThanhPho>?format=j1`. Nhập tên thành phố, hiển thị nhiệt độ, trạng thái thời tiết, độ ẩm, gió.
- **Bài 2** (`/bai2`): Danh sách người dùng từ `https://jsonplaceholder.typicode.com/users`. Nhấn một người để xem chi tiết bằng React Router (`/bai2/:id`).
- **Bài 3** (`/bai3`): Tin tức vũ trụ từ `https://api.spaceflightnewsapi.net/v4/articles?limit=10`. Hiển thị ảnh, tiêu đề, tóm tắt, link gốc, ngày đăng.

## Chạy dự án

```bash
npm install

npm run dev

```