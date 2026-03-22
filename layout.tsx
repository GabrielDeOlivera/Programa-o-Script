import Link from 'next/link';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-br">
      <body style={{ margin: 0, padding: 0, boxSizing: 'border-box' }}>
        {/* MENU DE NAVEGAÇÃO FIXO */}
        <nav style={{ 
          padding: '15px 30px', 
          borderBottom: '1px solid #ddd', 
          display: 'flex', 
          gap: '25px',
          backgroundColor: '#f8f9fa'
        }}>
          <Link href="/" style={{ color: 'purple', fontWeight: 'bold', textDecoration: 'none' }}>
           HOME
          </Link>
          <Link href="/pastelaria" style={{ color: 'purple', fontWeight: 'bold', textDecoration: 'none' }}>
            PRODUTOS
          </Link>
        </nav>

        {/* CONTEÚDO DAS PÁGINAS (HOME OU PRODUTOS) */}
        {children}
      </body>
    </html>
  );
}