$ErrorActionPreference = "Continue"

Write-Host "`n=== BUOC 1: KIEM TRA & CAI NOT PHAN MEM CON THIEU ===" -ForegroundColor Cyan
# Dung moi tien trinh winget/GoogleDriveSetup bi treo (neu co)
Stop-Process -Name winget -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 1

function Is-Installed($pattern) {
    $found = Get-ItemProperty HKLM:\Software\Microsoft\Windows\CurrentVersion\Uninstall\*, HKLM:\Software\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall\*, HKCU:\Software\Microsoft\Windows\CurrentVersion\Uninstall\* -ErrorAction SilentlyContinue |
        Where-Object { $_.DisplayName -match $pattern }
    return [bool]$found
}

function Install-WithTimeout($id, $name, $pattern, $timeoutSec) {
    if (Is-Installed $pattern) {
        Write-Host "  [OK] $name da duoc cai san." -ForegroundColor Green
        return
    }
    Write-Host "  [...] Dang tai va cai $name (toi da $timeoutSec giay)..." -ForegroundColor Yellow
    $p = Start-Process -FilePath "winget.exe" -ArgumentList "install --id $id --exact --silent --accept-package-agreements --accept-source-agreements --disable-interactivity" -NoNewWindow -PassThru
    $done = $p.WaitForExit($timeoutSec * 1000)
    if (-not $done) {
        Write-Host "  [!] $name qua thoi gian cho, bo qua de khong bi treo." -ForegroundColor Red
        try { $p.Kill() } catch {}
    } else {
        Write-Host "  [OK] $name xong (Exit=$($p.ExitCode))." -ForegroundColor Green
    }
}

Install-WithTimeout "ONLYOFFICE.DesktopEditors" "ONLYOFFICE (Excel-Word offline)" "ONLYOFFICE" 240
Install-WithTimeout "VideoLAN.VLC" "VLC Media Player" "VLC" 120
Install-WithTimeout "Google.GoogleDrive" "Google Drive" "Google Drive" 180

Write-Host "`n=== BUOC 2: TAO THU MUC LAM VIEC TREN O D: DATA ===" -ForegroundColor Cyan
$base = "D:\CONG_VIEC_NHAN_SU"
$folders = @(
    @{ Path = "$base\01_Cham_Cong_Va_Luong"; Link = "01. Cham cong va Luong" },
    @{ Path = "$base\02_Ho_So_Nhan_Luc"; Link = "02. Ho so nhan luc" },
    @{ Path = "$base\03_Du_Lieu_ERP"; Link = "03. Du lieu ERP" },
    @{ Path = "$base\04_File_Tai_Ve_Va_Zalo"; Link = "04. File tai ve va Zalo" }
)
foreach ($f in $folders) {
    New-Item -ItemType Directory -Force -Path $f.Path | Out-Null
}
New-Item -ItemType Directory -Force -Path "$base\01_Cham_Cong_Va_Luong\Nam_2027" | Out-Null
Write-Host "  [OK] Da tao 4 thu muc cong viec tai $base" -ForegroundColor Green

Write-Host "`n=== BUOC 3: DON DESKTOP & TAO BIEU TUONG DE NHIN ===" -ForegroundColor Cyan
$userDesktop = [Environment]::GetFolderPath("Desktop")
$pubDesktop = [Environment]::GetFolderPath("CommonDesktopDirectory")
foreach ($d in @($userDesktop, $pubDesktop)) {
    Get-ChildItem -Path $d -Filter "*.lnk" -ErrorAction SilentlyContinue | Remove-Item -Force -ErrorAction SilentlyContinue
    Get-ChildItem -Path $d -Filter "*.url" -ErrorAction SilentlyContinue | Remove-Item -Force -ErrorAction SilentlyContinue
}

$wsh = New-Object -ComObject WScript.Shell
function Make-Shortcut($name, $target, $argsStr, $iconLoc, $desc) {
    $lnkPath = Join-Path $userDesktop "$name.lnk"
    $sc = $wsh.CreateShortcut($lnkPath)
    $sc.TargetPath = $target
    if ($argsStr) { $sc.Arguments = $argsStr }
    if ($iconLoc) { $sc.IconLocation = $iconLoc }
    if ($desc) { $sc.Description = $desc }
    $sc.Save()
}

foreach ($f in $folders) {
    Make-Shortcut $f.Link $f.Path $null "shell32.dll,4" "Thu muc cong viec tren o D"
}

