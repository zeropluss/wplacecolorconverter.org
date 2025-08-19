/* 文件标注: public/assets/js/app.js */
/* 功能: 核心JavaScript应用，包含PIXEL-CRAFT架构和完整功能 */
/* 阶段: Phase 1 - 基础架构 */
/* 优先级: P0 - 核心JavaScript文件 */

/**
 * PIXEL-CRAFT Architecture Implementation
 * Performant Intelligent eXtensible Enterprise-Level
 * Component Reactive Architecture Framework for Transformation
 */

// ==========================================================================
// Core Data and Configuration
// ==========================================================================

// Wplace 64-color palette with cost information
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
    
    // Premium colors (48 colors) - simplified for demo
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
    // ... continuing with more premium colors for full 64-color palette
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

// Application configuration
const CONFIG = {
    maxFileSize: 50 * 1024 * 1024, // 50MB
    supportedFormats: ['image/png', 'image/jpeg', 'image/gif', 'image/svg+xml'],
    defaultPixelSize: 8,
    maxPixelSize: 128,
    canvasScale: 1,
    maxCanvasSize: 2048
};

// ==========================================================================
// Core Application State
// ==========================================================================

class AppState {
    constructor() {
        this.currentImage = null;
        this.processedImage = null;
        this.pixelSize = CONFIG.defaultPixelSize;
        this.scalingMethod = 'nearest';
        this.ditheringEnabled = false;
        this.selectedColor = WPLACE_PALETTE[0];
        this.usedColors = new Set();
        this.mode = 'single'; // single, batch, ai
        this.isProcessing = false;
        this.zoom = 1;
        this.panX = 0;
        this.panY = 0;
        this.stats = {
            gridWidth: 0,
            gridHeight: 0,
            totalPixels: 0,
            colorsUsed: 0,
            freeCost: 0,
            premiumCost: 0
        };
    }

    setState(newState) {
        Object.assign(this, newState);
        this.notifyObservers();
    }

    notifyObservers() {
        document.dispatchEvent(new CustomEvent('stateChanged', { detail: this }));
    }
}

// Global application state
const appState = new AppState();

// ==========================================================================
// Utility Functions
// ==========================================================================

// Color utilities
const ColorUtils = {
    // Convert hex to RGB
    hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : null;
    },

    // Convert RGB to hex
    rgbToHex(r, g, b) {
        return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
    },

    // Calculate color distance (Delta E)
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

    // Find closest Wplace color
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

