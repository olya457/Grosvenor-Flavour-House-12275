export function layoutFor(
  width: number,
  height: number,
  fontScale = 1,
  left = 0,
  right = 0,
) {
  const available = Math.max(0, width - left - right);
  const expanded = available >= 600;
  const compact = available < 380 || fontScale > 1.3;
  const padding = available < 350 ? 12 : expanded ? 28 : 16;
  const contentWidth = Math.min(available, 1080);
  const innerWidth = Math.max(0, contentWidth - padding * 2);
  const columns =
    fontScale > 1.3
      ? 1
      : Math.max(1, Math.min(4, Math.floor((innerWidth + 12) / 176)));
  return {
    expanded,
    compact,
    padding,
    contentWidth,
    innerWidth,
    columns,
    cardWidth: (innerWidth - 12 * (columns - 1)) / columns,
    short: height < 600,
    landscape: width > height,
  };
}
