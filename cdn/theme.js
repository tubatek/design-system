export const palettes = Object.freeze({
    'ocean-gold': 'Ocean & Gold',
    'forest-gold': 'Forest & Gold',
    'ocean-silver': 'Ocean & Silver',
    heritage: 'Heritage',
    'midnight-ocean': 'Midnight Ocean',
    'midnight-forest': 'Midnight Forest',
    indigo: 'Indigo legacy',
    custom: 'Custom tenant branding'
});
function foreground(hex) {
    const [r, g, b] = hex.slice(1).match(/../g).map(x => parseInt(x, 16) / 255)
        .map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.179 ? '#000000' : '#ffffff';
}
function validate(t) {
    if (!t || typeof t.mode !== 'string' || typeof t.density !== 'string' || Object.keys(t).some(k => !['mode', 'density', 'colors', 'palette'].includes(k)) ||
        !['light', 'dark'].includes(t.mode) || !['compact', 'comfortable'].includes(t.density))
        throw new TypeError('Invalid theme');
    if (t.palette !== undefined && (typeof t.palette !== 'string' || !Object.hasOwn(palettes, t.palette)))
        throw new TypeError('Invalid palette');
    if (t.palette === 'custom' && !t.colors)
        throw new TypeError('Missing custom action');
    if (t.colors !== undefined && (!t.colors || Object.keys(t.colors).join() !== 'action' ||
        typeof t.colors.action !== 'string' || !/^#[0-9a-f]{6}$/i.test(t.colors.action)))
        throw new TypeError('Expected action as #RRGGBB');
}
const forest = ['#006b4f', '#004734', '#e2f7ee', '#f5b800'];
const nightForest = ['#75e2b8', '#acffdc', '#073c32', forest[3]];
const ramps = {
    'forest-gold': [forest, nightForest],
    'ocean-silver': [['#0077a8', '#005374', '#e4f5fc', '#cbd5e1'], ['#77d6ff', '#bceaff', '#10374d', '#cbd5e1']],
    heritage: [['#da251d', '#931812', '#ffece7', '#ffcd00'], ['#ff9e94', '#ffc7bf', '#512222', '#ffcd00']],
    'midnight-ocean': [['#071d33', '#003b73', '#e5f3ff', '#ffcd00'], ['#aedfff', '#d5efff', '#103754', '#ffcd00']],
    'midnight-forest': [['#062b23', forest[1], forest[2], forest[3]], ['#acffdc', '#d5fff0', '#073c32', forest[3]]],
    indigo: [['#5b43e0', '#4932be', '#f0efff', '#a9a0ff'], ['#a9a0ff', '#c8c3ff', '#201652', '#c8c3ff']]
};
export function overrides(t) {
    validate(t);
    const dark = t.mode === 'dark';
    const ramp = ramps[t.palette ?? 'ocean-gold']?.[dark ? 1 : 0];
    const values = {};
    if (ramp) {
        const [action, link, selected, accent] = ramp;
        Object.assign(values, { action, link, selected, accent, focus: action, 'on-action': foreground(action) });
        if (dark) {
            values.canvas = t.palette === 'midnight-forest' ? '#041f19' : t.palette === 'midnight-ocean' ? '#041426' : '#0e1424';
            if (t.palette === 'midnight-forest')
                values.surface = '#082c24';
            if (t.palette === 'midnight-ocean')
                values.surface = '#071d33';
            if (t.palette === 'indigo')
                values['on-action'] = '#201652';
        }
    }
    if (t.colors) {
        values.action = t.colors.action;
        values['on-action'] = foreground(values.action);
    }
    return values;
}
const restore = new WeakMap();
const scopes = new WeakMap();
export function createTheme(root) {
    function clear() {
        root.removeAttribute('data-tt-theme');
        root.removeAttribute('data-tt-density');
        restore.get(root)?.();
        restore.delete(root);
        delete root.dataset.ttPalette;
    }
    function reset() {
        const previous = scopes.get(root);
        scopes.delete(root);
        clear();
        previous?.abort();
    }
    function render(t) {
        root.dataset.ttTheme = t.mode;
        root.dataset.ttDensity = t.density;
        root.dataset.ttPalette = t.palette ?? (t.colors ? 'custom' : 'ocean-gold');
        const undo = Object.entries(overrides(t)).map(([role, value]) => {
            const key = '--tt-' + role;
            const old = root.style.getPropertyValue?.(key);
            const priority = root.style.getPropertyPriority?.(key);
            root.style.setProperty(key, value);
            return () => old ? root.style.setProperty(key, old, priority) : root.style.removeProperty(key);
        });
        restore.set(root, () => undo.forEach(fn => fn()));
    }
    return {
        reset,
        apply(t) {
            validate(t);
            reset();
            render(t);
        },
        async switchTenant(id, load) {
            reset();
            const request = new AbortController();
            scopes.set(root, request);
            try {
                const t = await load(id, request.signal);
                if (request.signal.aborted)
                    return false;
                validate(t);
                render(t);
                return true;
            }
            catch (e) {
                if (request.signal.aborted)
                    return false;
                throw e;
            }
            finally {
                if (scopes.get(root) === request)
                    scopes.delete(root);
            }
        }
    };
}
