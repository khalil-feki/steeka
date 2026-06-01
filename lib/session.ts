import { cookies } from "next/headers";
import prisma from "@/lib/prisma";
import { cache } from "react";

/**
 * Retrieves the currently logged in user based on the session_id cookie.
 * Wrapped in React cache to deduplicate queries within a single request.
 */
export const getCurrentUser = cache(async function getCurrentUser() {
  try {
    const cookieStore = await cookies();
    const sessionId = cookieStore.get("session_id")?.value;
    
    if (!sessionId || sessionId.length < 10) {
      return null;
    }

    const session = await (prisma as any).session.findUnique({
      where: { id: sessionId },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
            phoneNumber: true,
            role: true,
            createdAt: true,
          },
        } as any,
      },
    }) as any;

    if (!session || !session.user) {
      return null;
    }

    // Check expiration
    if (new Date() > session.expiresAt) {
      return null;
    }

    return session.user;
  } catch (error) {
    // cookies() might throw if called in a non-request context
    return null;
  }
});

// Alias for compatibility
export const getSession = getCurrentUser;
