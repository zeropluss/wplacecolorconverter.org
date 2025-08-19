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
        // Simple alert for now - can be enhanced later
        if (type === 'error') {
            alert('Error: ' + message);
        } else {
            console.log(`${type.toUpperCase()}: ${message}`);
        }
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
        this.element = document.getElementById('uploadZone');
        this.fileInput = document.getElementById('fileInput');
        this.processor = new ImageProcessor();
        
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        if (!this.element || !this.fileInput) {
            console.warn('Upload elements not found');
            return;
        }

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
    }

    async handleFiles(files) {
        if (!files || files.length === 0) return;

        const file = files[0];
        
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
            NotificationSystem.error('Failed to process image');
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
        estimatedCost: document.getElementById('estimatedCost'),
        freeCost: document.getElementById('freeCost'),
        premiumCost: document.getElementById('premiumCost')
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
    if (elements.freeCost) {
        elements.freeCost.textContent = `${stats.freeCost} pixels`;
    }
    if (elements.premiumCost) {
        elements.premiumCost.textContent = `${stats.premiumCost} pixels`;
    }
}

function generateColorPalette() {
    const colorGrid = document.getElementById('colorPalette');
    if (!colorGrid) return;
    
    colorGrid.innerHTML = '';
    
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
            selectColor(color);
        });
        
        colorGrid.appendChild(swatch);
    });
}

function selectColor(color) {
    appState.selectedColor = color;
    
    // Update visual selection
    document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('selected'));
    const selectedSwatch = document.querySelector(`[data-color="${color.hex}"]`);
    if (selectedSwatch) {
        selectedSwatch.classList.add('selected');
    }
    
    // Update color info panel
    const preview = document.getElementById('selectedColorPreview');
    const hex = document.getElementById('selectedColorHex');
    const type = document.getElementById('selectedColorType');
    
    if (preview) preview.style.backgroundColor = color.hex;
    if (hex) hex.textContent = color.hex;
    if (type) type.textContent = color.cost === 'free' ? 'Free' : 'Premium';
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
            processCurrentImage();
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

    // Mode selector
    const modeButtons = document.querySelectorAll('.mode-btn');
    modeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            modeButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const mode = btn.getAttribute('data-mode');
            appState.mode = mode;
        });
    });
}

async function processCurrentImage() {
    if (!appState.currentImage) return;

    try {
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
        NotificationSystem.error('Failed to process image');
    }
}

function showAIOptimization() {
    if (!appState.currentImage) {
        NotificationSystem.warning('Please upload an image first');
        return;
    }

    // Simple AI optimization simulation
    const img = appState.currentImage;
    const area = (img.width || img.naturalWidth) * (img.height || img.naturalHeight);
    
    let recommendedPixelSize;
    let recommendedMethod;
    
    if (area > 1000000) {
        recommendedPixelSize = 16;
        recommendedMethod = 'nearest';
    } else if (area > 100000) {
        recommendedPixelSize = 8;
        recommendedMethod = 'bilinear';
    } else {
        recommendedPixelSize = 4;
        recommendedMethod = 'lanczos';
    }

    const message = `AI recommends:\n• Pixel Size: ${recommendedPixelSize}px\n• Method: ${recommendedMethod}\n• Dithering: ${area > 500000 ? 'Enabled' : 'Disabled'}`;
    
    if (confirm(message + '\n\nApply these settings?')) {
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
            ditheringToggle.checked = area > 500000;
        }
        
        appState.pixelSize = recommendedPixelSize;
        appState.scalingMethod = recommendedMethod;
        appState.ditheringEnabled = area > 500000;
        
        processCurrentImage();
        NotificationSystem.success('AI optimization applied!');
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
        NotificationSystem.error('Failed to download image');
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
                NotificationSystem.error('Failed to copy image');
            }
        });
    } catch (error) {
        console.error('Error preparing image for clipboard:', error);
        NotificationSystem.error('Failed to copy image');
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
                    text: 'Check out this pixel art created with Wplace Color Converter!',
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
    const text = 'Check out this amazing Wplace Color Converter tool!';
    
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
    const mainNav = document.querySelector('.main-nav');

    if (mobileMenuToggle && mainNav) {
        mobileMenuToggle.addEventListener('click', () => {
            const isExpanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
            mobileMenuToggle.setAttribute('aria-expanded', !isExpanded);
            mainNav.classList.toggle('mobile-open');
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
        
        console.log('✅ Application initialized successfully!');
        
        // Show welcome message
        setTimeout(() => {
            console.log('Welcome to Wplace Color Converter! Upload an image to get started.');
        }, 1000);
        
    } catch (error) {
        console.error('❌ Error initializing application:', error);
        NotificationSystem.error('Failed to initialize application');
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
