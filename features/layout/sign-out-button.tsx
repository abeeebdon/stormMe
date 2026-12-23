"use client";

import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { logout } from "@/features/auth/api";
import { removeAccessToken } from "@/features/auth/token";
import { viewerSet } from "@/store/auth-slice";
import { useAppDispatch } from "@/store/hooks";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

export function SignOutButton() {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();
  const router = useRouter();

  const handleSignOut = async () => {
    try {
      await logout();
    } catch {
      // Ignore logout failures; still clear local state and redirect.
    }

    dispatch(viewerSet(null));
    removeAccessToken();
    queryClient.clear();
    router.replace("/login");
    router.refresh();
  };

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={handleSignOut}
      aria-label="Sign out"
      title="Sign out"
      className="h-10 w-10 rounded-2xl text-muted-foreground hover:bg-destructive-surface hover:text-destructive"
    >
      <LogOut className="h-4 w-4" aria-hidden="true" />
    </Button>
  );
}
