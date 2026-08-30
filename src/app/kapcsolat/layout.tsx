import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kapcsolat & Casting | TwoFrame Agency — by TwoFrame Studio',
  description:
    'Lépj kapcsolatba a TwoFrame Agencyvel. Ügyfél és casting ajánlatkérés, modellkapcsolat és ügynökségi elérhetőségek Budapesten.',
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
