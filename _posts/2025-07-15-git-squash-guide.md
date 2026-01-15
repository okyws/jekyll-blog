---
layout: post
title: "Git Squash:Cara Merapikan Histori Commit Sebelum Merge"
date: 2025-07-15 09:00:00 +0700
categories: [Tutorial, Git]
tags: [git, squash, rebase, version-control, clean-history]
image: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?auto=format&fit=crop&q=80&w=2000"
description: "Panduan lengkap git squash untuk menggabungkan multiple commits jadi satu dan membuat commit history yang bersih."
---

Commit history kamu berantakan dengan puluhan "WIP", "fix typo", "oops"? Squash adalah solusinya untuk bikin commit history lebih bersih dan professional.

---

## Apa Itu Squash?

Squash adalah **menggabungkan beberapa commit menjadi satu commit**. Berguna banget untuk bikin histori Git lebih bersih dan mudah dibaca.

**Before Squash:**
```
e4f5g6h oops typo
a1b2c3d fix again
7h8i9j0 fix bug
4k5l6m7 WIP: login feature
1n2o3p4 initial login
```

**After Squash:**
```
abc1234 Implement user login with validation and error handling
```

---

## Kapan Pakai Squash?

**Use Case Umum:**
- Commit WIP (Work In Progress) yang terlalu banyak
- Sebelum merge PR supaya histori lebih rapi
- Fix typo atau commit kecil yang nggak penting sendiri
- Gabungin commit "oops forgot this" dengan commit utamanya
- Cleanup sebelum push ke branch shared/public

**Kapan JANGAN pakai Squash:**
- Di branch public yang banyak orang pakai
- Commit yang sudah di-merge ke main
- History yang penting untuk audit/compliance

---

## 3 Metode Squash

### Metode 1: Interactive Rebase (Paling Fleksibel)

**Paling powerful dan most recommended.**

```bash
# Squash 3 commit terakhir
git rebase -i HEAD~3

# Atau squash dari commit tertentu sampai sekarang
git rebase -i <commit-hash>
```

**Editor akan kebuka dengan list commit:**

```bash
pick abc1234 Add login feature
pick def5678 Fix login bug
pick ghi9012 Update login UI

# Ganti 'pick' jadi 'squash' atau 's' untuk commit yang mau digabung
pick abc1234 Add login feature
squash def5678 Fix login bug
squash ghi9012 Update login UI
```

**Save, lalu Git akan minta kamu edit message gabungan:**

```bash
# Ini adalah gabungan dari 3 commits:
# - Add login feature
# - Fix login bug
# - Update login UI

# Tulis message baru yang lebih deskriptif
Implement complete login feature with bug fixes and UI improvements
```

**Interactive Rebase Commands:**
- `pick` (p) = Pakai commit
- `squash` (s) = Gabung dengan commit sebelumnya
- `fixup` (f) = Gabung tapi buang commit message
- `edit` (e) = Pause untuk edit commit
- `drop` (d) = Hapus commit
- `reword` (r) = Edit commit message tanpa ubah isi

### Metode 2: Soft Reset (Lebih Simpel)

**Paling simple, tapi kurang fleksibel.**

```bash
# 1. Reset 3 commit terakhir tapi JANGAN hapus perubahan
git reset --soft HEAD~3

# 2. Sekarang semua perubahan dari 3 commit itu ada di staging
git status

# 3. Commit ulang jadi 1
git commit -m "Complete login feature implementation"
```

**Kapan pakai:**
- Squash semua commit terakhir jadi 1
- Gak perlu pilih-pilih commit mana yang digabung
- Simple workflow

### Metode 3: Squash saat Merge (Git Workflow)

**Cocok untuk feature branch workflow.**

```bash
# Saat merge branch feature ke main
git checkout main
git merge --squash feature-login

# Semua commit dari feature-login jadi 1 commit di main
git commit -m "Add login feature"
```

**Keuntungan:**
- Main branch tetap bersih (1 feature = 1 commit)
- Feature branch bisa tetap commit sesuka hati
- Cocok untuk team workflow

---

## Contoh Praktis Squash

### Scenario 1: Rapihkan Branch Sebelum PR

```bash
# Commit history kamu berantakan:
git log --oneline
# e4f5g6h oops typo
# a1b2c3d fix again
# 7h8i9j0 fix bug
# 4k5l6m7 WIP: login feature
# 1n2o3p4 initial login

# 1. Interactive rebase untuk 5 commit terakhir
git rebase -i HEAD~5

# 2. Di editor, ubah jadi:
pick 1n2o3p4 initial login
squash 4k5l6m7 WIP: login feature
squash 7h8i9j0 fix bug
squash a1b2c3d fix again
squash e4f5g6h oops typo

# 3. Save, edit message jadi 1 yang bagus
# "Implement user login with validation and error handling"

# 4. Force push (hati-hati, pastikan branch cuma kamu yang pakai)
git push origin feature-login --force-with-lease
```

### Scenario 2: Gabungin Commit Lokal Sebelum Push

```bash
# Kamu punya 4 commit lokal belum di-push
git log origin/main..HEAD --oneline
# abc1234 add feature
# def5678 fix typo
# ghi9012 update docs
# jkl3456 refactor code

# Opsi A: Soft Reset
git reset --soft HEAD~4
git commit -m "Add new feature with documentation and refactoring"

# Opsi B: Interactive Rebase
git rebase -i HEAD~4
# Squash all into one

# Push
git push origin your-branch
```

### Scenario 3: Squash hanya Commit Tertentu

