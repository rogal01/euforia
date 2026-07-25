import NavV1 from "@/components/v1/NavV1";
import FooterV1 from "@/components/v1/FooterV1";

export default function V1Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-cream text-charcoal">
      <NavV1 />
      <main id="main" className="flex-1">
        {children}
      </main>
      <FooterV1 />
    </div>
  );
}
