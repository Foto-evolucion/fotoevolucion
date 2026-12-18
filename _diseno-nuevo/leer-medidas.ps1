# Abre una pagina en Chrome headless y devuelve lo que el medidor dejo en el DOM.
param(
  [Parameter(Mandatory = $true)][string]$Url,
  [int]$Ancho = 1500,
  [int]$Alto = 900
)

$ErrorActionPreference = 'Stop'
$chrome = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
$perfil = Join-Path $env:TEMP ('medir-' + [guid]::NewGuid().ToString('N').Substring(0, 8))
$salida = Join-Path $env:TEMP ('medir-' + [guid]::NewGuid().ToString('N').Substring(0, 8) + '.html')
$errores = "$salida.err"

$a = @(
  '--headless=new', '--disable-gpu', '--hide-scrollbars',
  "--window-size=$Ancho,$Alto", "--user-data-dir=$perfil",
  '--virtual-time-budget=12000', '--dump-dom', $Url
)
Start-Process -FilePath $chrome -ArgumentList $a -Wait -NoNewWindow `
  -RedirectStandardOutput $salida -RedirectStandardError $errores

$t = [System.IO.File]::ReadAllText($salida)
Remove-Item -Recurse -Force $perfil, $salida, $errores -ErrorAction SilentlyContinue

$i = $t.IndexOf('id="medidas"')
if ($i -lt 0) { "NO se encontro el bloque de medidas (dom de {0:N0} caracteres)" -f $t.Length; return }
$ini = $t.IndexOf('>', $i) + 1
$fin = $t.IndexOf('</pre>', $ini)
$bloque = $t.Substring($ini, $fin - $ini)
[System.Net.WebUtility]::HtmlDecode($bloque)
