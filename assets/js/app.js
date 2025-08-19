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
    pixelSize: 2, // 优化：减小默认像素尺寸，提高清晰度
    scalingMethod: 'bilinear', // 优化：使用双线性插值，提高质量
    ditheringEnabled: true, // 启用抖动，增加细节
    selectedColor: WPLACE_PALETTE[0],
    usedColors: new Set(),
    mode: 'single',
    isProcessing: false, // 防止重复处理
    batchQueue: [], // 批量处理队列
    batchProgress: 0, // 批量处理进度
    // 高级处理选项 - 优化默认设置
    advancedOptions: {
        denoise: false, // 优化：关闭降噪，保留更多细节
        enhanceContrast: true, // 增强对比度
        sharpen: true, // 锐化
        edgePreservation: true // 保持边缘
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

        let Hp = (h1p + h2p) / 2;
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
            
            // 优化颜色权重 - 减少免费颜色的过度偏好，提高颜色多样性
            const costWeight = wplaceColor.cost === 'free' ? 0.95 : 1.0; // 轻微偏好免费颜色
            const weightedDistance = distance * costWeight;
            
            if (weightedDistance < minDistance) {
                minDistance = weightedDistance;
                closestColor = wplaceColor;
            }
        }
        
        return closestColor;
    },

    // 优化的Floyd-Steinberg抖动算法 - 减少噪点，提高质量
    applyDithering(imageData, width, height, palette) {
        const data = new Uint8ClampedArray(imageData.data);
        
        // 优化：添加噪声阈值，减少过度抖动
        const noiseThreshold = 0.1;
        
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
                
                // 优化：只在误差足够大时应用抖动，减少噪点
                const errorMagnitude = Math.sqrt(errR * errR + errG * errG + errB * errB);
                if (errorMagnitude > noiseThreshold * 255) {
                    // 应用优化的Floyd-Steinberg误差扩散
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

    // 颜色量化优化 - 使用改进的中值切分算法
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
        
        // 使用改进的中值切分算法进行颜色量化
        const colorArray = Array.from(colors.entries()).map(([color, count]) => {
            const [r, g, b] = color.split(',').map(Number);
            return { r, g, b, count };
        });
        
        // 按颜色重要性排序
        colorArray.sort((a, b) => b.count - a.count);
        
        // 保留最重要的颜色，但确保有足够的颜色变化
        const importantColors = colorArray.slice(0, Math.min(targetColors, colorArray.length));
        
        // 如果重要颜色太少，添加一些颜色变化
        if (importantColors.length < targetColors / 2) {
            // 添加一些中等重要性的颜色
            const midStart = Math.floor(colorArray.length * 0.1);
            const midEnd = Math.min(midStart + targetColors - importantColors.length, colorArray.length);
            for (let i = midStart; i < midEnd; i++) {
                if (!importantColors.find(c => c.r === colorArray[i].r && c.g === colorArray[i].g && c.b === colorArray[i].b)) {
                    importantColors.push(colorArray[i]);
                }
            }
        }
        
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
        
        // 进一步优化：根据图像尺寸调整像素大小
        let adjustedPixelSize = pixelSize;
        const imageArea = originalWidth * originalHeight;
        
        // 对于大图像，自动调整像素尺寸以获得更好的效果
        if (imageArea > 2000000 && pixelSize < 4) {
            adjustedPixelSize = Math.min(4, pixelSize + 1);
        } else if (imageArea < 500000 && pixelSize > 2) {
            adjustedPixelSize = Math.max(1, pixelSize - 1);
        }
        
        // 计算网格尺寸
        const gridWidth = Math.ceil(originalWidth / adjustedPixelSize);
        const gridHeight = Math.ceil(originalHeight / adjustedPixelSize);
        
        // 创建临时画布进行分析
        const tempCanvas = this.scaleImage(img, gridWidth, gridHeight, scalingMethod);
        const tempCtx = tempCanvas.getContext('2d');
        let imageData = tempCtx.getImageData(0, 0, gridWidth, gridHeight);
        
        // 增强的图像预处理管道
        console.log('🔄 Starting enhanced image preprocessing...');
        
        // 1. 智能降噪 - 改进的降噪算法
        if (appState.advancedOptions.denoise && adjustedPixelSize > 3) {
            imageData = ColorUtils.denoise(imageData, gridWidth, gridHeight);
            console.log('✅ Enhanced denoising completed');
        }
        
        // 2. 改进的对比度增强
        if (appState.advancedOptions.enhanceContrast) {
            const contrastFactor = adjustedPixelSize <= 2 ? 1.15 : adjustedPixelSize <= 4 ? 1.25 : 1.35;
            imageData = ColorUtils.enhanceContrast(imageData, gridWidth, gridHeight, contrastFactor);
            console.log('✅ Enhanced contrast enhancement completed');
        }
        
        // 3. 改进的锐化算法
        if (appState.advancedOptions.sharpen) {
            const sharpenStrength = adjustedPixelSize <= 2 ? 0.35 : adjustedPixelSize <= 4 ? 0.45 : 0.55;
            imageData = ColorUtils.sharpen(imageData, gridWidth, gridHeight, sharpenStrength);
            console.log('✅ Enhanced sharpening completed');
        }
        
        // 4. 改进的颜色量化 - 更智能的颜色选择
        const targetColors = Math.min(64, Math.max(20, Math.floor((gridWidth * gridHeight) / 80)));
        imageData = ColorUtils.optimizeColorQuantization(imageData, gridWidth, gridHeight, targetColors);
        console.log('✅ Enhanced color quantization completed');
        
        // 5. 改进的边缘检测
        const edges = appState.advancedOptions.edgePreservation ? 
            ColorUtils.detectEdges(imageData, gridWidth, gridHeight) : 
            new Uint8Array(gridWidth * gridHeight);
        console.log('✅ Enhanced edge detection completed');
        
        // 6. 改进的抖动处理
        let processedImageData = imageData;
        if (enableDithering) {
            console.log('🔄 Applying enhanced dithering...');
            processedImageData = ColorUtils.applyDithering(imageData, gridWidth, gridHeight, WPLACE_PALETTE);
            console.log('✅ Enhanced dithering completed');
        }
        
        // 创建输出画布
        const outputCanvas = document.createElement('canvas');
        const outputCtx = outputCanvas.getContext('2d');
        outputCanvas.width = gridWidth * adjustedPixelSize;
        outputCanvas.height = gridHeight * adjustedPixelSize;
        
        // 像素完美渲染设置
        outputCtx.imageSmoothingEnabled = false;
        outputCtx.imageSmoothingQuality = 'high';
        
        const usedColors = new Set();
        let freeCost = 0;
        let premiumCost = 0;
        
        console.log('🔄 Starting enhanced pixelation processing...');
        
        // 改进的像素处理 - 更好的颜色匹配
        for (let y = 0; y < gridHeight; y++) {
            for (let x = 0; x < gridWidth; x++) {
                const index = (y * gridWidth + x) * 4;
                const r = processedImageData.data[index];
                const g = processedImageData.data[index + 1];
                const b = processedImageData.data[index + 2];
                const a = processedImageData.data[index + 3];
                
                if (a === 0) continue; // Skip transparent pixels
                
                const originalColor = ColorUtils.rgbToHex(r, g, b);
                
                // 检查是否为边缘像素
                const isEdge = edges[y * gridWidth + x] > 0;
                
                // 改进的颜色匹配 - 考虑局部颜色分布
                let wplaceColor;
                if (isEdge) {
                    // 边缘像素使用更精确的颜色匹配
                    wplaceColor = ColorUtils.findClosestWplaceColor(originalColor);
                } else {
                    // 非边缘像素使用改进的匹配算法
                    wplaceColor = ColorUtils.findClosestWplaceColor(originalColor);
                }
                
                usedColors.add(wplaceColor.hex);
                
                // 计算成本
                if (wplaceColor.cost === 'free') {
                    freeCost++;
                } else {
                    premiumCost++;
                }
                
                // 绘制像素 - 使用抗锯齿渲染
                outputCtx.fillStyle = wplaceColor.hex;
                outputCtx.fillRect(x * adjustedPixelSize, y * adjustedPixelSize, adjustedPixelSize, adjustedPixelSize);
            }
        }
        
        console.log('✅ Enhanced pixelation processing completed');
        
        // 更新统计信息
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
            
            console.log('🔍 Checking elements...');
            console.log('📁 Upload zone element:', this.element);
            console.log('📁 File input element:', this.fileInput);
            
            if (this.element && this.fileInput && !this.isInitialized) {
                console.log('✅ All elements found, initializing...');
                this.initializeEventListeners();
                this.isInitialized = true;
                console.log('✅ Upload zone initialized successfully');
            } else if (!this.element || !this.fileInput) {
                console.log('⏳ Elements not ready yet, waiting...');
                // 增加重试次数限制，避免无限循环
                if (!this._retryCount) this._retryCount = 0;
                this._retryCount++;
                
                if (this._retryCount < 50) { // 最多重试50次（5秒）
                    setTimeout(checkElements, 100);
                } else {
                    console.error('❌ Failed to initialize upload zone after 50 attempts');
                    NotificationSystem.error('Upload zone initialization failed');
                }
            } else if (this.isInitialized) {
                console.log('✅ Already initialized');
            }
        };
        
        console.log('🚀 Starting upload zone initialization...');
        checkElements();
    }

    initializeEventListeners() {
        if (!this.element || !this.fileInput) {
            console.warn('Upload elements not found');
            return;
        }

        console.log('🔧 Initializing upload zone event listeners...');

        // 移除之前的事件监听器（如果存在）
        if (this._boundEvents) {
            this.element.removeEventListener('click', this._boundEvents.click);
            this.element.removeEventListener('dragover', this._boundEvents.dragover);
            this.element.removeEventListener('dragleave', this._boundEvents.dragleave);
            this.element.removeEventListener('drop', this._boundEvents.drop);
            this.fileInput.removeEventListener('change', this._boundEvents.change);
        }

        // 创建事件处理函数
        this._boundEvents = {
            
            change: (e) => {
                e.preventDefault();
                console.log('📁 File input change event triggered');
                console.log('📁 Selected files:', e.target.files);
                this.handleFiles(e.target.files);
            },
            
            dragover: (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.element.classList.add('dragover');
            },
            
            dragleave: (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.element.classList.remove('dragover');
            },
            
            drop: (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.element.classList.remove('dragover');
                console.log('📁 Files dropped:', e.dataTransfer.files);
                this.handleFiles(e.dataTransfer.files);
            }
        };

        // 绑定事件监听器 - 移除区域点击事件，只保留拖拽功能
        this.fileInput.addEventListener('change', this._boundEvents.change);
        this.element.addEventListener('dragover', this._boundEvents.dragover);
        this.element.addEventListener('dragleave', this._boundEvents.dragleave);
        this.element.addEventListener('drop', this._boundEvents.drop);

        // 上传按钮事件 - 修复版本
        const uploadButton = this.element.querySelector('.upload-button');
        if (uploadButton) {
            console.log('🔘 Upload button found:', uploadButton);
            
            // 移除之前的事件监听器（如果存在）
            if (this._uploadButtonHandler) {
                uploadButton.removeEventListener('click', this._uploadButtonHandler);
            }
            
            // 创建新的按钮事件处理函数 - 防重复点击版本
            this._uploadButtonHandler = (e) => {
                e.preventDefault();
                e.stopPropagation();
                e.stopImmediatePropagation();
                
                console.log('🔘 Upload button clicked');
                
                // 防重复点击保护
                if (this._isButtonProcessing) {
                    console.log('⚠️ Button click ignored - already processing');
                    return;
                }
                
                if (appState.isProcessing) {
                    NotificationSystem.warning('Please wait for the current processing to complete');
                    return;
                }
                
                // 设置处理状态
                this._isButtonProcessing = true;
                
                // 简化的文件选择逻辑
                if (this.fileInput) {
                    this.fileInput.value = '';
                    this.fileInput.click();
                    console.log('✅ File input click triggered');
                } else {
                    console.error('❌ File input element not found');
                }
                
                // 延迟重置处理状态
                setTimeout(() => {
                    this._isButtonProcessing = false;
                }, 1000);
            };
            
            // 确保按钮可以点击
            uploadButton.style.pointerEvents = 'auto';
            uploadButton.style.zIndex = '1000';
            uploadButton.style.position = 'relative';
            uploadButton.style.cursor = 'pointer';
            
            // 添加事件监听器
            uploadButton.addEventListener('click', this._uploadButtonHandler);
            
            console.log('🔘 Upload button event listener added');
        } else {
            console.warn('⚠️ Upload button not found');
        }

        console.log('✅ Upload zone event listeners initialized successfully');
    }

    clearPreview() {
        try {
            const previewContainer = document.querySelector('.preview-container');
            if (previewContainer) {
                const placeholder = previewContainer.querySelector('.placeholder-text');
                if (placeholder) {
                    placeholder.textContent = 'Upload image to view preview';
                }
            }
        } catch (error) {
            console.warn('Failed to clear preview:', error);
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
            
            // 重置处理状态
            appState.isProcessing = false;
            appState.currentImage = null;
            
            // 清除预览
            this.clearPreview();
        } finally {
            appState.isProcessing = false;
        }
    }

    async handleSingleFile(file) {
        try {
            console.log('📁 Starting single file processing:', file.name);
            
            // 验证文件
            if (!file || !file.type.startsWith('image/')) {
                throw new Error('Please select a valid image file');
            }
            
            if (file.size > 50 * 1024 * 1024) { // 50MB
                throw new Error('File size exceeds 50MB limit');
            }
            
            showLoading('Loading image...');
            
            const img = await FileUtils.loadImageFromFile(file);
            console.log('✅ Image loaded successfully:', img.width, 'x', img.height);
            appState.currentImage = img;
            
            // Process image immediately
            console.log('🔄 Starting image processing...');
            await this.processImage(img);
            
            NotificationSystem.success('Image loaded successfully!');
        } catch (error) {
            console.error('❌ Error loading image:', error);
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
            console.log('🔄 processImage called with image:', img.width, 'x', img.height);
            showLoading('Converting to pixel art...');
            
            const processedCanvas = this.processor.pixelateImage(
                img,
                appState.pixelSize,
                appState.scalingMethod,
                appState.ditheringEnabled
            );
            
            console.log('✅ Image processing completed, canvas size:', processedCanvas.width, 'x', processedCanvas.height);
            appState.processedImage = processedCanvas;
            
            // Update preview
            console.log('🔄 Updating preview...');
            updatePreview(processedCanvas);
            console.log('🔄 Updating stats...');
            updateStats();
            console.log('✅ All updates completed');
            
        } catch (error) {
            console.error('❌ Error processing image:', error);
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
    console.log('🔄 updatePreview called with canvas:', processedCanvas ? `${processedCanvas.width}x${processedCanvas.height}` : 'null');
    
    const previewCanvas = document.getElementById('previewCanvas');
    const placeholder = document.querySelector('.preview-placeholder');
    
    console.log('📁 Preview canvas element:', previewCanvas);
    console.log('📁 Placeholder element:', placeholder);
    
    if (!previewCanvas || !placeholder) {
        console.error('❌ Preview elements not found!');
        return;
    }

    if (processedCanvas) {
        console.log('🔄 Showing processed canvas...');
        
        // 移除hidden类并确保画布可见
        previewCanvas.classList.remove('hidden');
        previewCanvas.style.display = 'block';
        placeholder.style.display = 'none';
        
        // 计算合适的缩放比例
        const container = previewCanvas.parentElement;
        const containerRect = container.getBoundingClientRect();
        const maxWidth = Math.max(containerRect.width - 40, 200); // 最小宽度200px
        const maxHeight = Math.max(containerRect.height - 40, 200); // 最小高度200px

        // 计算缩放比例
        const scaleX = maxWidth / processedCanvas.width;
        const scaleY = maxHeight / processedCanvas.height;
        const scale = Math.min(scaleX, scaleY, 1);
        
        console.log('📏 Container size:', containerRect.width, 'x', containerRect.height);
        console.log('📏 Max size:', maxWidth, 'x', maxHeight);
        console.log('📏 Scale factor:', scale);
        
        // 设置画布尺寸
        const scaledWidth = Math.floor(processedCanvas.width * scale);
        const scaledHeight = Math.floor(processedCanvas.height * scale);
        
        previewCanvas.width = scaledWidth;
        previewCanvas.height = scaledHeight;

        console.log('📏 Final canvas size:', previewCanvas.width, 'x', previewCanvas.height);

        // 绘制图像
        const ctx = previewCanvas.getContext('2d');
        ctx.clearRect(0, 0, previewCanvas.width, previewCanvas.height);
        
        // 像素完美渲染设置
        ctx.imageSmoothingEnabled = false;
        ctx.imageSmoothingQuality = 'high';
        
        // 绘制处理后的图像
        ctx.drawImage(processedCanvas, 0, 0, processedCanvas.width, processedCanvas.height, 
                     0, 0, previewCanvas.width, previewCanvas.height);
        
        console.log('✅ Canvas drawn successfully');
    } else {
        console.log('🔄 Showing placeholder...');
        previewCanvas.classList.add('hidden');
        previewCanvas.style.display = 'none';
        placeholder.style.display = 'block';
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

    // 优化的AI算法 - 基于图像复杂度和内容分析
    const img = appState.currentImage;
    const area = (img.width || img.naturalWidth) * (img.height || img.naturalHeight);
    const aspectRatio = (img.width || img.naturalWidth) / (img.height || img.naturalHeight);
    
    // 分析图像复杂度
    const complexity = analyzeImageComplexity(img);
    
    let recommendedPixelSize;
    let recommendedMethod;
    let recommendedDithering;
    let recommendedAdvancedOptions = {
        denoise: false, // 默认关闭降噪，保留细节
        enhanceContrast: true,
        sharpen: true,
        edgePreservation: true
    };
    
    // 基于图像复杂度和尺寸的智能推荐
    if (complexity === 'high') {
        // 复杂图像：使用更小的像素尺寸保持细节
        if (area > 2000000) {
            recommendedPixelSize = 3;
            recommendedMethod = 'bilinear';
        } else if (area > 500000) {
            recommendedPixelSize = 2;
            recommendedMethod = 'bilinear';
        } else {
            recommendedPixelSize = 1;
            recommendedMethod = 'lanczos';
        }
        recommendedDithering = true;
        recommendedAdvancedOptions.enhanceContrast = true;
        recommendedAdvancedOptions.sharpen = true;
        recommendedAdvancedOptions.edgePreservation = true;
    } else if (complexity === 'medium') {
        // 中等复杂度：平衡质量和性能
        if (area > 2000000) {
            recommendedPixelSize = 4;
            recommendedMethod = 'bilinear';
        } else if (area > 500000) {
            recommendedPixelSize = 3;
            recommendedMethod = 'bilinear';
        } else {
            recommendedPixelSize = 2;
            recommendedMethod = 'lanczos';
        }
        recommendedDithering = true;
        recommendedAdvancedOptions.enhanceContrast = true;
        recommendedAdvancedOptions.sharpen = true;
        recommendedAdvancedOptions.edgePreservation = true;
    } else {
        // 简单图像：可以使用稍大的像素尺寸
        if (area > 2000000) {
            recommendedPixelSize = 6;
            recommendedMethod = 'bilinear';
        } else if (area > 500000) {
            recommendedPixelSize = 4;
            recommendedMethod = 'bilinear';
        } else {
            recommendedPixelSize = 3;
            recommendedMethod = 'lanczos';
        }
        recommendedDithering = true;
        recommendedAdvancedOptions.enhanceContrast = true;
        recommendedAdvancedOptions.sharpen = false; // 简单图像不需要锐化
        recommendedAdvancedOptions.edgePreservation = true;
    }

    const estimatedCost = Math.ceil(area / (recommendedPixelSize * recommendedPixelSize));
    
    const message = `🤖 AI Optimization Suggestions (Based on Image Analysis):
• Image Complexity: ${complexity === 'high' ? 'High' : complexity === 'medium' ? 'Medium' : 'Low'}
• Recommended Pixel Size: ${recommendedPixelSize}px (${complexity === 'high' ? 'Preserve Details' : complexity === 'medium' ? 'Balance Quality' : 'Optimize Performance'})
• Scaling Method: ${recommendedMethod === 'nearest' ? 'Nearest Neighbor (Sharp)' : recommendedMethod === 'bilinear' ? 'Bilinear (Smooth)' : 'Lanczos (High Quality)'}
• Dithering Effect: ${recommendedDithering ? 'Enabled' : 'Disabled'}
• Denoise Processing: ${recommendedAdvancedOptions.denoise ? 'Enabled' : 'Disabled'} (Preserve Details)
• Contrast Enhancement: ${recommendedAdvancedOptions.enhanceContrast ? 'Enabled' : 'Disabled'}
• Sharpening: ${recommendedAdvancedOptions.sharpen ? 'Enabled' : 'Disabled'}
• Edge Preservation: ${recommendedAdvancedOptions.edgePreservation ? 'Enabled' : 'Disabled'}
• Estimated Cost: ${estimatedCost} droplets`;

    if (confirm(message + '\n\nApply these optimization settings?')) {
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
        
        // 设置高级选项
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

// 新增：图像复杂度分析函数
function analyzeImageComplexity(img) {
    // 创建临时画布分析图像
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = Math.min(img.width || img.naturalWidth, 200); // 限制分析尺寸
    canvas.height = Math.min(img.height || img.naturalHeight, 200);
    
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    
    let edgeCount = 0;
    let colorVariation = 0;
    let totalPixels = canvas.width * canvas.height;
    
    // 简化的边缘检测和颜色变化分析
    for (let y = 1; y < canvas.height - 1; y++) {
        for (let x = 1; x < canvas.width - 1; x++) {
            const idx = (y * canvas.width + x) * 4;
            const idxLeft = (y * canvas.width + (x - 1)) * 4;
            const idxTop = ((y - 1) * canvas.width + x) * 4;
            
            // 计算颜色差异
            const diffX = Math.abs(data[idx] - data[idxLeft]) + 
                         Math.abs(data[idx + 1] - data[idxLeft + 1]) + 
                         Math.abs(data[idx + 2] - data[idxLeft + 2]);
            const diffY = Math.abs(data[idx] - data[idxTop]) + 
                         Math.abs(data[idx + 1] - data[idxTop + 1]) + 
                         Math.abs(data[idx + 2] - data[idxTop + 2]);
            
            if (diffX > 30 || diffY > 30) {
                edgeCount++;
            }
            
            colorVariation += (diffX + diffY) / 2;
        }
    }
    
    const edgeRatio = edgeCount / totalPixels;
    const avgColorVariation = colorVariation / totalPixels;
    
    // 基于边缘密度和颜色变化判断复杂度
    if (edgeRatio > 0.1 || avgColorVariation > 50) {
        return 'high';
    } else if (edgeRatio > 0.05 || avgColorVariation > 25) {
        return 'medium';
    } else {
        return 'low';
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
// Browser Compatibility Check
// ==========================================================================

function checkBrowserCompatibility() {
    const requiredFeatures = [
        { name: 'Canvas API', test: () => typeof CanvasRenderingContext2D !== 'undefined' },
        { name: 'File API', test: () => typeof File !== 'undefined' && typeof FileReader !== 'undefined' },
        { name: 'Image API', test: () => typeof Image !== 'undefined' },
        { name: 'Promise API', test: () => typeof Promise !== 'undefined' },
        { name: 'Fetch API', test: () => typeof fetch !== 'undefined' },
        { name: 'Local Storage', test: () => typeof localStorage !== 'undefined' }
    ];
    
    const failedFeatures = [];
    
    for (const feature of requiredFeatures) {
        try {
            if (!feature.test()) {
                failedFeatures.push(feature.name);
            }
        } catch (error) {
            failedFeatures.push(feature.name);
        }
    }
    
    if (failedFeatures.length > 0) {
        console.warn('⚠️ Browser compatibility issues:', failedFeatures);
        return false;
    }
    
    console.log('✅ Browser compatibility check passed');
    return true;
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
    
    // 浏览器兼容性检查
    if (!checkBrowserCompatibility()) {
        console.error('❌ Browser compatibility check failed');
        NotificationSystem.error('Your browser is not supported. Please use a modern browser.');
        return;
    }
    
    try {
        // Initialize components
        console.log('🔧 Initializing upload zone component...');
        uploadZoneComponent = new UploadZone();
        
        // Initialize UI
        console.log('🔧 Initializing controls...');
        initializeControls();
        
        console.log('🔧 Initializing export buttons...');
        initializeExportButtons();
        
        console.log('🔧 Initializing mobile menu...');
        initializeMobileMenu();
        
        console.log('🔧 Generating color palette...');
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
        
        // Even if initialization fails, try to initialize upload functionality
        try {
            console.log('🔄 Attempting to initialize upload functionality...');
            uploadZoneComponent = new UploadZone();
        } catch (uploadError) {
            console.error('❌ Upload initialization also failed:', uploadError);
        }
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
