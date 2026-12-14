import { notFound } from "next/navigation";

// Qualquer endereço sem rota cai aqui e usa o not-found.tsx deste grupo. Um not-found na raiz
// perderia os estilos que também são usados pelo layout do site (o Next remove a duplicata).
export default function CatchAll() {
  notFound();
}
