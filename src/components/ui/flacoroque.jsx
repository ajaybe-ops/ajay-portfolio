export function AsciiArt({ className }) {
  return (
    <video
      className={className}
      src={"https://assets.21st.dev/ascii-recipes/videos/user_3HQahdVdEJuG9L9afn8wGBlEevR/5dfc036d-bd4f-4eaf-8b14-6b02da4f5d6e.mp4"}
      poster={"https://assets.21st.dev/ascii-recipes/thumbnails/user_3HQahdVdEJuG9L9afn8wGBlEevR/a008703d-217b-4dd8-8943-4b16a84ca63a.webp"}
      autoPlay
      loop
      muted
      playsInline
      aria-label={"FLACOROQUE — animated ASCII art"}
      style={{
        display: "block",
        width: "100%",
        height: "100%",
        objectFit: "cover",
      }}
    />
  );
}

export default AsciiArt;