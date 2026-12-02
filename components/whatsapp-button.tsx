"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BookOpen, GraduationCap, MessageCircle, X } from "lucide-react";
import { whatsappUrlWithMessage } from "@/lib/utils";
import { cn } from "@/lib/utils";

const SIMULACRO_PATH = "/simulacro-examen-manejo-monterrey";

interface WhatsAppButtonProps {
  floating?: boolean;
  message?: string;
  className?: string;
  label?: string;
}

interface FloatingOption {
  id: string;
  title: string;
  hint: string;
  icon: typeof MessageCircle;
  // Si tiene `message` abre WhatsApp; si tiene `href` navega dentro del sitio.
  message?: string;
  href?: string;
}

const FLOATING_OPTIONS: FloatingOption[] = [
  {
    id: "contratar",
    title: "Quiero contratar un paquete",
    hint: "Te ayudamos a elegir el mejor para ti",
    icon: MessageCircle,
    message: "Hola, quiero contratar un paquete de manejo. ¿Me ayudan a elegir el mejor para mí? 🚗",
  },
  {
    id: "duda",
    title: "Tengo una duda antes de contratar",
    hint: "Precios, horarios, qué incluye",
    icon: MessageCircle,
    message: "Hola, tengo una duda antes de contratar: ",
  },
  {
    id: "simulacro",
    title: "Quiero practicar el examen teórico",
    hint: "Gratis, con tu resultado al instante",
    icon: BookOpen,
    href: SIMULACRO_PATH,
  },
  {
    id: "alumno",
    title: "Ya soy alumno",
    hint: "Para cambios de clase o dudas de tu curso",
    icon: GraduationCap,
    message: "Hola, ya soy alumno de Yo Te Enseño y necesito ayuda con mi clase. Mi nombre es: ",
  },
];

function FloatingWhatsApp({ className }: { className?: string }) {
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();
  const rootRef = React.useRef<HTMLDivElement>(null);

  // En la página del simulacro no tiene caso ofrecer "practicar el examen".
  const options = FLOATING_OPTIONS.filter(
    (o) => !(o.href && o.href === pathname)
  );

  React.useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className={cn("fixed bottom-6 right-6 z-50 md:bottom-8 md:right-8", className)}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            id="whatsapp-menu"
            role="dialog"
            aria-label="¿En qué te ayudamos?"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-[4.5rem] right-0 w-[min(20rem,calc(100vw-3rem))] origin-bottom-right overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-[0_24px_60px_-18px_rgba(0,0,0,0.35)]"
          >
            <div className="bg-navy-900 px-5 py-4">
              <p className="font-display text-base font-bold text-white">
                ¿En qué te ayudamos?
              </p>
              <p className="mt-0.5 text-xs text-white/60">
                Elige una opción y te atendemos más rápido.
              </p>
            </div>
            <ul className="flex flex-col p-2">
              {options.map((option) => {
                const content = (
                  <>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-lime-500/15 text-navy-900">
                      <option.icon className="h-4.5 w-4.5" strokeWidth={2} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-navy-900">
                        {option.title}
                      </span>
                      <span className="block text-xs text-ink-500">{option.hint}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-ink-300" />
                  </>
                );
                const itemClass =
                  "flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors hover:bg-ink-100/60";
                return (
                  <li key={option.id}>
                    {option.href ? (
                      <Link
                        href={option.href}
                        onClick={() => setOpen(false)}
                        className={itemClass}
                      >
                        {content}
                      </Link>
                    ) : (
                      <a
                        href={whatsappUrlWithMessage(option.message ?? "")}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setOpen(false)}
                        className={itemClass}
                      >
                        {content}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        aria-label={open ? "Cerrar opciones de contacto" : "Escríbenos por WhatsApp"}
        aria-expanded={open}
        aria-controls="whatsapp-menu"
        onClick={() => setOpen((v) => !v)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.45)]"
      >
        {!open && (
          <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-40" />
        )}
        {open ? (
          <X className="relative h-7 w-7" strokeWidth={2.2} />
        ) : (
          <MessageCircle className="relative h-7 w-7" strokeWidth={2.2} />
        )}
      </motion.button>
    </div>
  );
}

export function WhatsAppButton({
  floating = false,
  message = "Hola, quiero información sobre las clases de manejo de YO TE ENSEÑO 🚗",
  className,
  label,
}: WhatsAppButtonProps) {
  if (floating) {
    return <FloatingWhatsApp className={className} />;
  }

  return (
    <a
      href={whatsappUrlWithMessage(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-semibold text-white shadow-soft transition-all hover:bg-[#1FBE5A] active:scale-[0.98]",
        className
      )}
    >
      <MessageCircle className="h-4 w-4" />
      {label ?? "Escríbenos por WhatsApp"}
    </a>
  );
}
