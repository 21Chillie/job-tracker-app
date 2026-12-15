"use server";

import { cacheLife, cacheTag } from "next/cache";

import prisma from "@/lib/prisma";
import { DatabaseResponse } from "@/types/global.type";
import { handleDatabaseErrorResponse } from "@/utils/job-helper";

// * Get user email verified or not
export async function getEmailWithVerifiedStatus({
  email,
  emailVerified = false,
}: {
  email: string;
  emailVerified: boolean;
}) {
  "use cache";
  cacheLife("weeks");
  cacheTag("user-email-verified");

  try {
    const result = await prisma.user.findUnique({
      where: {
        email,
        emailVerified,
      },
      select: { email: true, emailVerified: true },
    });

    if (!result) {
      return {
        success: false,
        message: "User not found",
        data: null,
      };
    }

    return {
      success: true,
      message: "User found",
      data: result,
    };
  } catch (err) {
    let message = "UNKNOWN ERROR: Something went wrong on our end";

    if (err instanceof Error) {
      console.error(err);
      message = `DATABASE ERROR: ${err.message}`;
    }

    return {
      success: false,
      message,
      data: null,
    };
  }
}

export async function getUserEmail(email: string) {
  "use cache";
  cacheLife("weeks");
  cacheTag("user-email-verified");

  try {
    const result = await prisma.user.findUnique({
      where: {
        email,
      },
      select: { email: true, emailVerified: true },
    });

    if (!result) {
      return {
        success: false,
        message: "User not found",
        data: null,
      };
    }

    return {
      success: true,
      message: "User found",
      data: result,
    };
  } catch (err) {
    let message = "UNKNOWN ERROR: Something went wrong on our end";

    if (err instanceof Error) {
      console.error(err);
      message = `DATABASE ERROR: ${err.message}`;
    }

    return {
      success: false,
      message,
      data: null,
    };
  }
}

export async function checkUserId(
  userId: string,
): Promise<DatabaseResponse<{ id: string; email: string }>> {
  "use cache";
  cacheLife("weeks");
  cacheTag("check-user-id-data");

  try {
    const data = await prisma.user.findUnique({
      where: {
        id: userId,
      },

      select: { id: true, email: true },
    });

    if (!data) throw new Error("User not found");

    return {
      success: true,
      statusText: "ID Found",
      message: "User ID checked successfully",
      data: data,
    };
  } catch (error) {
    return handleDatabaseErrorResponse({
      error,
      customStatusText: "Check User ID Failed",
    });
  }
}
