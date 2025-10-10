# Veritas Vouch Server Management Script
# This script provides easy commands to start and stop the backend server
# Usage: ./server.ps1 -action start|stop|status

param(
    [Parameter(Mandatory=$true)]
    [ValidateSet("start", "stop", "status")]
    [string]$action
)

$serverDir = Join-Path $PSScriptRoot "backend"
$logFile = Join-Path $PSScriptRoot "backend\server.log"

function Start-Server {
    Write-Host "Starting Veritas Vouch server..." -ForegroundColor Cyan
    
    # Check if server is already running
    $running = Get-ServerStatus
    if ($running) {
        Write-Host "Server is already running!" -ForegroundColor Green
        return
    }
    
    # Start the server in background
    $process = Start-Process -FilePath "node" -ArgumentList "index.js" -WorkingDirectory $serverDir -NoNewWindow -PassThru -RedirectStandardOutput $logFile -RedirectStandardError $logFile
    
    # Wait a moment for server to start
    Start-Sleep -Seconds 1
    
    # Check if server started successfully
    if (Test-Connection -ComputerName localhost -TcpPort 5000 -Quiet) {
        Write-Host "Server started successfully!" -ForegroundColor Green
        Write-Host "Access the application at: http://localhost:5000" -ForegroundColor Yellow
        Write-Host "Logs available at: $logFile" -ForegroundColor Gray
    } else {
        Write-Host "Server may have failed to start. Check the logs: $logFile" -ForegroundColor Red
    }
}

function Stop-Server {
    Write-Host "Stopping Veritas Vouch server..." -ForegroundColor Cyan
    
    $nodeProcesses = Get-Process -Name "node" -ErrorAction SilentlyContinue
    
    if ($nodeProcesses) {
        foreach ($process in $nodeProcesses) {
            $process | Stop-Process -Force
        }
        Write-Host "Server stopped successfully!" -ForegroundColor Green
    } else {
        Write-Host "No running server found." -ForegroundColor Yellow
    }
}

function Get-ServerStatus {
    try {
        # Check if anything is listening on port 5000
        $connections = Get-NetTCPConnection -LocalPort 5000 -ErrorAction SilentlyContinue
        
        if ($connections) {
            $processIds = $connections | Select-Object -ExpandProperty OwningProcess -Unique
            $processes = $processIds | ForEach-Object { Get-Process -Id $_ }
            
            Write-Host "Server is RUNNING" -ForegroundColor Green
            $processes | Format-Table Id, ProcessName, StartTime, CPU -AutoSize
            
            # Try to get stats from the server
            try {
                $stats = Invoke-RestMethod -Uri "http://localhost:5000/stats" -TimeoutSec 2
                Write-Host "Server Statistics:" -ForegroundColor Cyan
                Write-Host "- Total Recipients: $($stats.totalRecipients)" -ForegroundColor Gray
                Write-Host "- Total Donations: $($stats.totalDonations)" -ForegroundColor Gray
                Write-Host "- Active Aid Distributions: $($stats.activeAids)" -ForegroundColor Gray
                Write-Host "- Verified Transactions: $($stats.verifiedTransactions)" -ForegroundColor Gray
            } catch {
                Write-Host "Could not retrieve server statistics." -ForegroundColor Yellow
            }
            
            return $true
        } else {
            Write-Host "Server is NOT RUNNING" -ForegroundColor Red
            return $false
        }
    } catch {
        Write-Host "Error checking server status: $_" -ForegroundColor Red
        return $false
    }
}

# Execute the requested action
switch ($action) {
    "start" { Start-Server }
    "stop" { Stop-Server }
    "status" { Get-ServerStatus }
}