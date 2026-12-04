/* Progressive enhancement: the source tables remain the single content source.
   Scientific matrices retain table semantics; availability becomes platform cards.
   The same renderer runs after RU/EN/ZH content replacement. */
'use strict';
(function () {
  var PLATFORM_HEADER = /^(платформа|среда|platform|environment|平台|环境|運行環境|运行环境)$/i;
  var PLATFORM_NAME = /edge|desktop|cloud|caps|snakemake|docker|amd64|arm64|jetson|源码|源代码|исходн/i;

  function text(node) { return node.textContent.replace(/\s+/g, ' ').trim(); }

  function platform(name) {
    if (/edge|jetson/i.test(name)) return 'edge';
    if (/desktop|snakemake|исходн|源码|源代码/i.test(name)) return 'desktop';
    if (/cloud|caps/i.test(name)) return 'cloud';
    return 'build';
  }

  function icon(kind) {
    var box = document.createElement('div');
    box.className = 'availability-card__icon';
    box.setAttribute('aria-hidden', 'true');
    if (kind === 'build') {
      box.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="M3 8v9l9 5 9-5V8M12 13v9M7.5 5.5l9 5"/></svg>';
    } else {
      var img = document.createElement('img');
      img.src = '/assets/images/logo/icon_' + kind + '.svg';
      img.alt = '';
      box.appendChild(img);
    }
    return box;
  }

  function sectionTitle(table) {
    var previous = table.previousElementSibling;
    while (previous) {
      if (/^H[1-6]$/.test(previous.tagName)) return text(previous);
      previous = previous.previousElementSibling;
    }
    return document.title;
  }

  function availability(table, headers, rows) {
    // Never flatten spans or nested tables: their relationships need a matrix.
    if (headers.length < 2 || !PLATFORM_HEADER.test(text(headers[0])) ||
        table.querySelector('[colspan], [rowspan], table') || !rows.length ||
        !rows.every(function (row) {
          return row.cells.length === headers.length && PLATFORM_NAME.test(text(row.cells[0]));
        })) return false;

    var grid = document.createElement('div');
    grid.className = 'availability-grid';
    grid.setAttribute('role', 'list');
    grid.setAttribute('aria-label', sectionTitle(table));
    rows.forEach(function (row) {
      var cells = Array.from(row.cells);
      var kind = platform(text(cells[0]));
      var card = document.createElement('section');
      card.className = 'availability-card';
      card.dataset.platform = kind;
      card.setAttribute('role', 'listitem');
      card.appendChild(icon(kind));
      var title = document.createElement('h3');
      title.innerHTML = cells[0].innerHTML;
      card.appendChild(title);
      var description = document.createElement('dl');
      cells.slice(1).forEach(function (cell, i) {
        var field = document.createElement('div');
        var label = document.createElement('dt');
        label.textContent = text(headers[i + 1]);
        var value = document.createElement('dd');
        value.innerHTML = cell.innerHTML;
        value.querySelectorAll('a[href]').forEach(function (link) {
          try {
            var url = new URL(link.href, location.href);
            if (url.hostname === 'caps.onsiteseq.io' && /^\/CAPS-\d{4}-\d+\/?$/.test(url.pathname)) {
              link.classList.add('availability-caps-link');
            }
          } catch (e) { /* Preserve malformed source links without relabelling. */ }
        });
        field.appendChild(label);
        field.appendChild(value);
        description.appendChild(field);
      });
      card.appendChild(description);
      grid.appendChild(card);
    });
    table.replaceWith(grid);
    return true;
  }

  function enhance(root) {
    root.querySelectorAll('table').forEach(function (table) {
      if (table.closest('.article-table') || table.parentElement.closest('table')) return;
      var headers = table.tHead ? Array.from(table.tHead.rows[0].cells) : [];
      var rows = Array.from(table.tBodies).reduce(function (all, body) {
        return all.concat(Array.from(body.rows));
      }, []);
      if (availability(table, headers, rows)) return;
      headers.forEach(function (header) {
        if (!header.hasAttribute('scope')) header.setAttribute('scope', 'col');
      });
      var wrapper = document.createElement('div');
      wrapper.className = 'article-table' + (headers.length >= 3 ? ' is-wide' : '');
      wrapper.setAttribute('role', 'region');
      wrapper.setAttribute('aria-label', sectionTitle(table));
      wrapper.tabIndex = 0;
      table.replaceWith(wrapper);
      wrapper.appendChild(table);
    });
  }

  function init() {
    var root = document.getElementById('i18n-content');
    if (!root) return;
    enhance(root);
    // i18n replaces the root's children; do not observe our own nested styling.
    new MutationObserver(function () { enhance(root); }).observe(root, { childList: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
