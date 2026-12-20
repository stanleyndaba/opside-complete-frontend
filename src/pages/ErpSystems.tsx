import { AccountingIntegrationField } from "./Index";

export default function ErpSystems() {
  return (
    <main className="flex min-h-screen items-center overflow-hidden bg-[#F3F2EF]">
      <section aria-label="Connected systems carousel" className="w-full">
        <AccountingIntegrationField carouselOnAllScreens />
      </section>
    </main>
  );
}
