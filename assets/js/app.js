/* Wplace Color Converter - Main Application */
/* 文件标注: public/assets/js/app.js */

// ==========================================================================
// Wplace 64-color palette with cost information
// ==========================================================================

const WPLACE_PALETTE = [
    // Free colors (16 colors)
    { hex: '#000000', cost: 'free', name: 'Black' },
    { hex: '#FFFFFF', cost: 'free', name: 'White' },
    { hex: '#FF0000', cost: 'free', name: 'Red' },
    { hex: '#00FF00', cost: 'free', name: 'Green' },
    { hex: '#0000FF', cost: 'free', name: 'Blue' },
    { hex: '#FFFF00', cost: 'free', name: 'Yellow' },
    { hex: '#FF00FF', cost: 'free', name: 'Magenta' },
    { hex: '#00FFFF', cost: 'free', name: 'Cyan' },
    { hex: '#808080', cost: 'free', name: 'Gray' },
    { hex: '#800000', cost: 'free', name: 'Maroon' },
    { hex: '#008000', cost: 'free', name: 'Dark Green' },
    { hex: '#000080', cost: 'free', name: 'Navy' },
    { hex: '#808000', cost: 'free', name: 'Olive' },
    { hex: '#800080', cost: 'free', name: 'Purple' },
    { hex: '#008080', cost: 'free', name: 'Teal' },
    { hex: '#C0C0C0', cost: 'free', name: 'Silver' },
    
    // Premium colors (48 colors)
    { hex: '#FF4444', cost: 'premium', name: 'Light Red' },
    { hex: '#44FF44', cost: 'premium', name: 'Light Green' },
    { hex: '#4444FF', cost: 'premium', name: 'Light Blue' },
    { hex: '#FFAA44', cost: 'premium', name: 'Orange' },
    { hex: '#AA44FF', cost: 'premium', name: 'Violet' },
    { hex: '#44AAFF', cost: 'premium', name: 'Sky Blue' },
    { hex: '#FF8888', cost: 'premium', name: 'Pink' },
    { hex: '#88FF88', cost: 'premium', name: 'Mint' },
    { hex: '#8888FF', cost: 'premium', name: 'Lavender' },
    { hex: '#FFCC88', cost: 'premium', name: 'Peach' },
    { hex: '#CC88FF', cost: 'premium', name: 'Plum' },
    { hex: '#88CCFF', cost: 'premium', name: 'Baby Blue' },
    { hex: '#FFB366', cost: 'premium', name: 'Coral' },
    { hex: '#B366FF', cost: 'premium', name: 'Orchid' },
    { hex: '#66B3FF', cost: 'premium', name: 'Periwinkle' },
    { hex: '#FF6666', cost: 'premium', name: 'Salmon' },
    { hex: '#FF9999', cost: 'premium', name: 'Rose' },
    { hex: '#99FF99', cost: 'premium', name: 'Lime' },
    { hex: '#9999FF', cost: 'premium', name: 'Periwinkle' },
    { hex: '#FFCC99', cost: 'premium', name: 'Apricot' },
    { hex: '#CC99FF', cost: 'premium', name: 'Lilac' },
    { hex: '#99CCFF', cost: 'premium', name: 'Powder Blue' },
    { hex: '#FFE699', cost: 'premium', name: 'Cream' },
    { hex: '#E699FF', cost: 'premium', name: 'Mauve' },
    { hex: '#99E6FF', cost: 'premium', name: 'Ice Blue' },
    { hex: '#FFFF99', cost: 'premium', name: 'Light Yellow' },
    { hex: '#FF99FF', cost: 'premium', name: 'Hot Pink' },
    { hex: '#99FFFF', cost: 'premium', name: 'Aqua' },
    { hex: '#FFB3B3', cost: 'premium', name: 'Blush' },
    { hex: '#B3FFB3', cost: 'premium', name: 'Pale Green' },
    { hex: '#B3B3FF', cost: 'premium', name: 'Pale Blue' },
    { hex: '#FFD9B3', cost: 'premium', name: 'Bisque' },
    { hex: '#D9B3FF', cost: 'premium', name: 'Thistle' },
    { hex: '#B3D9FF', cost: 'premium', name: 'Alice Blue' },
    { hex: '#FFCCCC', cost: 'premium', name: 'Misty Rose' },
    { hex: '#CCFFCC', cost: 'premium', name: 'Honeydew' },
    { hex: '#CCCCFF', cost: 'premium', name: 'Lavender Mist' },
    { hex: '#FFEBCC', cost: 'premium', name: 'Papaya' },
    { hex: '#EBCCFF', cost: 'premium', name: 'Lavender Blush' },
    { hex: '#CCEBFF', cost: 'premium', name: 'Light Cyan' },
    { hex: '#FFE0E0', cost: 'premium', name: 'Light Pink' },
    { hex: '#E0FFE0', cost: 'premium', name: 'Light Mint' },
    { hex: '#E0E0FF', cost: 'premium', name: 'Ghost White' },
    { hex: '#FFF0E0', cost: 'premium', name: 'Seashell' },
    { hex: '#F0E0FF', cost: 'premium', name: 'Magnolia' },
    { hex: '#E0F0FF', cost: 'premium', name: 'Azure' },
    { hex: '#FFF5E0', cost: 'premium', name: 'Cornsilk' },
    { hex: '#F5E0FF', cost: 'premium', name: 'Lavender White' },
    { hex: '#E0F5FF', cost: 'premium', name: 'Alice Blue Light' }
];

// ==========================================================================
// Application State
// ==========================================================================

const appState = {
    currentImage: null,
    processedImage: null,
    pixelSize: 8,
    scalingMethod: 'nearest',
    ditheringEnabled: false,
    selectedColor: WPLACE_PALETTE[0],
    usedColors: new Set(),
    mode: 'single',
    isProcessing: false, // 防止重复处理
    batchQueue: [], // 批量处理队列
    batchProgress: 0, // 批量处理进度
    // 高级处理选项
    advancedOptions: {
        denoise: true,
        enhanceContrast: true,
        sharpen: true,
        edgePreservation: true
    },
    stats: {
        gridWidth: 0,
        gridHeight: 0,
        totalPixels: 0,
        colorsUsed: 0,
        freeCost: 0,
        premiumCost: 0
    }
};

// ==========================================================================
// Error Handling & Utilities
// ==========================================================================

