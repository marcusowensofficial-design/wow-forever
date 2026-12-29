@echo off
setlocal enabledelayedexpansion
title WoW Forever — Sync Live AH Market Scan

cd /d "%~dp0website"
if errorlevel 1 (
  echo [ERROR] Could not find website folder next to this script.
  pause
  exit /b 1
)

echo ============================================================
echo   WoW Forever — Auction House Market Sync
echo ============================================================
echo Make sure you ran /reload or logged out in WoW first so
echo ForeverMarket.lua is saved on disk.
echo.

set "EXTRA_ARGS="
if exist "market-scans\*.lua" (
  echo [INFO] Found extra friend scans in website\market-scans\ — merging them too.
  set "EXTRA_ARGS=--dir market-scans"
)

echo [1/3] Merging ForeverMarket.lua + live Umbral Market history...
node scripts/sync-market-scan.mjs --wtf --umbral %EXTRA_ARGS%
if errorlevel 1 (
  echo.
  echo [ERROR] Market sync failed. Nothing was changed.
  pause
  exit /b 1
)

echo.
echo [2/3] Stamping cache-busting hashes (data-loader.js)...
call npm run stamp:data
if errorlevel 1 (
  echo.
  echo [ERROR] stamp:data failed.
  pause
  exit /b 1
)

echo.
echo [3/3] Running site validation checks...
call npm test
if errorlevel 1 (
  echo.
  echo [ERROR] Validation checks failed. Not pushing to website.
  pause
  exit /b 1
)

echo.
echo ============================================================
echo   Sync & validation succeeded!
echo ============================================================
set /p "DO_PUSH=Push updated AH prices to the live website now? [Y/n]: "
if /i "%DO_PUSH%"=="n" goto :done
if /i "%DO_PUSH%"=="no" goto :done

cd /d "%~dp0"
git add website/js/data/market-data.js website/data/market-history-archive.json website/js/modules/data-loader.js
git diff --cached --quiet
if not errorlevel 1 (
  echo [INFO] No market price changes since the last commit. Nothing to push.
  goto :done
)

for /f "delims=" %%D in ('powershell -NoProfile -Command "Get-Date -Format 'MMM d'"') do set "TODAY=%%D"
git commit -m "Sync %TODAY% live AH scan"
if errorlevel 1 (
  echo [ERROR] git commit failed.
  pause
  exit /b 1
)

git push origin main
if errorlevel 1 (
  echo [ERROR] git push failed. Check your internet connection or git auth.
  pause
  exit /b 1
)

echo.
echo [SUCCESS] Pushed to main! Render will update the live site in ~1-2 minutes.

:done
echo.
pause
endlocal
