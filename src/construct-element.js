
function constructElement(tagName, classNames) {
  const tag = document.createElement(tagName);
  if (typeof classNames === "string") {
    tag.classList.add(classNames);
  }
  else if (Array.isArray(classNames)) {
    classNames.forEach(className => tag.classList.add(className));
  }
  return tag;
}

function setAttributes(element, attributes) {
  for (const [key, value] of Object.entries(attributes)) {
    element.setAttribute(key, value);
  }
}

export { constructElement, setAttributes };
