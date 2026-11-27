
import "./globals.css";

export const metadata = {
  title: "Bazaar Tailor",
  description: "Bazaar Tailor Order Book",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        <header
          style={{
            backgroundColor: "green",
            color: "white",
            padding: "20px",
            textAlign: "center",
            fontSize: "26px",
            fontWeight: "bold",
          }}
        >
          Bazaar Tailor
        </header>

        <main>{children}</main>

        <footer
          style={{
            backgroundColor: "green",
            color: "white",
            padding: "15px",
            textAlign: "center",
          }}
        >
          247231
        </footer>
      </body>
    </html>
  );
}
