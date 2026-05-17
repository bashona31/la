const REMOVE_BG_API_URL = 'https://api.remove.bg/v1.0/removebg';

export interface RemoveBgOptions {
  size?: 'preview' | 'small' | 'regular' | 'medium' | 'hd' | '4k' | 'auto';
  type?: 'auto' | 'person' | 'product' | 'car';
  format?: 'png' | 'jpg' | 'zip';
  bg_color?: string;
  bg_image_url?: string;
  crop?: boolean;
  crop_margin?: string;
  scale?: string;
  position?: string;
}

export async function removeBackground(
  imageBuffer: Buffer,
  options: RemoveBgOptions = {}
): Promise<Buffer> {
  const formData = new FormData();
  
  const blob = new Blob([imageBuffer], { type: 'image/png' });
  formData.append('image_file', blob, 'image.png');
  formData.append('size', options.size || 'auto');
  formData.append('type', options.type || 'auto');
  formData.append('format', options.format || 'png');
  
  if (options.bg_color) {
    formData.append('bg_color', options.bg_color);
  }
  if (options.bg_image_url) {
    formData.append('bg_image_url', options.bg_image_url);
  }
  if (options.crop) {
    formData.append('crop', 'true');
    if (options.crop_margin) {
      formData.append('crop_margin', options.crop_margin);
    }
  }

  const response = await fetch(REMOVE_BG_API_URL, {
    method: 'POST',
    headers: {
      'X-Api-Key': process.env.REMOVE_BG_API_KEY!,
    },
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(`Remove.bg API error: ${error.errors?.[0]?.title || 'Unknown error'}`);
  }

  const arrayBuffer = await response.arrayBuffer();
  return Buffer.from(arrayBuffer);
}

export async function getAccountInfo() {
  const response = await fetch('https://api.remove.bg/v1.0/account', {
    headers: {
      'X-Api-Key': process.env.REMOVE_BG_API_KEY!,
    },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch Remove.bg account info');
  }

  return response.json();
}