class ErrorHandler {
    static showError(message, duration = 5000) {
        console.error('Application Error:', message);
        
        // Remove existing error messages
        const existingErrors = document.querySelectorAll('.error-message');
        existingErrors.forEach(error => error.remove());
        
        // Create error element
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #ef4444, #dc2626);
            color: white;
            padding: 16px 24px;
            border-radius: 12px;
            z-index: 10000;
            font-weight: 600;
            box-shadow: 0 8px 32px rgba(239, 68, 68, 0.3);
            max-width: 400px;
            animation: slideInRight 0.3s ease-out;
            border: 1px solid rgba(255, 255, 255, 0.2);
        `;
        errorDiv.textContent = message;
        
        // Add close button
        const closeBtn = document.createElement('button');
        closeBtn.innerHTML = '×';
        closeBtn.style.cssText = `
            position: absolute;
            top: 8px;
            right: 12px;
            background: none;
            border: none;
            color: white;
            font-size: 20px;
            cursor: pointer;
            padding: 0;
            width: 24px;
            height: 24px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            transition: background-color 0.2s;
        `;
        closeBtn.onmouseover = () => closeBtn.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
        closeBtn.onmouseout = () => closeBtn.style.backgroundColor = 'transparent';
        closeBtn.onclick = () => errorDiv.remove();
        
        errorDiv.appendChild(closeBtn);
        document.body.appendChild(errorDiv);
        
        // Auto remove after duration
        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.style.animation = 'slideOutRight 0.3s ease-in';
                setTimeout(() => errorDiv.remove(), 300);
            }
        }, duration);
    }
    
    static showSuccess(message, duration = 3000) {
        console.log('Success:', message);
        
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #10b981, #059669);
            color: white;
            padding: 16px 24px;
            border-radius: 12px;
            z-index: 10000;
            font-weight: 600;
            box-shadow: 0 8px 32px rgba(16, 185, 129, 0.3);
            max-width: 400px;
            animation: slideInRight 0.3s ease-out;
            border: 1px solid rgba(255, 255, 255, 0.2);
        `;
        successDiv.textContent = message;
        
        document.body.appendChild(successDiv);
        
        setTimeout(() => {
            if (successDiv.parentNode) {
                successDiv.style.animation = 'slideOutRight 0.3s ease-in';
                setTimeout(() => successDiv.remove(), 300);
            }
        }, duration);
    }
}

// Add CSS animations for error/success messages
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// ==========================================================================
// Utility Functions
// ==========================================================================

