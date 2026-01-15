---
layout: post
title: "Git Cherry-Pick: Cara Pintar Mengambil Commit Tertentu"
date: 2025-07-12 09:00:00 +0700
categories: [Tutorial, Git]
tags: [git, cherry-pick, version-control, workflow]
image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&q=80&w=2000"
description: "Panduan lengkap git cherry-pick untuk mengambil commit spesifik dari branch lain tanpa harus merge semua."
---

Pernah nggak kamu butuh satu commit spesifik dari branch lain tapi nggak mau merge semua? Cherry-pick adalah solusinya.

---

## Apa Itu Cherry-Pick?

`git cherry-pick` adalah cara untuk mengambil (copy) commit tertentu dari satu branch ke branch lain. Beda dengan merge yang ambil **semua** commit, cherry-pick cuma ambil yang **kamu pilih**.

**Analogi sederhana:**
- **Merge** = Ambil semua buah di keranjang
- **Cherry-pick** = Pilih cuma ceri yang bagus

---

## Kapan Pakai Cherry-Pick?

**Use Case Umum:**
- Hotfix di production tapi development branch sudah jauh berbeda
- Ambil feature tertentu dari branch eksperimen tanpa merge semuanya
- Pindahin commit yang salah masuk ke branch lain
- Backport bug fix ke versi lama aplikasi
- Ambil commit dari PR yang ditolak (tapi ada commit bagus di dalamnya)

---

## Syntax Dasar

```bash
# Cherry-pick satu commit
git cherry-pick <commit-hash>

# Cherry-pick beberapa commit sekaligus
git cherry-pick <commit-1> <commit-2> <commit-3>

# Cherry-pick range commit (dari A sampai B)
git cherry-pick A..B

# Cherry-pick dengan edit message
git cherry-pick <commit-hash> --edit

# Cherry-pick tanpa commit langsung (review dulu)
git cherry-pick <commit-hash> --no-commit
```

---

## Contoh Praktis

### Scenario 1: Hotfix Production

```bash
# 1. Cek commit yang mau diambil dari branch hotfix
git log hotfix --oneline
# abc1234 Fix critical payment bug
# def5678 Update payment gateway config

# 2. Pindah ke branch production
git checkout production

# 3. Cherry-pick hanya bug fix (tanpa config)
git cherry-pick abc1234

# 4. Push ke production
git push origin production
```

### Scenario 2: Ambil Feature dari Experimental Branch

```bash
# 1. Lihat commit di branch experimental
git log experimental --oneline --graph
# a1b2c3d Add dark mode toggle
# e4f5g6h Add animation library
# i7j8k9l Refactor CSS structure

# 2. Kamu cuma mau dark mode, bukan yang lain
git checkout main
git cherry-pick a1b2c3d

# 3. Selesai! Dark mode sekarang ada di main
```

### Scenario 3: Pindahkan Commit yang Salah Branch

```bash
# Kamu commit di main, harusnya di feature branch
git checkout main
git log --oneline -n 1
# abc1234 Add new feature (SALAH BRANCH!)

# 1. Bikin branch baru dari commit ini
git branch feature-new abc1234

# 2. Hapus dari main
git reset --hard HEAD~1

# 3. Pindah ke feature branch
git checkout feature-new
```

### Scenario 4: Backport Bug Fix ke Versi Lama

```bash
# Bug fix ada di v2.0, tapi v1.5 masih dipake user
git checkout v1.5-branch
git cherry-pick <bugfix-commit-hash>
git push origin v1.5-branch
```

---

## Mengatasi Conflict saat Cherry-Pick

Cherry-pick bisa conflict kalau ada perubahan di baris yang sama.

**Langkah-langkah:**

```bash
# Kalau ada conflict, Git akan berhenti
# Auto-merge failed; fix conflicts and then commit the result.

# 1. Cek file yang conflict
git status

# 2. Edit manual, pilih mana yang mau dipakai
# (Buka file, cari marker <<<<< dan >>>>>)

# 3. Setelah selesai edit
git add .

# 4. Lanjutkan cherry-pick
git cherry-pick --continue

# Atau kalau mau batalkan
git cherry-pick --abort
```

**Tips Resolve Conflict:**
- Pakai IDE/editor yang support merge conflict (VS Code, IntelliJ)
- Cek context sekitar conflict - jangan asal pilih
- Test kode setelah resolve

---

## Cherry-Pick dengan Options

### 1. Preview Sebelum Commit

```bash
# Cherry-pick tapi jangan commit dulu
git cherry-pick <hash> --no-commit

# Review perubahan
git diff --staged

# Kalau OK, baru commit manual
git commit -m "Cherry-picked: feature X"

# Kalau nggak OK, batalkan
git reset --hard HEAD
```

### 2. Edit Commit Message

```bash
# Cherry-pick dengan edit message
git cherry-pick <hash> --edit

# Editor akan kebuka, edit sesuka hati
```

