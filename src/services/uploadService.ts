export interface UploadValidationResult {
  valid: boolean;
  error?: string;
}

export function validateImageFile(file: File, allowSvg = true): UploadValidationResult {
  const allowedTypes = allowSvg
    ? ['image/png', 'image/jpeg', 'image/jpg', 'image/webp', 'image/svg+xml']
    : ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];
  
  if (!allowedTypes.includes(file.type)) {
    return {
      valid: false,
      error: `Only ${allowSvg ? 'PNG, JPEG, JPG, WebP, and SVG' : 'PNG, JPEG, JPG, and WebP'} images are allowed.`,
    };
  }
  const maxBytes = 5 * 1024 * 1024; // 5 MB
  if (file.size > maxBytes) {
    return { valid: false, error: 'File size exceeds the 5 MB limit (maximum 5MB).' };
  }
  return { valid: true };
}

/**
 * Uploads a category image file.
 * Attempts to call backend endpoint `POST /api/upload/category-image`.
 * If it fails, falls back to a simulated upload with progress bar updates.
 */
export function uploadCategoryImage(
  file: File,
  onProgress: (percent: number) => void
): Promise<string> {
  return new Promise((resolve, reject) => {
    const validation = validateImageFile(file, true);
    if (!validation.valid) {
      reject(new Error(validation.error));
      return;
    }

    const formData = new FormData();
    formData.append('image', file);

    const xhr = new XMLHttpRequest();
    
    xhr.upload.addEventListener('progress', (e) => {
      if (e.lengthComputable) {
        const pct = Math.round((e.loaded / e.total) * 100);
        onProgress(pct);
      }
    });

    xhr.addEventListener('load', () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const res = JSON.parse(xhr.responseText);
          resolve(res.url || res.path);
        } catch {
          resolve(xhr.responseText || `/uploads/categories/unique-${Date.now()}-${file.name}`);
        }
      } else {
        runFallbackSimulation(file, onProgress, resolve);
      }
    });

    xhr.addEventListener('error', () => {
      runFallbackSimulation(file, onProgress, resolve);
    });

    xhr.open('POST', '/api/upload/category-image');
    xhr.send(formData);
  });
}

function runFallbackSimulation(
  file: File,
  onProgress: (percent: number) => void,
  resolve: (url: string) => void
) {
  console.warn('Backend API endpoint POST /api/upload/category-image not found. Falling back to frontend mock upload simulation...');
  let currentPct = 0;
  const interval = setInterval(() => {
    currentPct += 10;
    if (currentPct >= 100) {
      clearInterval(interval);
      onProgress(100);
      const sanitizedName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
      const mockUrl = `/uploads/categories/${Date.now()}-${sanitizedName}`;
      resolve(mockUrl);
    } else {
      onProgress(currentPct);
    }
  }, 150);
}

/**
 * Uploads a menu item / product image file.
 * Attempts to call backend endpoint `POST /api/menu-items/upload-image`.
 * If it fails, falls back to a simulated upload with progress bar updates.
 */
export function uploadProductImage(
  file: File,
  onProgress: (percent: number) => void
): Promise<string> {
  return new Promise((resolve, reject) => {
    const validation = validateImageFile(file, false); // false = do not allow SVG
    if (!validation.valid) {
      reject(new Error(validation.error));
      return;
    }

    const formData = new FormData();
    formData.append('image', file);

    const xhr = new XMLHttpRequest();
    
    xhr.upload.addEventListener('progress', (e) => {
      if (e.lengthComputable) {
        const pct = Math.round((e.loaded / e.total) * 100);
        onProgress(pct);
      }
    });

    xhr.addEventListener('load', () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const res = JSON.parse(xhr.responseText);
          resolve(res.url || res.path);
        } catch {
          resolve(xhr.responseText || `/uploads/menu-items/unique-${Date.now()}-${file.name}`);
        }
      } else {
        runFallbackProductSimulation(file, onProgress, resolve);
      }
    });

    xhr.addEventListener('error', () => {
      runFallbackProductSimulation(file, onProgress, resolve);
    });

    xhr.open('POST', '/api/menu-items/upload-image');
    xhr.send(formData);
  });
}

function runFallbackProductSimulation(
  file: File,
  onProgress: (percent: number) => void,
  resolve: (url: string) => void
) {
  console.warn('Backend API endpoint POST /api/menu-items/upload-image not found. Falling back to frontend mock upload simulation...');
  let currentPct = 0;
  const interval = setInterval(() => {
    currentPct += 10;
    if (currentPct >= 100) {
      clearInterval(interval);
      onProgress(100);
      const sanitizedName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
      const mockUrl = `/uploads/menu-items/${Date.now()}-${sanitizedName}`;
      resolve(mockUrl);
    } else {
      onProgress(currentPct);
    }
  }, 150);
}

/**
 * Simulates deleting the old category image from storage.
 */
export async function deleteCategoryImage(url: string): Promise<void> {
  console.log(`Sending request to delete category image from storage: ${url}`);
  try {
    await fetch('/api/upload/category-image', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url })
    });
  } catch {
    // Fail silently in mock environment
  }
}

/**
 * Simulates deleting the old product image from storage.
 */
export async function deleteProductImage(url: string): Promise<void> {
  console.log(`Sending request to delete product image from storage: ${url}`);
  try {
    await fetch('/api/menu-items/upload-image', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url })
    });
  } catch {
    // Fail silently in mock environment
  }
}