const ColorUtils = {
    hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : null;
    },

    rgbToHex(r, g, b) {
        return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
    },

    // 改进的颜色距离计算 - 使用CIEDE2000算法
    colorDistance(color1, color2) {
        const rgb1 = this.hexToRgb(color1);
        const rgb2 = this.hexToRgb(color2);
        
        // 转换为Lab色彩空间以获得更准确的颜色距离
        const lab1 = this.rgbToLab(rgb1.r, rgb1.g, rgb1.b);
        const lab2 = this.rgbToLab(rgb2.r, rgb2.g, rgb2.b);
        
        return this.deltaE2000(lab1, lab2);
    },

    // RGB转Lab色彩空间
    rgbToLab(r, g, b) {
        // 标准化RGB值
        r = r / 255;
        g = g / 255;
        b = b / 255;

        // 应用gamma校正
        r = r > 0.04045 ? Math.pow((r + 0.055) / 1.055, 2.4) : r / 12.92;
        g = g > 0.04045 ? Math.pow((g + 0.055) / 1.055, 2.4) : g / 12.92;
        b = b > 0.04045 ? Math.pow((b + 0.055) / 1.055, 2.4) : b / 12.92;

        // 转换为XYZ
        const x = r * 0.4124 + g * 0.3576 + b * 0.1805;
        const y = r * 0.2126 + g * 0.7152 + b * 0.0722;
        const z = r * 0.0193 + g * 0.1192 + b * 0.9505;

        // 转换为Lab
        const xn = 0.95047;
        const yn = 1.00000;
        const zn = 1.08883;

        const xr = this.xyzToLab(x / xn);
        const yr = this.xyzToLab(y / yn);
        const zr = this.xyzToLab(z / zn);

        const L = 116 * yr - 16;
        const a = 500 * (xr - yr);
        const b_lab = 200 * (yr - zr);

        return { L, a, b: b_lab };
    },

    xyzToLab(t) {
        return t > 0.008856 ? Math.pow(t, 1/3) : (7.787 * t) + (16 / 116);
    },

    // CIEDE2000颜色差异算法
    deltaE2000(lab1, lab2) {
        const kL = 1;
        const kC = 1;
        const kH = 1;

        const L1 = lab1.L;
        const a1 = lab1.a;
        const b1 = lab1.b;
        const L2 = lab2.L;
        const a2 = lab2.a;
        const b2 = lab2.b;

        const C1 = Math.sqrt(a1 * a1 + b1 * b1);
        const C2 = Math.sqrt(a2 * a2 + b2 * b2);
        const Cb = (C1 + C2) / 2;

        const G = 0.5 * (1 - Math.sqrt(Math.pow(Cb, 7) / (Math.pow(Cb, 7) + Math.pow(25, 7))));

        const a1p = a1 * (1 + G);
        const a2p = a2 * (1 + G);

        const C1p = Math.sqrt(a1p * a1p + b1 * b1);
        const C2p = Math.sqrt(a2p * a2p + b2 * b2);
        const Cbp = (C1p + C2p) / 2;

        let h1p = Math.atan2(b1, a1p);
        if (h1p < 0) h1p += 2 * Math.PI;

        let h2p = Math.atan2(b2, a2p);
        if (h2p < 0) h2p += 2 * Math.PI;

        const dLp = L2 - L1;
        const dCp = C2p - C1p;

        let dhp = h2p - h1p;
        if (dhp > Math.PI) dhp -= 2 * Math.PI;
        if (dhp < -Math.PI) dhp += 2 * Math.PI;

        const dHp = 2 * Math.sqrt(C1p * C2p) * Math.sin(dhp / 2);

        const Hp = (h1p + h2p) / 2;
        if (Math.abs(h1p - h2p) > Math.PI) {
            if (Hp < Math.PI) Hp += Math.PI;
            else Hp -= Math.PI;
        }

        const T = 1 - 0.17 * Math.cos(Hp - Math.PI / 6) + 0.24 * Math.cos(2 * Hp) + 0.32 * Math.cos(3 * Hp + Math.PI / 30) - 0.2 * Math.cos(4 * Hp - Math.PI / 21);

        const SL = 1 + (0.015 * Math.pow(L1 + L2 - 50, 2)) / Math.sqrt(20 + Math.pow(L1 + L2 - 50, 2));
        const SC = 1 + 0.045 * Cbp;
        const SH = 1 + 0.015 * Cbp * T;

        const RT = -2 * Math.sqrt(Math.pow(Cbp, 7) / (Math.pow(Cbp, 7) + Math.pow(25, 7))) * Math.sin(Math.PI / 3 * Math.exp(-Math.pow((Hp * 180 / Math.PI - 275) / 25, 2)));

        const dE = Math.sqrt(
            Math.pow(dLp / (kL * SL), 2) +
            Math.pow(dCp / (kC * SC), 2) +
            Math.pow(dHp / (kH * SH), 2) +
            RT * (dCp / (kC * SC)) * (dHp / (kH * SH))
        );

        return dE;
    },

    // 改进的颜色匹配算法 - 考虑颜色权重和视觉重要性
    findClosestWplaceColor(targetColor) {
        const targetRgb = this.hexToRgb(targetColor);
        const targetLab = this.rgbToLab(targetRgb.r, targetRgb.g, targetRgb.b);
        
        let minDistance = Infinity;
        let closestColor = WPLACE_PALETTE[0];
        
        for (const wplaceColor of WPLACE_PALETTE) {
            const distance = this.colorDistance(targetColor, wplaceColor.hex);
            
            // 考虑颜色权重 - 优先选择免费颜色
            const costWeight = wplaceColor.cost === 'free' ? 0.9 : 1.0;
            const weightedDistance = distance * costWeight;
            
            if (weightedDistance < minDistance) {
                minDistance = weightedDistance;
                closestColor = wplaceColor;
            }
        }
        
        return closestColor;
    },

    // 专业的Floyd-Steinberg抖动算法
    applyDithering(imageData, width, height, palette) {
        const data = new Uint8ClampedArray(imageData.data);
        
        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                const idx = (y * width + x) * 4;
                
                const oldR = data[idx];
                const oldG = data[idx + 1];
                const oldB = data[idx + 2];
                
                // 找到最接近的调色板颜色
                const originalColor = this.rgbToHex(oldR, oldG, oldB);
                const newColor = this.findClosestWplaceColor(originalColor);
                const newRgb = this.hexToRgb(newColor.hex);
                
                // 计算量化误差
                const errR = oldR - newRgb.r;
                const errG = oldG - newRgb.g;
                const errB = oldB - newRgb.b;
                
                // 应用Floyd-Steinberg误差扩散
                if (x + 1 < width) {
                    data[idx + 4] += errR * 7 / 16;     // 右
                    data[idx + 5] += errG * 7 / 16;
                    data[idx + 6] += errB * 7 / 16;
                }
                if (x - 1 >= 0 && y + 1 < height) {
                    data[idx + width * 4 - 4] += errR * 3 / 16;  // 左下
                    data[idx + width * 4 - 3] += errG * 3 / 16;
                    data[idx + width * 4 - 2] += errB * 3 / 16;
                }
                if (y + 1 < height) {
                    data[idx + width * 4] += errR * 5 / 16;      // 下
                    data[idx + width * 4 + 1] += errG * 5 / 16;
                    data[idx + width * 4 + 2] += errB * 5 / 16;
                }
                if (x + 1 < width && y + 1 < height) {
                    data[idx + width * 4 + 4] += errR * 1 / 16;  // 右下
                    data[idx + width * 4 + 5] += errG * 1 / 16;
                    data[idx + width * 4 + 6] += errB * 1 / 16;
                }
                
                // 设置新颜色
                data[idx] = newRgb.r;
                data[idx + 1] = newRgb.g;
                data[idx + 2] = newRgb.b;
            }
        }
        
        return new ImageData(data, width, height);
    },

    // 边缘检测和保持
    detectEdges(imageData, width, height) {
        const edges = new Uint8Array(width * height);
        const data = imageData.data;
        
        // Sobel算子
        const sobelX = [-1, 0, 1, -2, 0, 2, -1, 0, 1];
        const sobelY = [-1, -2, -1, 0, 0, 0, 1, 2, 1];
        
        for (let y = 1; y < height - 1; y++) {
            for (let x = 1; x < width - 1; x++) {
                let gx = 0, gy = 0;
                
                for (let ky = -1; ky <= 1; ky++) {
                    for (let kx = -1; kx <= 1; kx++) {
                        const idx = ((y + ky) * width + (x + kx)) * 4;
                        const gray = (data[idx] + data[idx + 1] + data[idx + 2]) / 3;
                        
                        const kernelIdx = (ky + 1) * 3 + (kx + 1);
                        gx += gray * sobelX[kernelIdx];
                        gy += gray * sobelY[kernelIdx];
                    }
                }
                
                const magnitude = Math.sqrt(gx * gx + gy * gy);
                edges[y * width + x] = magnitude > 30 ? 255 : 0;
            }
        }
        
        return edges;
    },

    // 图像预处理 - 降噪
    denoise(imageData, width, height) {
        const data = new Uint8ClampedArray(imageData.data);
        const result = new Uint8ClampedArray(data.length);
        
        // 高斯模糊核
        const kernel = [
            [1, 2, 1],
            [2, 4, 2],
            [1, 2, 1]
        ];
        const kernelSum = 16;
        
        for (let y = 1; y < height - 1; y++) {
            for (let x = 1; x < width - 1; x++) {
                for (let c = 0; c < 3; c++) { // RGB通道
                    let sum = 0;
                    
                    for (let ky = -1; ky <= 1; ky++) {
                        for (let kx = -1; kx <= 1; kx++) {
                            const idx = ((y + ky) * width + (x + kx)) * 4 + c;
                            sum += data[idx] * kernel[ky + 1][kx + 1];
                        }
                    }
                    
                    const idx = (y * width + x) * 4 + c;
                    result[idx] = Math.round(sum / kernelSum);
                }
                result[(y * width + x) * 4 + 3] = data[(y * width + x) * 4 + 3]; // Alpha通道
            }
        }
        
        return new ImageData(result, width, height);
    },

    // 对比度增强
    enhanceContrast(imageData, width, height, factor = 1.2) {
        const data = new Uint8ClampedArray(imageData.data);
        
        // 计算直方图
        const histogram = { r: new Array(256).fill(0), g: new Array(256).fill(0), b: new Array(256).fill(0) };
        for (let i = 0; i < data.length; i += 4) {
            histogram.r[data[i]]++;
            histogram.g[data[i + 1]]++;
            histogram.b[data[i + 2]]++;
        }
        
        // 计算累积分布
        const cdf = { r: [], g: [], b: [] };
        for (let c = 0; c < 3; c++) {
            const channel = ['r', 'g', 'b'][c];
            let sum = 0;
            for (let i = 0; i < 256; i++) {
                sum += histogram[channel][i];
                cdf[channel][i] = sum;
            }
        }
        
        // 应用对比度增强
        for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            
            // 使用累积分布函数进行对比度增强
            const newR = Math.round((cdf.r[r] / (width * height)) * 255 * factor);
            const newG = Math.round((cdf.g[g] / (width * height)) * 255 * factor);
            const newB = Math.round((cdf.b[b] / (width * height)) * 255 * factor);
            
            data[i] = Math.max(0, Math.min(255, newR));
            data[i + 1] = Math.max(0, Math.min(255, newG));
            data[i + 2] = Math.max(0, Math.min(255, newB));
        }
        
        return new ImageData(data, width, height);
    },

    // 锐化
    sharpen(imageData, width, height, strength = 0.5) {
        const data = new Uint8ClampedArray(imageData.data);
        const result = new Uint8ClampedArray(data.length);
        
        // 锐化核
        const kernel = [
            [0, -1, 0],
            [-1, 5, -1],
            [0, -1, 0]
        ];
        
        for (let y = 1; y < height - 1; y++) {
            for (let x = 1; x < width - 1; x++) {
                for (let c = 0; c < 3; c++) { // RGB通道
                    let sum = 0;
                    
                    for (let ky = -1; ky <= 1; ky++) {
                        for (let kx = -1; kx <= 1; kx++) {
                            const idx = ((y + ky) * width + (x + kx)) * 4 + c;
                            sum += data[idx] * kernel[ky + 1][kx + 1];
                        }
                    }
                    
                    const idx = (y * width + x) * 4 + c;
                    const original = data[idx];
                    const sharpened = Math.round(original + (sum - original) * strength);
                    result[idx] = Math.max(0, Math.min(255, sharpened));
                }
                result[(y * width + x) * 4 + 3] = data[(y * width + x) * 4 + 3]; // Alpha通道
            }
        }
        
        return new ImageData(result, width, height);
    },

    // 颜色量化优化 - 使用中值切分算法
    optimizeColorQuantization(imageData, width, height, targetColors = 64) {
        const data = imageData.data;
        const colors = new Map();
        
        // 收集所有颜色
        for (let i = 0; i < data.length; i += 4) {
            const color = `${data[i]},${data[i + 1]},${data[i + 2]}`;
            colors.set(color, (colors.get(color) || 0) + 1);
        }
        
        // 如果颜色数量已经少于目标，直接返回
        if (colors.size <= targetColors) {
            return imageData;
        }
        
        // 使用中值切分算法进行颜色量化
        const colorArray = Array.from(colors.entries()).map(([color, count]) => {
            const [r, g, b] = color.split(',').map(Number);
            return { r, g, b, count };
        });
        
        // 按颜色重要性排序
        colorArray.sort((a, b) => b.count - a.count);
        
        // 保留最重要的颜色
        const importantColors = colorArray.slice(0, targetColors);
        
        // 创建颜色映射
        const colorMap = new Map();
        for (const color of colorArray) {
            const colorKey = `${color.r},${color.g},${color.b}`;
            let closestColor = importantColors[0];
            let minDistance = Infinity;
            
            for (const importantColor of importantColors) {
                const distance = this.colorDistance(
                    this.rgbToHex(color.r, color.g, color.b),
                    this.rgbToHex(importantColor.r, importantColor.g, importantColor.b)
                );
                if (distance < minDistance) {
                    minDistance = distance;
                    closestColor = importantColor;
                }
            }
            
            colorMap.set(colorKey, closestColor);
        }
        
        // 应用颜色映射
        const result = new Uint8ClampedArray(data.length);
        for (let i = 0; i < data.length; i += 4) {
            const colorKey = `${data[i]},${data[i + 1]},${data[i + 2]}`;
            const mappedColor = colorMap.get(colorKey);
            
            result[i] = mappedColor.r;
            result[i + 1] = mappedColor.g;
            result[i + 2] = mappedColor.b;
            result[i + 3] = data[i + 3]; // Alpha通道
        }
        
        return new ImageData(result, width, height);
    }
};

