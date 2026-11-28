import "../../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "./global.scss";
import "../style/css/feather.css";
import "../style/css/line-awesome.min.css";
import "../style/icons/tabler-icons/webfont/tabler-icons.css";
import "../style/icons/fontawesome/css/fontawesome.min.css";
import "../style/icons/fontawesome/css/all.min.css";
import "../style/fonts/feather/css/iconfont.css";
import BootstrapJs from "../components/bootstrap-js/bootstrapjs";

export const metadata = {
  title: "E Commerce Order Assistant",
  description:
    "E Commerce Order Assistant is a POS and ERP system for managing orders, inventory, invoicing and sales.",
  keywords:
    "e commerce, order management, inventory management, POS system, ERP, invoicing, cosmetics, ladies clothing",
  icons: {
    icon: "favicon.png",
    shortcut: "favicon.png",
    apple: "favicon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <>
          <>{children}</>
          <BootstrapJs />
        </>
      </body>
    </html>
  );
}
