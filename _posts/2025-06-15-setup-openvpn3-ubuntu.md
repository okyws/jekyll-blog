---
layout: post
title: "Setup OpenVPN 3 di Ubuntu: Panduan Lengkap Install dan Konfigurasi"
date: 2025-06-15 10:00:00 +0700
categories: [Tutorial, Linux]
tags: [openvpn, ubuntu, vpn, networking, security]
image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=2000"
description: "Cara install OpenVPN 3 client di Ubuntu untuk akses database server dan internal services kantor dari local machine."
---

Perlu akses database production, server staging, atau internal tools kantor dari rumah? Biasanya akses ini dibatasi hanya lewat VPN. Artikel ini bahas cara install dan setup OpenVPN 3 client di Ubuntu supaya kamu bisa connect ke internal network kantor.

---

## Apa Itu OpenVPN 3?

OpenVPN 3 adalah versi terbaru dari OpenVPN client yang lebih modern. Tools ini sering dipakai developer untuk **konek ke private network** dimana database dan internal services berada (tidak expose ke public internet).

**Kenapa OpenVPN 3?**
- **Modern CLI:** Management koneksi lebih gampang pakai `openvpn3` command.
- **Persistent Configs:** Sekali import config, bisa dipakai terus tanpa perlu path file .ovpn lagi.
- **Better Performance:** Arsitektur yang lebih modern dan ringan dibanding versi lama.

---

## Instalasi OpenVPN 3 di Ubuntu

### Step 1: Install Prerequisites

```bash
# Bikin directory untuk keyrings
sudo mkdir -p /etc/apt/keyrings
```

### Step 2: Tambah OpenVPN Repository Key

```bash
# Download dan add GPG key
curl -fsSL https://packages.openvpn.net/packages-repo.gpg | sudo tee /etc/apt/keyrings/openvpn.asc
```

### Step 3: Cek Ubuntu Codename

```bash
# Cek codename Ubuntu kamu (focal, jammy, noble, dll)
DISTRO=$(lsb_release -c -s)
echo $DISTRO
```

**Common Ubuntu Codenames:**
- Ubuntu 20.04 → `focal`
- Ubuntu 22.04 → `jammy`
- Ubuntu 24.04 → `noble`

### Step 4: Add OpenVPN Repository

```bash
# Tambah repo OpenVPN 3 ke apt sources
echo "deb [signed-by=/etc/apt/keyrings/openvpn.asc] https://packages.openvpn.net/openvpn3/debian $DISTRO main" \
  | sudo tee /etc/apt/sources.list.d/openvpn-packages.list
```

### Step 5: Update dan Install

```bash
# Update package list
sudo apt update

# Install OpenVPN 3
sudo apt install openvpn3
```

### Verifikasi Instalasi

```bash
# Cek versi OpenVPN 3
openvpn3 version
```

Kalau muncul versi number, berarti instalasi berhasil!

---

## Konfigurasi Dasar OpenVPN 3

### Import File Konfigurasi (.ovpn)

```bash
# Import config file
openvpn3 config-import --config /path/to/config.ovpn --name "vpn-kantor" --persistent
```

**Penjelasan:**
- `--config`: Path ke file .ovpn kamu
- `--name`: Nama untuk config ini (bebas)
- `--persistent`: Config tersimpan permanent

### Start VPN Session

```bash
# Connect ke VPN
openvpn3 session-start --config vpn-kantor
```

Kalau ada password/authentication, bakal diminta saat connect.

### Cek Status VPN

```bash
# Lihat semua session aktif
openvpn3 sessions-list
```

Output contoh:
```
Path: /net/openvpn/v3/sessions/{session-id}
Status: Connection, Client connected
Config name: vpn-kantor
```

### Disconnect VPN

```bash
# Disconnect dari VPN
openvpn3 session-manage --config vpn-kantor --disconnect
```

### Hapus Konfigurasi

```bash
# Remove config kalau nggak dipake lagi
openvpn3 config-remove --config vpn-kantor
```

---

## Konfigurasi Advanced

### Allow Cloudflare WARP (Split Tunneling)

Kalau kamu pakai Cloudflare WARP dan nggak mau semua traffic lewat VPN, tambahin ini ke file `.ovpn`:

```conf
pull-filter ignore redirect-gateway
pull-filter ignore "dhcp-option DNS"
```

**Cara edit:**
1. Buka file .ovpn dengan text editor
2. Tambahkan 2 baris di atas di bagian bawah
3. Import ulang config

```bash
nano /path/to/config.ovpn
# Tambahkan 2 baris tadi
# Save (Ctrl+O, Enter, Ctrl+X)

# Import ulang
openvpn3 config-import --config /path/to/config.ovpn --name "vpn-kantor" --persistent
```