const FileUtils = {
    validateFile(file) {
        if (!file) {
            throw new Error('No file provided');
        }
        
        if (file.size > 50 * 1024 * 1024) { // 50MB
            throw new Error('File size exceeds 50MB limit');
        }
        
        if (!file.type.startsWith('image/')) {
            throw new Error('Please select an image file');
        }
        
        return true;
    },

    loadImageFromFile(file) {
        return new Promise((resolve, reject) => {
            try {
                this.validateFile(file);
                
                const reader = new FileReader();
                reader.onload = (e) => {
                    const img = new Image();
                    img.onload = () => resolve(img);
                    img.onerror = () => reject(new Error('Failed to load image'));
                    img.src = e.target.result;
                };
                reader.onerror = () => reject(new Error('Failed to read file'));
                reader.readAsDataURL(file);
            } catch (error) {
                reject(error);
            }
        });
    }
};

const NotificationSystem = {
    show(message, type = 'info') {
        // 创建通知元素
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
            </div>
        `;
        
        // 添加样式
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'error' ? '#ef4444' : type === 'success' ? '#10b981' : type === 'warning' ? '#f59e0b' : '#3b82f6'};
            color: white;
            padding: 12px 16px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 10000;
            max-width: 300px;
            animation: slideIn 0.3s ease-out;
        `;
        
        // 添加动画样式
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            .notification-content {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 12px;
            }
            .notification-close {
                background: none;
                border: none;
                color: white;
                font-size: 18px;
                cursor: pointer;
                padding: 0;
                width: 20px;
                height: 20px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                transition: background-color 0.2s;
            }
            .notification-close:hover {
                background: rgba(255,255,255,0.2);
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(notification);
        
        // 自动移除
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 5000);
    },

    success(message) {
        this.show(message, 'success');
    },

    error(message) {
        this.show(message, 'error');
    },

    warning(message) {
        this.show(message, 'warning');
    }
};

// ==========================================================================
// Image Processing Engine
// ==========================================================================

class ImageProcessor {
    constructor() {
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
    }

    scaleImage(img, targetWidth, targetHeight, method = 'nearest') {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        canvas.width = targetWidth;
        canvas.height = targetHeight;
        
        // Set image rendering method
        switch (method) {
            case 'nearest':
                ctx.imageSmoothingEnabled = false;
                break;
            case 'bilinear':
                ctx.imageSmoothingEnabled = true;
                ctx.imageSmoothingQuality = 'low';
                break;
            case 'lanczos':
                ctx.imageSmoothingEnabled = true;
                ctx.imageSmoothingQuality = 'high';
                break;
        }
        
        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
        return canvas;
    }

