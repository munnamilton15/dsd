import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
  function middleware(req) {
    const role = req.nextauth.token?.role;
    const path = req.nextUrl.pathname;
    if (path.startsWith('/admin') && role !== 'admin') return NextResponse.redirect(new URL('/dashboard', req.url));
    if (path.startsWith('/volunteer') && !['volunteer', 'admin'].includes(role)) return NextResponse.redirect(new URL('/dashboard', req.url));
    if (path.startsWith('/dashboard') && !['user', 'admin'].includes(role)) return NextResponse.redirect(new URL('/volunteer', req.url));
    return NextResponse.next();
  },
  { callbacks: { authorized: ({ token }) => Boolean(token) } }
);

export const config = { matcher: ['/dashboard/:path*', '/volunteer/:path*', '/admin/:path*'] };
