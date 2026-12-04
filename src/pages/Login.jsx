import { LoginForm } from '@/components/login-form';
export default function LoginPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-background p-6 md:p-10 animate-in fade-in slide-in-from-bottom-6 duration-700">
      <div className="w-full max-w-sm border p-10 rounded-lg shadow-lg">
        <LoginForm />
      </div>
    </div>
  );
}
