# Servidor local para probar el sitio (sin instalar nada). Solo escucha en localhost.
#   powershell -ExecutionPolicy Bypass -File _herramientas\servir.ps1
#   y abre http://localhost:8765/   (Ctrl+C o cerrar la ventana para pararlo)
# Las rutas que no existen devuelven 404.html con la URL publicada cambiada por la local.
param([int]$Port = 8765)

$root = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..')).TrimEnd('\') + '\'
$published = 'https://joanferrevano.github.io/joanferre/'
$types = @{
  '.html' = 'text/html; charset=utf-8'; '.css' = 'text/css; charset=utf-8'; '.js' = 'text/javascript; charset=utf-8'
  '.xml' = 'application/xml'; '.pdf' = 'application/pdf'; '.png' = 'image/png'; '.webp' = 'image/webp'
  '.ico' = 'image/x-icon'; '.woff2' = 'font/woff2'; '.mp4' = 'video/mp4'; '.webm' = 'video/webm'
  '.md' = 'text/plain; charset=utf-8'; '.txt' = 'text/plain; charset=utf-8'
}

# Cada petición va en su propio hilo: un vídeo a medias no bloquea las demás
$handler = {
  param($context, $root, $published, $types, $local)
  try {
    $response = $context.Response
    $path = [Uri]::UnescapeDataString($context.Request.Url.AbsolutePath.TrimStart('/'))
    if ($path -eq '' -or $path.EndsWith('/')) { $path += 'index.html' }
    $file = [IO.Path]::GetFullPath((Join-Path $root $path))
    if ($file.StartsWith($root) -and (Test-Path -LiteralPath $file -PathType Leaf)) {
      $bytes = [IO.File]::ReadAllBytes($file)
      $response.ContentType = $types[[IO.Path]::GetExtension($file).ToLower()]
    } else {
      $page = [IO.File]::ReadAllText($root + '404.html', [Text.Encoding]::UTF8).Replace($published, $local)
      $bytes = [Text.Encoding]::UTF8.GetBytes($page)
      $response.ContentType = $types['.html']
      $response.StatusCode = 404
    }
    $response.Headers.Add('Cache-Control', 'no-store')
    $response.Headers.Add('Accept-Ranges', 'bytes')
    $from = 0; $to = $bytes.Length - 1
    # los vídeos piden trozos del archivo
    if ($response.StatusCode -eq 200 -and $context.Request.Headers['Range'] -match 'bytes=(\d+)-(\d*)') {
      $from = [int]$Matches[1]
      if ($Matches[2]) { $to = [Math]::Min([int]$Matches[2], $to) }
      $response.StatusCode = 206
      $response.Headers.Add('Content-Range', "bytes $from-$to/$($bytes.Length)")
    }
    $response.ContentLength64 = $to - $from + 1
    $response.OutputStream.Write($bytes, $from, $to - $from + 1)
    $response.Close()
  } catch {
    try { $context.Response.Abort() } catch {}
  }
}

$local = "http://localhost:$Port/"
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($local)
$listener.Start()
$pool = [runspacefactory]::CreateRunspacePool(1, 12)
$pool.Open()
Write-Host "Sirviendo $root en $local"
try {
  while ($listener.IsListening) {
    $pending = $listener.GetContextAsync()
    while (-not $pending.Wait(200)) {}   # así Ctrl+C responde
    $worker = [powershell]::Create()
    $worker.RunspacePool = $pool
    $null = $worker.AddScript($handler).AddArgument($pending.Result).AddArgument($root).AddArgument($published).AddArgument($types).AddArgument($local).BeginInvoke()
  }
} finally {
  $listener.Stop()
  $pool.Close()
}
