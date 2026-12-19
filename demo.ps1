$ErrorActionPreference = "Stop"

$ApiUrl = "http://127.0.0.1:8000"

Write-Host "Checking API health..."
Invoke-RestMethod -Method Get -Uri "$ApiUrl/health"

Write-Host "Checking model readiness..."
Invoke-RestMethod -Method Get -Uri "$ApiUrl/ready"

Write-Host "Sending valid prediction..."
$body = @{
    tenure_months = 12
    monthly_charges_usd = 70
} | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri "$ApiUrl/predict" -ContentType "application/json" -Body $body

Write-Host "Testing invalid input..."
try {
    Invoke-RestMethod -Method Post -Uri "$ApiUrl/predict" -ContentType "application/json" -Body '{"tenure_months":"12","monthly_charges_usd":70}'
    throw "Invalid input unexpectedly succeeded"
}
catch {
    $response = $_.Exception.Response
    if ($null -eq $response -or $response.StatusCode.value__ -ne 422) {
        throw
    }
    Write-Host "Invalid input returned 422 as expected."
}
