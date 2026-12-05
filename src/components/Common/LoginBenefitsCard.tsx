"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Cloud,
  MessageSquare,
  Trophy,
  CalendarHeart,
  Sparkles,
  ShieldCheck,
  Film,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/stores/useAuthStore";
import { useAuth } from "@/components/auth/AuthProvider";
import { cn } from "@/lib/utils";

interface LoginBenefitsCardProps {
  /** Unique key for dismissal persistence per placement. */
  storageKey: string;
  /** Hide after dismissal for N days. Default 7. */
  dismissDays?: number;
  /** Optional custom title. */
  title?: string;
  /** Optional custom subtitle. */
  subtitle?: string;
  /** Visual variant. `inline` = compact card for in-page use, `hero` = larger card for home page. */
  variant?: "inline" | "hero";
  className?: string;
  /** Allow user to dismiss. Default true. */
  dismissible?: boolean;
}

const STORAGE_PREFIX = "pinuss-flix-login-benefits:";

/** Accent gold sampled from the reference design. */
const GOLD = "#fab536";

const BENEFITS = [
  {
    icon: Cloud,
    title: "Đồng bộ đa thiết bị",
    desc: "Lịch sử & lịch xem lưu trên đám mây, đổi máy vẫn còn.",
    href: "/watch-histories",
  },
  {
    icon: CalendarHeart,
    title: "Lịch xem cá nhân hoá",
    desc: "Lên kế hoạch xem phim mỗi ngày, nhắc nhở thông minh.",
    href: "/watch-calendar",
  },
  {
    icon: MessageSquare,
    title: "Bình luận & thảo luận",
    desc: "Chia sẻ cảm nhận, phản hồi cùng cộng đồng người xem.",
    href: "/watch-histories",
  },
  {
    icon: Trophy,
    title: "Bảng xếp hạng",
    desc: "Ghi danh thời gian xem, leo top bảng xếp hạng tuần.",
    href: "/leaderboard",
  },
];

