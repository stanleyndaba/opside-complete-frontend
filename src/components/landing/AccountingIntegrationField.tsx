import { motion } from "framer-motion";
import { FileInput, Truck } from "lucide-react";

export const accountingSources = [
  { id: "amazon", name: "Amazon SP-API", src: "/amazon-logo-transparent-circle.png", icon: null },
  { id: "edi", name: "3PL EDI", src: null, icon: "edi" },
  { id: "carrier", name: "Carrier events", src: null, icon: "carrier" },
  { id: "chatgpt", name: "ChatGPT", src: "/ai-logos/chatgpt.svg", icon: null },
  { id: "claude", name: "Claude", src: "/ai-logos/claude.svg", icon: null },
  { id: "settlements", name: "Settlement files", src: "/gd.png", icon: null },
  { id: "gmail", name: "Gmail", src: "/gmailicon.png", icon: null },
  { id: "outlook", name: "Outlook", src: "/outlookicon.webp", icon: null },
  { id: "slack", name: "Slack", src: "/slack-icon-2019.png", icon: null },
  { id: "linear", name: "Linear", src: "/linear-icon.svg", icon: null },
  { id: "onedrive", name: "OneDrive", src: "/onedriive.png", icon: null },
  { id: "googledrive", name: "Google Drive", src: "/Driveboy.png", icon: null },
  { id: "dropbox", name: "Dropbox", src: "/Dropbox_Icon.svg.png", icon: null },
  { id: "microsoft365", name: "Microsoft 365", src: "/integration-icons/microsoft365.webp", icon: null },
  { id: "box", name: "Box", src: "/integration-icons/box.svg", icon: null },
  { id: "copilot", name: "Microsoft Copilot", src: "/integration-icons/microsoft-copilot.png", icon: null },
  { id: "quickbooks", name: "QuickBooks", src: "/quickbooks.png", icon: null },
  { id: "xero", name: "Xero", src: "/xero.png", icon: null },
  { id: "sap", name: "SAP", src: "/integration-icons/sap-standalone.png", icon: null },
  { id: "netsuite", name: "Oracle", src: "/integration-icons/oracle-standalone.png", icon: null },
  { id: "excel", name: "Excel", src: "/excel-icon-margin.png", icon: null },
  { id: "sftp", name: "S3 / SFTP", src: "/integration-icons/amazon-s3-logo.svg", icon: null },
];

const integrationFieldLayout = [
  ["amazon", true], ["microsoft365", true], ["chatgpt", true], ["gmail", true], ["googledrive", true],
  ["outlook", true], ["copilot", false], ["slack", true], ["box", false], ["sap", false],
  ["linear", true], ["excel", false], ["xero", true], ["onedrive", false], ["quickbooks", true],
  ["dropbox", false], ["claude", true], ["netsuite", false], ["settlements", false], ["sftp", true],
  ["edi", false], ["carrier", true],
] as const;

const integrationRevealTransition = {
  duration: 0.55,
  ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
};

type AccountingIntegrationFieldProps = {
  carouselOnAllScreens?: boolean;
  softTileBorders?: boolean;
  fadeEntranceOnly?: boolean;
};

export function AccountingIntegrationField({
  carouselOnAllScreens = false,
  softTileBorders = false,
  fadeEntranceOnly = false,
}: AccountingIntegrationFieldProps = {}) {
  const sources = new Map(accountingSources.map((source) => [source.id, source]));
  const mobileRows = [integrationFieldLayout.slice(0, 8), integrationFieldLayout.slice(8, 15), integrationFieldLayout.slice(15)];

  const renderTile = (id: (typeof integrationFieldLayout)[number][0], index: number, keyPrefix: string, hidden = false) => {
    const source = sources.get(id);
    if (!source) return null;
    return (
      <motion.div
        key={`${keyPrefix}-${source.id}-${index}`}
        initial={fadeEntranceOnly ? false : { opacity: 0, scale: 0.86 }}
        whileInView={fadeEntranceOnly ? undefined : { opacity: 1, scale: 1 }}
        viewport={fadeEntranceOnly ? undefined : { once: true }}
        transition={fadeEntranceOnly ? undefined : { ...integrationRevealTransition, delay: 0.12 + index * 0.035 }}
        className={`flex h-[64px] w-[64px] shrink-0 items-center justify-center rounded-[12px] ${softTileBorders ? "border border-[#D8D6D1]" : ""} bg-[#ECEAE6] shadow-[0_10px_24px_rgba(44,55,63,0.06)] sm:h-[72px] sm:w-[72px]`}
        title={hidden ? undefined : source.name}
        aria-label={hidden ? undefined : source.name}
        aria-hidden={hidden || undefined}
      >
        {source.src ? (
          <img src={source.src} alt={hidden ? "" : source.name} className={`h-9 w-9 object-contain sm:h-10 sm:w-10 ${source.id === "linear" ? "rounded-[5px]" : ""}`} />
        ) : source.icon === "edi" ? (
          <FileInput className="h-8 w-8 text-[#0F9F9A] sm:h-9 sm:w-9" aria-hidden="true" />
        ) : (
          <Truck className="h-8 w-8 text-[#D97706] sm:h-9 sm:w-9" aria-hidden="true" />
        )}
      </motion.div>
    );
  };

  return (
    <motion.div
      initial={fadeEntranceOnly ? false : { opacity: 0, y: 18 }}
      whileInView={fadeEntranceOnly ? undefined : { opacity: 1, y: 0 }}
      viewport={fadeEntranceOnly ? undefined : { once: true, amount: 0.18 }}
      transition={fadeEntranceOnly ? undefined : { ...integrationRevealTransition, delay: 0.12 }}
      className="order-1 min-w-0 lg:order-2"
    >
      <div className={`space-y-3 overflow-hidden py-2 ${carouselOnAllScreens ? "" : "lg:hidden"}`} aria-label="Connected systems">
        {mobileRows.map((row, rowIndex) => (
          <div key={`mobile-integration-row-${rowIndex}`} className="integration-mobile-marquee" role="list">
            <div className={`integration-mobile-marquee-track ${rowIndex === 1 ? "integration-mobile-marquee-track-left" : "integration-mobile-marquee-track-right"}`}>
              {[...row, ...row].map(([id], index) => renderTile(id, index, `mobile-${rowIndex}`, index >= row.length))}
            </div>
          </div>
        ))}
      </div>
      {!carouselOnAllScreens ? (
        <div className="hidden grid-cols-5 place-items-center gap-5 py-4 lg:grid">
          {integrationFieldLayout.map(([id], index) => renderTile(id, index, "desktop"))}
        </div>
      ) : null}
    </motion.div>
  );
}
