import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Verify Firebase token and get user
    // const token = authHeader.split('Bearer ')[1];
    // const decodedToken = await admin.auth().verifyIdToken(token);
    // const user = await prisma.user.findUnique({ where: { firebaseUid: decodedToken.uid } });

    // Mock user data for development
    const user = {
      id: 'user_123',
      email: 'john@example.com',
      name: 'John Doe',
      plan: 'pro',
      credits: 423,
      totalProcessed: 1247,
      createdAt: '2024-01-15T00:00:00Z',
    };

    return NextResponse.json({ user });
  } catch (error: any) {
    console.error('Get user error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { name, email } = body;

    // Update user in database
    // const updatedUser = await prisma.user.update({ where: { id: userId }, data: { name, email } });

    return NextResponse.json({ 
      message: 'User updated successfully',
      user: { name, email }
    });
  } catch (error: any) {
    console.error('Update user error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
