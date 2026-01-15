---
layout: post
title: "Git Command Cheat Sheet Lengkap: Semua Perintah Penting dalam Satu Tempat"
date: 2025-07-04 09:00:00 +0700
categories: [Tutorial, Git]
tags: [git, cheat-sheet, commands, reference]
image: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?auto=format&fit=crop&q=80&w=2000"
description: "Referensi lengkap semua perintah Git penting yang sering dipakai, dari basic sampai advanced."
---

Ini adalah referensi lengkap semua perintah Git yang sering dipakai, dikelompokkan berdasarkan kategori. Bookmark halaman ini sebagai contekan cepat saat coding.

---

## Setup & Konfigurasi

```bash
git init                              # Bikin repository baru
git clone <url>                       # Download repository dari internet
git config --global user.name "Nama"  # Set nama untuk commit
git config --global user.email "a@b"  # Set email untuk commit
git config --list                     # Lihat semua konfigurasi
git config --global core.editor vim   # Set default editor
```

## Simpan Perubahan (Staging & Commit)

```bash
git status                    # Lihat file yang berubah
git add .                     # Tandai SEMUA file untuk disimpan
git add <file>                # Tandai file tertentu saja
git add -p                    # Add interaktif (pilih bagian tertentu)
git commit -m "Pesan"         # Simpan perubahan + catatan
git commit -am "Pesan"        # Add + commit sekaligus (tracked files)
git commit --amend            # Edit commit terakhir
git commit --amend --no-edit  # Tambah file ke commit terakhir tanpa ubah pesan
```

## Riwayat & Log

```bash
git log                       # Lihat semua riwayat commit
git log --oneline             # Riwayat singkat (1 baris per commit)
git log --graph               # Riwayat dengan visualisasi branch
git log --graph --all         # Visualisasi semua branch
git log -n 5                  # Lihat 5 commit terakhir
git log --since="2 weeks ago" # Commit 2 minggu terakhir
git log --author="Nama"       # Commit dari author tertentu
git show <commit-id>          # Lihat detail commit tertentu
git show HEAD                 # Lihat commit terakhir
```

## Branch (Cabang Kerja)

```bash
git branch                    # Lihat daftar branch
git branch <nama>             # Bikin branch baru
git branch -d <nama>          # Hapus branch (aman)
git branch -D <nama>          # Hapus branch (paksa)
git branch -m <lama> <baru>   # Rename branch
git checkout <nama>           # Pindah ke branch lain
git checkout -b <nama>        # Bikin + langsung pindah ke branch baru
git switch <nama>             # Alternatif pindah branch (Git versi baru)
git switch -c <nama>          # Alternatif checkout -b (Git versi baru)
```

## Merge & Rebase

```bash
git merge <branch>            # Gabungkan branch lain ke branch aktif
git merge --no-ff <branch>    # Merge dengan commit merge (tidak fast-forward)
git merge --squash <branch>   # Merge tapi jadi 1 commit
git rebase <branch>           # Susun ulang commit di atas branch lain
git rebase -i <commit>        # Interactive rebase (squash, edit, dll)
git merge --abort             # Batalkan merge yang sedang konflik
git rebase --abort            # Batalkan rebase yang sedang konflik
git rebase --continue         # Lanjutkan rebase setelah resolve conflict
```

## Sinkronisasi Remote (Server)

```bash
git remote -v                 # Lihat daftar remote/server
git remote add origin <url>   # Tambah remote baru
git remote remove origin      # Hapus remote
git fetch origin              # Ambil info terbaru dari server (tanpa merge)
git fetch --all               # Fetch dari semua remote
git pull origin <branch>      # Ambil + gabungkan update dari server
git pull --rebase             # Pull dengan rebase (bukan merge)
git push origin <branch>      # Kirim perubahan ke server
git push -u origin <branch>   # Kirim + set tracking untuk branch baru
git push --force-with-lease   # Force push yang lebih aman
git push --tags               # Push semua tags
```

## Undo / Batalkan

