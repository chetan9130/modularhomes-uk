import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Order Invoice & Receipt | ModularHomes.co.uk",
  description: "Official printable invoice and receipt for order on ModularHomes.co.uk.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function InvoiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
