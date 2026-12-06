export function message(key, params) {
    return params === undefined ? { key } : { key, params };
}
