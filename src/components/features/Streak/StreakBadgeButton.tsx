"use client";

import { Flame } from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";
import {
  useQueryStreakProfile,
  useStreakCheckIn,
} from "@/lib/api/streak/streakQuery";
import { useStreakDialog } from "@/stores/useStreakDialog";
import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";
import { toast } from "sonner";

type StreakBadgeButtonProps = {
  className?: string;
};

export default function StreakBadgeButton({
  className,
}: StreakBadgeButtonProps) {
  const { isAuthenticated } = useAuth();
  const { setOpen } = useStreakDialog();
  const { data } = useQueryStreakProfile(isAuthenticated);
  const checkInMutation = useStreakCheckIn();
  const hasCheckedInRef = useRef(false);
  useEffect(() => {
    if (
      !data ||
      data.checkedInToday ||
      hasCheckedInRef.current ||
      checkInMutation.isPending
    ) {
      return;
    }

    hasCheckedInRef.current = true;

    checkInMutation.mutate(undefined, {
      onSuccess: (result) => {
        if (result.isNewCheckIn) {
          const hour = new Date().getHours();
          toast.success(
            hour >= 20
              ? `🌙 Ghé tối nay! +1 ngày chuỗi — tổng ${result.totalActiveDays} ngày`
              : `🔥 +1 ngày ghé thăm! Tổng cộng ${result.totalActiveDays} ngày`,
            { duration: 4000 },
          );
        }
        for (const badge of result.newlyUnlockedBadges) {
          toast.success(`🏅 Huy hiệu mới: ${badge.name}`, {
            description: badge.description,
            duration: 6000,
          });
        }
      },
      onError: (err) => {
        console.error("[StreakHomeCard] Check-in error:", err);
        hasCheckedInRef.current = false;
      },
    });
  }, [data, checkInMutation]);
  if (!isAuthenticated) return null;

  const days = data?.totalActiveDays ?? 0;

  return (
    <button
      type="button"
      aria-label="Chuỗi ghé thăm"
      onClick={() => setOpen(true)}
      className={cn(
        "group relative flex items-center gap-1 rounded-full px-2 py-1.5 transition-colors bg-orange-500/10",
        className,
      )}
    >
      <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-400 shadow-sm shadow-orange-500/25 transition-transform group-hover:scale-105">
        <Flame className="h-4 w-4 text-white" />
      </span>
      <span className="min-w-[1.25rem] text-sm font-bold tabular-nums text-orange-400">
        {days}
      </span>
    </button>
  );
}
