#!/bin/bash
# 文件标注: setup.sh
# 功能: 创建完整的项目目录结构
# 阶段: Phase 1 - 项目初始化
# 时间: Week 1, Day 1

echo "🚀 Creating Wplace Color Converter Project Structure..."

# 创建主要目录结构
mkdir -p public/assets/{images,css,js}
mkdir -p public/assets/images/{logos,icons,hero,features,ui,backgrounds}
mkdir -p src/{core,ui,utils,data,adapters}
mkdir -p src/core/{models,services,strategies,factories}
mkdir -p src/ui/{components,layouts,themes}
mkdir -p src/ui/components/{UploadZone,PreviewCanvas,ControlPanel,ColorPalette,StatsPanel,Modal}
mkdir -p workers
mkdir -p docs
mkdir -p tests/{unit,integration,e2e}
mkdir -p build-tools

echo "✅ Project structure created successfully!"
echo "📁 Run this script in your project root directory"
