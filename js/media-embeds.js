/**
 * Click-to-play facades for YouTube and Spotify.
 * Iframes and third-party scripts load only after the user activates a player.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  } else {
    api.bind(root.document);
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  var YOUTUBE_ORIGIN = "https://www.youtube-nocookie.com";
  var SPOTIFY_ORIGIN = "https://open.spotify.com";
  var IFRAME_ALLOW =
    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  var preconnected = Object.create(null);

  function youtubeSrc(mediaId, start) {
    if (!mediaId) return "";
    var src = YOUTUBE_ORIGIN + "/embed/" + encodeURIComponent(mediaId) + "?autoplay=1&rel=0";
    if (start) src += "&start=" + encodeURIComponent(String(start));
    return src;
  }

  function spotifySrc(spotifyType, mediaId) {
    if (!mediaId) return "";
    var type = spotifyType === "show" ? "show" : "episode";
    return SPOTIFY_ORIGIN + "/embed/" + type + "/" + encodeURIComponent(mediaId) + "?utm_source=generator";
  }

  function shouldEmbed(provider, mediaId) {
    if (!mediaId) return false;
    return provider === "youtube" || provider === "spotify";
  }

  function originFor(provider) {
    if (provider === "youtube") return YOUTUBE_ORIGIN;
    if (provider === "spotify") return SPOTIFY_ORIGIN;
    return "";
  }

  function embedSrc(frame) {
    var provider = frame.getAttribute("data-provider");
    var mediaId = frame.getAttribute("data-media-id");
    if (!shouldEmbed(provider, mediaId)) return "";
    if (provider === "youtube") {
      return youtubeSrc(mediaId, frame.getAttribute("data-start"));
    }
    return spotifySrc(frame.getAttribute("data-spotify-type"), mediaId);
  }

  function preconnect(origin) {
    if (!origin || preconnected[origin]) return;
    if (typeof document === "undefined") return;
    preconnected[origin] = true;
    var link = document.createElement("link");
    link.rel = "preconnect";
    link.href = origin;
    link.crossOrigin = "anonymous";
    document.head.appendChild(link);
  }

  function activate(frame) {
    if (!frame || frame.getAttribute("data-active") === "true") return false;
    var src = embedSrc(frame);
    if (!src) return false;

    var title = frame.getAttribute("data-title") || "Embedded media";
    var iframe = document.createElement("iframe");
    iframe.src = src;
    iframe.title = title;
    iframe.loading = "eager";
    iframe.allow = IFRAME_ALLOW;
    iframe.allowFullscreen = true;
    iframe.setAttribute("allowfullscreen", "");
    iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");

    frame.setAttribute("data-active", "true");
    frame.innerHTML = "";
    frame.appendChild(iframe);

    if (typeof iframe.focus === "function") {
      iframe.focus();
    }
    return true;
  }

  function bindFrame(frame) {
    if (!frame || frame.getAttribute("data-bound") === "true") return;
    var provider = frame.getAttribute("data-provider");
    var mediaId = frame.getAttribute("data-media-id");
    if (!shouldEmbed(provider, mediaId)) return;

    var btn = frame.querySelector(".media-facade");
    if (!btn) return;

    frame.setAttribute("data-bound", "true");
    var origin = originFor(provider);
    var warm = function () {
      preconnect(origin);
    };

    btn.addEventListener("pointerenter", warm);
    btn.addEventListener("focus", warm);
    btn.addEventListener("click", function () {
      activate(frame);
    });
  }

  function bind(root) {
    if (!root || typeof root.querySelectorAll !== "function") return;
    var frames = root.querySelectorAll("[data-embed-frame]");
    for (var i = 0; i < frames.length; i += 1) {
      bindFrame(frames[i]);
    }
  }

  return {
    youtubeSrc: youtubeSrc,
    spotifySrc: spotifySrc,
    shouldEmbed: shouldEmbed,
    embedSrc: embedSrc,
    activate: activate,
    bind: bind,
    YOUTUBE_ORIGIN: YOUTUBE_ORIGIN,
    SPOTIFY_ORIGIN: SPOTIFY_ORIGIN,
    IFRAME_ALLOW: IFRAME_ALLOW
  };
});
