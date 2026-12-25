import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reset Password | ModularHomes.co.uk",
  description: "Set a new password for your ModularHomes.co.uk customer account.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function ResetPasswordLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
