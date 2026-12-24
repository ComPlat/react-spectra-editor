/* eslint-disable react/function-component-definition, react/jsx-props-no-spreading */
import React, { useState } from 'react';
import classNames from 'classnames';

import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import Tooltip from '@mui/material/Tooltip';

import withStyles from '../../helpers/with_styles';
import { MuButton, TOOLBAR_GROUP_GAP } from './common';
import type { StylesMap } from '../../types/index';

const COLLAPSE_THRESHOLD = 4;

const styles = (): StylesMap => ({
  groupItemsShell: {
    display: 'inline-flex',
    overflow: 'hidden',
    transition: 'max-width 260ms ease, opacity 200ms ease',
  },
  groupItemsCollapsed: {
    maxWidth: 0,
    opacity: 0,
  },
  groupItemsExpanded: {
    maxWidth: 720,
    opacity: 1,
  },
  groupItemsTrack: {
    alignItems: 'flex-end',
    display: 'inline-flex',
    flexWrap: 'nowrap',
    gap: TOOLBAR_GROUP_GAP,
    whiteSpace: 'nowrap',
  },
  groupChevron: {
    fontSize: 20,
    transition: 'transform 220ms ease',
  },
  groupChevronExpanded: {
    transform: 'rotate(90deg)',
  },
});

const countItems = (children: React.ReactNode): number => React.Children.toArray(children).length;

interface CollapsibleToolbarGroupProps extends React.HTMLAttributes<HTMLSpanElement> {
  classes: Record<string, string>;
  className?: string;
  children?: React.ReactNode;
  collapseThreshold?: number;
}

const CollapsibleToolbarGroup = ({
  classes, className, children, collapseThreshold = COLLAPSE_THRESHOLD, ...rest
}: CollapsibleToolbarGroupProps) => {
  const itemCount = countItems(children);
  const isCollapsible = itemCount > collapseThreshold;
  const [expanded, setExpanded] = useState(false);

  if (!isCollapsible) {
    return (
      <span className={className} {...rest}>
        {children}
      </span>
    );
  }

  return (
    <span className={className} {...rest}>
      <Tooltip title={expanded ? 'Collapse' : 'Expand'}>
        <span>
          <MuButton
            className="btn-sv-bar-group-toggle"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
          >
            <ChevronRightIcon
              className={classNames(classes.groupChevron, expanded && classes.groupChevronExpanded)}
            />
          </MuButton>
        </span>
      </Tooltip>
      <span
        className={classNames(
          classes.groupItemsShell,
          expanded ? classes.groupItemsExpanded : classes.groupItemsCollapsed,
        )}
      >
        <span className={classes.groupItemsTrack}>
          {children}
        </span>
      </span>
    </span>
  );
};

export default withStyles(styles)(CollapsibleToolbarGroup);
export { COLLAPSE_THRESHOLD };
