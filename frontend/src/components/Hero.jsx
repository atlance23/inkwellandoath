export default function Hero() {
    return (
        <>
            <section className="width-screen h-screen flex flex-col items-center justify-center text-center p-8" style={{ backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8)), url('./green-d20.avif')", color: 'white' }}>
                <div className="hero-content">
                    <h1 className="text-xs uppercase tracking-widest hero-seo-heading">Welcome to Inkwell & Oath</h1>
                    <h5 className="hero-main-heading">Learn More About Roleplay Games</h5>
                    <p className="hero-description">Explore the latest articles and insights</p>
                    <div className="read-more-btn">Read More</div>
                </div>
            </section>
        </>
    );
}