@echo off
setlocal
echo ==============================================
echo   Retail360 - Push to GitHub & Deploy
echo ==============================================
cd /d %~dp0

echo [1/3] Checking working directory...
git status -s

echo.
echo [2/3] Pushing main branch to origin...
git push -u origin main
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [ERROR] Push failed.
    echo Please make sure:
    echo 1. You have created the repository 'Retail360' on github.com/janviishere/Retail360
    echo 2. You have authenticated with GitHub (run: gh auth login or provide credentials)
    echo 3. Your internet connection is active.
    echo.
    pause
    exit /b %ERRORLEVEL%
)

echo.
echo [3/3] Push successful!
echo ==============================================
echo GitHub Actions workflow (.github/workflows/deploy.yml)
echo is now building and deploying your live site to:
echo   https://janviishere.github.io/Retail360/
echo ==============================================
pause
