export default async function Page({ params }) {
    // 1. Dynamic parameters-ke await korun
    const resolvedParams = await params;
    const id = resolvedParams.id;

    try {
        // 2. Data fetch kora
        const [postRes, commentsRes] = await Promise.all([
            fetch(`https://dummyjson.com/posts/${id}`),
            fetch(`https://dummyjson.com/posts/${id}/comments`)
        ]);

        if (!postRes.ok) {
            return <div style={styles.error}>Post not found!</div>;
        }

        const post = await postRes.json();
        const commentsData = await commentsRes.json();
        const comments = commentsData.comments;

        return (
            <div style={styles.container}>
                {/* Post Card */}
                <div style={styles.postCard}>
                    <div style={styles.metaRow}>
                        <span style={styles.postIdChip}>Post ID: #{post.id}</span>
                        <span style={styles.views}>👁️ {post.views || 0} views</span>
                    </div>
                    <h1 style={styles.title}>{post.title}</h1>
                    <p style={styles.body}>{post.body}</p>
                    
                    {/* Tags */}
                    <div style={styles.tagContainer}>
                        {post.tags?.map((tag, idx) => (
                            <span key={idx} style={styles.tag}>#{tag}</span>
                        ))}
                    </div>
                </div>

                {/* Comments Section */}
                <div style={styles.commentSection}>
                    {/* Ekhane color pure white kora hoyeche jeno dark background-e bhalo dekhay */}
                    <h2 style={styles.commentHeading}>Comments ({comments.length})</h2>
                    
                    {comments.length === 0 ? (
                        <p style={styles.noComment}>No comments yet on this post.</p>
                    ) : (
                        comments.map((comment) => (
                            <div key={comment.id} style={styles.commentCard}>
                                <div style={styles.commentHeader}>
                                    <div style={styles.avatar}>
                                        {comment.user.username[0].toUpperCase()}
                                    </div>
                                    <span style={styles.username}>@{comment.user.username}</span>
                                </div>
                                <p style={styles.commentBody}>{comment.body}</p>
                            </div>
                        ))
                    )}
                </div>
            </div>
        );

    } catch (error) {
        return <div style={styles.error}>Something went wrong while fetching data.</div>;
    }
}

// Fixed & Improved UI Styles
const styles = {
    container: {
        maxWidth: '750px',
        margin: '40px auto',
        padding: '0 20px',
        fontFamily: 'system-ui, -apple-system, sans-serif',
    },
    postCard: {
        backgroundColor: '#ffffff',
        padding: '35px',
        borderRadius: '16px',
        boxShadow: '0 10px 25px rgba(0,0,0,0.3)', // dark theme-e bhalo futbe
        marginBottom: '45px',
    },
    metaRow: {
        display: 'flex',
        justifyContent: 'between',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '20px',
    },
    postIdChip: {
        backgroundColor: '#f0fdf4',
        color: '#16a34a',
        padding: '6px 14px',
        borderRadius: '30px',
        fontSize: '13px',
        fontWeight: '600',
        textTransform: 'uppercase',
    },
    views: {
        fontSize: '14px',
        color: '#64748b',
        fontWeight: '500',
    },
    title: {
        fontSize: '34px',
        fontWeight: '800',
        lineHeight: '1.3',
        marginBottom: '18px',
        color: '#0f172a',
    },
    body: {
        fontSize: '17px',
        lineHeight: '1.7',
        color: '#334155',
    },
    tagContainer: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '8px',
        marginTop: '25px',
    },
    tag: {
        backgroundColor: '#f1f5f9',
        color: '#475569',
        padding: '6px 14px',
        borderRadius: '8px',
        fontSize: '13px',
        fontWeight: '500',
    },
    commentSection: {
        marginTop: '30px',
    },
    commentHeading: {
        fontSize: '24px',
        fontWeight: '700',
        marginBottom: '25px',
        color: '#ffffff', // FIX: Dark background-e jeno poriskar lekha jay
        borderBottom: '2px solid #334155', 
        paddingBottom: '12px',
    },
    commentCard: {
        backgroundColor: '#ffffff', // Pure white card shadow shoho
        padding: '20px',
        borderRadius: '12px',
        marginBottom: '16px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    },
    commentHeader: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        marginBottom: '12px',
    },
    avatar: {
        width: '36px',
        height: '36px',
        backgroundColor: '#7c3aed', // Ektu premium purple color
        color: '#ffffff',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: '700',
        fontSize: '15px',
    },
    username: {
        fontWeight: '600',
        color: '#1e293b',
        fontSize: '15px',
    },
    commentBody: {
        fontSize: '15px',
        color: '#475569',
        margin: '0',
        paddingLeft: '48px', // Avatar er sathe align rakhar jonno
        lineHeight: '1.6',
    },
    noComment: {
        color: '#94a3b8',
        fontStyle: 'italic',
        fontSize: '16px',
    },
    error: {
        textAlign: 'center',
        marginTop: '100px',
        fontSize: '20px',
        color: '#ef4444',
    }
};