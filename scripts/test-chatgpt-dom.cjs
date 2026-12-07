// Regression coverage for hzhang092's continued work on Reborn14's MIT extension.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const selector = '[data-app-shell-active-page="true"] :is([data-content-search-turn-key], [data-user-message-bubble="true"])';
const bubble = text => ({
  textContent: text,
  dataset: { userMessageBubble: 'true' },
  closest: () => null,
  querySelector: () => ({ textContent: text }),
  querySelectorAll: () => [],
  getBoundingClientRect: () => ({ top: 100 })
});
const messages = [bubble('First question'), bubble('Repeated'), bubble('Repeated')];
const root = {
  parentElement: null,
  contains: el => messages.includes(el),
  querySelectorAll: query => query === selector ? messages : []
};
messages.forEach(el => { el.parentElement = root; });
const document = {
  body: {},
  querySelector: query => query === selector ? messages[0] : null,
  querySelectorAll: root.querySelectorAll
};
const context = vm.createContext({
  document, location: { pathname: '/c/example' },
  ChatGPTInitialJumpUtils: require('../extension/chatgpt-initial-jump-utils.js'),
  setTimeout, clearTimeout
});
const source = fs.readFileSync('extension/content-chatgpt.js', 'utf8');
vm.runInContext(source.split('// --- Entry Point')[0] + '\nglobalThis.Manager = TimelineManager;', context);

(async () => {
  const manager = new context.Manager();
  manager.waitForElement = async query => document.querySelector(query);
  manager.getScrollableAncestor = () => root;
  assert.equal(await manager.findCriticalElements(), true, 'New message bubbles must initialize the timeline');
  manager.ui.timelineBar = { querySelectorAll: () => [] };
  for (const name of ['updateTimelineGeometry', 'syncTimelineTrackToMain', 'updateVirtualRangeAndRender', 'updateActiveDotUI', 'scheduleScrollSync']) {
    manager[name] = () => {};
  }
  manager.getElementScrollAnchorTop = el => messages.indexOf(el) * 200;
  manager.recalculateAndRenderMarkers();
  assert.equal(manager.markers.length, 3);
  assert.equal(manager.markers[0].summary, 'First question');
  const ids = manager.markers.map(marker => marker.id);
  assert.equal(new Set(ids).size, 3, 'Repeated prompts need distinct jump targets');
  assert.equal(manager.resolvePendingJumpTarget({ targetId: ids[1] }).turnElement, messages[1]);
  messages.push(bubble('New question'));
  messages[3].parentElement = root;
  manager.recalculateAndRenderMarkers();
  assert.deepEqual(manager.markers.slice(0, 3).map(marker => marker.id), ids);
  const reloaded = new context.Manager();
  reloaded.conversationContainer = root;
  assert.deepEqual(reloaded.getUserMessages().slice(0, 3).map(message => message.id), ids, 'Stars must retain their keys after reload');
  console.log('ChatGPT DOM regression checks passed');
})().catch(error => { console.error(error); process.exitCode = 1; });
