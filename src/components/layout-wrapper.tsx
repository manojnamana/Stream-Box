'use client';

import { usePathname } from "next/navigation";
import { Header } from "./header";
import { ReactNode } from "react";

interface LayoutWrapperProps {
  children: ReactNode;
}

export function LayoutWrapper({ children }: LayoutWrapperProps) {
  const pathname = usePathname();
  
  const shouldHideHeader = pathname !== '/movie/[id]' && pathname !== '/';

  return (
    <div className="flex min-h-screen flex-col">
      {!shouldHideHeader && <Header />}
      <main className={`mx-auto w-full max-w-6xl flex-1 px-4 pb-20 ${!shouldHideHeader ? 'pt-28' : 'pt-0'} md:px-8`}>
        {children}
      </main>
    </div>
  );
}

