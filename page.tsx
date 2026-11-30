'use client';

export default function CameraPage() {
  return (
    <main style={{ fontFamily: 'sans-serif', padding: '2rem', textAlign: 'center' }}>
      <h1>ðŸ“· Live Camera Stream</h1>
      <p>This stream is powered by your Raspberry Pi and FastAPI backend.</p>

      <div style={{ marginTop: '2rem' }}>
        <img
          src="https://akkas.site/image"  // âœ… Use your domain or local IP during testing
          alt="Live Camera Feed"
          style={{
            width: '100%',
            maxWidth: '640px',
            borderRadius: '10px',
            boxShadow: '0 0 10px rgba(0,0,0,0.2)',
          }}
        />
      </div>
    </main>
  );
}
