import { GalleryVerticalEnd } from 'lucide-react';
import { SignupForm } from '@/components/signup-form';

const Register = () => {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10 animate-in fade-in slide-in-from-bottom-6 duration-700">
      <div className="flex w-full max-w-lg flex-col gap-6">
        <SignupForm />
      </div>
    </div>
  );
};

export default Register;
