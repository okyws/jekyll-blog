---
layout: post
title: "Git Merge: Cara Menggabungkan Branch dengan Benar"
date: 2025-07-29 09:00:00 +0700
categories: [Tutorial, Git]
tags: [git, merge, branching, workflow]
image: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?auto=format&fit=crop&q=80&w=2000"
description: "Panduan lengkap git merge untuk menggabungkan branch, mengatasi conflict, dan memilih strategi merge yang tepat."
---

Merge adalah cara paling sering dipakai untuk gabungin perubahan dari satu branch ke branch lain. Artikel ini bahas semua yang perlu kamu tahu tentang merge.

---

## Apa Itu Git Merge?

`git merge` adalah cara untuk gabungin riwayat dari dua branch jadi satu. Biasanya dipakai untuk:
- Gabung feature branch ke main/development
- Sync branch kamu dengan update terbaru dari main
- Integrate perubahan dari rekan kerja

---

## Konsep Dasar Merge

### Fast-Forward Merge

Terjadi kalau branch target belum ada commit baru sejak branch source dibuat.

```bash
# Kondisi:
main:    A---B
              \
feature:       C---D

# Setelah merge:
main:    A---B---C---D
```

```bash
git checkout main
git merge feature
# Output: Fast-forward
```

**Karakteristik:**
- Nggak bikin merge commit baru
- History tetap linear
- Paling simple dan clean

### Three-Way Merge

Terjadi kalau kedua branch punya commit berbeda sejak diverge point.

```bash
# Kondisi:
main:    A---B---C
              \
feature:       D---E

# Setelah merge:
main:    A---B---C---F (merge commit)
              \     /
feature:       D---E
```

```bash
git checkout main
git merge feature
# Output: Merge made by the 'recursive' strategy
```

**Karakteristik:**
- Bikin merge commit baru (F)
- History menunjukkan gabungan dua branch
- Preserves full history

---

## Syntax Dasar Merge

```bash
# Merge branch lain ke branch aktif
git merge <branch-name>

# Merge dengan commit message custom
git merge <branch-name> -m "Custom merge message"

# Merge tanpa fast-forward (paksa bikin merge commit)
git merge --no-ff <branch-name>

# Merge dengan fast-forward only (gagal kalau nggak bisa ff)
git merge --ff-only <branch-name>

# Squash merge (gabung semua commit jadi satu)
git merge --squash <branch-name>
```

---

## Jenis-Jenis Merge Strategy

### 1. Fast-Forward (Default bila Memungkinkan)

```bash
git merge feature
```

**Kapan dipakai:**
- Feature branch belum diverge dari main
- Mau history linear
- Simple feature/bugfix

### 2. No Fast-Forward

```bash
git merge --no-ff feature
```

**Kapan dipakai:**
- Mau preserve bahwa ini pernah jadi branch terpisah
- Team workflow requirement (misal: semua feature pake merge commit)
- Memudahkan revert (revert merge commit = revert semua feature)

**Contoh Use Case:**
```bash
# Feature branch
git checkout -b feature/login
git commit -m "Add login form"
git commit -m "Add validation"

# Merge dengan merge commit
git checkout main
git merge --no-ff feature/login -m "Merge feature: User login"
# History: jelas terlihat "feature login" sebagai satu unit
```

### 3. Squash Merge

```bash
git merge --squash feature
git commit -m "Add complete login feature"
```

**Kapan dipakai:**
- Feature branch punya banyak WIP commits
- Mau clean main branch (1 feature = 1 commit)
- Team workflow: squash before merge to main

**Perbedaan dengan regular merge:**
- Nggak bikin merge commit
- Nggak preserve individual commits dari feature branch
- Hasil = 1 commit baru di main dengan semua perubahan

---

## Workflow Merge

### Workflow 1: Feature Branch ke Main

```bash
# 1. Update main terlebih dahulu
git checkout main
git pull origin main

# 2. Merge feature branch
git merge feature/new-feature

# 3. Resolve conflict (kalau ada)
# ... edit files ...
git add .
git commit

# 4. Push ke remote
git push origin main

# 5. Hapus feature branch (opsional)
git branch -d feature/new-feature
```

