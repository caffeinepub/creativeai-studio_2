import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import {
  CreditCard,
  GalleryHorizontalEnd,
  Image,
  LayoutDashboard,
  LogOut,
  Settings,
  Sparkles,
  Video,
} from "lucide-react";

interface SidebarUser {
  name: string;
  email: string;
  plan: string;
}

interface SidebarProps {
  currentPath: string;
  user: SidebarUser;
  onLogout: () => void;
}

const navLinks = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  {
    href: "/generate/image",
    label: "Text to Image",
    icon: Image,
    badge: "New",
  },
  { href: "/generate/video", label: "Text to Video", icon: Video },
  { href: "/gallery", label: "Asset Gallery", icon: GalleryHorizontalEnd },
  { href: "/pricing", label: "Pricing", icon: CreditCard },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar({ currentPath, user, onLogout }: SidebarProps) {
  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-[#10161D] border-r border-[#232C36] flex flex-col z-40">
      <div className="p-6 border-b border-[#232C36]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span
            className="font-bold text-[#E8EEF6] text-lg"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
          >
            CreativeAI
          </span>
        </div>
      </div>

      <div className="p-4 border-b border-[#232C36]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
            {initials}
          </div>
          <div className="min-w-0">
            <p className="text-[#E8EEF6] text-sm font-medium truncate">
              {user.name}
            </p>
            <p className="text-[#9AA7B5] text-xs truncate">{user.email}</p>
          </div>
          <Badge className="ml-auto text-xs flex-shrink-0 bg-gradient-to-r from-[#2F80FF] to-[#A855F7] text-white border-0">
            {user.plan}
          </Badge>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navLinks.map(({ href, label, icon: Icon, badge }) => {
          const isActive = currentPath === href;
          return (
            <Link
              key={href}
              to={href}
              data-ocid={`sidebar.${label.toLowerCase().replace(/\s+/g, "_")}.link`}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                isActive
                  ? "gradient-bg text-white shadow-lg"
                  : "text-[#9AA7B5] hover:text-[#E8EEF6] hover:bg-[#1A2332]",
              )}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span className="flex-1">{label}</span>
              {badge && (
                <Badge className="text-xs bg-[#2F80FF]/20 text-[#2F80FF] border-[#2F80FF]/30 px-1.5">
                  {badge}
                </Badge>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[#232C36]">
        <button
          type="button"
          onClick={onLogout}
          data-ocid="sidebar.logout.button"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-[#9AA7B5] hover:text-red-400 hover:bg-red-500/10 transition-all w-full"
        >
          <LogOut className="w-4 h-4" />
          <span>Log out</span>
        </button>
      </div>
    </aside>
  );
}
