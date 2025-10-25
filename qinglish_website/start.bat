@echo off
chcp 65001 > nul
echo 🚀 青格历史Qinglish网站启动脚本
echo ==================================

REM 检查Node.js是否安装
node --version > nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js 未安装，请先安装 Node.js
    echo 📥 下载地址: https://nodejs.org/
    pause
    exit /b 1
)

REM 检查npm是否安装
npm --version > nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm 未安装，请先安装 npm
    pause
    exit /b 1
)

echo ✅ Node.js 和 npm 已安装

REM 进入项目目录
cd /d "%~dp0"

REM 检查是否已安装依赖
if not exist "node_modules" (
    echo 📦 安装项目依赖...
    npm install
    if %errorlevel% neq 0 (
        echo ❌ 依赖安装失败
        pause
        exit /b 1
    )
    echo ✅ 依赖安装完成
) else (
    echo ✅ 依赖已存在
)

echo.
echo 🌐 启动开发服务器...
echo 📍 网站地址: http://localhost:5173
echo 🔧 管理面板: 按 Ctrl+Shift+A 激活
echo 🔑 管理密码: qinglish2024
echo.
echo ⏹️  按 Ctrl+C 停止服务器
echo.

REM 启动开发服务器
npm run dev
