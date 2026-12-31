import { REPO_URL } from '@/utils/constants';

export default function Footer() {
  return (
    <footer className="mx-auto flex w-full max-w-[1280px] flex-wrap justify-between gap-x-6 gap-y-2 px-4 py-8 text-zinc-300 sm:px-8">
      <p>
        Created by{' '}
        <a href="https://nhanluong.dev" className="link">
          Nhan Luong
        </a>
      </p>
      <p>
        Free to use under the{' '}
        <a href={`${REPO_URL}/blob/main/LICENSE`} className="link">
          MIT License
        </a>
      </p>
    </footer>
  );
}
