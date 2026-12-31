'use client';

import { useEffect } from 'react';

/**
 * Lleva la pantalla al principio cada vez que cambia `senal` (por ejemplo, el resultado de enviar un formulario).
 * Sirve para que quien envió algo desde más abajo vea el aviso o la confirmación, que aparece arriba.
 * No dibuja nada. Respeta "reducir movimiento": en ese caso sube de golpe.
 */
export function SubirAlTope({ senal }: { senal?: unknown }) {
  useEffect(() => {
    // `auto` obedece al `scroll-behavior` de la página: suave, salvo que se haya pedido menos movimiento.
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [senal]);
  return null;
}
