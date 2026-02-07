export default function Layout({ children }) {
  return (
    <html>
      <head>
        <title>Mission Control - OpenClaw</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <style>{`
          * { box-sizing: border-box; }
          body { margin: 0; background: #0a0a0a; color: #fff; min-height: 100vh; }
        `}</style>
      </head>
      <body>{children}</body>
    </html>
  );
}
