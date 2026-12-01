import React from 'react';
import classNames from 'classnames';

function TabLabel(
  classes: Record<string, string | undefined>,
  label: React.ReactNode,
  extClsName = 'txt-tab-label',
): React.ReactElement {
  const { tabLabel } = classes;
  return (
    <span
      className={classNames(tabLabel, extClsName)}
    >
      { label }
    </span>
  );
}

export {
  TabLabel, // eslint-disable-line
};
