@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"

git rev-parse --is-inside-work-tree >nul 2>&1
if errorlevel 1 (
    echo [错误] 当前目录不是 git 仓库。
    pause
    exit /b 1
)

for /f %%i in ('powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd HH:mm'"') do set STAMP=%%i

echo === 收集本地改动 ===
git add -A

git commit -m "更新手杀武将：%STAMP%"
if errorlevel 1 echo [提示] 没有新的改动需要提交，继续推送。

echo === 推送到 GitHub ===
git push origin 手杀武将
if errorlevel 1 (
    echo.
    echo [失败] 推送未完成。请确认：
    echo   1. Watt Toolkit / Steam++ 等加速工具已开启（GitHub 当前走本地加速）
    echo   2. 已登录有推送权限的 GitHub 账号
    echo.
    pause
    exit /b 1
)

echo.
echo [完成] 已同步到 https://github.com/YGShaogezhu/MobileExtension 的 手杀武将 分支
pause
