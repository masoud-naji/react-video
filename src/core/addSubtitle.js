import { convertSbvToVtt, convertSrtToVtt } from "./subConverter";

const addSubtitleTrack = (
  src,
  videoElement,
  captionLabel,
  captionLang,
  isDefault
) => {
  const trackElement = document.createElement("track");
  trackElement.kind = "subtitles";
  trackElement.label = captionLabel;
  trackElement.srclang = captionLang;
  trackElement.default = isDefault;
  trackElement.src = src;
  videoElement.appendChild(trackElement);
};

const addSubtitle = (
  url,
  format,
  videoElement,
  captionLabel,
  captionLang,
  isDefault
) => {
  if (format === "vtt") {
    addSubtitleTrack(url, videoElement, captionLabel, captionLang, isDefault);

    return;
  }

  fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Failed to load subtitle: ${response.status}`);
      }
      return response.text();
    })
    .then((text) => {
      let vttText;
      switch (format) {
        case "srt":
          vttText = convertSrtToVtt(text);
          break;
        case "sbv":
          vttText = convertSbvToVtt(text);
          break;
        default:
          throw new Error(`Unsupported subtitle format: ${format}`);
      }
      addSubtitleTrack(
        URL.createObjectURL(new Blob([vttText])),
        videoElement,
        captionLabel,
        captionLang,
        isDefault
      );
    })
    .catch((error) => {
      console.error("Subtitle error:", error);
    });
};

export default addSubtitle;