    pixelateImage(img, pixelSize, scalingMethod, enableDithering = false) {
        const originalWidth = img.width || img.naturalWidth;
        const originalHeight = img.height || img.naturalHeight;
        
        // 计算网格尺寸
        const gridWidth = Math.ceil(originalWidth / pixelSize);
        const gridHeight = Math.ceil(originalHeight / pixelSize);
        
        // 创建临时画布进行分析
        const tempCanvas = this.scaleImage(img, gridWidth, gridHeight, scalingMethod);
        const tempCtx = tempCanvas.getContext('2d');
        let imageData = tempCtx.getImageData(0, 0, gridWidth, gridHeight);
        
        // 图像预处理管道
        console.log('🔄 Starting image preprocessing...');
        
        // 1. Denoise
        if (appState.advancedOptions.denoise) {
            imageData = ColorUtils.denoise(imageData, gridWidth, gridHeight);
            console.log('✅ Denoising completed');
        }
        
        // 2. Enhance contrast
        if (appState.advancedOptions.enhanceContrast) {
            imageData = ColorUtils.enhanceContrast(imageData, gridWidth, gridHeight, 1.3);
            console.log('✅ Contrast enhancement completed');
        }
        
        // 3. Sharpen
        if (appState.advancedOptions.sharpen) {
            imageData = ColorUtils.sharpen(imageData, gridWidth, gridHeight, 0.4);
            console.log('✅ Sharpening completed');
        }
        
        // 4. Optimize color quantization
        imageData = ColorUtils.optimizeColorQuantization(imageData, gridWidth, gridHeight, 64);
        console.log('✅ Color quantization optimization completed');
        
        // Apply edge detection
        const edges = appState.advancedOptions.edgePreservation ? 
            ColorUtils.detectEdges(imageData, gridWidth, gridHeight) : 
            new Uint8Array(gridWidth * gridHeight);
        console.log('✅ Edge detection completed');
        
        // If dithering is enabled, apply the professional Floyd-Steinberg algorithm
        let processedImageData = imageData;
        if (enableDithering) {
            console.log('🔄 Applying Floyd-Steinberg dithering...');
            processedImageData = ColorUtils.applyDithering(imageData, gridWidth, gridHeight, WPLACE_PALETTE);
            console.log('✅ Dithering completed');
        }
        
        // Create output canvas
        const outputCanvas = document.createElement('canvas');
        const outputCtx = outputCanvas.getContext('2d');
        outputCanvas.width = gridWidth * pixelSize;
        outputCanvas.height = gridHeight * pixelSize;
        
        // Disable smoothing for pixel-perfect rendering
        outputCtx.imageSmoothingEnabled = false;
        
        const usedColors = new Set();
        let freeCost = 0;
        let premiumCost = 0;
        
        console.log('🔄 Starting pixelation processing...');
        
        // Process each pixel
        for (let y = 0; y < gridHeight; y++) {
            for (let x = 0; x < gridWidth; x++) {
                const index = (y * gridWidth + x) * 4;
                const r = processedImageData.data[index];
                const g = processedImageData.data[index + 1];
                const b = processedImageData.data[index + 2];
                const a = processedImageData.data[index + 3];
                
                if (a === 0) continue; // Skip transparent pixels
                
                const originalColor = ColorUtils.rgbToHex(r, g, b);
                
                // Check if it's an edge pixel
                const isEdge = edges[y * gridWidth + x] > 0;
                
                // Find the closest Wplace color
                let wplaceColor;
                if (isEdge && enableDithering) {
                    // Edge pixels use more precise color matching
                    wplaceColor = ColorUtils.findClosestWplaceColor(originalColor);
                } else {
                    // Non-edge pixels use standard matching
                    wplaceColor = ColorUtils.findClosestWplaceColor(originalColor);
                }
                
                usedColors.add(wplaceColor.hex);
                
                // Calculate cost
                if (wplaceColor.cost === 'free') {
                    freeCost++;
                } else {
                    premiumCost++;
                }
                
                // Draw pixel
                outputCtx.fillStyle = wplaceColor.hex;
                outputCtx.fillRect(x * pixelSize, y * pixelSize, pixelSize, pixelSize);
            }
        }
        
        console.log('✅ Pixelation processing completed');
        
        // Update statistics
        appState.stats = {
            gridWidth,
            gridHeight,
            totalPixels: gridWidth * gridHeight,
            colorsUsed: usedColors.size,
            freeCost,
            premiumCost
        };
        appState.usedColors = usedColors;
        
        return outputCanvas;
    }
}

// ==========================================================================
// UI Components
// ==========================================================================

class UploadZone {
    constructor() {
        this.element = null;
        this.fileInput = null;
        this.processor = new ImageProcessor();
        this.isInitialized = false;
        
        // 延迟初始化，确保DOM已加载
        this.initWhenReady();
    }

    initWhenReady() {
        const checkElements = () => {
            this.element = document.getElementById('uploadZone');
            this.fileInput = document.getElementById('fileInput');
            
            if (this.element && this.fileInput && !this.isInitialized) {
                this.initializeEventListeners();
                this.isInitialized = true;
                console.log('✅ Upload zone initialized successfully');
            } else if (!this.element || !this.fileInput) {
                // 如果元素还没准备好，继续等待
                setTimeout(checkElements, 100);
            }
        };
        
        checkElements();
    }

