(() => {
  // <stdin>
  $(document).ready(function() {
    var elem = $("div.section-2 p:first").contents().filter(function() {
      return this.nodeType == 3;
    }).first(), text = elem.text().trim(), first = text.slice(0, 1);
    if (!elem.length)
      return;
    elem[0].nodeValue = text.slice(first.length);
    elem.before('<div class="dropcap-g">' + first + "</div>");
  });
})();
