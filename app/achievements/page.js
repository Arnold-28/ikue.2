
export default function Achievements() {
    return (
        <>
            <div className="page-hero">
                <div className="container">
                    <h1>Achievements</h1>
                    <div className="breadcrumb">
                        <a href="/">Home</a><span>/</span><span>Achievements</span>
                    </div>
                </div>
            </div>
            <section className="section">
                <div className="container">
                    <div className="info-box" style={{ marginBottom: '32px' }}><strong>Page under construction.</strong> This page is being built. Full content coming soon.</div>
                    <div className="grid-2">
                        <div>
                            <div className="section-label">IKUE International</div>
                            <h2 className="section-title">Achievements</h2>
                            <p style={{ color: 'var(--text-mid)', lineHeight: 1.8, marginBottom: '24px' }}>IKUE International School & PU College, Sindhanur — providing excellence in education since 2009. This section covers detailed information about our programs and initiatives.</p>
                            <a href="/contact" className="btn btn-primary">Contact Us for More Information</a>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', height: '100%' }}>
                            <img src="/pamplets/pamplet1.webp" alt="IKUE Achievement" style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
                            <img src="/pamplets/pamplet2.webp" alt="IKUE Achievement" style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
                            <img src="/pamplets/pamplet3.webp" alt="IKUE Achievement" style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
                            <img src="/pamplets/admission_banner.webp" alt="IKUE Achievement" style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
                        </div>
                    </div>
                </div>
            </section>
            <div className="cta-banner">
                <div className="container">
                    <h2>Ready to Join IKUE?</h2>
                    <p>Admissions open for 2026–27 academic year.</p>
                    <div className="btn-group">
                        <a href="/admissions" className="btn btn-leaf">Apply Now</a>
                        <a href="/contact" className="btn btn-outline-white">Contact Us</a>
                    </div>
                </div>
            </div>
        </>
    );
}