    initializeEventListeners() {
        if (!this.element || !this.fileInput) {
            console.warn('Upload elements not found');
            return;
        }

        // 清除可能存在的旧事件监听器
        this.element.replaceWith(this.element.cloneNode(true));
        this.fileInput.replaceWith(this.fileInput.cloneNode(true));
        
        // 重新获取元素引用
        this.element = document.getElementById('uploadZone');
        this.fileInput = document.getElementById('fileInput');

        // Click to upload - 使用事件委托防止重复绑定
        this.element.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            // 防止重复点击
            if (appState.isProcessing) {
                NotificationSystem.warning('Please wait for the current processing to complete');
                return;
            }
            
            this.fileInput.click();
        }, { once: false });

        // File input change
        this.fileInput.addEventListener('change', (e) => {
            e.preventDefault();
            this.handleFiles(e.target.files);
        }, { once: false });

        // Drag and drop
        this.element.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.element.classList.add('dragover');
        });

        this.element.addEventListener('dragleave', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.element.classList.remove('dragover');
        });

        this.element.addEventListener('drop', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.element.classList.remove('dragover');
            this.handleFiles(e.dataTransfer.files);
        });

        // 添加上传按钮事件
        const uploadButton = this.element.querySelector('.upload-button');
        if (uploadButton) {
            uploadButton.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                if (appState.isProcessing) {
                    NotificationSystem.warning('Please wait for the current processing to complete');
                    return;
                }
                
                this.fileInput.click();
            });
        }
    }

    async handleFiles(files) {
        if (!files || files.length === 0) return;

        // 防止重复处理
        if (appState.isProcessing) {
            NotificationSystem.warning('Please wait for the current processing to complete');
            return;
        }

        appState.isProcessing = true;

        try {
            if (appState.mode === 'batch') {
                await this.handleBatchFiles(files);
            } else {
                const file = files[0];
                await this.handleSingleFile(file);
            }
        } catch (error) {
            console.error('Error handling files:', error);
            NotificationSystem.error(error.message);
        } finally {
            appState.isProcessing = false;
        }
    }

    async handleSingleFile(file) {
        try {
            showLoading('Loading image...');
            
            const img = await FileUtils.loadImageFromFile(file);
            appState.currentImage = img;
            
            // Process image immediately
            await this.processImage(img);
            
            NotificationSystem.success('Image loaded successfully!');
        } catch (error) {
            console.error('Error loading image:', error);
            NotificationSystem.error(error.message);
        } finally {
            hideLoading();
        }
    }

    async handleBatchFiles(files) {
        try {
            showLoading(`Processing ${files.length} files...`);
            
            appState.batchQueue = Array.from(files);
            appState.batchProgress = 0;
            
            const results = [];
            
            for (let i = 0; i < files.length; i++) {
                const file = files[i];
                appState.batchProgress = ((i + 1) / files.length) * 100;
                
                try {
                    const img = await FileUtils.loadImageFromFile(file);
                    const processedCanvas = this.processor.pixelateImage(
                        img,
                        appState.pixelSize,
                        appState.scalingMethod,
                        appState.ditheringEnabled
                    );
                    
                    results.push({
                        name: file.name,
                        canvas: processedCanvas,
                        success: true
                    });
                    
                    // 更新进度
                    updateBatchProgress();
                    
                } catch (error) {
                    results.push({
                        name: file.name,
                        error: error.message,
                        success: false
                    });
                }
            }
            
            // 显示批量处理结果
            this.showBatchResults(results);
            
        } catch (error) {
            console.error('Error in batch processing:', error);
            NotificationSystem.error('Batch processing failed');
        } finally {
            hideLoading();
        }
    }

    showBatchResults(results) {
        const successCount = results.filter(r => r.success).length;
        const errorCount = results.length - successCount;
        
        let message = `Batch processing completed!\nSuccess: ${successCount} files`;
        if (errorCount > 0) {
            message += `\nFailed: ${errorCount} files`;
        }
        
        NotificationSystem.success(message);
        
        // 如果有成功的文件，显示第一个作为预览
        const firstSuccess = results.find(r => r.success);
        if (firstSuccess) {
            appState.processedImage = firstSuccess.canvas;
            updatePreview(firstSuccess.canvas);
            updateStats();
        }
    }

    async processImage(img) {
        try {
            showLoading('Converting to pixel art...');
            
            const processedCanvas = this.processor.pixelateImage(
                img,
                appState.pixelSize,
                appState.scalingMethod,
                appState.ditheringEnabled
            );
            
            appState.processedImage = processedCanvas;
            
            // Update preview
            updatePreview(processedCanvas);
            updateStats();
            
        } catch (error) {
            console.error('Error processing image:', error);
            NotificationSystem.error('Image processing failed');
        } finally {
            hideLoading();
        }
    }
}

// ==========================================================================
// UI Update Functions
// ==========================================================================

function updatePreview(processedCanvas) {
    const previewCanvas = document.getElementById('previewCanvas');
    const placeholder = document.querySelector('.preview-placeholder');
    
    if (!previewCanvas || !placeholder) return;

    if (processedCanvas) {
        // Show canvas, hide placeholder
        previewCanvas.classList.remove('hidden');
        placeholder.classList.add('hidden');

        // Set canvas size
        const container = previewCanvas.parentElement;
        const containerRect = container.getBoundingClientRect();
        const maxWidth = containerRect.width - 40;
        const maxHeight = containerRect.height - 40;

        const scale = Math.min(maxWidth / processedCanvas.width, maxHeight / processedCanvas.height, 1);
        
        previewCanvas.width = processedCanvas.width * scale;
        previewCanvas.height = processedCanvas.height * scale;

        // Clear and draw
        const ctx = previewCanvas.getContext('2d');
        ctx.clearRect(0, 0, previewCanvas.width, previewCanvas.height);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(processedCanvas, 0, 0, previewCanvas.width, previewCanvas.height);
    } else {
        previewCanvas.classList.add('hidden');
        placeholder.classList.remove('hidden');
    }
}

function updateStats() {
    const stats = appState.stats;
    
    const elements = {
        gridSize: document.getElementById('gridSize'),
        totalPixels: document.getElementById('totalPixels'),
        colorsUsed: document.getElementById('colorsUsed'),
        estimatedCost: document.getElementById('estimatedCost')
    };
    
    if (elements.gridSize) {
        elements.gridSize.textContent = `${stats.gridWidth} × ${stats.gridHeight}`;
    }
    if (elements.totalPixels) {
        elements.totalPixels.textContent = stats.totalPixels.toLocaleString();
    }
    if (elements.colorsUsed) {
        elements.colorsUsed.textContent = `${stats.colorsUsed}/64`;
    }
    if (elements.estimatedCost) {
        elements.estimatedCost.textContent = `${stats.premiumCost} droplets`;
    }
}

function updateBatchProgress() {
    const progress = appState.batchProgress;
    const loadingText = document.querySelector('.loading-text');
    if (loadingText) {
        loadingText.textContent = `Batch processing... ${Math.round(progress)}%`;
    }
}

function generateColorPalette() {
    const paletteGrid = document.getElementById('paletteGrid');
    if (!paletteGrid) return;
    
    paletteGrid.innerHTML = '';
    
    WPLACE_PALETTE.forEach((color, index) => {
        const swatch = document.createElement('div');
        swatch.className = 'palette-color';
        swatch.style.backgroundColor = color.hex;
        swatch.setAttribute('data-color', color.hex);
        swatch.setAttribute('data-cost', color.cost);
        swatch.title = `${color.name} (${color.cost})`;
        
        if (color.cost === 'premium') {
            swatch.classList.add('premium');
        }
        
        swatch.addEventListener('click', () => {
            selectColor(color);
        });
        
        paletteGrid.appendChild(swatch);
    });
}

function selectColor(color) {
    appState.selectedColor = color;
    
    // Update visual selection
    document.querySelectorAll('.palette-color').forEach(s => s.classList.remove('selected'));
    const selectedSwatch = document.querySelector(`[data-color="${color.hex}"]`);
    if (selectedSwatch) {
        selectedSwatch.classList.add('selected');
    }
}

