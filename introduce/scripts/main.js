function initLucideIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function initInstagramLike() {
  const likeBtn = document.getElementById("insta-like-btn");
  const photoBtn = document.getElementById("insta-photo-btn");
  const likeCount = document.getElementById("insta-like-count");
  const bigHeart = document.getElementById("big-heart");

  if (!likeBtn || !likeCount || !bigHeart) {
    return;
  }

  let liked = false;

  function showHeart() {
    bigHeart.classList.remove("show");
    void bigHeart.offsetWidth;
    bigHeart.classList.add("show");
  }

  function setLiked(nextLiked) {
    liked = nextLiked;
    likeBtn.classList.toggle("liked", liked);
    likeBtn.setAttribute("aria-pressed", String(liked));
    likeCount.textContent = liked ? "좋아요 121개" : "좋아요 120개";

    if (liked) {
      showHeart();
    }
  }

  likeBtn.addEventListener("click", () => {
    setLiked(!liked);
  });

  photoBtn?.addEventListener("dblclick", () => {
    setLiked(true);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initLucideIcons();
  initInstagramLike();
});
