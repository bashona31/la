import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const image = formData.get('image') as File;
    const size = formData.get('size') as string || 'auto';
    const format = formData.get('format') as string || 'png';
    const bgColor = formData.get('bg_color') as string | null;
    const bgType = formData.get('bg_type') as string || 'transparent';

    if (!image) {
      return NextResponse.json(
        { error: 'No image provided' },
        { status: 400 }
      );
    }

    // Validate file type
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/bmp'];
    if (!validTypes.includes(image.type)) {
      return NextResponse.json(
        { error: 'Invalid file type. Supported: JPG, PNG, WebP, BMP' },
        { status: 400 }
      );
    }

    // Validate file size (25MB max)
    if (image.size > 25 * 1024 * 1024) {
      return NextResponse.json(
        { error: 'File too large. Maximum size is 25MB' },
        { status: 400 }
      );
    }

    // Convert file to buffer
    const bytes = await image.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Call Remove.bg API
    const removeBgFormData = new FormData();
    const blob = new Blob([buffer], { type: image.type });
    removeBgFormData.append('image_file', blob, image.name);
    removeBgFormData.append('size', size);
    removeBgFormData.append('format', format);

    if (bgColor && bgType === 'solid') {
      removeBgFormData.append('bg_color', bgColor);
    }

    const response = await fetch('https://api.remove.bg/v1.0/removebg', {
      method: 'POST',
      headers: {
        'X-Api-Key': process.env.REMOVE_BG_API_KEY!,
      },
      body: removeBgFormData,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return NextResponse.json(
        { error: errorData.errors?.[0]?.title || 'Background removal failed' },
        { status: response.status }
      );
    }

    const resultBuffer = await response.arrayBuffer();

    // Return the processed image
    return new NextResponse(resultBuffer, {
      headers: {
        'Content-Type': `image/${format}`,
        'Content-Disposition': `attachment; filename="processed.${format}"`,
      },
    });
  } catch (error: any) {
    console.error('Background removal error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
