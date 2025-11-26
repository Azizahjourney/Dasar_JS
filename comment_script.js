const commentInput = document.getElementById('commentInput');
const submitComment = document.getElementById('submitComment');
const commentList = document.getElementById('commentList');
const errorComment = document.getElementById('errorComment');

submitComment.addEventListener('click', function() {
    const commentText = commentInput.value.trim();
    errorComment.textContent = '';
if (commentText.length < 5) {
    errorComment.textContent = 'Komentar harus terdiri dari minimal 5 karakter.';
    return;
}
const newCommentDiv = document.createElement('div');
newCommentDiv.classList.add('comment-item');
const commentParagraph = document.createElement('p');
commentParagraph.textContent = commentText;
const deleteButton = document.createElement('button');
deleteButton.textContent = 'Hapus';
deleteButton.addEventListener('click', function() {
    commentList.removeChild(newCommentDiv);
});
newCommentDiv.appendChild(commentParagraph);
newCommentDiv.appendChild(deleteButton);
commentList.appendChild(newCommentDiv);
commentInput.value = '';
});