### 3. Tambah Info ke Commit Message

```bash
# Otomatis tambah "(cherry picked from commit ...)"
git cherry-pick -x <hash>

# Contoh hasilnya:
# Original commit message
#
# (cherry picked from commit abc1234def5678)
```

### 4. Cherry-Pick Multiple Commits

```bash
# Satu per satu
git cherry-pick abc1234 def5678 ghi9012

# Range (A sampai B, tidak termasuk A)
git cherry-pick A..B

# Range (termasuk A)
git cherry-pick A^..B
```

---

## Advanced Use Cases

### Cherry-Pick dari Remote Branch

```bash
# 1. Fetch dulu
git fetch origin

# 2. Cherry-pick dari remote
git cherry-pick origin/feature-branch

# Atau dari commit tertentu
git log origin/feature-branch --oneline
git cherry-pick <commit-hash>
```

### Cherry-Pick dengan Conflict Strategy

```bash
# Pakai strategi "theirs" (ambil versi yang di-cherry-pick)
git cherry-pick -X theirs <hash>

# Pakai strategi "ours" (pertahankan versi kita)
git cherry-pick -X ours <hash>
```

### Cherry-Pick ke Multiple Branches

```bash
# Scenario: Bug fix perlu di semua branch
for branch in v1.0 v1.5 v2.0 main; do
  git checkout $branch
  git cherry-pick abc1234
  git push origin $branch
done
```

---

## Kesalahan Umum & Solusinya

### 1. "Cherry-Pick Conflict Hell"

**Problem:** Conflict bertubi-tubi saat cherry-pick banyak commit.

**Solusi:**
```bash
# Kalau conflict terlalu banyak, mending merge biasa atau rebase
git cherry-pick --abort

# Atau cherry-pick satu-satu dengan hati-hati
git cherry-pick abc1234
# resolve conflict
git cherry-pick --continue
```

### 2. Cherry-Pick Commit yang Depend on Commit Lain

**Problem:** Commit yang di-cherry-pick butuh commit sebelumnya.

**Solusi:**
```bash
# Cherry-pick semua commit yang dibutuhkan
git cherry-pick A B C D

# Atau pakai range
git cherry-pick A^..D
```

### 3. Duplicate Commits

**Problem:** Cherry-pick bikin commit duplikat (beda hash tapi isi sama).

**Pencegahan:**
- Biasain pakai `git cherry-pick -x` supaya ada marker
- Track manual commit mana yang udah di-cherry-pick
- Pakai git log untuk cek sebelum cherry-pick

---

## Best Practices

### 1. Dokumentasi

```bash
# Selalu tambah context kenapa cherry-pick
git cherry-pick -x <hash>
git commit --amend
# Edit message: "Cherry-pick <feature>: <reason>"
```

### 2. Testing

Selalu test setelah cherry-pick, terutama kalau ada conflict.

```bash
# Setelah cherry-pick
npm test
# atau
make test
```

### 3. Komunikasi Tim

Kalau cherry-pick ke branch shared, kasih tau tim:
- Commit apa yang di-cherry-pick
- Kenapa perlu cherry-pick
- Branch mana aja yang affected

### 4. Alternative: Rebase vs Cherry-Pick

**Pakai Cherry-Pick kalau:**
- Cuma butuh beberapa commit tertentu
- Commit dari branch yang nggak related
- Hotfix urgent ke production

**Pakai Rebase/Merge kalau:**
- Butuh semua commit dari branch
- Branch yang related (misal feature branch ke main)
- Mau maintain linear history

---

## Cheat Sheet

```bash
# Basic
git cherry-pick <hash>              # Cherry-pick 1 commit
git cherry-pick <hash1> <hash2>     # Multiple commits
git cherry-pick A..B                # Range (tidak termasuk A)
git cherry-pick A^..B               # Range (termasuk A)

# Options
git cherry-pick <hash> --no-commit  # Preview dulu
git cherry-pick <hash> --edit       # Edit message
git cherry-pick -x <hash>           # Tambah marker
git cherry-pick -n <hash>           # Alias --no-commit

# Conflict handling
git cherry-pick --continue          # Lanjut setelah resolve
git cherry-pick --abort             # Batalkan
git cherry-pick --quit              # Stop tapi keep changes

# Strategy
git cherry-pick -X theirs <hash>    # Prefer incoming changes
git cherry-pick -X ours <hash>      # Prefer current changes
```

---

## Kesimpulan

Cherry-pick adalah tool powerful untuk:
- Ambil commit spesifik tanpa merge semua
- Hotfix cepat ke multiple branches
- Backport features/fixes
- Pindahin commit yang salah branch

**Key Takeaways:**
- Cherry-pick = copy commit, bukan move
- Bisa conflict seperti merge/rebase
- Pakai `-x` untuk tracking
- Komunikasi dengan tim penting

Happy cherry-picking!
