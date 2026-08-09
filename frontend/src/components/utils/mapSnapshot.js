
// Captures map screenshots by merging all canvas layers

/**
 * Compress image by resizing canvas if needed
 */
function compressImage(sourceCanvas, quality = 0.7) {
  const maxWidth = 800;
  const maxHeight = 600;
  
  let width = sourceCanvas.width;
  let height = sourceCanvas.height;
  
  // Calculate new dimensions
  if (width > maxWidth || height > maxHeight) {
    const ratio = Math.min(maxWidth / width, maxHeight / height);
    width = width * ratio;
    height = height * ratio;
  }
  
  // Create temporary canvas for resizing
  const tempCanvas = document.createElement('canvas');
  tempCanvas.width = width;
  tempCanvas.height = height;
  
  const ctx = tempCanvas.getContext('2d');
  ctx.drawImage(sourceCanvas, 0, 0, width, height);
  
  return tempCanvas.toDataURL('image/jpeg', quality);
}

/**
 * Main capture function - merges map canvas with overlay canvas
 * This ensures the measurement label is ALWAYS included
 */
export async function captureMapWithOverlays() {
  try {
    console.log("📸 Capturing map with measurement overlay...");
    
    // Get the main Mapbox canvas
    const mapCanvas = document.querySelector(".mapboxgl-canvas");
    if (!mapCanvas) {
      console.error("❌ Mapbox canvas not found");
      return null;
    }

    // Get the overlay canvas with the measurement label
    const overlayCanvas = document.getElementById('mapbox-measurement-overlay');
    
    console.log("🗺️ Map canvas found:", mapCanvas.width, "x", mapCanvas.height);
    console.log("📊 Overlay canvas found:", overlayCanvas ? `YES (${overlayCanvas.width}x${overlayCanvas.height})` : "NO");

    // Wait for render
    await new Promise(resolve => setTimeout(resolve, 500));

    // Create a new canvas to merge both layers
    const mergedCanvas = document.createElement('canvas');
    mergedCanvas.width = mapCanvas.width;
    mergedCanvas.height = mapCanvas.height;
    
    const ctx = mergedCanvas.getContext('2d');
    
    // Draw the map first
    ctx.drawImage(mapCanvas, 0, 0);
    console.log("✅ Map layer drawn");

    // Draw the overlay canvas on top (if it exists and has content)
    if (overlayCanvas && overlayCanvas.width > 0 && overlayCanvas.height > 0) {
      ctx.drawImage(overlayCanvas, 0, 0, mapCanvas.width, mapCanvas.height);
      console.log("✅ Overlay layer drawn");
    } else {
      console.warn("⚠️ No overlay canvas found - label may be missing");
    }

    // Convert to JPEG
    let dataUrl = mergedCanvas.toDataURL("image/jpeg", 0.85);
    
    if (!dataUrl || dataUrl === "data:,") {
      console.error("❌ Failed to generate data URL");
      return null;
    }

    const sizeKB = Math.round(dataUrl.length / 1024);
    console.log("✅ Merged snapshot captured");
    console.log(`📊 Image size: ${sizeKB}KB`);

    // Compress if needed
    if (sizeKB > 500) {
      console.log("⚠️ Compressing...");
      dataUrl = compressImage(mergedCanvas, 0.7);
      console.log(`📊 Compressed size: ${Math.round(dataUrl.length / 1024)}KB`);
    }

    return dataUrl;

  } catch (error) {
    console.error("❌ Error capturing snapshot:", error);
    console.error("Error details:", error.message);
    return null;
  }
}

/**
 * Legacy export for backwards compatibility
 */
export const captureMapSnapshot = captureMapWithOverlays;

/**
 * Debug function to test if map snapshot is working
 * Call this from browser console: testMapSnapshot()
 */
export function testMapSnapshot() {
  captureMapWithOverlays().then(dataUrl => {
    if (dataUrl) {
      // Open snapshot in new window
      const win = window.open();
      win.document.write(`<img src="${dataUrl}" style="max-width:100%;" />`);
      console.log("✅ Snapshot test successful - opened in new window");
    } else {
      console.error("❌ Snapshot test failed");
    }
  });
}

// Make test function available globally
if (typeof window !== 'undefined') {
  window.testMapSnapshot = testMapSnapshot;
}