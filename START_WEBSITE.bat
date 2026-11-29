@echo off
setlocal
cd /d "%~dp0"
where py >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo Opening http://localhost:5500
    start "" "http://localhost:5500"
    py -m http.server 5500
) else (
    where python >nul 2>nul
    if %ERRORLEVEL% EQU 0 (
        echo Opening http://localhost:5500
        start "" "http://localhost:5500"
        python -m http.server 5500
    ) else (
        echo Python is not installed. Opening index.html directly.
        start "" "%~dp0index.html"
    )
)
endlocal
