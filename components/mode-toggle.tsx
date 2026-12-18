'use client';
import { useTheme } from 'next-themes';
import { SunMoon } from 'lucide-react';
import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};
export function ModeToggle() {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  return (
    <label className="mode">
      <SunMoon size={19} aria-hidden="true" />
      <select
        aria-label="Сменить тему"
        value={mounted ? theme : 'light'}
        onChange={(e) => setTheme(e.target.value)}
      >
        <option value="light">Светлая</option>
        <option value="dark">Тёмная</option>
        <option value="system">Системная</option>
      </select>
    </label>
  );
}
