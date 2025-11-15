export const truncateText = (text, max = 300) =>
  text.length > max ? text.slice(0, max) : text;
