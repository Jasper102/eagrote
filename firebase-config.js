export const firebaseConfig = {
            apiKey: "AIzaSyAooeR583cIaLrz_YR7ubwvANQLAIVAxjI",
            authDomain: "eagrote-11bcc.firebaseapp.com",
            projectId: "eagrote-11bcc",
            storageBucket: "eagrote-11bcc.firebasestorage.app",
            messagingSenderId: "1058293089817",
            appId: "1:1058293089817:web:13bf31459ff878c38f4c88"
        };

// 僅允許清單內的 Google 帳號開啟管理後台（正式權限仍須由 Firestore 安全規則把關）
export const allowedAdminEmails = [
            "eagrote.tw@gmail.com",
            "jasperhclin@gmail.com"
        ];