```bash
git checkout -- <file>        # Batalkan perubahan file (belum di-add)
git restore <file>            # Alternatif checkout (Git versi baru)
git restore --staged <file>   # Keluarkan file dari staging
git reset HEAD <file>         # Keluarkan file dari staging (cara lama)
git reset --soft HEAD~1       # Batalkan 1 commit, simpan perubahan
git reset --mixed HEAD~1      # Batalkan 1 commit, unstage perubahan
git reset --hard HEAD~1       # Batalkan 1 commit, HAPUS perubahan
git reset --hard origin/main  # Reset ke kondisi remote
git revert <commit-id>        # Bikin commit baru yang membatalkan commit lama
git revert HEAD               # Revert commit terakhir
```

## Stash (Simpan Sementara)

```bash
git stash                     # Simpan perubahan sementara
git stash save "pesan"        # Stash dengan pesan
git stash list                # Lihat daftar stash
git stash pop                 # Keluarkan stash terakhir
git stash apply               # Terapkan stash tanpa hapus dari list
git stash drop                # Hapus stash terakhir
git stash clear               # Hapus semua stash
git stash show                # Lihat isi stash terakhir
git stash show -p             # Lihat diff dari stash
```

## Info & Inspeksi

```bash
git diff                      # Lihat perbedaan file yang belum di-add
git diff --staged             # Lihat perbedaan file yang sudah di-add
git diff <branch1> <branch2>  # Bandingkan 2 branch
git diff HEAD~1 HEAD          # Bandingkan commit terakhir dengan sebelumnya
git blame <file>              # Lihat siapa yang edit tiap baris
git blame -L 10,20 <file>     # Blame baris 10-20 saja
git reflog                    # Lihat semua aktivitas (termasuk yang "hilang")
git log --follow <file>       # Lihat history file (termasuk rename)
```

## Cherry-Pick (Ambil Commit Tertentu)

```bash
git cherry-pick <hash>              # Ambil 1 commit dari branch lain
git cherry-pick <hash1> <hash2>     # Ambil beberapa commit
git cherry-pick A..B                # Ambil range commit dari A sampai B
git cherry-pick <hash> --no-commit  # Preview dulu sebelum commit
git cherry-pick --continue          # Lanjut setelah resolve conflict
git cherry-pick --abort             # Batalkan cherry-pick
git cherry-pick --edit              # Cherry-pick dengan edit message
```

## Squash (Gabungkan Commit)

```bash
git rebase -i HEAD~N                # Squash N commit terakhir (interactive)
git reset --soft HEAD~N             # Reset N commit tapi simpan perubahan
git merge --squash <branch>         # Merge tapi jadi 1 commit
git push --force-with-lease         # Push hasil squash (lebih aman dari --force)
```

## Tags (Penanda Versi)

```bash
git tag                       # Lihat semua tag
git tag <nama>                # Bikin tag baru (lightweight)
git tag -a v1.0.0 -m "pesan"  # Bikin annotated tag dengan pesan
git tag -a v1.0.0 <commit>    # Tag commit tertentu
git push origin <tagname>     # Push tag ke server
git push origin --tags        # Push semua tag
git tag -d <nama>             # Hapus tag lokal
git push origin :refs/tags/<nama>  # Hapus tag dari remote
git show <tagname>            # Lihat info tag
git checkout <tagname>        # Checkout ke tag tertentu
```

## Clean (Hapus File Untracked)

```bash
git clean -n                  # Preview file yang bakal dihapus (dry run)
git clean -f                  # Hapus untracked files
git clean -fd                 # Hapus files + directories
git clean -fdx                # Hapus files + directories + ignored files
git clean -i                  # Interactive clean (pilih sendiri)
```

## Alias (Shortcut Perintah)

```bash
# Set alias
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.st status
git config --global alias.cm commit
git config --global alias.last 'log -1 HEAD'
git config --global alias.unstage 'reset HEAD --'
git config --global alias.visual 'log --graph --oneline --all'

# Setelah set alias, bisa pakai:
git co main          # Sama dengan git checkout main
git st               # Sama dengan git status
git last             # Lihat commit terakhir
```

