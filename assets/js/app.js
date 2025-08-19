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

    colorDistance(color1, color2) {
        const rgb1 = this.hexToRgb(color1);
        const rgb2 = this.hexToRgb(color2);
        
        const rMean = (rgb1.r + rgb2.r) / 2;
        const deltaR = rgb1.r - rgb2.r;
        const deltaG = rgb1.g - rgb2.g;
        const deltaB = rgb1.b - rgb2.b;
        
        const weightR = 2 + rMean / 256;
        const weightG = 4;
        const weightB = 2 + (255 - rMean) / 256;
        
        return Math.sqrt(weightR * deltaR * deltaR + weightG * deltaG * deltaG + weightB * deltaB * deltaB);
    },

    findClosestWplaceColor(targetColor) {
        let minDistance = Infinity;
        let closestColor = WPLACE_PALETTE[0];
        
        for (const wplaceColor of WPLACE_PALETTE) {
            const distance = this.colorDistance(targetColor, wplaceColor.hex);
            if (distance < minDistance) {
                minDistance = distance;
                closestColor = wplaceColor;
            }
        }
        
        return closestColor;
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
        
        // Calculate grid dimensions
        const gridWidth = Math.ceil(originalWidth / pixelSize);
        const gridHeight = Math.ceil(originalHeight / pixelSize);
        
        // Create temporary canvas for analysis
        const tempCanvas = this.scaleImage(img, gridWidth, gridHeight, scalingMethod);
        const tempCtx = tempCanvas.getContext('2d');
        const imageData = tempCtx.getImageData(0, 0, gridWidth, gridHeight);
        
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
        
        // Process each pixel
        for (let y = 0; y < gridHeight; y++) {
            for (let x = 0; x < gridWidth; x++) {
                const index = (y * gridWidth + x) * 4;
                const r = imageData.data[index];
                const g = imageData.data[index + 1];
                const b = imageData.data[index + 2];
                const a = imageData.data[index + 3];
                
                if (a === 0) continue; // Skip transparent pixels
                
                const originalColor = ColorUtils.rgbToHex(r, g, b);
                
                // Apply dithering if enabled
                let targetColor = originalColor;
                if (enableDithering) {
                    const noise = (Math.random() - 0.5) * 20;
                    const noisyR = Math.max(0, Math.min(255, r + noise));
                    const noisyG = Math.max(0, Math.min(255, g + noise));
                    const noisyB = Math.max(0, Math.min(255, b + noise));
                    targetColor = ColorUtils.rgbToHex(Math.round(noisyR), Math.round(noisyG), Math.round(noisyB));
                }
                
                // Find closest Wplace color
                const wplaceColor = ColorUtils.findClosestWplaceColor(targetColor);
                usedColors.add(wplaceColor.hex);
                
                // Count costs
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
        
        // Update stats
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
                NotificationSystem.warning('请等待当前处理完成');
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
                    NotificationSystem.warning('请等待当前处理完成');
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
            NotificationSystem.warning('请等待当前处理完成');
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
            showLoading('正在加载图片...');
            
            const img = await FileUtils.loadImageFromFile(file);
            appState.currentImage = img;
            
            // Process image immediately
            await this.processImage(img);
            
            NotificationSystem.success('图片加载成功！');
        } catch (error) {
            console.error('Error loading image:', error);
            NotificationSystem.error(error.message);
        } finally {
            hideLoading();
        }
    }

    async handleBatchFiles(files) {
        try {
            showLoading(`正在处理 ${files.length} 个文件...`);
            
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
            NotificationSystem.error('批量处理失败');
        } finally {
            hideLoading();
        }
    }

    showBatchResults(results) {
        const successCount = results.filter(r => r.success).length;
        const errorCount = results.length - successCount;
        
        let message = `批量处理完成！\n成功: ${successCount} 个文件`;
        if (errorCount > 0) {
            message += `\n失败: ${errorCount} 个文件`;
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
            showLoading('正在转换为像素艺术...');
            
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
            NotificationSystem.error('图片处理失败');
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
        loadingText.textContent = `批量处理中... ${Math.round(progress)}%`;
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

function showLoading(message = '加载中...') {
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
            
            console.log(`切换到模式: ${mode}`);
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
            uploadTitle.textContent = '拖放图片到这里';
            uploadSubtitle.textContent = '或点击浏览文件';
            break;
        case 'batch':
            uploadTitle.textContent = '拖放多个图片到这里';
            uploadSubtitle.textContent = '或点击浏览多个文件';
            break;
        case 'ai':
            uploadTitle.textContent = 'AI优化模式';
            uploadSubtitle.textContent = '上传图片进行智能优化';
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
        NotificationSystem.error('图片处理失败');
    } finally {
        appState.isProcessing = false;
    }
}

function showAIOptimization() {
    if (!appState.currentImage) {
        NotificationSystem.warning('请先上传图片');
        return;
    }

    // 增强的AI优化算法
    const img = appState.currentImage;
    const area = (img.width || img.naturalWidth) * (img.height || img.naturalHeight);
    
    let recommendedPixelSize;
    let recommendedMethod;
    let recommendedDithering;
    
    // 基于图片复杂度的AI建议
    if (area > 2000000) { // 大图片
        recommendedPixelSize = 16;
        recommendedMethod = 'nearest';
        recommendedDithering = false;
    } else if (area > 500000) { // 中等图片
        recommendedPixelSize = 8;
        recommendedMethod = 'bilinear';
        recommendedDithering = true;
    } else { // 小图片
        recommendedPixelSize = 4;
        recommendedMethod = 'lanczos';
        recommendedDithering = true;
    }

    const message = `🤖 AI优化建议：
• 像素大小: ${recommendedPixelSize}px
• 缩放方法: ${recommendedMethod === 'nearest' ? '最近邻(清晰)' : recommendedMethod === 'bilinear' ? '双线性(平滑)' : 'Lanczos(高质量)'}
• 抖动效果: ${recommendedDithering ? '启用' : '禁用'}
• 预估成本: ${Math.ceil(area / (recommendedPixelSize * recommendedPixelSize))} droplets`;

    if (confirm(message + '\n\n是否应用这些设置？')) {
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
        
        appState.pixelSize = recommendedPixelSize;
        appState.scalingMethod = recommendedMethod;
        appState.ditheringEnabled = recommendedDithering;
        
        processCurrentImage();
        NotificationSystem.success('AI优化设置已应用！');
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
        NotificationSystem.warning('没有可下载的图片');
        return;
    }

    try {
        const link = document.createElement('a');
        link.download = `wplace-pixel-art-${Date.now()}.png`;
        link.href = appState.processedImage.toDataURL('image/png');
        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        NotificationSystem.success('图片下载成功！');
    } catch (error) {
        console.error('Error downloading image:', error);
        NotificationSystem.error('下载失败');
    }
}

async function copyToClipboard() {
    if (!appState.processedImage) {
        NotificationSystem.warning('没有可复制的图片');
        return;
    }

    try {
        appState.processedImage.toBlob(async (blob) => {
            try {
                await navigator.clipboard.write([
                    new ClipboardItem({ 'image/png': blob })
                ]);
                NotificationSystem.success('图片已复制到剪贴板！');
            } catch (error) {
                console.error('Error copying to clipboard:', error);
                NotificationSystem.error('复制失败');
            }
        });
    } catch (error) {
        console.error('Error preparing image for clipboard:', error);
        NotificationSystem.error('复制失败');
    }
}

function shareImage() {
    if (!appState.processedImage) {
        NotificationSystem.warning('没有可分享的图片');
        return;
    }

    if (navigator.share) {
        appState.processedImage.toBlob(async (blob) => {
            try {
                const file = new File([blob], 'wplace-pixel-art.png', { type: 'image/png' });
                await navigator.share({
                    title: 'Wplace像素艺术',
                    text: '看看我用Wplace颜色转换器创建的像素艺术！',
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
    const text = '看看这个超棒的Wplace颜色转换器工具！';
    
    if (navigator.clipboard) {
        navigator.clipboard.writeText(`${text} ${url}`);
        NotificationSystem.success('分享链接已复制到剪贴板！');
    } else {
        NotificationSystem.success(`分享这个链接: ${url}`);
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
    console.log('🎨 Wplace Color Converter - 正在初始化...');
    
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
        
        console.log('✅ 应用程序初始化成功！');
        
        // Show welcome message
        setTimeout(() => {
            console.log('欢迎使用Wplace颜色转换器！上传图片开始使用。');
        }, 1000);
        
    } catch (error) {
        console.error('❌ 应用程序初始化错误:', error);
        NotificationSystem.error('应用程序初始化失败');
    }
});

// Error handling
window.addEventListener('error', (e) => {
    console.error('Global error:', e.error);
    NotificationSystem.error('发生意外错误');
});

window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled promise rejection:', e.reason);
    NotificationSystem.error('发生意外错误');
});

// Export for debugging
window.WplaceConverter = {
    appState,
    ColorUtils,
    FileUtils,
    NotificationSystem,
    WPLACE_PALETTE
};

console.log('🎨 Wplace Color Converter 加载成功！');
