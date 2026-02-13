function toKebabCase(str) {
    return str
        .split(/\s+/)
        .map(word => word.toLowerCase())
        .join('-');
}