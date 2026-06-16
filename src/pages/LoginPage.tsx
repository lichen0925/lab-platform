import { FormEvent, useState } from 'react';
import { login } from '../api/services';
import { useAuthStore } from '../store/authStore';

interface LoginPageProps {
  onLoginSuccess: () => void;
}

export function LoginPage({ onLoginSuccess }: LoginPageProps) {
  const setSession = useAuthStore((state) => state.setSession);
  const [username, setUsername] = useState('customer01');
  const [password, setPassword] = useState('password');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      const response = await login(username.trim(), password);
      setSession(response.token, response.customer);
      onLoginSuccess();
    } catch {
      setError('登录失败，请检查账号信息');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#eef3f7] px-5">
      <section className="grid w-full max-w-5xl overflow-hidden rounded-lg border border-line bg-white shadow-panel lg:grid-cols-[1.05fr_0.95fr]">
        <div className="bg-ink px-8 py-10 text-white sm:px-10">
          <p className="text-sm font-medium text-[#9fd5ca]">B2B Testing Portal</p>
          <h1 className="mt-6 text-3xl font-semibold tracking-normal sm:text-4xl">客户检测下单前台</h1>
          <p className="mt-5 max-w-md text-sm leading-7 text-[#d8e3ee]">
            面向企业客户的检测需求提交入口，支持项目筛选、规格确认、样品信息登记与附件上传。
          </p>
          <div className="mt-10 grid gap-3 text-sm text-[#d8e3ee]">
            <div className="border-l-2 border-brand pl-4">按检测类别浏览项目</div>
            <div className="border-l-2 border-brand pl-4">根据规格自动计算费用与周期</div>
            <div className="border-l-2 border-brand pl-4">统一提交样品与委托附件</div>
          </div>
        </div>

        <form className="px-8 py-10 sm:px-10" onSubmit={handleSubmit}>
          <h2 className="text-2xl font-semibold text-ink">客户账号登录</h2>
          <p className="mt-2 text-sm text-steel">使用客户账号进入检测项目列表。</p>

          <label className="mt-8 block text-sm font-medium text-ink" htmlFor="username">
            username
          </label>
          <input
            className="input mt-2"
            id="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            autoComplete="username"
            required
          />

          <label className="mt-5 block text-sm font-medium text-ink" htmlFor="password">
            password
          </label>
          <input
            className="input mt-2"
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            required
          />

          {error && <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

          <button className="btn-primary mt-8 w-full" type="submit" disabled={isSubmitting}>
            {isSubmitting ? '登录中...' : '登录'}
          </button>
        </form>
      </section>
    </main>
  );
}
