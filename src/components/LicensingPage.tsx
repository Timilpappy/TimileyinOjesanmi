import { Image as ImageIcon, Layers, Type } from 'lucide-react';

const ITEMS = [
  {
    title: 'Icons',
    detail: 'Lucide Icons',
    description: 'Minimalist UI icons rendered cleanly across navigation and interactive affordances.',
    icon: Layers,
  },
  {
    title: 'Typography',
    detail: 'Google Fonts — Plus Jakarta Sans, DM Sans, JetBrains Mono',
    description: 'Geometric display and readable body typefaces paired with tabular monospace numerals.',
    icon: Type,
  },
  {
    title: 'Visual Assets',
    detail: 'Interactive Coded UI Showcases & Personal Portrait',
    description: 'Project interface previews are built directly in code alongside Ojesanmi Timileyin’s personal portrait.',
    icon: ImageIcon,
  },
];

export function LicensingPage() {
  return (
    <div className="flex flex-col gap-12">
      <header className="pt-2">
        <h1 className="font-display text-3xl sm:text-[42px] font-medium tracking-tight text-[#edf1f7]">
          Licensing
        </h1>
      </header>

      <div className="flex flex-col gap-10">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <section key={item.title} className="flex flex-col gap-3">
              <h2 className="font-display text-xl font-medium text-[#edf1f7]">
                {item.title}
              </h2>
              <div className="flex items-start gap-3 text-sm text-[#9aa4b8]">
                <Icon className="w-4 h-4 text-[#68738a] mt-0.5 shrink-0" />
                <div className="flex flex-col gap-1">
                  <span className="text-[#edf1f7]">{item.detail}</span>
                  <span className="text-xs text-[#68738a]">{item.description}</span>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
