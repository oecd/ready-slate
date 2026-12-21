import { use, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Range } from 'slate';
import { useSlateStatic, useSelected } from 'slate-react';

import LinkForm from './LinkForm';
import RichTextContext from '../contexts/RichTextContext';

const LinkElement = ({ attributes, element, children = null }) => {
  const {
    isEditLinkFormVisible,
    setIsEditLinkFormVisible,
    suppressLinkEditRef,
    popperClassName,
  } = use(RichTextContext);

  const editor = useSlateStatic();
  const selected = useSelected();

  const { selection } = editor;

  useEffect(() => {
    if (selected && !suppressLinkEditRef.current) {
      setIsEditLinkFormVisible(true);
    }
  }, [selected, setIsEditLinkFormVisible, suppressLinkEditRef]);

  return (
    <span>
      <a
        {...attributes}
        href={element.url}
        className="rs-link"
        onMouseDown={() => {
          // Clicking an already-selected link does not change `selected`.
          if (selected && !isEditLinkFormVisible) {
            setIsEditLinkFormVisible(true);
          }
        }}
      >
        {children}
      </a>
      {selected && isEditLinkFormVisible && Range.isCollapsed(selection) && (
        <LinkForm
          initialUrl={element.url}
          mode="edit"
          popperClassName={popperClassName}
        />
      )}
    </span>
  );
};

LinkElement.propTypes = {
  attributes: PropTypes.object.isRequired,
  element: PropTypes.object.isRequired,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
};

export default LinkElement;
