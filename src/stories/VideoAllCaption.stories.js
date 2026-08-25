import "../web-component/VideoAllCaption";

export default {
  title: "Web COmponent /Video All Caption",
};

export const Basic = () => (
  <video-all-caption
    src="https://www3.cde.ca.gov/download/rod/big_buck_bunny.mp4"
    controls
    autoplay
    muted
    loop
    caption="/sample caption.srt"
    caption-label="English"
    caption-lang="en"
  >
    <video-caption
      src="/sample caption.sbv"
      label="English"
      lang="en"
    ></video-caption>
    <video-caption
      src="/sample caption.sbv"
      label="فارسی"
      lang="fa"
      default
    ></video-caption>
  </video-all-caption>
);
