# 📱 Savyo - Ứng dụng Cashback Android

<div align="center">
  <img src="https://cdn-icons-png.flaticon.com/512/2535/2535556.png" width="120" alt="Savyo Logo"/>
  <h3>Ứng dụng hoàn tiền & quản lý chi tiêu thông minh</h3>
</div>

---

## ✨ Tính năng

- 🏠 **Trang chủ**: AI chatbot hỗ trợ, thống kê cashback
- 🎁 **Ưu đãi**: Danh sách deals hot từ Shopee, Lazada, Tiki, TikTok
- 💰 **Ví tiền**: Quản lý số dư, lịch sử giao dịch, biểu đồ
- 👤 **Tài khoản**: Cài đặt, dark mode, đa ngôn ngữ (Việt/English)
- 🤖 **AI Assistant**: Gemini AI tích hợp sẵn
- 🎨 **UI/UX**: Thiết kế hiện đại, smooth animations

---

## 📁 Cấu trúc Project

```
/app/
├── android/                 # ✅ Android native project (Capacitor)
├── dist/                    # ✅ Built web app
├── components/              # ✅ React components
│   ├── Layout.tsx
│   └── UI.tsx
├── pages/                   # ✅ App pages
│   ├── Home.tsx
│   ├── Wallet.tsx
│   ├── Deals.tsx
│   └── Account.tsx
├── App.tsx                  # ✅ Main app component
├── index.tsx                # ✅ Entry point
├── types.ts                 # ✅ TypeScript types
├── index.css                # ✅ Global styles
├── .env.local               # ✅ Environment variables (GEMINI_API_KEY)
├── capacitor.config.ts      # ✅ Capacitor configuration
├── package.json             # ✅ Dependencies
├── build-apk.sh            # 🚀 Quick build script
├── BUILD_APK_GUIDE.md      # 📖 Chi tiết hướng dẫn build APK
└── README_ANDROID.md       # 📄 File này
```

---

## 🎯 Trạng thái Project: **99% Hoàn thành** ✅

### ✅ Đã hoàn thành
- [x] React app với đầy đủ UI/UX
- [x] Components: Layout, UI, All pages
- [x] Gemini AI integration
- [x] Capacitor configuration
- [x] Android project structure
- [x] Web app build (dist/)
- [x] Capacitor sync
- [x] Environment setup (.env.local)

### 🔄 Còn lại
- [ ] Build APK file (cần máy local với Android Studio hoặc Android SDK)

---

## 🚀 3 CÁCH ĐỂ SỬ DỤNG SAVYO APP

### **Phương án 1: Build APK trên máy local (Đề xuất ⭐)**

#### Yêu cầu:
- Windows/Mac/Linux
- Android Studio hoặc Android SDK
- Java 17+

#### Các bước:

```bash
# 1. Download project về máy
git clone <repository-url>
cd savyo-app

# 2. Chạy build script
chmod +x build-apk.sh
./build-apk.sh

# 3. APK sẽ ở: android/app/build/outputs/apk/debug/app-debug.apk
```

**Hoặc dùng Android Studio:**
1. Mở Android Studio
2. Open project → Chọn folder `android/`
3. Build → Build Bundle(s) / APK(s) → Build APK(s)
4. Đợi 3-5 phút → APK sẵn sàng!

📖 **Chi tiết:** Xem file `BUILD_APK_GUIDE.md`

---

### **Phương án 2: Sử dụng như PWA (Progressive Web App)**

Ứng dụng đã được build sẵn dạng web, có thể deploy ngay!

```bash
# Deploy lên Vercel
vercel --prod

# Hoặc Netlify
netlify deploy --prod --dir=dist

# Hoặc serve local
npx serve dist
```

Sau khi deploy:
1. Mở URL trên điện thoại Android
2. Chrome → Menu → "Add to Home Screen"
3. App hoạt động như native app! 📱

---

### **Phương án 3: Run Development Mode**

Test app trên trình duyệt:

