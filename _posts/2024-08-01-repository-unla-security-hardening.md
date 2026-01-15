---
layout: post
title: "Hardening Legacy Systems: Mengamankan Repositori Universitas"
date: 2024-08-01 09:00:00 +0700
categories: [Project, Security, PHP]
image: /assets/banner.jpg
description: "Mengimplementasikan 2FA dan langkah anti-XSS untuk mengamankan sistem perpustakaan universitas (SLiMS)."
---

Keamanan data akademik merupakan prioritas absolut bagi institusi pendidikan tinggi. Pada proyek **Repository Unla**, fokus pengerjaan bukan sekadar pemeliharaan fungsional, melainkan penguatan postur keamanan (*security hardening*) pada sistem repositori berbasis SLiMS.

Tujuan utamanya adalah memitigasi risiko keamanan siber dan menjamin integritas aset intelektual universitas sesuai standar industri.

### Identifikasi Risiko Keamanan
Melalui proses audit awal, teridentifikasi beberapa celah pada konfigurasi standar yang memerlukan penanganan segera:
1.  **Authentication Weakness:** Sistem login standar rentan terhadap upaya *brute-force* karena hanya mengandalkan faktor autentikasi tunggal.
2.  **Input Validation:** Kurangnya mekanisme sanitasi yang ketat pada input pengguna membuka potensi serangan *Cross-Site Scripting (XSS)*.
3.  **Credential Management:** Kebijakan kata sandi yang lemah meningkatkan risiko kompromi akun administratif.

### Implementasi Defense in Depth
Pendekatan keamanan berlapis diterapkan untuk meminimalkan permukaan serangan (*attack surface*):

*   **Two-Factor Authentication (2FA):** Integrasi protokol **TOTP (Time-based One-Time Password)** diwajibkan untuk akses level administrator. Ini memberikan lapisan pertahanan krusial bahkan jika kredensial utama terekspos.
    ```php
    // Verifikasi OTP sebelum memberikan sesi akses
    if (!$google2fa->verifyKey($user->secret, $otpInput)) {
        throw new AuthenticationException("Kode autentikasi tidak valid.");
    }
    ```
*   **Strict Input Sanitization:** Implementasi *custom middleware* untuk membersihkan seluruh data input dari karakter berbahaya sebelum diproses oleh aplikasi, mencegah injeksi kode berbahaya.
*   **Password Policy Enforcement:** Sistem kini memvalidasi kompleksitas kata sandi baru menggunakan algoritma *entropy* untuk memastikan standar kekuatan yang memadai.

### Kesimpulan
Langkah-langkah *hardening* yang diterapkan pada Repository Unla telah secara signifikan meningkatkan level keamanan sistem. Dengan menutup celah kerentanan utama dan menerapkan standar autentikasi modern, integritas data universitas kini terlindungi dengan lebih baik.
