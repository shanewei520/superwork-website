(function() {
  "use strict";
  var root = document.documentElement;
  var math = window.CSS && CSS.supports && CSS.supports("width", "min(100%, 1280px)");
  if (!math) root.classList.add("legacy-css-math");
  var flex = document.createElement("div");
  flex.style.cssText = "position:absolute;visibility:hidden;display:flex;flex-direction:column;row-gap:1px;padding:0;border:0";
  for (var i = 0; i < 2; i++) {
    var child = document.createElement("div");
    child.style.cssText = "height:1px;min-height:1px;padding:0;margin:0;border:0";
    flex.appendChild(child);
  }
  root.appendChild(flex);
  if (flex.scrollHeight !== 3) root.classList.add("no-flex-gap");
  root.removeChild(flex);
  if (window.MediaQueryList && !MediaQueryList.prototype.addEventListener) {
    MediaQueryList.prototype.addEventListener = function(type, listener) {
      if (type === "change") this.addListener(listener);
    };
    MediaQueryList.prototype.removeEventListener = function(type, listener) {
      if (type === "change") this.removeListener(listener);
    };
  }
  if (!Element.prototype.replaceChildren) {
    Element.prototype.replaceChildren = function() {
      var fragment = document.createDocumentFragment();
      for (var i2 = 0; i2 < arguments.length; i2++) {
        var node = arguments[i2];
        fragment.appendChild(node instanceof Node ? node : document.createTextNode(String(node)));
      }
      while (this.firstChild) this.removeChild(this.firstChild);
      this.appendChild(fragment);
    };
  }
  if (!window.queueMicrotask) window.queueMicrotask = function(callback) {
    Promise.resolve().then(callback);
  };
})();
