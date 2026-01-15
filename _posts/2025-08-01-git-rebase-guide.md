---
layout: post
title: "Git Rebase: Cara Membuat Commit History yang Linear dan Bersih"
date: 2025-08-01 09:00:00 +0700
categories: [Tutorial, Git]
tags: [git, rebase, workflow, clean-history]
image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&q=80&w=2000"
description: "Panduan lengkap git rebase untuk merapikan commit history, kapan pakai rebase vs merge, dan golden rule of rebase."
---

Rebase adalah salah satu fitur Git yang powerful tapi sering bikin bingung. Artikel ini bahas rebase dari basic sampai advanced, termasuk kapan harus (dan JANGAN) pakai rebase.

---

## Apa Itu Git Rebase?

`git rebase` adalah cara untuk pindahin atau gabungin sequence of commits ke base commit baru. Sederhananya: **"ambil commit-commit saya, taruh di atas commit terbaru dari branch lain"**.

**Visualisasi:**

```bash
# BEFORE rebase:
main:    A---B---C
              \
feature:       D---E

# AFTER rebase feature onto main:
main:    A---B---C
                  \
feature:           D'---E'
```

**Perbedaan dengan Merge:**
- **Merge:** Bikin merge commit, preserve history
- **Rebase:** Rewrite history, linear timeline

---

## Kenapa Pakai Rebase?

**Keuntungan:**
1. **Clean linear history** - Mudah dibaca, nggak ada merge commits
2. **Easier bisect** - Debug lebih gampang dengan linear history
3. **Professional history** - Rapi untuk di-review
4. **No merge commits** - History lebih sederhana

**Kerugian:**
1. **Rewrites history** - Berbahaya kalau di branch public
2. **Can cause conflicts** - Multiple conflicts bisa muncul per commit
3. **Harder to learn** - Learning curve lebih tinggi dari merge

---

## Syntax Dasar Rebase

```bash
# Rebase current branch onto another branch
git rebase <base-branch>

# Rebase specific branch onto another
git rebase <base-branch> <topic-branch>

# Interactive rebase (paling powerful)
git rebase -i <base-commit>

# Continue setelah resolve conflict
git rebase --continue

# Skip current commit
git rebase --skip

# Abort rebase
git rebase --abort
```

---

## Rebase Workflow

### Basic Rebase

```bash
# Scenario: Feature branch ketinggalan, main sudah update

# 1. Pindah ke feature branch
git checkout feature/login

# 2. Rebase onto main
git rebase main

# 3. Resolve conflicts (kalau ada)
# ... edit files ...
git add .
git rebase --continue

# 4. Force push (karena history berubah)
git push origin feature/login --force-with-lease
```

### Interactive Rebase

**Paling powerful untuk cleanup commits.**

```bash
# Rebase 5 commit terakhir
git rebase -i HEAD~5
```

**Editor akan menampilkan:**
```bash
pick abc1234 Add login form
pick def5678 Fix typo
pick ghi9012 Add validation
pick jkl3456 Update styles
pick mno7890 Fix bug

# Commands:
# p, pick = use commit
# r, reword = use commit, tapi edit message
# e, edit = use commit, tapi stop untuk amending
# s, squash = use commit, gabung ke commit sebelumnya
# f, fixup = kayak squash, tapi buang commit message
# d, drop = hapus commit
```

**Contoh Edit:**
```bash
pick abc1234 Add login form
fixup def5678 Fix typo
squash ghi9012 Add validation
reword jkl3456 Update styles
drop mno7890 Fix bug
```

---

## Rebase vs Merge: Kapan Pakai Apa?

### Gunakan REBASE untuk:

**1. Update Feature Branch**
```bash
# Main sudah update, sync feature branch
git checkout feature/my-work
git rebase main
```

**2. Clean Up Local Commits**
```bash
# Sebelum push, rapihkan commits
git rebase -i HEAD~5
```

