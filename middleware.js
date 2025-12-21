import { NextResponse } from 'next/server';

export function middleware(req) {
  const path = req.nextUrl.pathname;

  // 1. If trying to access Admin pages
  if (path.startsWith('/admin')) {
    
    // Check if the "admin_token" cookie exists
    const token = req.cookies.get('admin_token')?.value;

    // If NO token, kick them to the Login page
    if (!token) {
      return NextResponse.redirect(new URL('/login', req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/admin/:path*',
};