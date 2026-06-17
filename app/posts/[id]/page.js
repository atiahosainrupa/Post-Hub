export const revalidate = 60; 

export default async function Page({ params }) {
    const { id } = await params;
    const [postRes, commentsRes] = await Promise.all([
        fetch(`https://dummyjson.com/posts/${id}`, { next: { revalidate: 60 } }),
        fetch(`https://dummyjson.com/posts/${id}/comments`, { next: { revalidate: 60 } })
    ]);

    const post = await postRes.json();
    const commentsData = await commentsRes.json();

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4">
            <div className="max-w-3xl mx-auto">
                {/* Post Card */}
                <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 mb-10">
                    <div className="flex justify-between items-center mb-6">
                        <span className="bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm font-bold uppercase">
                            Post ID: #{post.id}
                        </span>
                        <span className="text-gray-500 font-medium">👁️ {post.views || 0} views</span>
                    </div>
                    
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-6">{post.title}</h1>
                    <p className="text-lg text-gray-700 leading-relaxed mb-8">{post.body}</p>
                    
                    <div className="flex flex-wrap gap-2 pt-6 border-t border-gray-100">
                        {post.tags?.map((tag) => (
                            <span key={tag} className="px-3 py-1 bg-purple-50 text-purple-600 rounded-lg text-sm font-medium">
                                #{tag}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Comments Section */}
                <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-800">Comments ({commentsData.comments.length})</h2>
                    {commentsData.comments.map((comment) => (
                        <div key={comment.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 bg-indigo-500 text-white rounded-full flex items-center justify-center font-bold">
                                    {comment.user.username[0].toUpperCase()}
                                </div>
                                <span className="font-bold text-gray-800">@{comment.user.username}</span>
                            </div>
                            <p className="text-gray-600 pl-12">{comment.body}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}