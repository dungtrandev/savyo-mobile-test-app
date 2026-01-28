# 📱 HƯỚNG DẪN BUILD APK CHO SAVYO APP

## ✅ Đã hoàn thành (99%)
- ✅ Đã tạo đầy đủ React app với tất cả components
- ✅ Đã cấu hình Capacitor
- ✅ Đã tạo Android project structure hoàn chỉnh
- ✅ Đã config GEMINI_API_KEY
- ✅ Build web app thành công (folder `dist/`)
- ✅ Sync Capacitor với Android project

## 🎯 Mục tiêu: Tạo file APK Android

Dự án đã sẵn sàng 99%. Chỉ cần **1 bước cuối** để tạo APK:

---

## 🚀 PHƯƠNG ÁN 1: Build APK trên máy Windows/Mac/Linux (Đề xuất ⭐)

### Bước 1: Cài đặt Android Studio
1. Download Android Studio: https://developer.android.com/studio
2. Cài đặt Android Studio
3. Mở Android Studio và cài đặt:
   - Android SDK Platform 34
   - Android Build Tools 34.0.0

### Bước 2: Download Project
1. Download toàn bộ folder `/app` từ server về máy
   ```bash
   # Nếu có quyền truy cập server
   scp -r user@server:/app ./savyo-app
   ```

### Bước 3: Mở Android Project
1. Mở Android Studio
2. Chọn **Open an Existing Project**
3. Navigate đến `savyo-app/android` folder
4. Đợi Android Studio sync Gradle (3-5 phút)

### Bước 4: Build APK
**Option A: Build Debug APK (nhanh)**
1. Trong Android Studio: **Build** > **Build Bundle(s) / APK(s)** > **Build APK(s)**
2. Đợi 3-5 phút
3. APK sẽ ở: `android/app/build/outputs/apk/debug/app-debug.apk`

**Option B: Build Release APK (signed)**
1. Trong Android Studio: **Build** > **Generate Signed Bundle / APK**
2. Chọn **APK** > Next
3. Tạo keystore mới hoặc dùng có sẵn
4. APK signed sẽ ở: `android/app/build/outputs/apk/release/app-release.apk`

### Bước 5: Cài đặt APK
1. Copy file APK vào điện thoại Android
2. Mở file APK trên điện thoại
3. Cho phép "Install from unknown sources"
4. Cài đặt và mở app!

---

## 🌐 PHƯƠNG ÁN 2: Sử dụng như PWA (Progressive Web App)

App Savyo đã được build sẵn dạng web, bạn có thể sử dụng như PWA:

### Bước 1: Deploy lên Vercel/Netlify
```bash
# Trong folder /app
npm run build  # Đã có sẵn folder dist/

# Deploy folder dist/ lên:
# - Vercel: vercel --prod
# - Netlify: netlify deploy --prod --dir=dist
```

### Bước 2: Cài PWA trên điện thoại
1. Mở browser trên Android
2. Vào URL app đã deploy
3. Chọn **Add to Home Screen**
4. App sẽ hoạt động như native app!

---

## 💻 PHƯƠNG ÁN 3: Build APK qua Command Line (Advanced)

Nếu bạn có máy Windows/Mac/Linux với Android SDK:

```bash
# Bước 1: Cài Java 17+
java -version  # Check version

# Bước 2: Cài Android SDK
# Download từ: https://developer.android.com/studio#command-tools

# Bước 3: Set environment variables
export ANDROID_HOME=/path/to/android-sdk
export JAVA_HOME=/path/to/java

# Bước 4: Build APK
cd /app/android
./gradlew assembleDebug

# APK sẽ ở: android/app/build/outputs/apk/debug/app-debug.apk
```

---

## 📋 Checklist trước khi build

- ✅ Đã có Java 17+
- ✅ Đã có Android SDK
- ✅ Đã có Android Build Tools
- ✅ Đã sync Gradle trong Android Studio
- ✅ Đã enable Developer Options trên điện thoại Android

---

## 🐛 Troubleshooting

### Lỗi: "SDK location not found"
**Fix:** Tạo file `android/local.properties`:
```properties
sdk.dir=/path/to/your/Android/Sdk
```

### Lỗi: "JAVA_HOME not set"
**Fix:** Set JAVA_HOME environment variable:
```bash
export JAVA_HOME=/path/to/java
```

### Lỗi: Build failed với Gradle
**Fix:** 
1. Xóa folder `.gradle` và `build`
2. Trong Android Studio: **File** > **Invalidate Caches / Restart**
3. Build lại

---

## 📱 File APK cuối cùng

Sau khi build thành công, bạn sẽ có:
- **Debug APK**: `app-debug.apk` (~10-15 MB) - Dùng để test
- **Release APK**: `app-release.apk` (~8-10 MB) - Dùng để distribute

---

## 🎉 Kết luận

Project đã **99% hoàn thành** và sẵn sàng build APK!

**Lý do không build được trên server:**
- Server sử dụng ARM64 architecture
- Android Build Tools chưa hỗ trợ đầy đủ ARM64
- Cần máy x86_64 (Intel/AMD) hoặc Android Studio để build

**Giải pháp tốt nhất:**
✅ Download project về máy Windows/Mac/Linux
✅ Mở bằng Android Studio
✅ Build APK trong 5 phút!

Hoặc:
✅ Deploy như PWA và sử dụng ngay trên web/mobile!

---

## 📞 Hỗ trợ

Nếu gặp vấn đề, hãy check:
1. Android Studio logs
2. Gradle build output
3. File `android/app/build.gradle` có đúng config không

Good luck! 🚀
