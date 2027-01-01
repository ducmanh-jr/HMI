$ErrorActionPreference = "Continue"
$hostIp = "192.168.1.18"
$port = 8765
$pin = (Get-Random -Minimum 100000 -Maximum 999999).ToString()

# Xoa rule cu neu co va mo cong 8765 CHI cho rieng may Lenovo 192.168.1.18
Remove-NetFirewallRule -DisplayName "HP-Temp-Setup" -ErrorAction SilentlyContinue
New-NetFirewallRule -DisplayName "HP-Temp-Setup" -Direction Inbound -Protocol TCP -LocalPort $port -RemoteAddress $hostIp -Action Allow -Profile Any | Out-Null

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://+:$port/")
$listener.Start()

$myIp = (Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -like '192.168.*' } | Select-Object -First 1).IPAddress
Write-Host "`n==========================================" -ForegroundColor Green
Write-Host "  DA SAN SANG! GUI MA PIN NAY CHO MINH:" -ForegroundColor Green
Write-Host "  PIN: $pin" -ForegroundColor Yellow
Write-Host "  IP : $myIp" -ForegroundColor Yellow
Write-Host "==========================================" -ForegroundColor Green
Write-Host "(Giu cua so nay mo, xong viec se tu dong tat)`n" -ForegroundColor Cyan

try {
    while ($listener.IsListening) {
        $ctx = $listener.GetContext()
        $req = $ctx.Request
        $res = $ctx.Response
        $remoteIp = $req.RemoteEndPoint.Address.IPAddressToString

        if ($remoteIp -ne $hostIp -or $req.Headers["X-Pin"] -ne $pin) {
            $res.StatusCode = 403
            $buf = [System.Text.Encoding]::UTF8.GetBytes("Forbidden")
            $res.OutputStream.Write($buf, 0, $buf.Length)
            $res.Close()
            continue
        }

        if ($req.Url.AbsolutePath -eq "/shutdown") {
            $buf = [System.Text.Encoding]::UTF8.GetBytes("SHUTTING_DOWN")
            $res.StatusCode = 200
            $res.OutputStream.Write($buf, 0, $buf.Length)
            $res.Close()
            break
        }

        $reader = New-Object System.IO.StreamReader($req.InputStream, [System.Text.Encoding]::UTF8)
        $code = $reader.ReadToEnd()
        $reader.Close()

        $ts = Get-Date -Format "HH:mm:ss"
        Write-Host "[$ts] Dang thuc thi lenh tu may chu..." -ForegroundColor Gray
        try {
            $sb = [scriptblock]::Create($code)
            $out = (& $sb *>&1 | Out-String)
        } catch {
            $out = "EXCEPTION: $($_.Exception.Message)"
        }

        $buf = [System.Text.Encoding]::UTF8.GetBytes($out)
        $res.StatusCode = 200
        $res.ContentType = "text/plain; charset=utf-8"
        $res.OutputStream.Write($buf, 0, $buf.Length)
        $res.Close()
    }
} finally {
    $listener.Stop()
    $listener.Close()
    Remove-NetFirewallRule -DisplayName "HP-Temp-Setup" -ErrorAction SilentlyContinue
    Write-Host "`nDa dong ket noi an toan va xoa quy tac tuong lua!" -ForegroundColor Green
}