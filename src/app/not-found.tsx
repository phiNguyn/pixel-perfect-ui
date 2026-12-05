import Link from "next/link";
import { Home, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 mt-16">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="relative mx-auto w-24 h-24">
          <div className="absolute inset-0 rounded-full bg-primary/10 animate-pulse" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-3xl font-black text-muted-foreground">404</span>
          </div>
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-foreground">
            Không tìm thấy phim
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Phim bạn yêu cầu không tồn tại hoặc đã bị gỡ bỏ khỏi hệ thống.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button variant="outline" className="gap-2 rounded-full px-6" asChild>
            <Link href="/">
              <Home className="w-4 h-4" />
              Về trang chủ
            </Link>
          </Button>
          <Button
            variant="ghost"
            className="gap-2 rounded-full px-6 text-muted-foreground"
            asChild
          >
            <Link href="/">
              <Search className="w-4 h-4" />
              Tìm phim khác
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
