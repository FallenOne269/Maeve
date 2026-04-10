import { withAuth } from "next-auth/middleware";

export default withAuth({
  callbacks: {
    authorized: ({ token, req }) => {
      // Public routes that don't require auth
      const publicPaths = ["/", "/auth", "/api/health"];
      const isPublic = publicPaths.some((path) =>
        req.nextUrl.pathname.startsWith(path),
      );
      if (isPublic) return true;

      // Dashboard routes require authentication
      return !!token;
    },
  },
});

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|api/auth).*)",
  ],
};
