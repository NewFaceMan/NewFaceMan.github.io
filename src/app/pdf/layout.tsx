import type { Metadata } from "next";
import { Suspense } from "react";
import PrintTrigger from "@/components/PrintTrigger";
import { profile } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.title} 포트폴리오`,
  description: profile.description,
};

export default function PdfLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="pdf-body bg-white text-black">
      <Suspense>
        <PrintTrigger />
      </Suspense>
      {children}
    </div>
  );
}