```bash
# Cài dependencies (nếu chưa)
yarn install

# Chạy dev server
yarn dev

# Mở http://localhost:3000
```

---

## 🛠️ Tech Stack

- **Frontend**: React 19 + TypeScript + Vite
- **UI Framework**: Tailwind CSS
- **Mobile Wrapper**: Capacitor 7
- **AI Integration**: Google Gemini AI
- **Charts**: Recharts
- **Icons**: Lucide React

---

## 📦 Build APK nhanh (Quick Guide)

### Trên Windows:

```powershell
# 1. Cài Android Studio từ: https://developer.android.com/studio
# 2. Mở Android Studio
# 3. Open project → Chọn folder android/
# 4. Build → Build APK
# 5. Done! ✅
```

### Trên Mac/Linux:

```bash
# 1. Cài Android SDK và Java 17+
export ANDROID_HOME=/path/to/android-sdk
export JAVA_HOME=/path/to/java

# 2. Build APK
cd android
./gradlew assembleDebug

# 3. APK ở: app/build/outputs/apk/debug/app-debug.apk
```

---

## 🔧 Configuration

### Environment Variables (`.env.local`):
```bash
GEMINI_API_KEY=your_gemini_api_key_here
```

### Capacitor Config (`capacitor.config.ts`):
```typescript
{
  appId: 'com.savyo.app',
  appName: 'Savyo',
  webDir: 'dist'
}
```

---

## 📱 APK Installation

1. Copy file `app-debug.apk` hoặc `app-release.apk` vào điện thoại
2. Mở file APK
3. Cho phép "Install from unknown sources" nếu cần
4. Cài đặt và mở app!
5. Enjoy Savyo! 🎉

---

## ❓ Troubleshooting

### ❌ Lỗi: "SDK location not found"
```bash
# Tạo file android/local.properties
echo "sdk.dir=/path/to/android-sdk" > android/local.properties
```

### ❌ Lỗi: "JAVA_HOME not set"
```bash
# Linux/Mac
export JAVA_HOME=/usr/lib/jvm/java-17-openjdk

# Windows
set JAVA_HOME=C:\Program Files\Java\jdk-17
```

### ❌ Build failed với Gradle
```bash
# Clear cache và rebuild
cd android
./gradlew clean
./gradlew assembleDebug --refresh-dependencies
```

---

## 🌟 Features Highlight

| Feature | Description | Status |
|---------|-------------|--------|
| 🏠 Home Page | Dashboard + AI Chat | ✅ Done |
| 🎁 Deals | Hot deals from e-commerce | ✅ Done |
| 💰 Wallet | Balance + Transactions + Charts | ✅ Done |
| 👤 Account | Settings + Dark Mode + i18n | ✅ Done |
| 🤖 AI Assistant | Gemini AI integration | ✅ Done |
| 📱 PWA Support | Add to Home Screen | ✅ Done |
| 🌙 Dark Mode | Theme toggle | ✅ Done |
| 🌐 i18n | Vietnamese + English | ✅ Done |
| 📊 Charts | Transaction statistics | ✅ Done |

---

## 📞 Support

Nếu gặp vấn đề khi build APK:

1. Kiểm tra Android Studio logs
2. Xem file `BUILD_APK_GUIDE.md` để biết chi tiết
3. Ensure Java 17+ và Android SDK được cài đúng
4. Try clean build: `./gradlew clean assembleDebug`

---

## 🎉 Kết luận

**Project đã 99% hoàn thành!** 🚀

Chỉ cần 1 bước cuối: Build APK trên máy có Android Studio hoặc Android SDK.

**Lý do không build được trên server:**
- Server sử dụng ARM64 architecture
- Android Build Tools chỉ hỗ trợ đầy đủ x86_64

**Giải pháp:**
✅ Download về máy Windows/Mac/Linux → Build bằng Android Studio (5 phút)
✅ Hoặc deploy như PWA và dùng ngay!

---

<div align="center">
  <p>Made with ❤️ for Vietnamese users</p>
  <p>Savyo v1.0.0</p>
</div>
