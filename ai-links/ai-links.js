/*
 * ai-links.js — shared AI tools sidebar.
 *
 * ONE place to maintain the list. To use on a page, add this to its <head>:
 *   <script src="ai-links/ai-links.js" defer></script>        (pages in the root folder)
 *   <script src="../ai-links/ai-links.js" defer></script>     (pages in the Library folder)
 *
 * To add, remove, or reorder a link, edit the LINKS list below.
 *   name   – label (used for tooltip + accessibility)
 *   url    – where the link goes
 *   icon   – file inside ai-links/icons/ (png or svg)
 *   tile   – true for white/monochrome icons: draws them on a dark tile so they show on light pages too
 *   domain – used only as a fallback to fetch a favicon if the icon file is missing
 */
(function () {
  var LINKS = [
    { name: "GitHub",     url: "https://github.com/dangeislinger/ai-prompt-library", icon: "github.png", tile: true,     domain: "github.com" },
    { name: "ChatGPT",    url: "https://chatgpt.com/",                               icon: "chatgpt.png", tile: true,    domain: "chatgpt.com" },
    { name: "Gemini",     url: "https://gemini.google.com/app",                      icon: "gemini.png",     domain: "gemini.google.com" },
    { name: "Perplexity", url: "https://www.perplexity.ai/",                         icon: "perplexity.png", tile: true, domain: "perplexity.ai" },
    { name: "Claude",     url: "https://claude.ai/new",                              icon: "claude.png",     domain: "claude.ai" },
    { name: "Copilot",    url: "https://copilot.microsoft.com/",                     icon: "copilot.png",    domain: "copilot.microsoft.com" },
    { name: "Grok",       url: "https://grok.com/",                                  icon: "grok.png", tile: true,       domain: "grok.com" },
    { name: "Mistral",    url: "https://chat.mistral.ai/",                           icon: "mistral.svg",    domain: "chat.mistral.ai" },
    { name: "DeepSeek",   url: "https://chat.deepseek.com/",                         icon: "deepseek.png",   domain: "chat.deepseek.com" },
    { name: "Qwen",       url: "https://huggingface.co/spaces/Qwen/Qwen3-Demo",      icon: "qwen.png",       domain: "huggingface.co" },
    { name: "Muse",       url: "https://muse.ai/",                                   icon: "muse.png",       domain: "muse.ai" },
    { name: "Pi",         url: "https://pi.ai/talk",                                 icon: "pi.png", tile: true,         domain: "pi.ai" }
  ];

  // Where this script lives — all paths are resolved from here, so it works
  // from any page, and from file:// as well as a web server.
  var script = document.currentScript;
  var base = script ? script.src : location.href;
  var iconsDir = new URL("icons/", base);

  var GAP = 16;     // space between the content and the sidebar
  var WIDTH = 190;  // sidebar width

  var css = [
    "#ai-sidebar{position:absolute;top:16px;left:0;width:" + WIDTH + "px;box-sizing:border-box;",
    "  padding:8px;border:1px solid rgba(128,128,128,.4);border-radius:8px;font:14px/1.3 system-ui,sans-serif;}",
    "#ai-sidebar ul{list-style:none;margin:0;padding:0;}",
    "#ai-sidebar a{display:flex;align-items:center;gap:10px;padding:6px;border-radius:6px;",
    "  color:inherit;text-decoration:none;}",
    "#ai-sidebar a:hover,#ai-sidebar a:focus-visible{background:rgba(128,128,128,.2);}",
    "#ai-sidebar img,#ai-sidebar .ai-badge{width:20px;height:20px;flex:none;border-radius:4px;}",
    "#ai-sidebar img.ai-tile{background:#1f1f1f;padding:2px;box-sizing:border-box;}",
    "#ai-sidebar .ai-badge{display:inline-flex;align-items:center;justify-content:center;",
    "  background:#666;color:#fff;font-size:12px;font-weight:700;}",
    "#ai-sidebar.ai-below{position:static;width:auto;margin:24px 16px 0;}"
  ].join("\n");

  // Put the sidebar just to the right of the page content, leaving the content
  // where the page's own styles put it (e.g. centered). If there is no room to
  // the right, it drops below the content instead.
  function layout() {
    var nav = document.getElementById("ai-sidebar");
    if (!nav) return;
    nav.classList.remove("ai-below");
    nav.style.left = "0px";
    var cs = getComputedStyle(document.body);
    var r = document.body.getBoundingClientRect();
    var contentRight = r.right - parseFloat(cs.paddingRight) - parseFloat(cs.borderRightWidth);
    var left = contentRight + GAP;
    if (left + WIDTH + GAP > document.documentElement.clientWidth) {
      nav.classList.add("ai-below");
      nav.style.left = "";
      nav.style.top = "";
      return;
    }
    var first = Array.prototype.find.call(document.body.children, function (el) {
      return el !== nav && el.offsetHeight > 0;
    });
    var top = first ? first.getBoundingClientRect().top + window.pageYOffset : 16;
    nav.style.left = Math.round(left + window.pageXOffset) + "px";
    nav.style.top = Math.max(8, Math.round(top)) + "px";
  }

  function icon(link) {
    var img = document.createElement("img");
    img.alt = "";
    if (link.tile) img.className = "ai-tile";
    img.width = img.height = 20;
    var stage = 0;
    img.onerror = function () {
      stage++;
      if (stage === 1 && link.domain) {
        img.src = "https://www.google.com/s2/favicons?sz=64&domain=" + link.domain;
      } else {
        var b = document.createElement("span");
        b.className = "ai-badge";
        b.textContent = link.name.charAt(0);
        if (img.parentNode) img.parentNode.replaceChild(b, img);
      }
    };
    img.src = new URL(link.icon, iconsDir).href;
    return img;
  }

  function build() {
    var style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);

    var nav = document.createElement("nav");
    nav.id = "ai-sidebar";
    nav.setAttribute("aria-label", "AI tools");
    var ul = document.createElement("ul");

    LINKS.forEach(function (link) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.title = link.name;
      a.href = link.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.appendChild(icon(link));
      a.appendChild(document.createTextNode(link.name));
      li.appendChild(a);
      ul.appendChild(li);
    });

    nav.appendChild(ul);
    document.body.appendChild(nav);
    layout();
    window.addEventListener("resize", layout);
    window.addEventListener("load", layout);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
