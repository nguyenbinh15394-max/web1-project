async function send(e) {
    e.preventDefault();
    const name    = document.getElementById('name').value;
    const email   = document.getElementById('your_email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    try {
        await sendContact({ name, email, subject, message });
        showToast('success', 'Message sent successfully!');
        e.target.reset();
    } catch (err) {
        showToast('danger', err.message || 'Could not send message.');
    }
}
