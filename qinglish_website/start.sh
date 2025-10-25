#!/bin/bash

echo "🚀 青格历史Qinglish网站启动脚本"
echo "=================================="

# 检查Node.js是否安装
if ! command -v node &> /dev/null; then
    echo "❌ Node.js 未安装，请先安装 Node.js"
    echo "📥 下载地址: https://nodejs.org/"
    exit 1
fi

# 检查npm是否安装
if ! command -v npm &> /dev/null; then
    echo "❌ npm 未安装，请先安装 npm"
    exit 1
fi

echo "✅ Node.js 和 npm 已安装"

# 进入项目目录
cd "$(dirname "$0")"

# 检查是否已安装依赖
if [ ! -d "node_modules" ]; then
    echo "📦 安装项目依赖..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ 依赖安装失败"
        exit 1
    fi
    echo "✅ 依赖安装完成"
else
    echo "✅ 依赖已存在"
fi

echo ""
echo "🌐 启动开发服务器..."
echo "📍 网站地址: http://localhost:5173"
echo "🔧 管理面板: 按 Ctrl+Shift+A 激活"
echo "🔑 管理密码: qinglish2024"
echo ""
echo "⏹️  按 Ctrl+C 停止服务器"
echo ""

# 启动开发服务器
npm run dev