### Auto-Connect saat Startup

```bash
# Bikin systemd service untuk auto-connect
sudo nano /etc/systemd/system/openvpn3-autostart.service
```

Isi dengan:
```ini
[Unit]
Description=OpenVPN 3 Auto-start
After=network-online.target
Wants=network-online.target

[Service]
Type=oneshot
ExecStart=/usr/bin/openvpn3 session-start --config vpn-kantor
RemainAfterExit=yes

[Install]
WantedBy=multi-user.target
```

Enable service:
```bash
sudo systemctl enable openvpn3-autostart.service
sudo systemctl start openvpn3-autostart.service
```

---

## Troubleshooting

### 1. Error: Repository Not Available

**Problem:** OpenVPN 3 repo nggak ada untuk Ubuntu version kamu.

**Solution:**
```bash
# Cek Ubuntu version
lsb_release -a

# Kalau version terlalu baru/lama, pakai Ubuntu LTS terdekat
# Misal Ubuntu 23.04 → pakai jammy (22.04)
DISTRO="jammy"
echo "deb [signed-by=/etc/apt/keyrings/openvpn.asc] https://packages.openvpn.net/openvpn3/debian $DISTRO main" \
  | sudo tee /etc/apt/sources.list.d/openvpn-packages.list
```

### 2. Missing Dependencies (libssl1.1)

**Problem:** `libssl1.1` nggak ditemukan di Ubuntu 22.04+

**Solution:**
```bash
# Download libssl1.1 manual
wget http://archive.ubuntu.com/ubuntu/pool/main/o/openssl/libssl1.1_1.1.1f-1ubuntu2_amd64.deb

# Install
sudo dpkg -i libssl1.1_1.1.1f-1ubuntu2_amd64.deb

# Install OpenVPN 3 lagi
sudo apt install openvpn3
```

### 3. Permission Denied saat Import Config

**Problem:** Nggak bisa import config atau start session.

**Solution:**
```bash
# Tambah user ke openvpn group
sudo usermod -aG openvpn $USER

# Logout dan login ulang
# Atau restart session
```

### 4. Connection Timeout

**Problem:** VPN connect tapi timeout.

**Solution:**
```bash
# Cek log untuk detail error
openvpn3 log --config vpn-kantor

# Coba dengan verbose mode
openvpn3 session-start --config vpn-kantor --persist-tun
```

---

## Command Cheat Sheet

```bash
# Import config
openvpn3 config-import --config /path/to/file.ovpn --name "nama-vpn" --persistent

# List semua config
openvpn3 configs-list

# Start VPN
openvpn3 session-start --config nama-vpn

# List active sessions
openvpn3 sessions-list

# Disconnect
openvpn3 session-manage --config nama-vpn --disconnect

# Remove config
openvpn3 config-remove --config nama-vpn

# View logs
openvpn3 log --config nama-vpn

# Check version
openvpn3 version
```

---

## Tips & Best Practices

### 1. Gunakan Nama Config yang Deskriptif

```bash
# GOOD: Jelas dari mana VPN-nya
openvpn3 config-import --config office.ovpn --name "vpn-office-jakarta"
openvpn3 config-import --config home.ovpn --name "vpn-homelab"

# BAD: Nggak jelas
openvpn3 config-import --config file.ovpn --name "config1"
```

### 2. Backup File .ovpn

```bash
# Simpan di folder khusus
mkdir -p ~/.openvpn-configs
cp /path/to/config.ovpn ~/.openvpn-configs/
chmod 600 ~/.openvpn-configs/*.ovpn
```

### 3. Test Connection

```bash
# Setelah connect, test internet
ping -c 4 8.8.8.8

# Cek IP public (pastikan berubah)
curl ifconfig.me
```

### 4. Monitor Connection

```bash
# Watch session status
watch -n 2 openvpn3 sessions-list
```

---

## Kesimpulan

**Key Takeaways:**
- OpenVPN 3 memudahkan management koneksi database/server kantor
- Instalasi wajib via official repository OpenVPN
- Config cukup di-import sekali (persistent)
- Support split tunneling untuk kombinasi dengan Cloudflare WARP

**Step-by-step Summary:**
1. Add OpenVPN repository key
2. Add repository to apt sources
3. Install dengan `apt install openvpn3`
4. Import config file
5. Connect dengan `session-start`

Sekarang kamu bisa remote work atau akses server dengan aman pakai OpenVPN 3!

---

**Resources:**
- [OpenVPN 3 Official Docs](https://openvpn.net/openvpn-3-linux/)
- [Community Forum](https://forums.openvpn.net/)
- [GitHub Repository](https://github.com/OpenVPN/openvpn3-linux)
