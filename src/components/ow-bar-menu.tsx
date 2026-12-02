import { CoffeePourMenu, type CoffeeItem } from "@/components/ui/coffee-pour-menu";
import { cn } from "@/lib/utils";

/**
 * Balcão da Ōw: o CoffeePourMenu com as bebidas da casa e a identidade da marca.
 * O componente em components/ui fica intacto; o visual é ajustado só por className.
 */
export const OW_DRINKS: CoffeeItem[] = [
  {
    id: "espresso",
    name: "Espresso",
    subtitle: "curto · intenso",
    description: "um shot curto e intenso, com crema dourada",
    vessel: "demitasse",
    layers: [{ type: "espresso", amount: 0.72 }],
    crema: true,
  },
  {
    id: "americano",
    name: "Americano",
    subtitle: "longo · suave",
    description: "espresso sobre água quente",
    vessel: "glass-mug",
    layers: [
      { type: "water", amount: 0.54 },
      { type: "espresso", amount: 0.24 },
    ],
    crema: true,
    blend: 0.9,
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    subtitle: "aveludado · com espuma",
    description: "espresso com leite vaporizado e espuma",
    vessel: "cup",
    layers: [
      { type: "espresso", amount: 0.3 },
      { type: "milk", amount: 0.44 },
    ],
    foam: 0.14,
    art: "heart",
  },
  {
    id: "latte",
    name: "Latte",
    subtitle: "macio · bem leitoso",
    description: "espresso com bastante leite vaporizado e microespuma",
    vessel: "tall-glass",
    layers: [
      { type: "espresso", amount: 0.25 },
      { type: "milk", amount: 0.51 },
    ],
    foam: 0.11,
    blend: 0.15,
  },
];

const OW_SKIN = cn(
  // base: bege da casa, tinta preta
  "rounded-[22px] bg-[#F7EFE6] text-[#151515]",
  // nomes em Inter pesada, bem fechada
  "[&_.flex-col>span:first-child]:font-extrabold [&_.flex-col>span:first-child]:tracking-[-0.045em]",
  // seleção: o amarelo dos canos, sem sombra de vidro
  "[&_[role=radio]>.absolute]:rounded-xl [&_[role=radio]>.absolute]:bg-[#F3C11F] [&_[role=radio]>.absolute]:shadow-none",
  "[&_[aria-checked=true]_.flex-col>span+span]:text-[#151515]",
  "[&_[role=radio]]:focus-visible:ring-[#1C75DF]",
  // palco
  "[&>div:last-child]:rounded-[16px]",
);

export function OwBarMenu({ className }: { className?: string }) {
  return <CoffeePourMenu items={OW_DRINKS} defaultValue="cappuccino" className={cn(OW_SKIN, className)} />;
}
