# BẢNG PHÂN TÍCH VÀ THEO DÕI TEST CASES - GREEN IMES

================================================================================
                               LƯU Ý TRƯỚC KHI RELEASE
================================================================================
- [ ] Thiết lập giới hạn (Limit) trên Firebase (tránh vượt quá quota / chi phí phát sinh).
- [ ] Tích hợp và cấu hình Sentry Log để giám sát lỗi crash thời gian thực.
================================================================================

---

## F01 - Xác thực người dùng

### 1. Đăng nhập (`login_page.dart`)
| Kịch bản | Chi tiết | Trạng thái |
| :--- | :--- | :---: |
| **Luồng đúng** | Nhập Email + MK → Bấm Đăng nhập → Vào Trang chủ. | [ ] |
| **Luồng nhập sai** | Nhập Email sai định dạng → Báo lỗi tại ô nhập. | [ ] |
| **Luồng mật khẩu** | Đúng Email nhưng sai MK → Hiện thông báo lỗi rõ ràng. | [ ] |
| **Tài khoản không tồn tại** | Nhập Email chưa đăng ký → Báo lỗi "Tài khoản không tồn tại". | [ ] |

### 2. Đăng ký (`register_page.dart`)
| Kịch bản | Chi tiết | Trạng thái |
| :--- | :--- | :---: |
| **Luồng đúng** | Nhập Email mới + MK + Xác nhận MK → Bấm Đăng ký → Tạo thành công và tự động đăng nhập. | [ ] |
| **Mật khẩu không khớp** | MK và Xác nhận MK khác nhau → Chặn lại và báo lỗi. | [ ] |
| **Mật khẩu yếu** | MK dưới 6 ký tự → Cảnh báo. | [ ] |
| **Trùng Email** | Đăng ký bằng Email đã tồn tại → Báo lỗi "Email đã được sử dụng". | [ ] |

### 3. Quên mật khẩu (`forgot_password_page.dart`)
| Kịch bản | Chi tiết | Trạng thái |
| :--- | :--- | :---: |
| **Luồng đúng** | Nhập Email hợp lệ → Gửi link reset → Kiểm tra hòm thư nhận được mail. | [ ] |
| **Email trống / Sai** | Bấm gửi khi Email trống hoặc sai định dạng → Hiển thị thông báo lỗi phù hợp. | [ ] |

### 4. Xác thực sinh trắc học (`biometric_lock_screen.dart`)
| Kịch bản | Chi tiết | Trạng thái |
| :--- | :--- | :---: |
| **Kích hoạt** | Bật Face ID/Touch ID → Thoát app mở lại → Hiện popup quét trước khi vào app. | [ ] |
| **Hủy quét** | Bấm "Cancel" ở popup quét sinh trắc học → Giữ nguyên màn hình khóa. | [ ] |

### 5. Điều phối luồng hoạt động
| Kịch bản | Chi tiết | Trạng thái |
| :--- | :--- | :---: |
| **Nhớ trạng thái** | Đăng nhập thành công → Tắt app hoàn toàn rồi mở lại → Vào thẳng Trang chủ. | [ ] |
| **Đăng xuất** | Bấm Đăng xuất → Tắt app hoàn toàn rồi mở lại → Hiển thị màn hình Đăng nhập. | [ ] |
| **Kiểm tra mất kết nối** | Tắt Wifi/Mạng ở màn hình Login/Register → Hiển thị banner Offline và báo lỗi kết nối. | [ ] |

---

## F02 - Trang chủ & Điều hướng

### 1. Điều hướng chính
| Kịch bản | Chi tiết | Trạng thái |
| :--- | :--- | :---: |
| **Chuyển tab Bottom Nav** | Bấm chuyển giữa các tab (Home / Chat / Feed / Profile) → Chuyển mượt mà, không mất dữ liệu hoặc trạng thái trang hiện tại. | [ ] |
| **Mở Drawer menu** | Vuốt từ cạnh trái màn hình sang phải → Hiển thị đầy đủ các danh mục/mục chức năng. | [ ] |

### 2. Trạng thái kết nối
| Kịch bản | Chi tiết | Trạng thái |
| :--- | :--- | :---: |
| **Offline Banner** | Ngắt kết nối mạng → Banner xuất hiện lập tức. Kết nối lại mạng → Banner tự động biến mất. | [ ] |
| **Trạng thái hoạt động** | Sử dụng 2 tài khoản (A và B): Tài khoản A thoát app → Tài khoản B thấy chấm xanh hoạt động của A biến mất ngay lập tức. | [ ] |

---

## F03 - Chat 1-1

