import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Customer Login | ModularHomes.co.uk",
  description: "Secure customer account login portal for ModularHomes.co.uk.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
