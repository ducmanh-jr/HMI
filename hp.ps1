$pubKey = 'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIDoqw7zLy1Q34MIJ+lXneG9PtUaIdpRTCB3uc/QD09QZ hp-cleanup-session'

Write-Host "1/4 Chuan bi OpenSSH Server..." -ForegroundColor Cyan
Set-Service -Name sshd -StartupType Manual -ErrorAction SilentlyContinue
$sshDir = "C:\ProgramData\ssh"
New-Item -ItemType Directory -Force -Path $sshDir | Out-Null

# Dam bao co file cau hinh sshd_config chuan
$cfg = "$sshDir\sshd_config"
$defCfg = "$env:WINDIR\System32\OpenSSH\sshd_config_default"
if (-not (Test-Path $cfg) -and (Test-Path $defCfg)) {
    Copy-Item $defCfg $cfg -Force
}

# Tao host keys neu chua co
$keygen = "$env:WINDIR\System32\OpenSSH\ssh-keygen.exe"
if (-not (Test-Path "$sshDir\ssh_host_ed25519_key")) {
    & $keygen -t ed25519 -f "$sshDir\ssh_host_ed25519_key" -N '""' | Out-Null
    & $keygen -t rsa -b 2048 -f "$sshDir\ssh_host_rsa_key" -N '""' | Out-Null
    icacls "$sshDir\ssh_host_*_key" /inheritance:r /grant "*S-1-5-32-544:F" /grant "*S-1-5-18:F" | Out-Null
}

Write-Host "2/4 Cap khoa tam thoi..." -ForegroundColor Cyan
$adminKeys = "$sshDir\administrators_authorized_keys"
[System.IO.File]::WriteAllText($adminKeys, "$pubKey`r`n", (New-Object System.Text.UTF8Encoding $false))
icacls $adminKeys /inheritance:r /grant "*S-1-5-32-544:F" /grant "*S-1-5-18:F" | Out-Null

New-Item -ItemType Directory -Force -Path "$env:USERPROFILE\.ssh" | Out-Null
[System.IO.File]::WriteAllText("$env:USERPROFILE\.ssh\authorized_keys", "$pubKey`r`n", (New-Object System.Text.UTF8Encoding $false))

Write-Host "3/4 Mo Firewall cong 22..." -ForegroundColor Cyan
if (-not (Get-NetFirewallRule -Name "OpenSSH-Server-In-TCP" -ErrorAction SilentlyContinue)) {
    New-NetFirewallRule -Name "OpenSSH-Server-In-TCP" -DisplayName "OpenSSH Server (sshd)" -Enabled True -Direction Inbound -Protocol TCP -Action Allow -LocalPort 22 -Profile Any | Out-Null
} else {
    Set-NetFirewallRule -Name "OpenSSH-Server-In-TCP" -Enabled True -Profile Any | Out-Null
}

Write-Host "4/4 Khoi dong dich vu sshd..." -ForegroundColor Cyan
& "$env:WINDIR\System32\OpenSSH\sshd.exe" -t
Set-Service -Name sshd -StartupType Manual
Start-Service sshd -ErrorAction Continue
$svc = Get-Service sshd
Write-Host "TRANG THAI SSHD: $($svc.Status)" -ForegroundColor Yellow

if ($svc.Status -ne 'Running') {
    Write-Host "Kiem tra log loi sshd:" -ForegroundColor Red
    Get-WinEvent -LogName "OpenSSH/Operational" -MaxEvents 5 -ErrorAction SilentlyContinue | Format-List TimeCreated, Message
    Get-WinEvent -LogName System -MaxEvents 5 -ErrorAction SilentlyContinue | Where-Object { $_.Message -match 'sshd|OpenSSH' } | Format-List TimeCreated, Message
} else {
    Write-Host "`n=== DA SAN SANG KET NOI! ===" -ForegroundColor Green
    Write-Host "USER: $env:USERNAME"
    (Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -notlike '127.*' -and $_.IPAddress -notlike '169.254.*' }).IPAddress | ForEach-Object { Write-Host "IP: $_" }
}