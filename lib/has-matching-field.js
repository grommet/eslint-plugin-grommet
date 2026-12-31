'use strict';

module.exports = function hasMatchingField(field, fieldProp, inputProp) {
  const attribute = field.openingElement.attributes.find(
    (attr) => attr.name?.name === fieldProp,
  );
  if (!attribute) return false;

  function matches(child) {
    if (child.type === 'JSXFragment') return child.children.some(matches);
    if (child.type !== 'JSXElement') return false;

    const element = child.openingElement;
    // An input inside another FormField belongs to that field.
    if (element.name.name === 'FormField') return false;

    return (
      element.attributes.some(
        (attr) =>
          attr.name?.name === inputProp &&
          attr.value?.value === attribute.value?.value,
      ) || child.children.some(matches)
    );
  }

  return field.children.some(matches);
};