export default function LoginBenefitsCard({
  storageKey,
  dismissDays = 7,
  title = "Mở khoá trải nghiệm xem phim trọn vẹn",
  subtitle = "Đăng nhập miễn phí trong vài giây để dùng đủ tính năng",
  variant = "hero",
  className,
  dismissible = true,
}: LoginBenefitsCardProps) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const { openLoginModal } = useAuth();
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!dismissible) {
      setDismissed(false);
      return;
    }
    try {
      const raw = localStorage.getItem(STORAGE_PREFIX + storageKey);
      if (!raw) return setDismissed(false);
      const until = Number(raw);
      setDismissed(Number.isFinite(until) && Date.now() < until);
    } catch {
      setDismissed(false);
    }
  }, [storageKey, dismissible]);

  if (isAuthenticated || dismissed) return null;

  const isHero = variant === "hero";

  return (
    <section
      className={cn("relative", isHero ? "py-4" : "py-2", className)}
      aria-label="Đăng nhập để mở khoá tính năng"
    >
      <div className="max-w-[1560px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className={cn(
            "relative isolate overflow-hidden rounded-3xl border border-white/5",
            // Base: horizontal hue shift from cool navy (left) to warm brown (right)
            "bg-[#14151a]",
          )}
        >
          {/* Layer 1 — horizontal hue shift: cool navy -> espresso -> warm amber-brown */}
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,#14151a_0%,#10131c_18%,#1c150d_42%,#241a10_68%,#2e1e0f_86%,#3a260e_100%)]"
          />
          {/* Layer 2 — top cool vignette */}
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 -z-10 h-24 bg-[linear-gradient(180deg,rgba(10,12,20,0.9)_0%,rgba(10,12,20,0)_100%)]"
          />
          {/* Layer 3 — bottom-right warm wash */}
          <div
            aria-hidden
            className="absolute -bottom-32 -right-24 -z-10 h-72 w-[38rem] rounded-full bg-[#452c0e]/70 blur-[90px]"
          />
          {/* Layer 4 — amber bloom behind the medallion */}
          <div
            aria-hidden
            className="absolute right-16 top-1/2 -z-10 h-56 w-56 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(250,181,54,0.38)_0%,rgba(250,181,54,0.12)_45%,transparent_70%)]"
          />
          {/* Layer 5 — soft warm bloom behind the right column */}
          <div
            aria-hidden
            className="absolute right-1/4 top-1/2 -z-10 h-48 w-72 -translate-y-1/2 rounded-full bg-[#2c1e11]/70 blur-[70px]"
          />
          {/* Layer 6 — bottom edge fade */}
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 -z-10 h-10 bg-[linear-gradient(180deg,rgba(16,14,17,0)_0%,rgba(16,14,17,0.9)_100%)]"
          />

          <div
            className={cn(
              "relative grid items-center gap-6",
              isHero
                ? "px-6 py-6 sm:px-8 sm:py-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-12 lg:py-8"
                : "px-5 py-5 sm:px-6 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] md:gap-8",
            )}
          >
            {/* ---------------- Left column ---------------- */}
            <div className="flex flex-col justify-center">
              {/* Badge pill */}
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#906729]/40 bg-[#fab536]/12 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#fab536]">
                <Sparkles className="h-3 w-3" />
                Miễn phí
              </span>

              <h2
                className={cn(
                  "mt-3 font-bold text-[#a2958c] tracking-tight",
                  isHero
                    ? "text-[26px] sm:text-[30px] lg:text-[32px]"
                    : "text-2xl sm:text-[28px]",
                )}
                // NOTE: `leading-*` is dropped by tailwind-merge when combined with
                // arbitrary `text-[Npx]`, so line-height is set inline instead.
                style={{ lineHeight: 1.08 }}
              >
                {title}
              </h2>

              <div className="mt-4 flex flex-wrap items-center gap-3.5">
                <Button
                  onClick={openLoginModal}
                  className={cn(
                    "h-8 rounded-full border-0 px-5 text-[13px] font-semibold text-[#140700]",
                    "shadow-none transition-transform hover:scale-[1.03] hover:bg-[#f9b538]",
                    "focus-visible:ring-[#fab536]/50",
                  )}
                  style={{ backgroundColor: GOLD }}
                >
                  Đăng nhập ngay
                </Button>
              </div>
            </div>

            {/* ---------------- Right column ---------------- */}
            <div className="flex flex-col justify-center lg:pr-40">
              <p className="max-w-md text-[13px] sm:text-sm leading-relaxed text-[#d0c7be]">
                {subtitle}
              </p>

              <div className="mt-2.5">
                <Button
                  variant="ghost"
                  onClick={openLoginModal}
                  className={cn(
                    "h-8 rounded-full border border-[#fab536]/70 px-4 text-[13px] font-semibold text-[#fab536]",
                    "hover:bg-[#fab536]/10 hover:text-[#f9b538] hover:border-[#fab536]",
                    "focus-visible:ring-[#fab536]/50",
                  )}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Xem ngay
                </Button>
              </div>

              {/* Benefit chips */}
              <ul className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2.5">
                {BENEFITS.map((b) => {
                  const Icon = b.icon;
                  return (
                    <motion.li
                      key={b.title}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="group"
                    >
                      <Link
                        href={b.href}
                        prefetch={false}
                        title={b.desc}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#cfcbc0]/80 outline-none transition-colors hover:text-[#fab536] focus-visible:text-[#fab536]"
                      >
                        <Icon
                          className="h-3.5 w-3.5 text-[#fab536]/80 transition-colors group-hover:text-[#fab536]"
                          strokeWidth={2.2}
                        />
                        {b.title}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </div>

            {/* ---------------- Far-right decorative medallion ---------------- */}
            <div
              aria-hidden
              className="pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 lg:block"
            >
              <Film
                className="h-9 w-9"
                strokeWidth={1.6}
                style={{
                  color: GOLD,
                  filter:
                    "drop-shadow(0 0 14px rgba(250,181,54,0.55)) drop-shadow(0 0 34px rgba(250,181,54,0.25))",
                }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