$chromeExe = @(
    "C:\Program Files\Google\Chrome\Application\chrome.exe",
    "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1

if ($chromeExe) {
    Make-Shortcut "Google Chrome" $chromeExe $null "$chromeExe,0" "Trinh duyet web Google Chrome"
    Make-Shortcut "Google Trang tinh (Excel)" $chromeExe "--new-window https://docs.google.com/spreadsheets/" "$chromeExe,0" "Mo Google Trang tinh"
    Make-Shortcut "Google Tai lieu (Word)" $chromeExe "--new-window https://docs.google.com/document/" "$chromeExe,0" "Mo Google Tai lieu"
    Make-Shortcut "Google Drive (Luu tru)" $chromeExe "--new-window https://drive.google.com/" "$chromeExe,0" "Mo Google Drive"
}

$zaloExe = @(
    "$env:LOCALAPPDATA\Programs\Zalo\Zalo.exe",
    "C:\Program Files\Zalo\Zalo.exe",
    "C:\Program Files (x86)\Zalo\Zalo.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if ($zaloExe) {
    Make-Shortcut "Zalo" $zaloExe $null "$zaloExe,0" "Ung dung Zalo PC"
}

$ooExe = @(
    "C:\Program Files\ONLYOFFICE\DesktopEditors\DesktopEditors.exe",
    "C:\Program Files (x86)\ONLYOFFICE\DesktopEditors\DesktopEditors.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if ($ooExe) {
    Make-Shortcut "ONLYOFFICE (Excel-Word)" $ooExe $null "$ooExe,0" "Mo file Excel/Word offline"
}

$evExe = Get-ChildItem -Path "C:\Tools\EVKey" -Filter "EVKey64.exe" -Recurse -ErrorAction SilentlyContinue | Select-Object -First 1
if ($evExe) {
    Make-Shortcut "Go tieng Viet (EVKey)" $evExe.FullName $null "$($evExe.FullName),0" "Bo go tieng Viet EVKey"
}

Write-Host "`n=== BUOC 4: CAU HINH CHROME & LAM MOI THANH TASKBAR ===" -ForegroundColor Cyan
$chromePol = "HKLM:\SOFTWARE\Policies\Google\Chrome"
New-Item -Path $chromePol -Force | Out-Null
Set-ItemProperty -Path $chromePol -Name "DownloadDirectory" -Value "$base\04_File_Tai_Ve_Va_Zalo" -Type String
Set-ItemProperty -Path $chromePol -Name "BookmarkBarEnabled" -Value 1 -Type DWord
Set-ItemProperty -Path $chromePol -Name "HomepageLocation" -Value "https://www.google.com" -Type String
Set-ItemProperty -Path $chromePol -Name "ShowHomeButton" -Value 1 -Type DWord
Set-ItemProperty -Path $chromePol -Name "HighEfficiencyModeEnabled" -Value 1 -Type DWord
Set-ItemProperty -Path $chromePol -Name "BackgroundModeEnabled" -Value 0 -Type DWord
$bookmarksJson = '[{"toplevel_name":"Cong viec nhanh"},{"name":"Google Trang tinh (Excel)","url":"https://docs.google.com/spreadsheets/"},{"name":"Google Tai lieu (Word)","url":"https://docs.google.com/document/"},{"name":"Google Drive","url":"https://drive.google.com/"},{"name":"Gmail","url":"https://mail.google.com/"},{"name":"YouTube","url":"https://www.youtube.com/"}]'
Set-ItemProperty -Path $chromePol -Name "ManagedBookmarks" -Value $bookmarksJson -Type String

# Xoa quy tac tuong lua tam thoi cua phien ket noi
Remove-NetFirewallRule -DisplayName "HP-Temp-Setup" -ErrorAction SilentlyContinue

# Khoi dong lai Explorer de ap dung Taskbar sach & Desktop moi
Stop-Process -Name explorer -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 2
if (-not (Get-Process -Name explorer -ErrorAction SilentlyContinue)) {
    Start-Process explorer.exe
}

Write-Host "`n==========================================" -ForegroundColor Green
Write-Host "  HOAN TAT 100%! DANH SACH BIEU TUONG:" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Green
Get-ChildItem -Path $userDesktop | Select-Object Name | Format-Table -AutoSize
Write-Host "Ban co the dong cua so nay va mo Chrome de dang nhap Gmail + Zalo!" -ForegroundColor Yellow