## Bisect (Debug Binary Search)

```bash
git bisect start             # Mulai debugging
git bisect bad               # Tandai commit sekarang jelek
git bisect good <hash>       # Tandai commit yang masih bagus
# Git akan checkout ke commit tengah, test manual
git bisect bad               # Kalau masih jelek
git bisect good              # Kalau sudah bagus
# Ulangi sampai ketemu commit yang bikin rusak
git bisect reset             # Selesai debugging, balik ke HEAD
git bisect log               # Lihat log bisect
```

## Submodule (Repository dalam Repository)

```bash
git submodule add <url> <path>      # Tambah submodule
git submodule init                  # Init submodule
git submodule update                # Update submodule
git submodule update --remote       # Update ke versi terbaru
git clone --recursive <url>         # Clone dengan submodules
git submodule foreach git pull      # Pull semua submodule
```

## Archive (Export Repository)

```bash
git archive --format=zip HEAD > archive.zip  # Export ZIP
git archive --format=tar HEAD > archive.tar  # Export TAR
git archive --format=zip -o latest.zip HEAD  # Export dengan nama custom
git archive --format=zip --prefix=project/ HEAD > project.zip  # Dengan folder prefix
```

## Worktree (Multi Working Directory)

```bash
git worktree add ../path <branch>   # Bikin working directory baru
git worktree list                   # Lihat semua worktree
git worktree remove <path>          # Hapus worktree
git worktree prune                  # Clean worktree yang sudah dihapus
```

## Grep (Search dalam Code)

```bash
git grep "search term"              # Cari di working directory
git grep "search term" <commit>     # Cari di commit tertentu
git grep -n "search term"           # Dengan line number
git grep --count "search term"      # Hitung kemunculan
git log -S "search term"            # Cari commit yang menambah/hapus text
git log -G "regex"                  # Cari dengan regex
```

## Reflog (Recovery)

```bash
git reflog                          # Lihat semua perubahan HEAD
git reflog --all                    # Lihat semua reference
git reset --hard HEAD@{2}           # Balik ke posisi 2 langkah yang lalu
git checkout HEAD@{1}               # Checkout ke posisi sebelumnya
git reflog expire --expire=now --all  # Hapus reflog (hati-hati!)
```

## Configuration Advanced

```bash
git config --global core.autocrlf true     # Auto convert line endings (Windows)
git config --global core.autocrlf input    # Auto convert (Mac/Linux)
git config --global push.default simple    # Push strategy
git config --global pull.rebase true       # Default pull dengan rebase
git config --global rerere.enabled true    # Remember conflict resolution
git config --global color.ui auto          # Colorize output
git config --global core.ignorecase false  # Case sensitive filenames
```

## Maintenance & Optimization

```bash
git gc                              # Garbage collection (clean up)
git gc --aggressive                 # Aggressive cleanup
git prune                           # Hapus unreachable objects
git fsck                            # Check repository integrity
git count-objects -v                # Lihat ukuran repository
git verify-pack -v .git/objects/pack/*.idx  # Verify pack files
```

---

## Tips Menggunakan Cheat Sheet Ini

1. **Bookmark halaman ini** - Buka saat lupa command
2. **Pakai Ctrl+F** - Search command yang kamu cari
3. **Praktek dulu di branch test** - Sebelum pakai command berbahaya (reset, rebase, dll)
4. **Baca dokumentasi** - `git help <command>` untuk detail lengkap

## Command Berbahaya (Hati-Hati!)

**Yang bisa hapus data:**
- `git reset --hard` - Hapus perubahan permanen
- `git clean -fd` - Hapus file untracked
- `git push --force` - Overwrite remote (bisa hapus commit orang lain)

**Tips Aman:**
- Selalu `git status` dulu sebelum command
- Pakai `--force-with-lease` bukan `--force`
- Test dulu di branch eksperimen

---

Simpan halaman ini dan pakai sebagai referensi cepat. Happy coding!
