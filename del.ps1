$ErrorActionPreference = "SilentlyContinue"
$userDesktop = [Environment]::GetFolderPath("Desktop")

# Xoa 4 loi tat thu muc tren Desktop
foreach ($lnk in @(
    "01. Cham cong va Luong.lnk",
    "02. Ho so nhan luc.lnk",
    "03. Du lieu ERP.lnk",
    "04. File tai ve va Zalo.lnk"
)) {
    Remove-Item -Path (Join-Path $userDesktop $lnk) -Force
}

# Xoa thu muc D:\CONG_VIEC_NHAN_SU vua tao
if (Test-Path "D:\CONG_VIEC_NHAN_SU") {
    Remove-Item -Path "D:\CONG_VIEC_NHAN_SU" -Recurse -Force
}

# Tra thu muc tai ve cua Chrome ve mac dinh (Downloads)
Remove-ItemProperty -Path "HKLM:\SOFTWARE\Policies\Google\Chrome" -Name "DownloadDirectory" -ErrorAction SilentlyContinue

Write-Host "`n=== DA XOA SACH CAC THU MUC VUA TAO! ===" -ForegroundColor Green
Write-Host "Bieu tuong con lai tren Desktop:" -ForegroundColor Cyan
Get-ChildItem -Path $userDesktop | Select-Object Name | Format-Table -AutoSize