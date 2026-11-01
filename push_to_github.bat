@echo off
echo ==============================================
echo Pushing Retail360 to GitHub...
echo ==============================================
cd /d %~dp0
git push -u origin main
echo.
echo ==============================================
echo If pushed successfully, GitHub Actions will
echo automatically deploy your site live to:
echo https://janviishere.github.io/Retail360/
echo ==============================================
pause