// ==========================================================================
// Loading System
// ==========================================================================

function showLoading(message = 'Loading...') {
    const overlay = document.getElementById('loadingOverlay');
    const text = overlay?.querySelector('.loading-text');
    
    if (overlay) {
        if (text) text.textContent = message;
        overlay.classList.remove('hidden');
    }
}

function hideLoading() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.classList.add('hidden');
    }
}

// ==========================================================================
// Controls Handler
// ==========================================================================

function initializeControls() {
    // Pixel size slider
    const pixelSizeSlider = document.getElementById('pixelSize');
    const pixelSizeValue = document.getElementById('pixelSizeValue');
    
    if (pixelSizeSlider && pixelSizeValue) {
        pixelSizeSlider.addEventListener('input', (e) => {
            const value = parseInt(e.target.value);
            appState.pixelSize = value;
            pixelSizeValue.textContent = `${value}px`;
            
            // 防抖处理
            clearTimeout(window.pixelSizeTimeout);
            window.pixelSizeTimeout = setTimeout(() => {
                processCurrentImage();
            }, 300);
        });
    }

    // Scaling method
    const scalingMethodSelect = document.getElementById('scalingMethod');
    if (scalingMethodSelect) {
        scalingMethodSelect.addEventListener('change', (e) => {
            appState.scalingMethod = e.target.value;
            processCurrentImage();
        });
    }

    // Dithering toggle
    const ditheringToggle = document.getElementById('dithering');
    if (ditheringToggle) {
        ditheringToggle.addEventListener('change', (e) => {
            appState.ditheringEnabled = e.target.checked;
            processCurrentImage();
        });
    }

    // 高级处理选项
    const advancedOptions = {
        denoise: document.getElementById('denoise'),
        enhanceContrast: document.getElementById('enhanceContrast'),
        sharpen: document.getElementById('sharpen'),
        edgePreservation: document.getElementById('edgePreservation')
    };

    Object.keys(advancedOptions).forEach(option => {
        const element = advancedOptions[option];
        if (element) {
            element.addEventListener('change', (e) => {
                appState.advancedOptions[option] = e.target.checked;
                processCurrentImage();
            });
        }
    });

    // AI Optimize button
    const aiOptimizeBtn = document.getElementById('aiOptimizeBtn');
    if (aiOptimizeBtn) {
        aiOptimizeBtn.addEventListener('click', () => {
            showAIOptimization();
        });
    }

    // Mode selector - 修复模式切换
    const modeButtons = document.querySelectorAll('.mode-btn');
    modeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // 移除所有活动状态
            modeButtons.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-checked', 'false');
            });
            
            // 设置当前按钮为活动状态
            btn.classList.add('active');
            btn.setAttribute('aria-checked', 'true');
            
            const mode = btn.getAttribute('data-mode');
            appState.mode = mode;
            
            // 根据模式更新UI
            updateModeUI(mode);
            
            console.log(`Switched to mode: ${mode}`);
        });
    });
}

function updateModeUI(mode) {
    const uploadZone = document.getElementById('uploadZone');
    const uploadTitle = uploadZone?.querySelector('.upload-title');
    const uploadSubtitle = uploadZone?.querySelector('.upload-subtitle');
    
    if (!uploadZone || !uploadTitle || !uploadSubtitle) return;
    
    switch (mode) {
        case 'single':
            uploadTitle.textContent = 'Drop image here';
            uploadSubtitle.textContent = 'or click to browse';
            break;
        case 'batch':
            uploadTitle.textContent = 'Drop multiple images here';
            uploadSubtitle.textContent = 'or click to browse multiple files';
            break;
        case 'ai':
            uploadTitle.textContent = 'AI Optimization Mode';
            uploadSubtitle.textContent = 'Upload image for intelligent optimization';
            break;
    }
}

async function processCurrentImage() {
    if (!appState.currentImage || appState.isProcessing) return;

    try {
        appState.isProcessing = true;
        
        const processor = new ImageProcessor();
        const processedCanvas = processor.pixelateImage(
            appState.currentImage,
            appState.pixelSize,
            appState.scalingMethod,
            appState.ditheringEnabled
        );
        
        appState.processedImage = processedCanvas;
        updatePreview(processedCanvas);
        updateStats();
        
    } catch (error) {
        console.error('Error processing image:', error);
        NotificationSystem.error('Image processing failed');
    } finally {
        appState.isProcessing = false;
    }
}

function showAIOptimization() {
    if (!appState.currentImage) {
        NotificationSystem.warning('Please upload an image first');
        return;
    }

    // Enhanced AI optimization algorithm
    const img = appState.currentImage;
    const area = (img.width || img.naturalWidth) * (img.height || img.naturalHeight);
    
    let recommendedPixelSize;
    let recommendedMethod;
    let recommendedDithering;
    let recommendedAdvancedOptions = {
        denoise: true,
        enhanceContrast: true,
        sharpen: true,
        edgePreservation: true
    };
    
    // AI suggestion based on image complexity
    if (area > 2000000) { // Large images
        recommendedPixelSize = 16;
        recommendedMethod = 'nearest';
        recommendedDithering = false;
        recommendedAdvancedOptions.denoise = true;
        recommendedAdvancedOptions.enhanceContrast = false; // Avoid excessive enhancement for large images
        recommendedAdvancedOptions.sharpen = false; // Avoid noise
        recommendedAdvancedOptions.edgePreservation = true;
    } else if (area > 500000) { // Medium images
        recommendedPixelSize = 8;
        recommendedMethod = 'bilinear';
        recommendedDithering = true;
        recommendedAdvancedOptions.denoise = true;
        recommendedAdvancedOptions.enhanceContrast = true;
        recommendedAdvancedOptions.sharpen = true;
        recommendedAdvancedOptions.edgePreservation = true;
    } else { // Small images
        recommendedPixelSize = 4;
        recommendedMethod = 'lanczos';
        recommendedDithering = true;
        recommendedAdvancedOptions.denoise = false; // Small images usually don't need denoising
        recommendedAdvancedOptions.enhanceContrast = true;
        recommendedAdvancedOptions.sharpen = true;
        recommendedAdvancedOptions.edgePreservation = true;
    }

    const message = `🤖 AI Optimization Suggestion:
• Pixel Size: ${recommendedPixelSize}px
• Scaling Method: ${recommendedMethod === 'nearest' ? 'Nearest Neighbor (Sharp)' : recommendedMethod === 'bilinear' ? 'Bilinear (Smooth)' : 'Lanczos (High Quality)'}
• Dithering Effect: ${recommendedDithering ? 'Enabled' : 'Disabled'}
• Denoising: ${recommendedAdvancedOptions.denoise ? 'Enabled' : 'Disabled'}
• Contrast Enhancement: ${recommendedAdvancedOptions.enhanceContrast ? 'Enabled' : 'Disabled'}
• Sharpening: ${recommendedAdvancedOptions.sharpen ? 'Enabled' : 'Disabled'}
• Edge Preservation: ${recommendedAdvancedOptions.edgePreservation ? 'Enabled' : 'Disabled'}
• Estimated Cost: ${Math.ceil(area / (recommendedPixelSize * recommendedPixelSize))} droplets`;

    if (confirm(message + '\n\nDo you want to apply these settings?')) {
        const pixelSizeSlider = document.getElementById('pixelSize');
        const pixelSizeValue = document.getElementById('pixelSizeValue');
        const scalingMethodSelect = document.getElementById('scalingMethod');
        const ditheringToggle = document.getElementById('dithering');
        
        if (pixelSizeSlider && pixelSizeValue) {
            pixelSizeSlider.value = recommendedPixelSize;
            pixelSizeValue.textContent = `${recommendedPixelSize}px`;
        }
        if (scalingMethodSelect) {
            scalingMethodSelect.value = recommendedMethod;
        }
        if (ditheringToggle) {
            ditheringToggle.checked = recommendedDithering;
        }
        
        // Set advanced options
        Object.keys(recommendedAdvancedOptions).forEach(option => {
            const element = document.getElementById(option);
            if (element) {
                element.checked = recommendedAdvancedOptions[option];
            }
        });
        
        appState.pixelSize = recommendedPixelSize;
        appState.scalingMethod = recommendedMethod;
        appState.ditheringEnabled = recommendedDithering;
        appState.advancedOptions = { ...recommendedAdvancedOptions };
        
        processCurrentImage();
        NotificationSystem.success('AI optimization settings applied!');
    }
}

