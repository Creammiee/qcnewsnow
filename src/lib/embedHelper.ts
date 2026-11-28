export function formatMediaEmbed(rawInput: string): string {
  const trimmed = rawInput.trim();
  if (!trimmed) return '';

  if (trimmed.includes('<iframe')) {
    // If it's already an iframe, ensure it's centered and responsive
    return trimmed;
  }

  // Handle Facebook Video / Reel URL
  if (trimmed.includes('facebook.com') || trimmed.includes('fb.watch')) {
    const encoded = encodeURIComponent(trimmed);
    return `<iframe src="https://www.facebook.com/plugins/video.php?height=476&href=${encoded}&show_text=false" width="100%" height="480" style="border:none;overflow:hidden;max-width:340px;margin:auto;display:block;" scrolling="no" frameborder="0" allowfullscreen="true" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe>`;
  }

  // Handle YouTube Video / Shorts URL
  if (trimmed.includes('youtube.com') || trimmed.includes('youtu.be')) {
    let videoId = '';
    if (trimmed.includes('youtu.be/')) {
      videoId = trimmed.split('youtu.be/')[1]?.split('?')[0];
    } else if (trimmed.includes('watch?v=')) {
      videoId = trimmed.split('watch?v=')[1]?.split('&')[0];
    } else if (trimmed.includes('shorts/')) {
      videoId = trimmed.split('shorts/')[1]?.split('?')[0];
    }
    if (videoId) {
      return `<iframe src="https://www.youtube-nocookie.com/embed/${videoId}" width="100%" height="360" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen class="w-full rounded-xl"></iframe>`;
    }
  }

  return trimmed;
}