### 1. Gửi nhận tin nhắn cơ bản
| Kịch bản | Chi tiết | Trạng thái |
| :--- | :--- | :---: |
| **Gửi văn bản (text)** | Tin nhắn gửi đi hiển thị ngay lập tức, bên nhận nhận được tin nhắn theo thời gian thực (Real-time). | [ ] |
| **Trạng thái tin nhắn** | Hiển thị đúng các trạng thái Đã gửi (Sent) / Đã đọc (Read) / Bày tỏ cảm xúc (Reactions) khi giữ tin nhắn. | [ ] |

### 2. Định dạng Media
| Kịch bản | Chi tiết | Trạng thái |
| :--- | :--- | :---: |
| **Gửi ảnh / Nhiều ảnh** | Gửi ảnh không bị vỡ nét (giữ chất lượng tốt), nhấn vào xem chế độ toàn màn hình mượt mà. | [ ] |
| **Gửi Video / File / GIF / Sticker** | File gửi đi đúng định dạng chuẩn, video có thể phát (play) trực tiếp mượt mà. | [ ] |
| **Tin nhắn thoại (Voice)** | Nhấn giữ để thu âm → Gửi → Bên nhận nghe được âm thanh rõ ràng. | [ ] |

### 3. Tính năng chat nâng cao
| Kịch bản | Chi tiết | Trạng thái |
| :--- | :--- | :---: |
| **Chế độ tự hủy (Vanish Mode)**| Bật chế độ → Nhắn tin → Thoát phòng chat rồi vào lại → Toàn bộ tin nhắn trong phiên tự động xóa. | [ ] |
| **Ghim & Dịch tin nhắn** | Ghim tin nhắn quan trọng lên AppBar; Dịch tin nhắn chính xác sang ngôn ngữ đích được cấu hình. | [ ] |
| **AI Rewrite (Viết lại tin)** | Bấm nút AI trên tin nhắn → Chọn văn phong (Lịch sự, Thân mật,...) → Nội dung tin nhắn thay đổi tương ứng. | [ ] |
| **Chuyển tiếp (Forward)** | Chọn chuyển tiếp tin nhắn sang một hoặc nhiều người dùng khác thành công. | [ ] |

---

## F04 - Chat nhóm

### 1. Quản lý nhóm
| Kịch bản | Chi tiết | Trạng thái |
| :--- | :--- | :---: |
| **Tạo nhóm mới** | Chọn danh sách bạn bè → Đặt tên nhóm, tải ảnh đại diện nhóm → Nhóm mới hiển thị ở danh sách chat trang chủ. | [ ] |
| **Cài đặt nhóm** | Thay đổi tên nhóm, cập nhật ảnh đại diện nhóm, thực hiện thêm mới/xóa thành viên ra khỏi nhóm. | [ ] |
| **Yêu cầu tham gia & Biệt danh**| Duyệt yêu cầu vào nhóm (Join Requests) & đặt Biệt danh (Nickname) → Thông tin cập nhật đúng và đồng bộ cho tất cả thành viên. | [ ] |

### 2. Hoạt động nhắn tin nhóm
| Kịch bản | Chi tiết | Trạng thái |
| :--- | :--- | :---: |
| **Gửi tin nhắn nhóm** | Gửi tin nhắn → Tất cả các thành viên trong nhóm đều nhận được tin nhắn theo thời gian thực. | [ ] |
| **Gửi Media trong nhóm** | Gửi hình ảnh, tệp tin, tin nhắn thoại vào nhóm → Các tính năng chạy mượt mà, tải nhanh. | [ ] |

---

## F05 - Bạn bè & Kết nối

### 1. Tìm kiếm và Kết bạn
| Kịch bản | Chi tiết | Trạng thái |
| :--- | :--- | :---: |
| **Tìm kiếm người dùng** | Gõ chính xác tên hoặc email người dùng → Hiển thị kết quả. Gõ sai định dạng/không tồn tại → Báo không tìm thấy. | [ ] |
| **Gửi yêu cầu kết bạn** | Tài khoản A gửi lời mời kết bạn → Tài khoản B nhận được thông báo → Tài khoản B bấm Chấp nhận → Trở thành bạn bè. | [ ] |
| **Từ chối kết bạn** | Tài khoản B bấm Từ chối → Yêu cầu kết bạn bị xóa bỏ khỏi danh sách chờ. | [ ] |

### 2. Mã QR Code cá nhân
| Kịch bản | Chi tiết | Trạng thái |
| :--- | :--- | :---: |
| **Hiển thị QR** | Hiển thị mã QR cá nhân chính xác, tương ứng với thông tin tài khoản hiện tại. | [ ] |
| **Quét QR** | Sử dụng camera quét mã QR của tài khoản khác → Chuyển hướng trực tiếp đến trang cá nhân (Profile) của người đó. | [ ] |

---

## F06 - Trang cá nhân

