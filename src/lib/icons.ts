import {
  LayoutDashboard, Briefcase, FileText, FolderKanban, Clock, Wallet,
  ClipboardCheck, Sparkles, MessageSquare, User, LifeBuoy, TrendingUp,
  Circle,
} from '@lucide/vue'

// Only icons referenced by name in nav.ts and dashboardStats are registered here,
// keeping the production bundle small.
export const ICON_MAP: Record<string, any> = {
  LayoutDashboard,
  Briefcase,
  FileText,
  FolderKanban,
  Clock,
  Wallet,
  ClipboardCheck,
  Sparkles,
  MessageSquare,
  User,
  LifeBuoy,
  TrendingUp,
  Circle,
}

export function getIcon(name: string) {
  return ICON_MAP[name] ?? Circle
}
