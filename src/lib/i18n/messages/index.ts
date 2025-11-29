import { authMessages, systemMessages } from "./auth-system";
import { buyMessages } from "./buy";
import { dashboardMessages } from "./dashboard";
import { footerMessages } from "./footer";
import { homeMessages } from "./home";
import { legalMessages } from "./legal";
import { navbarMessages } from "./navbar";
import { pl8checkMessages } from "./pl8check";
import { sellMessages } from "./sell";
import { contactMessages, vipMessages } from "./vip-contact";

export const messages = {
  home: homeMessages,
  navbar: navbarMessages,
  footer: footerMessages,
  pl8check: pl8checkMessages,
  buy: buyMessages,
  sell: sellMessages,
  auth: authMessages,
  system: systemMessages,
  vip: vipMessages,
  contact: contactMessages,
  dashboard: dashboardMessages,
  legal: legalMessages,
};

export type MessageNamespace = keyof typeof messages;
export type MessageKey<N extends MessageNamespace> = keyof (typeof messages)[N];
