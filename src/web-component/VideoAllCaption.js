import addSubtitle from "../core/addSubtitle.js";

class VideoAllCaption extends HTMLElement {
  static get observedAttributes() {
    return ["src"];
  }
  connectedCallback() {
    const controlAtt = this.hasAttribute("controls") ? "controls" : "";
    const autoPlayAtt = this.hasAttribute("autoplay") ? "autoplay" : "";
    const mutedAtt = this.hasAttribute("muted") ? "muted" : "";
    const loopAtt = this.hasAttribute("loop") ? "loop" : "";
    const caption = this.getAttribute("caption");
    const captionLabel = this.getAttribute("caption-label") || "English";
    const captionLang = this.getAttribute("caption-lang") || "en";
    const fileExtension = caption ? caption.toLowerCase().split(".").pop() : "";

    const videoCaptionMulti = this.querySelectorAll("video-caption");
    const captions = Array.from(videoCaptionMulti);

    const captionData = captions.map((capt) => {
      return {
        src: capt.getAttribute("src"),
        label: capt.getAttribute("label"),
        lang: capt.getAttribute("lang"),
        isDefault: capt.hasAttribute("default"),
      };
    });

    this.innerHTML = `
    <video ${controlAtt} ${autoPlayAtt} ${mutedAtt} ${loopAtt} 
    style="max-width: 100%; height: auto;">
    <source src="${this.getAttribute("src") || ""}" />
    </video>
    `;

    const videoElement = this.querySelector("video");
    captionData.forEach((cpt) => {
      const format = cpt.src ? cpt.src.toLowerCase().split(".").pop() : "";

      addSubtitle(
        cpt.src,
        format,
        videoElement,
        cpt.label,
        cpt.lang,
        cpt.isDefault
      );
    });

    if (caption) {
      addSubtitle(
        caption,
        fileExtension,
        videoElement,
        captionLabel,
        captionLang
      );
    }
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === "src" && oldValue !== newValue) {
      const sourceElement = this.querySelector("source");
      const videoElement = this.querySelector("video");

      if (sourceElement && videoElement) {
        sourceElement.src = newValue;
        videoElement.load();
      }
    }
  }
}

if (!customElements.get("video-all-caption")) {
  customElements.define("video-all-caption", VideoAllCaption);
}
