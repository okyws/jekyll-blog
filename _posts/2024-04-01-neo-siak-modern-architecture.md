---
layout: post
title: "Neo SIAK: Merancang Arsitektur Akademik Modern"
date: 2024-04-01 09:00:00 +0700
categories: [Project, Architecture, Laravel]
image: /assets/banner.jpg
description: "Keputusan arsitektural di balik modernisasi sistem akademik universitas menggunakan Laravel dan React."
---

Skalabilitas dan kemudahan pemeliharaan (*maintainability*) adalah dua pilar utama dalam pengembangan sistem perusahaan skala besar. **Neo SIAK** dikembangkan sebagai respons terhadap kebutuhan Universitas Langlangbuana untuk memodernisasi arsitektur sistem informasi akademik mereka agar lebih adaptif terhadap beban trafik tinggi.

Proyek ini menandai transisi penting dari arsitektur monolitik menuju pendekatan **decoupled** yang lebih modular.

### Tantangan Arsitektur Monolitik
Sistem *legacy* yang ada menggabungkan logika bisnis dan tampilan antarmuka dalam satu basis kode (*server-side rendered*). Pendekatan ini memiliki beberapa kelemahan fundamental:
1.  **Scalability Limitations:** Proses rendering halaman membebani server secara signifikan, terutama saat terjadi lonjakan trafik (misalnya periode KRS).
2.  **Tightly Coupled Code:** Ketergantungan antar modul yang tinggi menyulitkan proses pengembangan fitur baru dan meningkatkan risiko regresi.

### Strategi Modernisasi: Arsitektur Decoupled
Solusi yang diimplementasikan adalah pemisahan tegas antara backend dan frontend:

*   **API-First Backend:** Menggunakan **Laravel** semata-mata sebagai penyedia RESTful API. Pendekatan ini memastikan logika bisnis terpusat, konsisten, dan dapat diakses oleh berbagai platform klien (Web, Mobile). Dokumentasi API dikelola secara ketat menggunakan **Swagger** untuk menjamin standarisasi komunikasi antar tim.
*   **Client-Side Rendering:** Implementasi **React** di sisi frontend memindahkan beban rendering ke browser pengguna. Ini tidak hanya mengurangi beban CPU server secara drastis, tetapi juga memungkinkan interaktivitas yang lebih responsif.
    ```javascript
    // Validasi input di sisi klien mengurangi round-trip request ke server
    const validateSelection = (credits, selected) => {
        if (credits + selected > maxCredits) return false;
        return true;
    };
    ```

### Kesimpulan
Keputusan arsitektural untuk memisahkan frontend dan backend meletakkan fondasi yang kuat bagi pengembangan sistem jangka panjang. Struktur ini memungkinkan tim pengembang untuk bekerja secara paralel dengan lebih efisien, sekaligus meningkatkan stabilitas sistem saat menghadapi beban operasional puncak.
