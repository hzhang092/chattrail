// Read ChatGPT's ordered rows in the page world, where React's DOM state is available.
(() => {
    const activeTranscript = '[data-app-shell-active-page="true"] [data-rail-chat-transcript]';

    function readRows(transcript) {
        const wrapper = transcript.querySelector('[data-virtualized-turn]');
        const anchor = wrapper?.querySelector('[data-content-search-turn-key]');
        if (!anchor) return null;

        const fiberKey = Object.keys(wrapper).find(key => key.startsWith('__reactFiber$'));
        let fiber = wrapper[fiberKey];
        let root = fiber;
        while (root?.return) root = root.return;
        if (root?.alternate && root.stateNode?.current === root.alternate) {
            fiber = fiber.alternate || fiber;
        }

        // Identify the virtualizer by its row contract and one live anchor, independent of component names.
        for (; fiber; fiber = fiber.return) {
            const props = fiber.memoizedProps;
            if (!Array.isArray(props?.rows) || typeof props.getRowKey !== 'function') continue;
            const keys = props.rows.map(row => props.getRowKey(row));
            if (!keys.includes(anchor.dataset.contentSearchTurnKey)) continue;

            let bestHeights = null;
            let measuredCount = 0;
            for (let hook = fiber.memoizedState; hook; hook = hook.next) {
                const values = hook.memoizedState;
                if (!values || typeof values !== 'object') continue;
                const count = keys.filter(key => Number.isFinite(values[key]) && values[key] > 0).length;
                if (count > measuredCount) {
                    bestHeights = values;
                    measuredCount = count;
                }
            }

            return props.rows.map((row, index) => {
                const turnKey = keys[index];
                const prompt = row.turn?.items?.find(item => item.type === 'user-message');
                const summary = prompt ? String(prompt.message ?? '').slice(0, 4096) : null;
                return { turnKey, summary, height: bestHeights?.[turnKey] || 0 };
            });
        }
        return null;
    }

    document.addEventListener('chattrail:read-turns', event => {
        const transcript = event.target;
        if (!(transcript instanceof Element) || !transcript.matches(activeTranscript)) return;
        let rows;
        try { rows = readRows(transcript); } catch { return; }
        if (rows) {
            transcript.dispatchEvent(new CustomEvent('chattrail:turns', { detail: JSON.stringify(rows) }));
        }
    });
})();
