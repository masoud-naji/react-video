import "../web-component/VideoAllCaption";

export default {
  title: "Web COmponent /Video All Caption",
};

export const BasicSingle = () => (
  <video-all-caption
    src="https://www3.cde.ca.gov/download/rod/big_buck_bunny.mp4"
    controls
    autoplay
    muted
    loop
    caption="/sample caption.sbv"
    caption-label="English"
    caption-lang="en"
  />
);
