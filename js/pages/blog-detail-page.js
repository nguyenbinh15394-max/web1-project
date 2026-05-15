document.addEventListener('DOMContentLoaded', async () => {
    const id = new URLSearchParams(location.search).get('id');
    if (!id) { window.location.href = 'blogs.html'; return; }
    try {
        const blog = await getBlogById(id);
        document.title = blog.title + ' - Web1 Project';
        const heroSrc = blog.imagepath || blog.thumbpath;
        document.getElementById('blog-detail').innerHTML = `
            <span class="inline-block bg-cyan-100 text-cyan-700 text-xs font-semibold px-3 py-1 rounded-full mb-3">${blog.categories?.name || ''}</span>
            <h1 class="font-heading text-5xl mb-3 leading-tight">${blog.title}</h1>
            ${heroSrc ? `<img src="${heroSrc}" alt="${blog.title}" class="w-full rounded-lg mb-6 max-h-96 object-cover" onerror="this.style.display='none'">` : ''}
            <div class="prose max-w-none text-neutral-700 leading-relaxed">${blog.description || blog.summary || ''}</div>
        `;
    } catch {
        document.getElementById('blog-detail').innerHTML = '<p class="text-red-400">Blog not found.</p>';
        return;
    }
    try {
        const comments = await getComments(id);
        document.getElementById('comments-list').innerHTML = comments.length
            ? comments.map(c => `<div class="border-b border-gray-100 py-4"><p class="font-semibold text-sm text-heading">${c.users?.name || 'Anonymous'}</p><p class="text-sm text-body mt-1">${c.content}</p></div>`).join('')
            : '<p class="text-body text-sm">No comments yet. Be the first!</p>';
    } catch { document.getElementById('comments-list').innerHTML = ''; }

    const user = await getCurrentUser();
    if (user) {
        document.getElementById('comment-form').innerHTML = `
            <h3 class="font-heading text-2xl mt-6 mb-3">Leave a comment</h3>
            <textarea id="comment-text" rows="4" class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base block w-full p-3 shadow-xs mb-3" placeholder="Write your comment..."></textarea>
            <button onclick="submitComment('${id}','${user.id}')" class="text-white bg-cyan-600 box-border border border-transparent hover:bg-cyan-700 shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">Submit comment</button>`;
    } else {
        document.getElementById('comment-form').innerHTML = `<p class="text-body text-sm mt-4"><a href="login.html" class="text-cyan-600 hover:underline">Login</a> to leave a comment.</p>`;
    }
});

async function submitComment(infoId, authorId) {
    const content = document.getElementById('comment-text').value.trim();
    if (!content) return;
    try {
        await addComment(infoId, content, authorId);
        showToast('success', 'Comment added!');
        document.getElementById('comment-text').value = '';
        const comments = await getComments(infoId);
        document.getElementById('comments-list').innerHTML = comments.map(c => `<div class="border-b border-gray-100 py-4"><p class="font-semibold text-sm text-heading">${c.users?.name || 'Anonymous'}</p><p class="text-sm text-body mt-1">${c.content}</p></div>`).join('');
    } catch { showToast('danger', 'Could not submit comment.'); }
}
