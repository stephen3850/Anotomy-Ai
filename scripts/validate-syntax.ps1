$scripts = @(
    ".\scripts\start-local.ps1",
    ".\scripts\check-environment.ps1",
    ".\scripts\setup-local.ps1"
)

$hasErrors = $false

foreach ($script in $scripts) {
    $tokens = $null
    $errors = $null

    [System.Management.Automation.Language.Parser]::ParseFile(
        (Resolve-Path $script),
        [ref]$tokens,
        [ref]$errors
    ) | Out-Null

    if ($errors.Count -gt 0) {
        Write-Host "FAILED: Syntax errors in $script" -ForegroundColor Red
        $errors | Format-List Message, Extent
        $hasErrors = $true
    } else {
        Write-Host "PASSED: $script syntax validation successful." -ForegroundColor Green
    }
}

if ($hasErrors) {
    exit 1
} else {
    exit 0
}
