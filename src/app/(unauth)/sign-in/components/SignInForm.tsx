import { signIn } from '@/libs/auth';
import Button from '@/components/ui/Button';

export default function SignInForm() {
  return (
    <div>
      <h1>Sign in</h1>
      <p className="mb-6 text-zinc-300">
        Use your GitHub account to open the protected profile page.
      </p>
      <form
        action={async () => {
          'use server';

          await signIn('github', { redirectTo: '/' });
        }}
      >
        <Button type="submit">Sign in with GitHub</Button>
      </form>
    </div>
  );
}