**3. Linear History Preference**
```bash
# Team policy: linear history di main
git rebase main
git checkout main
git merge feature  # Fast-forward merge
```

### Gunakan MERGE untuk:

**1. Integrate Feature ke Main**
```bash
# Feature selesai, merge ke main
git checkout main
git merge --no-ff feature/login
```

**2. Public/Shared Branches**
```bash
# Jangan rebase branch yang orang lain pakai!
git merge origin/develop
```

**3. Preserve Full Context**
```bash
# Mau preserve kapan feature branch dibuat
git merge --no-ff feature/big-refactor
```

---

## Golden Rule of Rebase

**NEVER REBASE PUBLIC/SHARED BRANCHES!**

```bash
# JANGAN LAKUKAN INI:
git checkout main
git rebase feature  # BAHAYA!

# KENAPA?
# - Main branch dipakai orang lain
# - Rebase rewrite history
# - Orang lain akan conflict saat pull
```

**Rule Simply:**
- **Rebase:** Local branches, private branches
- **Merge:** Public branches, shared branches

---

## Handling Conflicts saat Rebase

### Conflict Process

```bash
git rebase main

# Output:
# CONFLICT (content): Merge conflict in file.js
# error: could not apply abc1234... Your commit message
```

### Resolution Steps

**1. Check conflicted files**
```bash
git status
# both modified: file.js
```

**2. Resolve conflict manually**
```javascript
<<<<<<< HEAD
// Changes from main
const x = 1;
=======
// Changes from your commit
const x = 2;
>>>>>>> abc1234 (Your commit message)
```

**3. Mark as resolved**
```bash
git add file.js
```

**4. Continue rebase**
```bash
git rebase --continue
```

**Options kalau stuck:**
```bash
# Skip commit ini
git rebase --skip

# Abort semua
git rebase --abort
```

---

## Advanced Rebase Techniques

### 1. Rebase onto Specific Commit

```bash
# Rebase dari commit tertentu
git rebase --onto <new-base> <old-base> <branch>

# Example: Pindahin feature branch dari dev ke main
git rebase --onto main dev feature
```

**Visualisasi:**
```bash
# Before:
main:    A---B
          \
dev:       C---D
            \
feature:     E---F

# After: git rebase --onto main dev feature
main:    A---B
              \
feature:       E---F
```

### 2. Interactive Rebase untuk Edit Commit

```bash
git rebase -i HEAD~3

# Pilih 'edit' untuk commit tertentu
edit abc1234 Commit to edit
pick def5678 Other commit
pick ghi9012 Another commit

# Git akan stop di commit 'edit'
# Edit files
git add .
git commit --amend
git rebase --continue
```

### 3. Autosquash dengan Fixup

```bash
# Saat bikin commit fix
git commit --fixup=abc1234

# Nanti saat rebase
git rebase -i --autosquash HEAD~5
# Otomatis squash fixup commits
```

### 4. Preserve Merge Commits

```bash
# Rebase tapi preserve merge commits
git rebase --preserve-merges main
# atau di Git versi baru:
git rebase --rebase-merges main
```

---

## Rebase Workflows

### Workflow 1: Feature Branch Development

```bash
# 1. Bikin feature branch
git checkout -b feature/new-api

# 2. Develop (commit berkali-kali)
git commit -m "WIP: API structure"
git commit -m "Add endpoints"
git commit -m "Fix bugs"

# 3. Main sudah update, sync dengan rebase
git fetch origin
git rebase origin/main

# 4. Clean up commits dengan interactive rebase
git rebase -i origin/main

# 5. Force push
git push origin feature/new-api --force-with-lease
```

### Workflow 2: Pull dengan Rebase

```bash
# Instead of git pull (yang merge)
git pull --rebase origin main

# Atau set default untuk branch:
git config branch.main.rebase true

# Atau set global:
git config --global pull.rebase true
```

### Workflow 3: Cleanup sebelum PR

