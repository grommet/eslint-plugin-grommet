/**
 * @fileoverview Rule to enforce matching htmlFor and id on FormField and its child input, respectively
 * @author Taylor Seamans
 */
'use strict';

const hasMatchingField = require('../has-matching-field');

//------------------------------------------------------------------------------
// Rule Definition
//------------------------------------------------------------------------------

module.exports = {
  meta: {
    type: 'problem',
    docs: {
      description:
        'Rule to enforce matching htmlFor and id on FormField and its child input, respectively',
      category: 'Best Practices',
      recommended: true,
      url: 'https://github.com/grommet/eslint-plugin-grommet/blob/master/docs/rules/formfield-htmlfor-id.md',
    },
    fixable: null, // or "code" or "whitespace"
    messages: {
      'formfield-htmlfor-id': `FormField requires an 'htmlFor' prop and its child 
        input requires an 'id' prop with matching value. This associates a label with 
        its input and is required for assistive technology.`,
    },
    schema: [],
  },

  create: function (context) {
    return {
      JSXElement(node) {
        if (node.openingElement.name.name === 'FormField') {
          if (!hasMatchingField(node, 'htmlFor', 'id'))
            context.report({
              node: node,
              messageId: 'formfield-htmlfor-id',
            });
        }
      },
    };
  },
};