### 1. Chỉnh sửa trang cá nhân
| Kịch bản | Chi tiết | Trạng thái |
| :--- | :--- | :---: |
| **Cập nhật thông tin** | Thay đổi Avatar, Ảnh bìa, Tên hiển thị, Tiểu sử → Bấm Lưu → Màn hình cập nhật thông tin mới thành công. | [ ] |

### 2. Xem bài đăng cá nhân
| Kịch bản | Chi tiết | Trạng thái |
| :--- | :--- | :---: |
| **Hiển thị bài viết** | Hiển thị chính xác và đầy đủ các bài viết đã đăng của chính tài khoản đó (dạng dòng thời gian). | [ ] |

---

## F07 - Bảng tin (Feed)

### 1. Tương tác trên bảng tin
| Kịch bản | Chi tiết | Trạng thái |
| :--- | :--- | :---: |
| **Cuộn Feed** | Cuộn danh sách các bài đăng → Trải nghiệm mượt mà, tải hình ảnh và nội dung nhanh chóng. | [ ] |
| **Đăng bài viết mới** | Thực hiện đăng bài viết mới (gồm chữ + hình ảnh đi kèm) → Bài đăng mới lập tức xuất hiện trên cùng của Bảng tin. | [ ] |
| **Chỉnh sửa / Xóa bài đăng**| Thực hiện sửa đổi nội dung hoặc xóa bài đăng → Trạng thái cập nhật theo thời gian thực trên Bảng tin của mọi người. | [ ] |
| **Thích (Like) & Bình luận** | Thực hiện Like và viết bình luận → Số lượng tăng/giảm theo thời gian thực, hiển thị chính xác nội dung bình luận. | [ ] |

---

## F08 - Gọi video / thoại

### 1. Tích hợp ZegoCloud
| Kịch bản | Chi tiết | Trạng thái |
| :--- | :--- | :---: |
| **Thực hiện cuộc gọi đi** | Bấm gọi → Phía tài khoản nhận cuộc gọi đổ chuông báo cuộc gọi đến lập tức. | [ ] |
| **Chấp nhận / Từ chối** | Bấm nghe: Kết nối ổn định, rõ nét, không rè mic. Bấm từ chối: Bên gọi nhận được thông báo đối phương đang bận. | [ ] |
| **Điều khiển cuộc gọi** | Thực hiện chuyển đổi camera trước/sau, tắt/bật mic hoặc camera mượt mà trong quá trình đàm thoại. | [ ] |

---

## F09 - Trợ lý AI

### 1. AI Service
| Kịch bản | Chi tiết | Trạng thái |
| :--- | :--- | :---: |
| **Tốc độ phản hồi** | Trợ lý AI phản hồi câu hỏi nhanh chóng, không bị trễ hoặc ngắt quãng quá lâu. | [ ] |
| **Xử lý dữ liệu đầu vào lỗi**| Người dùng nhập tin nhắn trống hoặc chứa các ký tự lạ → Hệ thống xử lý an toàn, báo lỗi thân thiện. | [ ] |

---

## F10 - Thông báo

### 1. FCM Notification (Firebase Cloud Messaging)
| Kịch bản | Chi tiết | Trạng thái |
| :--- | :--- | :---: |
| **Nhận khi khóa máy** | Khóa màn hình hoặc tắt ứng dụng hoàn toàn → Có tin nhắn đến vẫn nhận được thông báo đẩy (Rung / Chuông). | [ ] |
| **Mở ứng dụng từ Push** | Nhấn trực tiếp vào biểu tượng thông báo đẩy ngoài màn hình → Ứng dụng tự động điều hướng đúng vào phòng chat đó. | [ ] |

### 2. Chế độ không làm phiền (Do Not Disturb - DND)
| Kịch bản | Chi tiết | Trạng thái |
| :--- | :--- | :---: |
| **Kích hoạt DND** | Bật chế độ DND → Có người gửi tin nhắn → Không đổ chuông, không rung, chặn thông báo đúng theo cấu hình hẹn giờ. | [ ] |

---

## F11 - Nhắc nhở

### 1. Quản lý nhắc nhở
| Kịch bản | Chi tiết | Trạng thái |
| :--- | :--- | :---: |
| **Tạo lời nhắc nhở mới** | Thiết lập nhắc nhở hẹn giờ cụ thể → Lời nhắc được thêm chính xác vào danh sách nhắc nhở của hệ thống. | [ ] |
| **Kích hoạt thông báo** | Khi thời gian hẹn giờ đến → Hệ thống tự động kích hoạt thông báo nhắc nhở hiển thị trên màn hình thiết bị. | [ ] |

---

## F12 - Cài đặt

