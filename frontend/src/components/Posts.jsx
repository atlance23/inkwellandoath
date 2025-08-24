export default function Posts() {
    return (
        <>
            <section>
                <h2 className="text-center text-2xl font-bold my-8">Latest Posts</h2>
                <div className="posts-container">
                    <div className="post-card">
                        <h3 className="post-title">Understanding Dungeons & Dragons</h3>
                        <p className="post-excerpt">A deep dive into the mechanics and lore of D&D.</p>
                        <div className="read-more-btn">Read More</div>
                    </div>
                </div>
            </section>
        </>
    )
}