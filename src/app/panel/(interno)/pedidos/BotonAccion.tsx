'use client';

import { useRef } from 'react';
import { useFormStatus } from 'react-dom';

type Props = {
  accion: (formData: FormData) => Promise<void>;
  campo: 'enrollmentId' | 'studentId';
  valor: string;
  etiqueta: string;
  /** Pregunta del cuadro de confirmación: confirmar un pago no se puede deshacer desde acá. */
  confirmacion: string;
};

const BOTON_PRIMARIO =
  'rounded-full bg-primary px-5 py-2 text-sm font-semibold text-on-primary shadow transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60';

function BotonesDelCuadro({ cerrar }: { cerrar: () => void }) {
  const { pending } = useFormStatus();
  return (
    <div className="mt-6 flex justify-end gap-3">
      <button
        type="button"
        onClick={cerrar}
        disabled={pending}
        className="rounded-full border-2 border-foreground/20 px-5 py-2 text-sm font-semibold hover:bg-foreground/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60"
      >
        Cancelar
      </button>
      <button type="submit" disabled={pending} className={BOTON_PRIMARIO}>
        {pending ? 'Procesando…' : 'Confirmar'}
      </button>
    </div>
  );
}

/**
 * Botón de una acción del personal sobre un pedido. Antes de actuar abre un cuadro de confirmación propio
 * (el elemento `<dialog>` del navegador: se cierra con Escape, mantiene el foco adentro y se lee bien con lector
 * de pantalla), en lugar del aviso del navegador.
 */
export function BotonAccion({ accion, campo, valor, etiqueta, confirmacion }: Props) {
  const cuadro = useRef<HTMLDialogElement>(null);
  const cerrar = () => cuadro.current?.close();

  return (
    <form action={accion}>
      <input type="hidden" name={campo} value={valor} />
      <button type="button" onClick={() => cuadro.current?.showModal()} className={BOTON_PRIMARIO}>
        {etiqueta}
      </button>

      <dialog
        ref={cuadro}
        aria-labelledby={`titulo-${valor}`}
        // Un clic en el fondo oscuro (que cuenta como clic sobre el propio cuadro) lo cierra.
        onClick={(e) => {
          if (e.target === e.currentTarget) cerrar();
        }}
        className="m-auto w-[min(92vw,24rem)] rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-xl backdrop:bg-black/40 open:animate-fade-up"
      >
        <h2 id={`titulo-${valor}`} className="font-heading text-lg font-bold">
          {etiqueta}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{confirmacion}</p>
        <BotonesDelCuadro cerrar={cerrar} />
      </dialog>
    </form>
  );
}