```bash
# History:
# e - Fix critical bug (KEEP)
# d - typo (SQUASH)
# c - Add feature B (KEEP)
# b - WIP (SQUASH)
# a - Add feature A (KEEP)

git rebase -i HEAD~5

# Di editor:
pick a Add feature A
squash b WIP
pick c Add feature B
squash d typo
pick e Fix critical bug
```

### Scenario 4: Feature Branch Workflow

```bash
# Di feature branch, commit sesuka hati
git checkout -b feature/user-profile
git commit -m "WIP"
git commit -m "add avatar"
git commit -m "fix css"
git commit -m "final touches"

# Sebelum merge ke main, squash
git checkout main
git merge --squash feature/user-profile
git commit -m "feat: Add user profile page with avatar upload"

# Main tetap bersih!
git push origin main
```

---

## Squash vs Fixup

**Squash:**
- Gabung commit + gabung message
- Bisa edit message gabungan
- Pakai kalau mau message deskriptif

```bash
pick abc1234 Add feature
squash def5678 Fix bug
# Result: Gabungan message dari keduanya
```

**Fixup:**
- Gabung commit + BUANG message commit kedua
- Otomatis pakai message commit pertama
- Pakai kalau commit kedua cuma fix typo/kecil

```bash
pick abc1234 Add feature
fixup def5678 Fix typo
# Result: "Add feature" (message dari abc1234 aja)
```

---

## Advanced Squash Techniques

### 1. Squash dengan Autosquash

```bash
# Saat commit fix, pakai --fixup
git commit --fixup=abc1234

# Nanti saat rebase, otomatis di-squash
git rebase -i --autosquash HEAD~5
```

### 2. Squash All Commits in Branch

```bash
# Squash semua commit di feature branch
git checkout feature-branch
git reset --soft main
git commit -m "feat: Complete feature implementation"
```

### 3. Squash Merge dengan Custom Message

```bash
git merge --squash feature-branch
git commit  # Editor kebuka, tulis message lengkap
```

---

## Mengatasi Masalah saat Squash

### 1. "Squash Hilangkan Commit Penting"

**Problem:** Squash semua termasuk commit yang harusnya terpisah.

**Solusi:**
```bash
# Jangan squash semua, pilih yang related aja
pick abc1234 Add payment feature
pick def5678 Add refund feature
squash ghi9012 Fix payment bug
squash jkl3456 Fix payment typo
pick mno7890 Add logging
```

### 2. "Conflict saat Rebase/Squash"

**Solusi:**
```bash
# Resolve conflict seperti biasa
git status
# Edit files
git add .
git rebase --continue

# Atau batalkan
git rebase --abort
```

### 3. "Salah Squash, Mau Undo"

**Solusi:**
```bash
# Pakai reflog untuk balik
git reflog

# Cari posisi sebelum squash
git reset --hard HEAD@{3}
```

---

## Best Practices

### 1. Squash Sebelum PR, Bukan Setelah

```bash
# GOOD: Squash sebelum bikin PR
git rebase -i HEAD~10
git push origin feature-branch

# BAD: Squash setelah PR di-review
# (Review comments jadi hilang context)
```

### 2. Jangan Squash di Branch Public

```bash
# JANGAN:
git checkout main
git rebase -i HEAD~5  # Branch public!

# BOLEH:
git checkout feature-your-name
git rebase -i HEAD~5  # Branch pribadi
```

### 3. Pakai --force-with-lease, Bukan --force

```bash
# GOOD: Check dulu ada update dari orang lain nggak
git push --force-with-lease

# BAD: Blind overwrite
git push --force
```

### 4. Commit Message yang Baik Setelah Squash

```bash
# BAD
git commit -m "fix"

# GOOD
git commit -m "feat: Add user authentication with JWT

- Implement login/logout endpoints
- Add token validation middleware
- Update user model with password hashing
- Add integration tests for auth flow"
```

---

## Workflow Recommendations

### Solo Project
```bash
# Commit sesuka hati saat develop
git commit -m "wip"
git commit -m "still wip"

# Squash sebelum push
git reset --soft HEAD~5
git commit -m "Proper commit message"
git push
```

### Team Project
```bash
# Feature branch: commit sesuka hati
git checkout -b feature/new-thing
git commit -m "wip 1"
git commit -m "wip 2"

# Sebelum merge: squash + descriptive message
git rebase -i main
# Squash commits
git push --force-with-lease

# Merge ke main dengan squash
git checkout main
git merge --squash feature/new-thing
git commit -m "feat: Add new thing"
```

---

## Cheat Sheet

```bash
# Interactive Rebase
git rebase -i HEAD~N                # Squash N commit terakhir
git rebase -i <hash>                # Squash dari hash sampai HEAD
git rebase -i --autosquash HEAD~N   # Auto squash fixup commits

# Soft Reset
git reset --soft HEAD~N             # Reset N commit, keep changes
git commit -m "New message"         # Commit ulang

# Squash Merge
git merge --squash <branch>         # Merge jadi 1 commit
git commit -m "Message"             # Commit hasil squash

# Force Push
git push --force-with-lease         # Safe force push
git push --force                    # Dangerous force push (avoid!)

# Recovery
git reflog                          # Lihat history
git reset --hard HEAD@{N}           # Undo squash
```

---

## Kesimpulan

Squash adalah tool penting untuk:
- Bikin commit history bersih dan professional
- Grouping related commits jadi satu
- Memudahkan code review
- Maintain clean main branch

**Key Takeaways:**
- Interactive rebase paling fleksibel
- Soft reset paling simple
- Squash merge cocok untuk feature workflow
- Jangan squash di branch public
- Selalu backup (branch atau reflog)

**Golden Rule:**
> Squash sebelum sharing, jangan squash setelah sharing

Happy squashing!
