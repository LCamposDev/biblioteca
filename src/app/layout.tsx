import React from "react";
import Link from "next/link";
import "./globals.css";


export const metadata = {
  title: "Sistema de Biblioteca",
  description: "Sistema de Biblioteca WEB 3",
};


type RootLayoutProps = {
  children: React.ReactNode;
};


export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="pt-BR">
      <body>
        <header className="site-header">
          <div className="container">
            <div className="brand">
              <div className="logo">SB</div>
              <div>
                <div className="brand-title">Sistema de Biblioteca</div>
                <small className="brand-sub">Gerencie autores, livros e empréstimos</small>
              </div>
            </div>


            <nav>
              <ul>
                <li>
                  <Link href="/" legacyBehavior>
                    <a>Home</a>
                  </Link>
                </li>
                <li>
                  <Link href="/autores" legacyBehavior>
                    <a>Autores</a>
                  </Link>
                </li>
                <li>
                  <Link href="/livros" legacyBehavior>
                    <a>Livros</a>
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </header>


        <main className="wrap">
          <div className="page-container">{children}</div>
        </main>


        <footer className="site-footer">
          <div className="footer-container">
            <div>© {new Date().getFullYear()} — Sistema de Biblioteca feito por Luís Eduardo de Campos e Rodrigo Avelar Santos</div>
            <div className="footer-links">
              <Link href="/autores" legacyBehavior><a>Autores</a></Link>
              <span>•</span>
              <Link href="/livros" legacyBehavior><a>Livros</a></Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}