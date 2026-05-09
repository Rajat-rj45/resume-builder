import "styles/global.css";
import MainNavbar from "components/layout/MainNavbar";
import Providers from "./providers";

export const metadata = {
  title: "Resume Builder SaaS",
  description: "Professional resume builder SaaS scaffold"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <div className="landing-shell site-navbar-shell">
            <MainNavbar />
          </div>
          {children}
        </Providers>
      </body>
    </html>
  );
}
