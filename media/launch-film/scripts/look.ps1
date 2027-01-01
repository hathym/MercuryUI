# Usage: .\scripts\look.ps1 <Comp> <name> <frame,frame,...> [cols] [tileW] [tileH] [scale]
param(
  [string]$Comp = 'LaunchVideo16x9',
  [string]$Name = 'look',
  [string]$Frames = '0',
  [int]$Cols = 3,
  [int]$TileW = 640,
  [int]$TileH = 360,
  [double]$Scale = 0.5
)
Set-Location (Split-Path $PSScriptRoot -Parent)
$ErrorActionPreference = 'Continue'
node scripts/stills.mjs $Comp "out/stills/$Name" $Frames $Scale 2>&1 | Where-Object { $_ -notmatch 'Downloading|Customize' } | Select-Object -Last 4
$files = $Frames.Split(',') | ForEach-Object { "out/stills/$Name/$Comp-$('{0:D4}' -f [int]$_).png" }
node scripts/sheet.mjs "out/$Name.png" $Cols $TileW $TileH @files
Write-Host "sheet: out/$Name.png"
