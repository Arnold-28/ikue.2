import React from 'react';
import Link from 'next/link';

export default function Achievements() {
    return (
        <>
            <div className="page-hero">
                <div className="container">
                    <h1>Achievements</h1>
                    <div className="breadcrumb">
                        <Link href="/">Home</Link><span>/</span><span>Achievements</span>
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
                            <Link href="/contact" className="btn btn-primary">Contact Us for More Information</Link>
                        </div>
                        <div><div className="img-placeholder img-4-3" style={{ minHeight: '280px' }}><div className="emoji">🏫</div><span>IKUE International</span></div></div>
                    </div>
                </div>
            </section>
            <div className="cta-banner">
                <div className="container">
                    <h2>Ready to Join IKUE?</h2>
                    <p>Admissions open for 2026–27 academic year.</p>
                    <div className="btn-group">
                        <Link href="/admissions" className="btn btn-leaf">Apply Now</Link>
                        <Link href="/contact" className="btn btn-outline-white">Contact Us</Link>
                    </div>
                </div>
            </div>
        </>
    );
}