### 1. Tính năng hệ thống
| Kịch bản | Chi tiết | Trạng thái |
| :--- | :--- | :---: |
| **Chặn người dùng (Block)** | Bấm chặn một tài khoản → Tài khoản đó biến mất khỏi danh sách chat, hai bên không thể gửi tin nhắn cho nhau. | [ ] |
| **Điều khoản & Chính sách** | Nhấn chọn xem Chính sách bảo mật (Privacy Policy) / Điều khoản (Terms) → Nội dung văn bản hiển thị đầy đủ và rõ ràng. | [ ] |

### 2. Giao diện & Chủ đề (`theme_provider.dart`)
| Kịch bản | Chi tiết | Trạng thái |
| :--- | :--- | :---: |
| **Chế độ Sáng / Tối** | Vào cài đặt bật chế độ Dark Mode → Kiểm tra toàn bộ màu nền, văn bản, viền, bong bóng chat chuyển đổi mượt mà. | [ ] |
| **Tự động theo hệ thống** | Thiết lập giao diện điện thoại sang Dark Mode → Tắt mở lại ứng dụng để xác thực app tự động cập nhật theo cấu hình hệ thống. | [ ] |

---

## F13 - Quản trị

### 1. Dashboard & Báo cáo quản trị
| Kịch bản | Chi tiết | Trạng thái |
| :--- | :--- | :---: |
| **Đăng nhập Dashboard** | Đăng nhập tài khoản Admin → Truy cập thành công và xem đầy đủ bảng dữ liệu thống kê quản trị. | [ ] |
| **Xử lý khiếu nại (Report)**| Người dùng báo cáo (report) bài đăng vi phạm → Tài khoản Admin nhận được thông báo khiếu nại để kiểm duyệt và xử lý. | [ ] |

### 2. Gửi thông báo hệ thống (System Notification)
| Kịch bản | Chi tiết | Trạng thái |
| :--- | :--- | :---: |
| **Phát sóng từ Admin** | Đăng nhập tài khoản Admin soạn thông báo chung gửi toàn hệ thống → Kiểm tra các tài khoản User nhận được Push Notification. | [ ] |

---

## F14 - Backend (Cloud Functions)

### 1. Tự động Trigger Push Notification (`index.js`)
| Kịch bản | Chi tiết | Trạng thái |
| :--- | :--- | :---: |
| **Kích hoạt tin nhắn** | Tài khoản A nhắn tin cho B (trong khi máy B tắt/khoá app) → Kiểm tra log Backend xem có tự động trigger bắn FCM thành công không. | [ ] |

### 2. Tốc độ yêu cầu (Rate Limiting - Chống Spam)
| Kịch bản | Chi tiết | Trạng thái |
| :--- | :--- | :---: |
| **Chống spam thông báo** | Thử gửi liên tục nhiều tin nhắn trong thời gian ngắn → Backend tự động giới hạn và tối ưu số lượng Push gửi đi trong 1 phút. | [ ] |
| **Chống spam yêu cầu AI** | Nhấn gọi trợ lý AI liên tục nhiều lần trong vài giây → Backend chặn yêu cầu và trả về lỗi HTTP 429 để tối ưu chi phí API. | [ ] |

### 3. Bảo mật khóa API (Gemini API Key Security)
| Kịch bản | Chi tiết | Trạng thái |
| :--- | :--- | :---: |
| **Yêu cầu AI gián tiếp** | Thực hiện chức năng AI Rewrite → Kiểm tra các gói tin mạng (Network) xem API Key có được giấu kín và gọi qua Cloud Function không. | [ ] |

---

## F15 - Bảo mật dữ liệu (Security Rules)

### 1. Phân quyền cơ sở dữ liệu (`firestore.rules`)
| Kịch bản | Chi tiết | Trạng thái |
| :--- | :--- | :---: |
| **Quyền riêng tư người dùng**| Sử dụng công cụ bên ngoài (ví dụ Postman) gọi API Database không kèm token → Hệ thống từ chối truy cập (Permission Denied). | [ ] |
| **Quyền đọc tin nhắn cuộc chat**| Tài khoản C cố ý truy cập ID phòng chat của A và B → Rules chặn truy cập, chỉ cho phép thành viên thuộc `participants` đọc tin nhắn. | [ ] |

### 2. Phân quyền lưu trữ tệp tin (`storage.rules`)
| Kịch bản | Chi tiết | Trạng thái |
| :--- | :--- | :---: |
| **Quyền tải lên (Upload)** | Kiểm tra chỉ cho phép các tài khoản đã xác thực (Authenticated) tải tệp tin/hình ảnh lên Storage. | [ ] |
| **Giới hạn kích thước/loại file**| Thử upload file nặng (>50MB) hoặc định dạng nguy hại (.exe, .sh) → Rules chặn upload thành công để bảo mật hệ thống. | [ ] |