### Workflow 2: Sync Feature Branch dengan Main

```bash
# Scenario: Main sudah update, feature branch ketinggalan

# Opsi A: Merge main ke feature
git checkout feature/my-feature
git merge main
# Resolve conflicts kalau ada
git push origin feature/my-feature

# Opsi B: Rebase (alternatif, dijelaskan di artikel rebase)
git checkout feature/my-feature
git rebase main
```

### Workflow 3: Merge Multiple Branches

```bash
# Gabungin beberapa feature sekaligus
git checkout develop
git merge feature/api
git merge feature/ui
git merge feature/docs
git push origin develop
```

---

## Mengatasi Merge Conflict

### Apa Itu Merge Conflict?

Terjadi kalau Git nggak bisa auto-merge karena ada perubahan di baris yang sama.

```bash
git merge feature
# Auto-merging file.js
# CONFLICT (content): Merge conflict in file.js
# Automatic merge failed; fix conflicts and then commit the result.
```

### Step-by-Step Resolve Conflict

**1. Cek file yang conflict**
```bash
git status
# Both modified: file.js
```

**2. Buka file, cari conflict markers**
```javascript
function login() {
<<<<<<< HEAD
  // Versi di branch kamu (main)
  return authenticateWithOAuth();
=======
  // Versi di branch yang di-merge (feature)
  return authenticateWithJWT();
>>>>>>> feature/login
}
```

**3. Edit manual - pilih salah satu atau gabungin**
```javascript
function login() {
  // Gabungan keduanya
  return authenticateWithJWT() || authenticateWithOAuth();
}
```

**4. Mark sebagai resolved**
```bash
git add file.js
```

**5. Complete merge**
```bash
git commit
# Atau kalau mau custom message:
git commit -m "Merge feature/login: resolve auth conflict"
```

### Tools untuk Resolve Conflict

**Built-in mergetool:**
```bash
git mergetool
# Buka default merge tool (kdiff3, meld, dll)
```

**IDE/Editor:**
- VS Code: Built-in conflict resolver
- IntelliJ IDEA: Visual merge tool
- Vim/Emacs: vimdiff/ediff

**Manual:**
```bash
# Ambil versi dari branch kamu
git checkout --ours file.js

# Ambil versi dari branch yang di-merge
git checkout --theirs file.js

# Lanjut manual edit
```

---

## Membatalkan Merge

### Sebelum Commit (Merge Sedang Berlangsung)

```bash
# Batalkan merge yang sedang conflict
git merge --abort

# Kembali ke kondisi sebelum merge
```

### Setelah Commit (Merge Sudah Selesai)

```bash
# Opsi 1: Reset (bahaya! hilangkan merge commit)
git reset --hard HEAD~1

# Opsi 2: Revert (aman, bikin commit baru yang undo merge)
git revert -m 1 HEAD
# -m 1 = mainline parent (biasanya branch yang di-merge INTO)

# Opsi 3: Revert ke commit tertentu
git reset --hard <commit-before-merge>
```

---

## Advanced Merge Techniques

### 1. Merge dengan Strategy Options

```bash
# Recursive strategy dengan "ours" (prefer our version on conflict)
git merge -X ours feature

# Recursive strategy dengan "theirs" (prefer their version)
git merge -X theirs feature

# Octopus merge (merge multiple branches sekaligus)
git merge branch1 branch2 branch3
```

### 2. Merge Specific Files Only

```bash
# Merge hanya file tertentu dari branch lain
git checkout feature -- file1.js file2.js
git commit -m "Merge specific files from feature branch"
```

### 3. Merge dengan Ignore Whitespace

```bash
# Ignore whitespace changes saat merge
git merge -Xignore-space-change feature
git merge -Xignore-all-space feature
```

### 4. Merge Dry Run