```bash
# Sebelum bikin PR, rapihkan
git rebase -i main

# Squash WIP commits
# Fix commit messages
# Reorder commits logically

# Push
git push origin feature --force-with-lease
```

---

## Common Rebase Mistakes

### 1. Rebase Branch Public

**Problem:** Rebase main/master yang dipakai tim

**Solution:**
```bash
# DON'T DO:
git checkout main
git rebase feature  # NEVER!

# DO THIS:
git checkout main
git merge feature
```

### 2. Force Push Tanpa --force-with-lease

**Problem:** Overwrite perubahan orang lain

**Solution:**
```bash
# BAD:
git push --force

# GOOD:
git push --force-with-lease
# Gagal kalau ada update dari orang lain
```

### 3. Rebase in the Middle of Merge

**Problem:** Rebase saat ada uncommitted changes

**Solution:**
```bash
# Stash dulu
git stash
git rebase main
git stash pop
```

### 4. Lost Commits After Rebase

**Problem:** Commit "hilang" setelah rebase

**Solution:**
```bash
# Pakai reflog untuk recovery
git reflog

# Find lost commit
git checkout <commit-hash>

# Atau reset
git reset --hard <commit-before-rebase>
```

---

## Rebase Best Practices

### 1. Rebase Often on Feature Branches

```bash
# Sync dengan main secara berkala
git fetch origin
git rebase origin/main
```

### 2. Interactive Rebase Before PR

```bash
# Clean up sebelum orang review
git rebase -i main
# Squash WIP
# Fix messages
# Reorder logically
```

### 3. Communicate Force Pushes

```bash
# Kalau team pakai feature branch yang sama
# Kasih tau sebelum force push
# "Hey, I'm rebasing feature/login, pull warning!"
```

### 4. Use --force-with-lease

```bash
# Selalu pakai --force-with-lease
git push --force-with-lease

# Never blind --force
git push --force  # Dangerous!
```

### 5. Backup Before Risky Rebase

```bash
# Bikin backup branch
git branch backup-feature

# Rebase
git rebase -i main

# Kalau error, bisa balik
git reset --hard backup-feature
```

---

## Rebase Cheat Sheet

```bash
# Basic rebase
git rebase <branch>                   # Rebase onto branch
git rebase <upstream> <branch>        # Rebase specific branch

# Interactive rebase
git rebase -i HEAD~N                  # Rebase last N commits
git rebase -i <commit>                # Rebase from commit

# During rebase
git rebase --continue                 # Continue setelah resolve
git rebase --skip                     # Skip current commit
git rebase --abort                    # Cancel rebase

# Advanced
git rebase --onto <new> <old> <br>    # Rebase onto different base
git rebase --autosquash -i <commit>   # Auto squash fixup
git pull --rebase                     # Pull with rebase

# Recovery
git reflog                            # Find lost commits
git reset --hard ORIG_HEAD            # Undo rebase
```

---

## Rebase vs Merge Decision Tree

```
Apakah branch public/shared?
├─ YES → MERGE
└─ NO → Lanjut
        │
        Apakah mau preserve full history?
        ├─ YES → MERGE
        └─ NO → Lanjut
                │
                Apakah perlu linear history?
                ├─ YES → REBASE
                └─ NO → MERGE atau REBASE (bebas)
```

---

## Kesimpulan

**Key Takeaways:**
- Rebase = Rewrite history untuk bikin timeline linear
- **Golden Rule:** Jangan pernah rebase branch public
- Pakai interactive rebase untuk rapihkan commits
- Selalu pakai `--force-with-lease` saat push
- Rebase untuk local branches, merge untuk public

**Best Practices:**
- Rebase sering biar tetap update
- Interactive rebase sebelum bikin PR
- Kasih tau tim kalau mau force push
- Backup dulu sebelum rebase yang risky
- Pakai merge untuk branch public

**Remember:**
> "Rebase rewrites history. With great power comes great responsibility."

Happy rebasing!
