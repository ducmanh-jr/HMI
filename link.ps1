$ErrorActionPreference = "Continue"
$hostIp = "192.168.1.18"
$port = 8765
$pin = (Get-Random -Minimum 100000 -Maximum 999999).ToString()

Remove-NetFirewallRule -DisplayName "HP-Temp-Setup" -ErrorAction SilentlyContinue
Remove-NetFirewallRule -DisplayName "HP-Continuous-Link" -ErrorAction SilentlyContinue
New-NetFirewallRule -DisplayName "HP-Continuous-Link" -Direction Inbound -Protocol TCP -LocalPort $port -RemoteAddress $hostIp -Action Allow -Profile Any | Out-Null

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://+:$port/")
$listener.Start()

$myIp = (Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -like '192.168.*' } | Select-Object -First 1).IPAddress
Write-Host "`n==========================================" -ForegroundColor Green
Write-Host "  KET NOI LIEN TUC DA SAN SANG (CHONG TREO)" -ForegroundColor Green
Write-Host "  PIN: $pin" -ForegroundColor Yellow
Write-Host "  IP : $myIp" -ForegroundColor Yellow
Write-Host "==========================================" -ForegroundColor Green
Write-Host "(Giu nguyen cua so nay mo trong suot qua trinh lam viec)`n" -ForegroundColor Cyan

function Send-Resp($res, $code, $text) {
    try {
        $buf = [System.Text.Encoding]::UTF8.GetBytes($text)
        $res.StatusCode = $code
        $res.ContentType = "text/plain; charset=utf-8"
        $res.ContentLength64 = $buf.Length
        $res.OutputStream.Write($buf, 0, $buf.Length)
        $res.OutputStream.Flush()
        $res.Close()
    } catch {}
}

try {
    while ($listener.IsListening) {
        try {
            $ctx = $listener.GetContext()
        } catch {
            break
        }
        $req = $ctx.Request
        $res = $ctx.Response
        $remoteIp = $req.RemoteEndPoint.Address.IPAddressToString

        if ($remoteIp -ne $hostIp -or $req.Headers["X-Pin"] -ne $pin) {
            Send-Resp $res 403 "Forbidden"
            continue
        }

        $path = $req.Url.AbsolutePath
        if ($path -eq "/ping") {
            Send-Resp $res 200 "PONG"
            continue
        }
        if ($path -eq "/shutdown") {
            Send-Resp $res 200 "SHUTTING_DOWN"
            break
        }

        $code = ""
        try {
            $reader = New-Object System.IO.StreamReader($req.InputStream, [System.Text.Encoding]::UTF8)
            $code = $reader.ReadToEnd()
            $reader.Close()
        } catch {}

        $timeoutSec = 90
        if ($req.Headers["X-Timeout"]) {
            [int]::TryParse($req.Headers["X-Timeout"], [ref]$timeoutSec) | Out-Null
        }

        $ts = Get-Date -Format "HH:mm:ss"
        Write-Host "[$ts] Exec ($($timeoutSec)s max)..." -ForegroundColor Gray

        $out = ""
        $ps = $null
        try {
            $ps = [powershell]::Create()
            $ps.AddScript('$ErrorActionPreference = "Continue"; ' + $code + ' *>&1 | Out-String') | Out-Null
            $ar = $ps.BeginInvoke()
            if ($ar.AsyncWaitHandle.WaitOne($timeoutSec * 1000)) {
                $resObj = $ps.EndInvoke($ar)
                $out = ($resObj | Out-String)
                if ($ps.Streams.Error.Count -gt 0) {
                    $out += "`n[ERRORS]`n" + (($ps.Streams.Error | Out-String))
                }
            } else {
                $ps.BeginStop($null, $null) | Out-Null
                $out = "TIMEOUT_AFTER_${timeoutSec}s"
                Write-Host "[$ts] Command timed out after ${timeoutSec}s (bridge still alive!)" -ForegroundColor Yellow
            }
        } catch {
            $out = "EXCEPTION: $($_.Exception.Message)"
        } finally {
            if ($ps) { try { $ps.Dispose() } catch {} }
        }

        Send-Resp $res 200 $out
    }
} finally {
    try { $listener.Stop(); $listener.Close() } catch {}
    Remove-NetFirewallRule -DisplayName "HP-Continuous-Link" -ErrorAction SilentlyContinue
    Write-Host "`nDa dong ket noi an toan!" -ForegroundColor Green
}