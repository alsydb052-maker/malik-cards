@echo off
chcp 65001 >nul
echo ======================================================
echo   تشغيل تطبيق كروت مالك التعليمية (النسخة الصوتية الكاملة)
echo   سيتم فتح التطبيق تلقائياً في المتصفح...
echo ======================================================
powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$root = '%~dp0'.TrimEnd('\'); " ^
  "$listener = New-Object System.Net.HttpListener; " ^
  "$listener.Prefixes.Add('http://localhost:8090/'); " ^
  "$listener.Start(); " ^
  "Start-Process 'http://localhost:8090/index.html'; " ^
  "Write-Host 'Server running at http://localhost:8090/ - Close this window to stop.' -ForegroundColor Green; " ^
  "$mime = @{'.html'='text/html; charset=utf-8';'.css'='text/css; charset=utf-8';'.js'='application/javascript; charset=utf-8';'.json'='application/manifest+json; charset=utf-8';'.png'='image/png';'.svg'='image/svg+xml';'.mp3'='audio/mpeg'}; " ^
  "while ($listener.IsListening) { " ^
  "  $ctx = $listener.GetContext(); " ^
  "  $rel = $ctx.Request.Url.AbsolutePath.TrimStart('/'); " ^
  "  if ([string]::IsNullOrEmpty($rel)) { $rel = 'index.html' }; " ^
  "  $file = Join-Path $root ($rel -replace '/', '\'); " ^
  "  if (Test-Path $file -PathType Leaf) { " ^
  "    $ext = [System.IO.Path]::GetExtension($file).ToLower(); " ^
  "    $ctx.Response.ContentType = if ($mime.ContainsKey($ext)) { $mime[$ext] } else { 'application/octet-stream' }; " ^
  "    $ctx.Response.AddHeader('Cache-Control', 'no-cache'); " ^
  "    $bytes = [System.IO.File]::ReadAllBytes($file); " ^
  "    $ctx.Response.ContentLength64 = $bytes.Length; " ^
  "    $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length); " ^
  "  } else { $ctx.Response.StatusCode = 404 }; " ^
  "  $ctx.Response.Close(); " ^
  "}"
