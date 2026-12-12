
export default (tagName, classNames) => {
  const tag = document.createElement(tagName);
  if (typeof classNames === "string") {
    tag.classList.add(classNames);
  }
  else if (Array.isArray(classNames)) {
    classNames.forEach(className => tag.classList.add(className));
  }
  return tag;
}
