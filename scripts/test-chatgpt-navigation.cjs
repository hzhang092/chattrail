const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const selector = '[data-user-message-bubble="true"]';
let messages = [];
let dots = [];
let nextTimer = 0;
const timers = new Map();
const root = {
  querySelectorAll: query => query === selector ? messages : [],
  removeEventListener() {}
};
const context = vm.createContext({
  document: {
    body: {},
    querySelector: query => query === selector ? messages[0] : null,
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
context.render = summaries => { dots = Array.from(summaries); };
vm.runInContext(`
  TimelineManager.prototype.init = async function () {
    this.conversationContainer = root;
    this.scrollContainer = root;
    this.ui.timelineBar = {
      querySelectorAll: () => [],
      removeEventListener() {},
      remove: () => render([])
    };
    this.mutationObserver = { disconnect() {} };
    this.recalculateAndRenderMarkers();
  };
  TimelineManager.prototype.getElementScrollAnchorTop = () => 0;
  TimelineManager.prototype.updateVirtualRangeAndRender = function () {
    render(this.markers.map(marker => marker.summary));
  };
  for (const name of ['updateTimelineGeometry', 'syncTimelineTrackToMain',
    'updateActiveDotUI', 'scheduleScrollSync', 'ensureContainersUpToDate',
    'cancelSmoothScroll', 'cancelScrollCorrection', 'cancelInitialJumpReadinessWatch']) {
    TimelineManager.prototype[name] = () => {};
  }
`, context);

function showMessages(...texts) {
  messages = texts.map(text => ({ textContent: text, querySelector: () => null }));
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
assert.deepEqual(dots, ['Chat A first', 'Chat A second']);
messages = [];
navigate('/c/b');
assert.deepEqual(dots, [], 'Switching chats must immediately remove the old dots');
settle(); // The next chat can take longer than the initialization delay to load.
showMessages('Chat B first');
assert.deepEqual(dots, ['Chat B first'], 'Late-loading chats must build a fresh timeline');

vm.runInContext('timelineManagerInstance.debouncedRecalculateAndRender()', context);
messages = [{ textContent: 'Chat C first', querySelector: () => null }];
navigate('/c/c');
assert.deepEqual(dots, [], 'Loaded chats must also clear the previous timeline before rebuilding');
settle();
assert.deepEqual(dots, ['Chat C first'], 'Pending work from the previous chat must not restore its dots');

messages = [];
navigate('/c/skipped');
navigate('/g/custom/c/d');
settle();
showMessages('Chat D first');
assert.deepEqual(dots, ['Chat D first'], 'Rapid switches must discard pending initializations');
messages = [];
navigate('/');
settle();
assert.deepEqual(dots, [], 'New chats must not retain conversation dots');
console.log('ChatGPT navigation regression checks passed');
