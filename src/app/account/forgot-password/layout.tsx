import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Forgot Password | ModularHomes.co.uk",
  description: "Reset your ModularHomes.co.uk customer portal password securely.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function ForgotPasswordLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
