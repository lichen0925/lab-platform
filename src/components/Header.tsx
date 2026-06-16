import { useAuthStore } from '../store/authStore';

interface HeaderProps {
  onNavigateProjects: () => void;
}

export function Header({ onNavigateProjects }: HeaderProps) {
  const customer = useAuthStore((state) => state.customer);
  const logout = useAuthStore((state) => state.logout);

  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5 sm:px-8">
        <button
          className="text-left text-lg font-semibold tracking-normal text-ink"
          type="button"
          onClick={onNavigateProjects}
        >
          检测客户前台
        </button>
        <div className="flex items-center gap-4">
          <div className="hidden text-right text-sm sm:block">
            <p className="font-medium text-ink">{customer?.companyName}</p>
            <p className="text-steel">{customer?.username}</p>
          </div>
          <button className="btn-secondary" type="button" onClick={logout}>
            退出
          </button>
        </div>
      </div>
    </header>
  );
}
