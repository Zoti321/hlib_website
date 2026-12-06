import { Menu } from '@base-ui/react/menu';
import { useSyncExternalStore } from 'react';

type Theme = 'light' | 'dark' | 'system';
const storageKey = 'hlib-theme';
const changeEvent = 'hlib-theme-change';
let memoryTheme: Theme = 'system';

function isTheme(value: unknown): value is Theme {
  return value === 'light' || value === 'dark' || value === 'system';
}

function getTheme(): Theme {
  try {
    const value = localStorage.getItem(storageKey);
    return isTheme(value) ? value : memoryTheme;
  } catch {
    return memoryTheme;
  }
}

function applyTheme() {
  const theme = getTheme();
  const dark = matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme =
    theme === 'system' ? (dark ? 'dark' : 'light') : theme;
}

function subscribe(onChange: () => void) {
  const media = matchMedia('(prefers-color-scheme: dark)');
  const update = () => {
    applyTheme();
    onChange();
  };
  window.addEventListener('storage', update);
  window.addEventListener(changeEvent, update);
  media.addEventListener('change', update);
  update();

  return () => {
    window.removeEventListener('storage', update);
    window.removeEventListener(changeEvent, update);
    media.removeEventListener('change', update);
  };
}

function setTheme(value: string) {
  if (!isTheme(value)) return;
  memoryTheme = value;
  try {
    localStorage.setItem(storageKey, value);
  } catch {
    // 存储不可用时，主题仍在本次页面会话内生效。
  }
  window.dispatchEvent(new Event(changeEvent));
}

const themes = [
  ['light', '亮色'],
  ['dark', '暗色'],
  ['system', '跟随系统'],
] as const;

export function ThemeMenu() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => 'system');

  return (
    <Menu.Root>
      <Menu.Trigger className="text-button" aria-label="选择显示主题">
        主题
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner sideOffset={8} align="end" className="z-50">
          <Menu.Popup className="min-w-40 rounded-medium bg-surface-container p-2 text-on-surface shadow-lg outline-none">
            <Menu.RadioGroup value={theme} onValueChange={setTheme}>
              {themes.map(([value, label]) => (
                <Menu.RadioItem
                  key={value}
                  value={value}
                  className="cursor-pointer rounded-small px-4 py-3 outline-none data-checked:bg-primary-container data-checked:font-semibold data-highlighted:bg-surface-container-high"
                >
                  {label}
                </Menu.RadioItem>
              ))}
            </Menu.RadioGroup>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