// File utilities
const FileUtils = {
    // Validate file
    validateFile(file) {
        if (!file) {
            throw new Error('No file provided');
        }
        
        if (file.size > CONFIG.maxFileSize) {
            throw new Error('File size exceeds 50MB limit');
        }
        
        if (!CONFIG.supportedFormats.includes(file.type)) {
            throw new Error('Unsupported file format. Please use PNG, JPG, GIF, or SVG.');
        }
        
        return true;
    },

    // Load image from file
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

// Notification system
const NotificationSystem = {
    show(message, type = 'info', duration = 5000) {
        const container = document.getElementById('notificationContainer');
        const notification = document.createElement('div');
        
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <div class="notification-icon">
                ${type === 'success' ? '✅' : type === 'error' ? '❌' : type === 'warning' ? '⚠️' : 'ℹ️'}
            </div>
            <div class="notification-content">
                <div class="notification-message">${message}</div>
            </div>
            <button class="notification-close" onclick="this.parentElement.remove()">×</button>
        `;
        
        container.appendChild(notification);
        
        // Auto-remove after duration
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, duration);
        
        return notification;
    },

    success(message) {
        return this.show(message, 'success');
    },

    error(message) {
        return this.show(message, 'error');
    },

    warning(message) {
        return this.show(message, 'warning');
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

    // Scale image using different algorithms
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

    // Convert image to pixel art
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
                    // Simple error diffusion dithering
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
        appState.setState({
            stats: {
                gridWidth,
                gridHeight,
                totalPixels: gridWidth * gridHeight,
                colorsUsed: usedColors.size,
                freeCost,
                premiumCost
            },
            usedColors
        });
        
        return outputCanvas;
    }
}

// ==========================================================================
// UI Components
// ==========================================================================

// Upload Zone Component
class UploadZone {
    constructor() {
        this.element = document.getElementById('uploadZone');
        this.fileInput = document.getElementById('fileInput');
        this.processor = new ImageProcessor();
        
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        // Click to upload
        this.element.addEventListener('click', () => {
            this.fileInput.click();
        });

        // File input change
        this.fileInput.addEventListener('change', (e) => {
            this.handleFiles(e.target.files);
        });

        // Drag and drop
        this.element.addEventListener('dragover', (e) => {
            e.preventDefault();
            this.element.classList.add('dragover');
        });

        this.element.addEventListener('dragleave', (e) => {
            e.preventDefault();
            this.element.classList.remove('dragover');
        });

        this.element.addEventListener('drop', (e) => {
            e.preventDefault();
            this.element.classList.remove('dragover');
            this.handleFiles(e.dataTransfer.files);
        });

        // Keyboard accessibility
        this.element.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.fileInput.click();
            }
        });
    }

    async handleFiles(files) {
        if (!files || files.length === 0) return;

        const file = files[0]; // Handle single file for now
        
        try {
            LoadingManager.show('Loading image...');
            
            const img = await FileUtils.loadImageFromFile(file);
            appState.setState({ currentImage: img });
            
            // Process image immediately
            await this.processImage(img);
            
            NotificationSystem.success('Image loaded successfully!');
        } catch (error) {
            console.error('Error loading image:', error);
            NotificationSystem.error(error.message);
        } finally {
            LoadingManager.hide();
        }
    }

    async processImage(img) {
        try {
            LoadingManager.show('Converting to pixel art...');
            
            const processedCanvas = this.processor.pixelateImage(
                img,
                appState.pixelSize,
                appState.scalingMethod,
                appState.ditheringEnabled
            );
            
            appState.setState({ processedImage: processedCanvas });
            
            // Update preview
            PreviewCanvas.updatePreview(processedCanvas);
            
        } catch (error) {
            console.error('Error processing image:', error);
            NotificationSystem.error('Failed to process image');
        } finally {
            LoadingManager.hide();
        }
    }
}

// Preview Canvas Component
class PreviewCanvasComponent {
    constructor() {
        this.canvas = document.getElementById('previewCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.placeholder = document.querySelector('.preview-placeholder');
        this.hoverInfo = document.getElementById('hoverInfo');
        
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        // Mouse events for hover info
        this.canvas.addEventListener('mousemove', (e) => {
            this.handleMouseMove(e);
        });

        this.canvas.addEventListener('mouseleave', () => {
            this.hoverInfo.classList.add('hidden');
        });

        // Zoom and pan events
        this.canvas.addEventListener('wheel', (e) => {
            e.preventDefault();
            this.handleZoom(e);
        });
    }

    updatePreview(processedCanvas) {
        if (!processedCanvas) return;

        // Show canvas, hide placeholder
        this.canvas.classList.remove('hidden');
        this.placeholder.classList.add('hidden');

        // Set canvas size
        const containerRect = this.canvas.parentElement.getBoundingClientRect();
        const maxWidth = containerRect.width - 40; // Account for padding
        const maxHeight = containerRect.height - 40;

        const scale = Math.min(maxWidth / processedCanvas.width, maxHeight / processedCanvas.height, 1);
        
        this.canvas.width = processedCanvas.width * scale;
        this.canvas.height = processedCanvas.height * scale;

        // Clear and draw
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.imageSmoothingEnabled = false;
        this.ctx.drawImage(processedCanvas, 0, 0, this.canvas.width, this.canvas.height);
    }

    handleMouseMove(e) {
        if (!appState.processedImage) return;

        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Calculate pixel coordinates
        const scaleX = appState.processedImage.width / this.canvas.width;
        const scaleY = appState.processedImage.height / this.canvas.height;
        const pixelX = Math.floor(x * scaleX);
        const pixelY = Math.floor(y * scaleY);

        // Get pixel color
        const tempCanvas = document.createElement('canvas');
        const tempCtx = tempCanvas.getContext('2d');
        tempCanvas.width = appState.processedImage.width;
        tempCanvas.height = appState.processedImage.height;
        tempCtx.drawImage(appState.processedImage, 0, 0);

        const imageData = tempCtx.getImageData(pixelX, pixelY, 1, 1);
        const [r, g, b] = imageData.data;
        const hexColor = ColorUtils.rgbToHex(r, g, b);
        
        // Find matching Wplace color
        const wplaceColor = ColorUtils.findClosestWplaceColor(hexColor);

        // Update hover info
        this.hoverInfo.querySelector('.pixel-coord').textContent = `X: ${pixelX}, Y: ${pixelY}`;
        this.hoverInfo.querySelector('.pixel-color').textContent = hexColor;
        this.hoverInfo.querySelector('.color-cost').textContent = 
            wplaceColor.cost === 'free' ? 'Free' : 'Premium';

        // Position hover info
        this.hoverInfo.style.left = `${e.clientX + 10}px`;
        this.hoverInfo.style.top = `${e.clientY - 60}px`;
        this.hoverInfo.classList.remove('hidden');
    }

    handleZoom(e) {
        const delta = e.deltaY < 0 ? 1.1 : 0.9;
        appState.setState({ zoom: Math.max(0.1, Math.min(5, appState.zoom * delta)) });
        this.updateZoom();
    }

    updateZoom() {
        this.canvas.style.transform = `scale(${appState.zoom}) translate(${appState.panX}px, ${appState.panY}px)`;
    }
}

// Color Palette Component
class ColorPalette {
    constructor() {
        this.element = document.getElementById('colorPalette');
        this.selectedColorPreview = document.getElementById('selectedColorPreview');
        this.selectedColorHex = document.getElementById('selectedColorHex');
        this.selectedColorType = document.getElementById('selectedColorType');
        
        this.generatePalette();
        this.initializeFilters();
    }

    generatePalette() {
        this.element.innerHTML = '';
        
        WPLACE_PALETTE.forEach((color, index) => {
            const swatch = document.createElement('div');
            swatch.className = 'color-swatch';
            swatch.style.backgroundColor = color.hex;
            swatch.setAttribute('data-color', color.hex);
            swatch.setAttribute('data-cost', color.cost);
            swatch.title = `${color.name} (${color.cost})`;
            
            if (color.cost === 'premium') {
                swatch.classList.add('locked');
            }
            
            swatch.addEventListener('click', () => {
                this.selectColor(color);
            });
            
            this.element.appendChild(swatch);
        });
    }

    selectColor(color) {
        // Update selected color in state
        appState.setState({ selectedColor: color });
        
        // Update visual selection
        document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('selected'));
        document.querySelector(`[data-color="${color.hex}"]`).classList.add('selected');
        
        // Update color info panel
        this.selectedColorPreview.style.backgroundColor = color.hex;
        this.selectedColorHex.textContent = color.hex;
        this.selectedColorType.textContent = color.cost === 'free' ? 'Free' : 'Premium';
    }

    initializeFilters() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        
        filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Update active filter
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                // Apply filter
                const filter = btn.getAttribute('data-filter');
                this.applyFilter(filter);
            });
        });
    }

    applyFilter(filter) {
        const swatches = document.querySelectorAll('.color-swatch');
        
        swatches.forEach(swatch => {
            const cost = swatch.getAttribute('data-cost');
            const color = swatch.getAttribute('data-color');
            let show = true;
            
            switch (filter) {
                case 'free':
                    show = cost === 'free';
                    break;
                case 'premium':
                    show = cost === 'premium';
                    break;
                case 'used':
                    show = appState.usedColors.has(color);
                    break;
                case 'all':
                default:
                    show = true;
                    break;
            }
            
            swatch.style.display = show ? 'block' : 'none';
        });
    }

    updateUsedColors() {
        const swatches = document.querySelectorAll('.color-swatch');
        
        swatches.forEach(swatch => {
            const color = swatch.getAttribute('data-color');
            if (appState.usedColors.has(color)) {
                swatch.classList.add('used');
            } else {
                swatch.classList.remove('used');
            }
        });
    }
}

// Controls Component
class Controls {
    constructor() {
        this.pixelSizeSlider = document.getElementById('pixelSize');
        this.pixelSizeValue = document.getElementById('pixelSizeValue');
        this.scalingMethodSelect = document.getElementById('scalingMethod');
        this.ditheringToggle = document.getElementById('dithering');
        this.aiOptimizeBtn = document.getElementById('aiOptimizeBtn');
        
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        // Pixel size slider
        this.pixelSizeSlider.addEventListener('input', (e) => {
            const value = parseInt(e.target.value);
            appState.setState({ pixelSize: value });
            this.pixelSizeValue.textContent = `${value}px`;
            this.processCurrentImage();
        });

        // Scaling method
        this.scalingMethodSelect.addEventListener('change', (e) => {
            appState.setState({ scalingMethod: e.target.value });
            this.processCurrentImage();
        });

        // Dithering toggle
        this.ditheringToggle.addEventListener('change', (e) => {
            appState.setState({ ditheringEnabled: e.target.checked });
            this.processCurrentImage();
        });

        // AI Optimize button
        this.aiOptimizeBtn.addEventListener('click', () => {
            this.showAIOptimization();
        });

        // Mode selector
        const modeButtons = document.querySelectorAll('.mode-btn');
        modeButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Update active mode
                modeButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const mode = btn.getAttribute('data-mode');
                appState.setState({ mode });
                
                // Update UI based on mode
                this.updateModeUI(mode);
            });
        });
    }

    async processCurrentImage() {
        if (!appState.currentImage) return;

        try {
            const processor = new ImageProcessor();
            const processedCanvas = processor.pixelateImage(
                appState.currentImage,
                appState.pixelSize,
                appState.scalingMethod,
                appState.ditheringEnabled
            );
            
            appState.setState({ processedImage: processedCanvas });
            PreviewCanvas.updatePreview(processedCanvas);
            ColorPaletteComponent.updateUsedColors();
            
        } catch (error) {
            console.error('Error processing image:', error);
            NotificationSystem.error('Failed to process image');
        }
    }

    showAIOptimization() {
        // Simple AI optimization simulation
        if (!appState.currentImage) {
            NotificationSystem.warning('Please upload an image first');
            return;
        }

        // Calculate optimal settings based on image
        const img = appState.currentImage;
        const area = (img.width || img.naturalWidth) * (img.height || img.naturalHeight);
        
        let recommendedPixelSize;
        let recommendedMethod;
        
        // Simple heuristics for demonstration
        if (area > 1000000) { // Large image
            recommendedPixelSize = 16;
            recommendedMethod = 'nearest';
        } else if (area > 100000) { // Medium image
            recommendedPixelSize = 8;
            recommendedMethod = 'bilinear';
        } else { // Small image
            recommendedPixelSize = 4;
            recommendedMethod = 'lanczos';
        }

        const message = `AI recommends:\n• Pixel Size: ${recommendedPixelSize}px\n• Method: ${recommendedMethod}\n• Dithering: ${area > 500000 ? 'Enabled' : 'Disabled'}`;
        
        if (confirm(message + '\n\nApply these settings?')) {
            this.pixelSizeSlider.value = recommendedPixelSize;
            this.pixelSizeValue.textContent = `${recommendedPixelSize}px`;
            this.scalingMethodSelect.value = recommendedMethod;
            this.ditheringToggle.checked = area > 500000;
            
            appState.setState({
                pixelSize: recommendedPixelSize,
                scalingMethod: recommendedMethod,
                ditheringEnabled: area > 500000
            });
            
            this.processCurrentImage();
            NotificationSystem.success('AI optimization applied!');
        }
    }

    updateModeUI(mode) {
        // Update UI based on selected mode
        const uploadZone = document.getElementById('uploadZone');
        const fileInput = document.getElementById('fileInput');
        
        switch (mode) {
            case 'batch':
                fileInput.setAttribute('multiple', 'true');
                uploadZone.querySelector('.upload-title').textContent = 'Drop your images here';
                uploadZone.querySelector('.upload-subtitle').textContent = 'or click to browse multiple files';
                break;
            case 'single':
            default:
                fileInput.removeAttribute('multiple');
                uploadZone.querySelector('.upload-title').textContent = 'Drop your image here';
                uploadZone.querySelector('.upload-subtitle').textContent = 'or click to browse files';
                break;
        }
    }
}

// Statistics Component
class Statistics {
    constructor() {
        this.gridSizeElement = document.getElementById('gridSize');
        this.totalPixelsElement = document.getElementById('totalPixels');
        this.colorsUsedElement = document.getElementById('colorsUsed');
        this.estimatedCostElement = document.getElementById('estimatedCost');
        this.freeCostElement = document.getElementById('freeCost');
        this.premiumCostElement = document.getElementById('premiumCost');
        
        // Listen for state changes
        document.addEventListener('stateChanged', () => {
            this.updateStats();
        });
    }

    updateStats() {
        const stats = appState.stats;
        
        this.gridSizeElement.textContent = `${stats.gridWidth} × ${stats.gridHeight}`;
        this.totalPixelsElement.textContent = stats.totalPixels.toLocaleString();
        this.colorsUsedElement.textContent = `${stats.colorsUsed}/64`;
        
        // Calculate estimated cost (simplified)
        const estimatedCost = stats.premiumCost * 1; // 1 droplet per premium pixel
        this.estimatedCostElement.textContent = `${estimatedCost} droplets`;
        
        this.freeCostElement.textContent = `${stats.freeCost} pixels`;
        this.premiumCostElement.textContent = `${stats.premiumCost} pixels`;
    }
}

// Export Component
class ExportManager {
    constructor() {
        this.downloadBtn = document.getElementById('downloadBtn');
        this.copyBtn = document.getElementById('copyBtn');
        this.shareBtn = document.getElementById('shareBtn');
        this.includeGridCheckbox = document.getElementById('includeGrid');
        this.includeStatsCheckbox = document.getElementById('includeStats');
        
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        this.downloadBtn.addEventListener('click', () => {
            this.downloadImage();
        });

        this.copyBtn.addEventListener('click', () => {
            this.copyToClipboard();
        });

        this.shareBtn.addEventListener('click', () => {
            this.shareImage();
        });
    }

    downloadImage() {
        if (!appState.processedImage) {
            NotificationSystem.warning('No image to download');
            return;
        }

        try {
            const canvas = this.prepareExportCanvas();
            
            // Create download link
            const link = document.createElement('a');
            link.download = `wplace-pixel-art-${Date.now()}.png`;
            link.href = canvas.toDataURL('image/png');
            
            // Trigger download
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            NotificationSystem.success('Image downloaded successfully!');
        } catch (error) {
            console.error('Error downloading image:', error);
            NotificationSystem.error('Failed to download image');
        }
    }

    async copyToClipboard() {
        if (!appState.processedImage) {
            NotificationSystem.warning('No image to copy');
            return;
        }

        try {
            const canvas = this.prepareExportCanvas();
            
            // Convert to blob
            canvas.toBlob(async (blob) => {
                try {
                    await navigator.clipboard.write([
                        new ClipboardItem({ 'image/png': blob })
                    ]);
                    NotificationSystem.success('Image copied to clipboard!');
                } catch (error) {
                    console.error('Error copying to clipboard:', error);
                    NotificationSystem.error('Failed to copy image');
                }
            });
        } catch (error) {
            console.error('Error preparing image for clipboard:', error);
            NotificationSystem.error('Failed to copy image');
        }
    }

    shareImage() {
        if (!appState.processedImage) {
            NotificationSystem.warning('No image to share');
            return;
        }

        if (navigator.share) {
            const canvas = this.prepareExportCanvas();
            canvas.toBlob(async (blob) => {
                try {
                    const file = new File([blob], 'wplace-pixel-art.png', { type: 'image/png' });
                    await navigator.share({
                        title: 'Wplace Pixel Art',
                        text: 'Check out this pixel art created with Wplace Color Converter!',
                        files: [file]
                    });
                } catch (error) {
                    console.error('Error sharing:', error);
                    this.fallbackShare();
                }
            });
        } else {
            this.fallbackShare();
        }
    }

    fallbackShare() {
        const url = window.location.href;
        const text = 'Check out this amazing Wplace Color Converter tool!';
        
        if (navigator.clipboard) {
            navigator.clipboard.writeText(`${text} ${url}`);
            NotificationSystem.success('Share link copied to clipboard!');
        } else {
            NotificationSystem.info(`Share this link: ${url}`);
        }
    }

    prepareExportCanvas() {
        const sourceCanvas = appState.processedImage;
        const includeGrid = this.includeGridCheckbox.checked;
        const includeStats = this.includeStatsCheckbox.checked;
        
        // Create export canvas
        const exportCanvas = document.createElement('canvas');
        const exportCtx = exportCanvas.getContext('2d');
        
        // Calculate dimensions
        let width = sourceCanvas.width;
        let height = sourceCanvas.height;
        
        if (includeStats) {
            height += 100; // Add space for stats
        }
        
        exportCanvas.width = width;
        exportCanvas.height = height;
        
        // Fill background
        exportCtx.fillStyle = '#ffffff';
        exportCtx.fillRect(0, 0, width, height);
        
        // Draw main image
        exportCtx.drawImage(sourceCanvas, 0, 0);
        
        // Draw grid if enabled
        if (includeGrid) {
            exportCtx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
            exportCtx.lineWidth = 1;
            
            const pixelSize = appState.pixelSize;
            const gridWidth = Math.ceil(sourceCanvas.width / pixelSize);
            const gridHeight = Math.ceil(sourceCanvas.height / pixelSize);
            
            // Vertical lines
            for (let x = 0; x <= gridWidth; x++) {
                const xPos = x * pixelSize;
                exportCtx.beginPath();
                exportCtx.moveTo(xPos, 0);
                exportCtx.lineTo(xPos, sourceCanvas.height);
                exportCtx.stroke();
            }
            
            // Horizontal lines
            for (let y = 0; y <= gridHeight; y++) {
                const yPos = y * pixelSize;
                exportCtx.beginPath();
                exportCtx.moveTo(0, yPos);
                exportCtx.lineTo(sourceCanvas.width, yPos);
                exportCtx.stroke();
            }
        }
        
        // Add stats if enabled
        if (includeStats) {
            const stats = appState.stats;
            exportCtx.fillStyle = '#000000';
            exportCtx.font = '14px Arial';
            
            const statsY = sourceCanvas.height + 20;
            exportCtx.fillText(`Grid Size: ${stats.gridWidth} × ${stats.gridHeight}`, 10, statsY);
            exportCtx.fillText(`Total Pixels: ${stats.totalPixels}`, 10, statsY + 20);
            exportCtx.fillText(`Colors Used: ${stats.colorsUsed}/64`, 10, statsY + 40);
            exportCtx.fillText(`Est. Cost: ${stats.premiumCost} droplets`, 10, statsY + 60);
            
            // Add watermark
            exportCtx.fillStyle = 'rgba(0, 0, 0, 0.5)';
            exportCtx.font = '12px Arial';
            exportCtx.fillText('Made with Wplace Color Converter', width - 200, statsY + 60);
        }
        
        return exportCanvas;
    }
}

// Loading Manager
const LoadingManager = {
    show(message = 'Loading...') {
        const overlay = document.getElementById('loadingOverlay');
        const text = overlay.querySelector('.loading-text');
        text.textContent = message;
        overlay.classList.remove('hidden');
    },

    hide() {
        const overlay = document.getElementById('loadingOverlay');
        overlay.classList.add('hidden');
    }
};

// ==========================================================================
// Application Initialization
// ==========================================================================

// Global component instances
let UploadZoneComponent;
let PreviewCanvas;
let ColorPaletteComponent;
let ControlsComponent;
let StatisticsComponent;
let ExportManagerComponent;

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('🎨 Wplace Color Converter - Initializing...');
    
    try {
        // Initialize components
        UploadZoneComponent = new UploadZone();
        PreviewCanvas = new PreviewCanvasComponent();
        ColorPaletteComponent = new ColorPalette();
        ControlsComponent = new Controls();
        StatisticsComponent = new Statistics();
        ExportManagerComponent = new ExportManager();
        
        // Initialize preview tools
        initializePreviewTools();
        
        // Initialize mobile menu
        initializeMobileMenu();
        
        console.log('✅ Application initialized successfully!');
        
        // Show welcome notification
        setTimeout(() => {
            NotificationSystem.success('Welcome to Wplace Color Converter! Upload an image to get started.');
        }, 1000);
        
    } catch (error) {
        console.error('❌ Error initializing application:', error);
        NotificationSystem.error('Failed to initialize application');
    }
});

// Initialize preview tools
function initializePreviewTools() {
    const zoomInBtn = document.getElementById('zoomIn');
    const zoomOutBtn = document.getElementById('zoomOut');
    const fitToScreenBtn = document.getElementById('fitToScreen');

    zoomInBtn.addEventListener('click', () => {
        appState.setState({ zoom: Math.min(5, appState.zoom * 1.2) });
        PreviewCanvas.updateZoom();
    });

    zoomOutBtn.addEventListener('click', () => {
        appState.setState({ zoom: Math.max(0.1, appState.zoom * 0.8) });
        PreviewCanvas.updateZoom();
    });

    fitToScreenBtn.addEventListener('click', () => {
        appState.setState({ zoom: 1, panX: 0, panY: 0 });
        PreviewCanvas.updateZoom();
    });
}

// Initialize mobile menu
function initializeMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');

    mobileMenuToggle.addEventListener('click', () => {
        const isExpanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
        mobileMenuToggle.setAttribute('aria-expanded', !isExpanded);
        mainNav.classList.toggle('mobile-open');
    });
}

// Global scroll function for hero CTA
function scrollToConverter() {
    document.getElementById('converter').scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
}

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
    WPLACE_PALETTE,
    CONFIG
};

console.log('🎨 Wplace Color Converter loaded successfully!');
