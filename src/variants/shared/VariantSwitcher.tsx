import { useState } from 'react';
import { VARIANTS, VariantId } from './variantsMeta';

/** Selector flotante para saltar entre mockups durante la demo. Ocultable; vive abajo a la izquierda. */
export function VariantSwitcher({ current }: { current: VariantId }) {
  const [open, setOpen] = useState<boolean>(() => {
    try {
      const saved = window.sessionStorage.getItem('vx-switcher');
      if (saved) return saved !== 'closed';
      // en pantallas chicas arranca plegado para no tapar el botón "Conocé más"
      return window.innerWidth > 720;
    } catch {
      return true;
    }
  });

  const set = (next: boolean) => {
    setOpen(next);
    try {
      window.sessionStorage.setItem('vx-switcher', next ? 'open' : 'closed');
    } catch {
      /* sessionStorage no disponible */
    }
  };

  if (!open) {
    return (
      <button type="button" className="vx-switcher-toggle" onClick={() => set(true)} aria-label="Mostrar selector de mockups">
        {current}
      </button>
    );
  }

  return (
    <nav className="vx-switcher" aria-label="Elegir mockup">
      <ul>
        {VARIANTS.map((v) => (
          <li key={v.id}>
            <a href={v.href} aria-current={v.id === current ? 'page' : undefined}>
              <span className="vx-switcher-id">{v.short}</span>
              <span className="vx-switcher-name">{v.id === 'v0' ? 'v0 · Diseño actual' : v.name}</span>
            </a>
          </li>
        ))}
      </ul>
      <button type="button" className="vx-switcher-hide" onClick={() => set(false)} aria-label="Ocultar selector de mockups">
        Ocultar
      </button>
    </nav>
  );
}