```bash
# Preview merge tanpa benar-benar merge
git merge --no-commit --no-ff feature
git diff --cached
git merge --abort  # Cancel preview
```

---

## Merge Best Practices

### 1. Selalu Update Branch Sebelum Merge

```bash
# BAD: merge tanpa update
git merge feature

# GOOD: update dulu
git checkout main
git pull origin main
git merge feature
```

### 2. Merge Kecil dan Sering

```bash
# GOOD: Merge feature kecil-kecil
git merge feature/button
git merge feature/validation
git merge feature/styling

# BAD: Merge feature besar yang sudah jauh diverge
git merge feature/everything
# (banyak conflict!)
```

### 3. Test Sebelum Merge ke Main

```bash
# Di feature branch
npm test
npm run build

# Baru merge
git checkout main
git merge feature/tested-feature
```

### 4. Pakai Descriptive Merge Messages

```bash
# BAD
git merge feature -m "merge"

# GOOD
git merge --no-ff feature/user-auth -m "feat: Add user authentication

- Implement login/logout
- Add JWT token validation
- Update user model
- Add integration tests

Closes #123"
```

### 5. Hapus Feature Branch Setelah Merge

```bash
# Local
git branch -d feature/done

# Remote
git push origin --delete feature/done
```

---

## Merge vs Alternatives

### Merge vs Rebase

| Merge | Rebase |
|-------|--------|
| Creates merge commit | Linear history |
| Preserves all history | Rewrites history |
| Safer for shared branches | Better for local branches |
| Easier to understand | Cleaner history |

**Kapan pakai Merge:**
- Public/shared branches
- Main/master branch
- Mau preserve full context

**Kapan pakai Rebase:**
- Local feature branches
- Mau linear history
- Before merging to clean up commits

### Merge vs Cherry-Pick

**Merge:** Gabung semua commits dari branch
**Cherry-Pick:** Ambil commit tertentu aja

```bash
# Merge: ambil semua
git merge feature

# Cherry-pick: ambil yang dipilih
git cherry-pick abc1234
```

---

## Common Mistakes & Solutions

### 1. Merge ke Branch yang Salah

**Problem:** Merge feature ke branch yang salah

**Solution:**
```bash
git reset --hard HEAD~1  # Undo merge
git checkout correct-branch
git merge feature
```

### 2. Conflict Resolution yang Salah

**Problem:** Salah resolve conflict, kode jadi broken

**Solution:**
```bash
# Kalau belum push
git reset --hard HEAD~1

# Kalau sudah push
git revert -m 1 HEAD
# Fix manually
git commit -m "Fix incorrect merge resolution"
```

### 3. Lupa Pull Sebelum Merge

**Problem:** Local main outdated, conflict saat push

**Solution:**
```bash
# Jangan force push!
git pull origin main
# Resolve any conflicts
git push origin main
```

---

## Merge Cheat Sheet

```bash
# Basic merge
git merge <branch>                    # Merge branch to current
git merge --no-ff <branch>            # Force merge commit
git merge --squash <branch>           # Squash all commits

# Conflict handling
git merge --abort                     # Cancel merge
git status                            # Check conflict files
git add <file>                        # Mark resolved
git commit                            # Complete merge

# Undo merge
git reset --hard HEAD~1               # Undo last merge (before push)
git revert -m 1 HEAD                  # Revert merge (after push)

# Advanced
git merge -X ours <branch>            # Prefer our changes
git merge -X theirs <branch>          # Prefer their changes
git merge --no-commit --no-ff <br>    # Preview merge
```

---

## Kesimpulan

**Key Takeaways:**
- Merge gabungin history dari dua branch
- Fast-forward vs three-way merge tergantung kondisi
- Conflict itu normal, bisa di-resolve manual
- Pakai `--no-ff` untuk preserve feature branch context
- Test sebelum merge, update branch dulu

**Best Practice:**
- Merge kecil dan sering
- Update branch sebelum merge
- Descriptive merge messages
- Test before merge
- Clean up feature branches setelah merge

Happy merging!