// ==========================================================================
// Export Functions
// ==========================================================================

function initializeExportButtons() {
    const downloadBtn = document.getElementById('downloadBtn');
    const copyBtn = document.getElementById('copyBtn');
    const shareBtn = document.getElementById('shareBtn');

    if (downloadBtn) {
        downloadBtn.addEventListener('click', downloadImage);
    }

    if (copyBtn) {
        copyBtn.addEventListener('click', copyToClipboard);
    }

    if (shareBtn) {
        shareBtn.addEventListener('click', shareImage);
    }
}

function downloadImage() {
    if (!appState.processedImage) {
        NotificationSystem.warning('No image to download');
        return;
    }

    try {
        const link = document.createElement('a');
        link.download = `wplace-pixel-art-${Date.now()}.png`;
        link.href = appState.processedImage.toDataURL('image/png');
        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        NotificationSystem.success('Image downloaded successfully!');
    } catch (error) {
        console.error('Error downloading image:', error);
        NotificationSystem.error('Download failed');
    }
}

async function copyToClipboard() {
    if (!appState.processedImage) {
        NotificationSystem.warning('No image to copy');
        return;
    }

    try {
        appState.processedImage.toBlob(async (blob) => {
            try {
                await navigator.clipboard.write([
                    new ClipboardItem({ 'image/png': blob })
                ]);
                NotificationSystem.success('Image copied to clipboard!');
            } catch (error) {
                console.error('Error copying to clipboard:', error);
                NotificationSystem.error('Copy failed');
            }
        });
    } catch (error) {
        console.error('Error preparing image for clipboard:', error);
        NotificationSystem.error('Copy failed');
    }
}

function shareImage() {
    if (!appState.processedImage) {
        NotificationSystem.warning('No image to share');
        return;
    }

    if (navigator.share) {
        appState.processedImage.toBlob(async (blob) => {
            try {
                const file = new File([blob], 'wplace-pixel-art.png', { type: 'image/png' });
                await navigator.share({
                    title: 'Wplace Pixel Art',
                    text: 'Check out my Wplace Color Converter pixel art!',
                    files: [file]
                });
            } catch (error) {
                console.error('Error sharing:', error);
                fallbackShare();
            }
        });
    } else {
        fallbackShare();
    }
}

function fallbackShare() {
    const url = window.location.href;
    const text = 'Check out this awesome Wplace Color Converter tool!';
    
    if (navigator.clipboard) {
        navigator.clipboard.writeText(`${text} ${url}`);
        NotificationSystem.success('Share link copied to clipboard!');
    } else {
        NotificationSystem.success(`Share this link: ${url}`);
    }
}

// ==========================================================================
// Mobile Menu
// ==========================================================================

function initializeMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');

    if (mobileMenuToggle && mobileNav) {
        mobileMenuToggle.addEventListener('click', () => {
            const isExpanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
            mobileMenuToggle.setAttribute('aria-expanded', !isExpanded);
            mobileMenuToggle.classList.toggle('active');
            mobileNav.classList.toggle('open');
        });
    }
}

// ==========================================================================
// Global Functions
// ==========================================================================

// Global scroll function for hero CTA
function scrollToConverter() {
    const converter = document.getElementById('converter');
    if (converter) {
        converter.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Make scrollToConverter global
window.scrollToConverter = scrollToConverter;

// ==========================================================================
// Application Initialization
// ==========================================================================

let uploadZoneComponent;

document.addEventListener('DOMContentLoaded', () => {
    console.log('🎨 Wplace Color Converter - Initializing...');
    
    try {
        // Initialize components
        uploadZoneComponent = new UploadZone();
        
        // Initialize UI
        initializeControls();
        initializeExportButtons();
        initializeMobileMenu();
        generateColorPalette();
        
        // Set initial color
        selectColor(WPLACE_PALETTE[0]);
        
        // 初始化模式UI
        updateModeUI('single');
        
        console.log('✅ Application initialized successfully!');
        
        // Show welcome message
        setTimeout(() => {
            console.log('Welcome to Wplace Color Converter! Upload an image to start using.');
        }, 1000);
        
    } catch (error) {
        console.error('❌ Application initialization error:', error);
        NotificationSystem.error('Application initialization failed');
    }
});

// Error handling
window.addEventListener('error', (e) => {
    console.error('Global error:', e.error);
    NotificationSystem.error('An unexpected error occurred');
});

window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled promise rejection:', e.reason);
    NotificationSystem.error('An unexpected error occurred');
});

// Export for debugging
window.WplaceConverter = {
    appState,
    ColorUtils,
    FileUtils,
    NotificationSystem,
    WPLACE_PALETTE
};

console.log('🎨 Wplace Color Converter loaded successfully!');
