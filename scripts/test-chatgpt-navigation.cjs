const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const selector = '[data-app-shell-active-page="true"] :is([data-content-search-turn-key], [data-user-message-bubble="true"])';
const bubble = text => ({ textContent: text, dataset: {}, closest: () => null, querySelector: () => null });
let messages = [];
// Minimal DOM tree: exercise the real button insertion and removal paths.
class Element {
  constructor() {
    this.childNodes = [];
    this.dataset = {};
    this.attributes = {};
    this.style = { setProperty() {} };
    this.classList = { toggle() {} };
    this.clientHeight = 500;
    this.scrollTop = 0;
  }
  appendChild(node) {
    if (node.fragment) {
      [...node.childNodes].forEach(child => this.appendChild(child));
      return;
    }
    node.remove();
    node.parentElement = this;
    this.childNodes.push(node);
  }
  remove() {
    if (this.parentElement) {
      const siblings = this.parentElement.childNodes;
      siblings.splice(siblings.indexOf(this), 1);
      this.parentElement = null;
    }
  }
  querySelectorAll(query) {
    return this.childNodes.flatMap(child => [
      ...(query === `.${child.className}` ? [child] : []),
      ...child.querySelectorAll(query)
    ]);
  }
  setAttribute(name, value) { this.attributes[name] = value; }
  removeEventListener() {}
}
const body = new Element();
const dots = () => body.querySelectorAll('.timeline-dot').map(dot => dot.attributes['aria-label']);
let nextTimer = 0;
const timers = new Map();
const root = {
  querySelectorAll: query => query === selector ? messages : [],
  removeEventListener() {}
};
const context = vm.createContext({
  document: {
    body,
    querySelector: query => query === selector ? messages[0] : body.querySelectorAll(query)[0],
    createElement: () => new Element(),
    createDocumentFragment: () => Object.assign(new Element(), { fragment: true }),
    getElementById: () => null
  },
  location: { href: 'https://chatgpt.com/c/a', pathname: '/c/a' },
  window: { addEventListener() {}, removeEventListener() {} },
  MutationObserver: class { observe() {} disconnect() {} },
  ChatGPTInitialJumpUtils: require('../extension/chatgpt-initial-jump-utils.js'),
  setTimeout: fn => { timers.set(++nextTimer, fn); return nextTimer; },
  clearTimeout: id => timers.delete(id),
  setInterval: () => 1,
  clearInterval() {},
  console
});
vm.runInContext(fs.readFileSync('extension/content-chatgpt.js', 'utf8'), context);
// Keep the real navigation, marker rebuilding, and teardown paths; omit layout.
context.root = root;
vm.runInContext(`
  TimelineManager.prototype.init = async function () {
    this.conversationContainer = root;
    this.scrollContainer = root;
    this.ui.timelineBar = document.createElement('div');
    this.ui.timelineBar.className = 'chatgpt-timeline-bar';
    this.ui.track = document.createElement('div');
    this.ui.trackContent = document.createElement('div');
    document.body.appendChild(this.ui.timelineBar);
    this.ui.timelineBar.appendChild(this.ui.track);
    this.ui.track.appendChild(this.ui.trackContent);
    this.mutationObserver = { disconnect() {} };
    this.recalculateAndRenderMarkers();
  };
  TimelineManager.prototype.getElementScrollAnchorTop = () => 0;
  TimelineManager.prototype.updateTimelineGeometry = function () {
    this.yPositions = this.markers.map((_, index) => index * 30);
    this.contentHeight = 500;
  };
  for (const name of ['updateSlider', 'syncTimelineTrackToMain',
    'updateActiveDotUI', 'scheduleScrollSync', 'ensureContainersUpToDate']) {
    TimelineManager.prototype[name] = () => {};
  }
`, context);

function showMessages(...texts) {
  messages = texts.map(bubble);
  vm.runInContext('handlePageChange()', context);
}
function navigate(path) {
  context.location.pathname = path;
  context.location.href = `https://chatgpt.com${path}`;
  vm.runInContext('handlePageChange()', context);
}
function settle() {
  const pending = Array.from(timers.values());
  timers.clear();
  pending.forEach(fn => fn());
}

showMessages('Chat A first', 'Chat A second');
assert.deepEqual(dots(), ['Chat A first', 'Chat A second']);
messages = [];
navigate('/c/b');
assert.deepEqual(dots(), [], 'Switching chats must immediately remove the old dots');
settle(); // The next chat can take longer than the initialization delay to load.
showMessages('Chat B first');
assert.deepEqual(dots(), ['Chat B first'], 'Late-loading chats must build a fresh timeline');

vm.runInContext('timelineManagerInstance.debouncedRecalculateAndRender()', context);
messages = [bubble('Chat C first')];
navigate('/c/c');
assert.deepEqual(dots(), [], 'Loaded chats must also clear the previous timeline before rebuilding');
settle();
assert.deepEqual(dots(), ['Chat C first'], 'Pending work from the previous chat must not restore its dots');

messages = [];
navigate('/c/skipped');
navigate('/g/custom/c/d');
settle();
showMessages('Chat D first');
assert.deepEqual(dots(), ['Chat D first'], 'Rapid switches must discard pending initializations');
messages = [];
navigate('/');
settle();
assert.deepEqual(dots(), [], 'New chats must not retain conversation dots');
console.log('ChatGPT navigation regression checks passed');
