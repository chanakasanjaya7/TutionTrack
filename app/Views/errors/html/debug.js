var tabLinks = {};
var contentDivs = {};

function init() {
    var tabListItems = document.getElementById('tabs') ? document.getElementById('tabs').childNodes : [];
    for (var i = 0; i < tabListItems.length; i++) {
        if (tabListItems[i].nodeName === 'LI') {
            var tabLink = getFirstChildWithTagName(tabListItems[i], 'A');
            if (!tabLink) {
                continue;
            }
            var id = getHash(tabLink.getAttribute('href'));
            tabLinks[id] = tabLink;
            contentDivs[id] = document.getElementById(id);
        }
    }

    var idx = 0;
    for (var tabId in tabLinks) {
        tabLinks[tabId].onclick = showTab;
        tabLinks[tabId].onfocus = function () { this.blur(); };
        if (idx === 0) {
            tabLinks[tabId].className = 'active';
        }
        idx++;
    }

    var contentIdx = 0;
    for (var divId in contentDivs) {
        if (contentDivs[divId]) {
            contentDivs[divId].className = contentIdx === 0 ? 'content active' : 'content';
        }
        contentIdx++;
    }
}

function showTab() {
    var selectedId = getHash(this.getAttribute('href'));
    for (var id in contentDivs) {
        if (id === selectedId) {
            tabLinks[id].className = 'active';
            if (contentDivs[id]) {
                contentDivs[id].className = 'content active';
            }
        } else {
            tabLinks[id].className = '';
            if (contentDivs[id]) {
                contentDivs[id].className = 'content';
            }
        }
    }
    return false;
}

function getFirstChildWithTagName(element, tagName) {
    for (var i = 0; i < element.childNodes.length; i++) {
        if (element.childNodes[i].nodeName === tagName) {
            return element.childNodes[i];
        }
    }
    return null;
}

function getHash(url) {
    var hashPos = url.lastIndexOf('#');
    return url.substring(hashPos + 1);
}

function toggle(elem) {
    var node = document.getElementById(elem);
    if (!node) {
        return false;
    }
    node.classList.toggle('collapsed');
    return false;
}
