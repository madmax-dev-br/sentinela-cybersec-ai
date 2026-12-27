export type Theme = 'light' | 'dark';

/** A mesma chave é lida no index.html antes da primeira pintura, para a tela não piscar. */
const THEME_KEY = 'sentinela_tema_v1';

function savedTheme(): Theme | null {
  try {
    const t = localStorage.getItem(THEME_KEY);
    return t === 'light' || t === 'dark' ? t : null;
  } catch {
    return null;
  }
}

const systemDark = () => window.matchMedia('(prefers-color-scheme: dark)');

export function currentTheme(): Theme {
  return savedTheme() ?? (systemDark().matches ? 'dark' : 'light');
}

export function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0e1730' : '#edf1f7');
}

export function chooseTheme(theme: Theme): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // sem permissão: vale só até recarregar
  }
  applyTheme(theme);
}

/** Enquanto a pessoa não escolher um tema, o site acompanha o do sistema. */
export function followSystemTheme(onChange: (theme: Theme) => void): () => void {
  const query = systemDark();
  const handler = () => {
    if (!savedTheme()) onChange(query.matches ? 'dark' : 'light');
  };
  query.addEventListener('change', handler);
  return () => query.removeEventListener('change', handler);
}
