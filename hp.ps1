$pubKey = 'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIDoqw7zLy1Q34MIJ+lXneG9PtUaIdpRTCB3uc/QD09QZ hp-cleanup-session'

Write-Host "1/3 Dang cai dat OpenSSH Server (cho 15-40 giay)..." -ForegroundColor Cyan
if ((Get-WindowsCapability -Online -Name OpenSSH.Server~~~~0.0.1.0).State -ne 'Installed') {
    Add-WindowsCapability -Online -Name OpenSSH.Server~~~~0.0.1.0
}
Start-Service sshd
Set-Service -Name sshd -StartupType Manual

Write-Host "2/3 Dang mo cong ket noi trong mang Wi-Fi..." -ForegroundColor Cyan
if (-not (Get-NetFirewallRule -Name "OpenSSH-Server-In-TCP" -ErrorAction SilentlyContinue)) {
    New-NetFirewallRule -Name "OpenSSH-Server-In-TCP" -DisplayName "OpenSSH Server (sshd)" -Enabled True -Direction Inbound -Protocol TCP -Action Allow -LocalPort 22 -Profile Any
} else {
    Set-NetFirewallRule -Name "OpenSSH-Server-In-TCP" -Enabled True -Profile Any
}

Write-Host "3/3 Dang cap khoa tam thoi..." -ForegroundColor Cyan
New-Item -ItemType Directory -Force -Path "C:\ProgramData\ssh" | Out-Null
Add-Content -Path "C:\ProgramData\ssh\administrators_authorized_keys" -Value $pubKey -Encoding ascii
icacls "C:\ProgramData\ssh\administrators_authorized_keys" /inheritance:r /grant "*S-1-5-32-544:F" /grant "*S-1-5-18:F" | Out-Null

New-Item -ItemType Directory -Force -Path "$env:USERPROFILE\.ssh" | Out-Null
Add-Content -Path "$env:USERPROFILE\.ssh\authorized_keys" -Value $pubKey -Encoding ascii

Restart-Service sshd

Write-Host "`n=== THANH CONG! GUI 2 DONG NAY CHO MINH ===" -ForegroundColor Green
Write-Host "USER: $env:USERNAME"
(Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -notlike '127.*' -and $_.IPAddress -notlike '169.254.*' }).IPAddress | ForEach-Object { Write-Host "IP: $_" }