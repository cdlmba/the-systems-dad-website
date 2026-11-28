"use strict";

var assert = require("assert");
var fs = require("fs");
var path = require("path");
var embeds = require("./media-embeds.js");

assert.strictEqual(
  embeds.youtubeSrc("eePy_YRiHZA"),
  "https://www.youtube-nocookie.com/embed/eePy_YRiHZA?autoplay=1&rel=0"
);
assert.strictEqual(
  embeds.youtubeSrc("J2eOMDJneYc", "1"),
  "https://www.youtube-nocookie.com/embed/J2eOMDJneYc?autoplay=1&rel=0&start=1"
);
assert.strictEqual(embeds.youtubeSrc(""), "");
assert.strictEqual(
  embeds.spotifySrc("episode", "0IEfdklAHmVM8d2KXm1PO2"),
  "https://open.spotify.com/embed/episode/0IEfdklAHmVM8d2KXm1PO2?utm_source=generator"
);
assert.strictEqual(
  embeds.spotifySrc("show", "67mTJJkjSUab7u6vGb9jyJ"),
  "https://open.spotify.com/embed/show/67mTJJkjSUab7u6vGb9jyJ?utm_source=generator"
);
assert.strictEqual(
  embeds.spotifySrc(undefined, "0IEfdklAHmVM8d2KXm1PO2"),
  "https://open.spotify.com/embed/episode/0IEfdklAHmVM8d2KXm1PO2?utm_source=generator"
);
assert.strictEqual(embeds.shouldEmbed("youtube", "eePy_YRiHZA"), true);
assert.strictEqual(embeds.shouldEmbed("spotify", "0IEfdklAHmVM8d2KXm1PO2"), true);
assert.strictEqual(embeds.shouldEmbed("external", "abc"), false);
assert.strictEqual(embeds.shouldEmbed("youtube", ""), false);
assert.strictEqual(embeds.shouldEmbed("youtube", null), false);

var fakeYoutube = {
  getAttribute: function (name) {
    var attrs = {
      "data-provider": "youtube",
      "data-media-id": "eePy_YRiHZA",
      "data-title": "The 5-Day Systems Reset"
    };
    return attrs[name] || null;
  }
};
assert.strictEqual(
  embeds.embedSrc(fakeYoutube),
  "https://www.youtube-nocookie.com/embed/eePy_YRiHZA?autoplay=1&rel=0"
);

var fakeExternal = {
  getAttribute: function (name) {
    if (name === "data-provider") return "external";
    if (name === "data-media-id") return "";
    return null;
  }
};
assert.strictEqual(embeds.embedSrc(fakeExternal), "");

function makeEl(tag, attrs) {
  var store = Object.assign({}, attrs || {});
  var el = {
    tagName: tag,
    children: [],
    getAttribute: function (name) {
      return store[name] == null ? null : String(store[name]);
    },
    setAttribute: function (name, value) {
      store[name] = value;
    },
    appendChild: function (child) {
      this.children.push(child);
    },
    focus: function () {
      this.focused = true;
    }
  };
  return el;
}

global.document = {
  createElement: function (tag) {
    return makeEl(tag);
  },
  head: { appendChild: function () {} }
};

var youtubeFrame = makeEl("div", {
  "data-provider": "youtube",
  "data-media-id": "eePy_YRiHZA",
  "data-title": "The 5-Day Systems Reset"
});
var spotifyFrame = makeEl("div", {
  "data-provider": "spotify",
  "data-media-id": "0IEfdklAHmVM8d2KXm1PO2",
  "data-spotify-type": "episode",
  "data-title": "Building Systems For A Better Life"
});

assert.strictEqual(embeds.activate(youtubeFrame), true);
assert.strictEqual(youtubeFrame.getAttribute("data-active"), "true");
assert.strictEqual(
  youtubeFrame.children[0].src,
  "https://www.youtube-nocookie.com/embed/eePy_YRiHZA?autoplay=1&rel=0"
);
assert.strictEqual(youtubeFrame.children[0].loading, "eager");
assert.strictEqual(youtubeFrame.children[0].allow, embeds.IFRAME_ALLOW);
assert.strictEqual(youtubeFrame.children[0].focused, true);
assert.strictEqual(embeds.activate(youtubeFrame), false);
assert.strictEqual(spotifyFrame.getAttribute("data-active"), null);
assert.strictEqual(embeds.activate(spotifyFrame), true);
assert.strictEqual(
  spotifyFrame.children[0].src,
  "https://open.spotify.com/embed/episode/0IEfdklAHmVM8d2KXm1PO2?utm_source=generator"
);
assert.strictEqual(spotifyFrame.getAttribute("data-active"), "true");
assert.strictEqual(youtubeFrame.children.length, 1);

function assertPageMarkup(filePath) {
  var html = fs.readFileSync(filePath, "utf8");
  var name = path.basename(filePath);

  assert(
    !/<iframe[^>]+src=["']https:\/\/(www\.)?youtube/i.test(html),
    name + " should not load a YouTube iframe on first paint"
  );
  assert(
    !/<iframe[^>]+src=["']https:\/\/open\.spotify\.com/i.test(html),
    name + " should not load a Spotify iframe on first paint"
  );
  assert(
    html.indexOf('data-provider="youtube"') !== -1,
    name + " should declare YouTube embed metadata"
  );
  assert(
    html.indexOf('data-provider="spotify"') !== -1,
    name + " should declare Spotify embed metadata"
  );
  assert(
    html.indexOf("js/media-embeds.js") !== -1,
    name + " should load the shared embed script"
  );
  assert(
    /<a class="media-card"[^>]*href="https:\/\/www\.youtube\.com/i.test(html) === false,
    name + " should not send YouTube interviews off-site as the primary control"
  );
}

assertPageMarkup(path.join(__dirname, "..", "index.html"));
assertPageMarkup(path.join(__dirname, "..", "artifacts", "tsd-onepager.html"));

console.log("media-embeds tests passed");
