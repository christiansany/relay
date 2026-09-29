/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 * @oncall relay
 */

// Swizzled to wrap CodeStep substrings ([[step, line, "text"]]).
import * as React from 'react';
import clsx from 'clsx';
import LineToken from '@theme/CodeBlock/Line/Token';
import {CodeStepsContext, applyStepsToLine} from '../codeSteps';
import styles from './styles.module.css';

function fixLineBreak(line) {
  const singleLineBreakToken = line.length === 1 && line[0].content === '\n' ? line[0] : undefined;
  if (singleLineBreakToken) {
    return [{...singleLineBreakToken, content: ''}];
  }
  return line;
}

export default function CodeBlockLine({line: lineProp, lineNumber, classNames, showLineNumbers, getLineProps, getTokenProps}) {
  const steps = React.useContext(CodeStepsContext);
  const baseLine = fixLineBreak(lineProp);
  const stepsForLine = steps.filter(s => s.line === lineNumber);
  const line = applyStepsToLine(baseLine, stepsForLine) ?? baseLine;

  const lineProps = getLineProps({
    line: baseLine,
    className: clsx(classNames, showLineNumbers && styles.codeLine),
  });

  const lineTokens = line.map((token, key) => {
    const tokenProps = getTokenProps({token});
    const el = (
      <LineToken key={key} {...tokenProps} line={line} token={token}>
        {tokenProps.children}
      </LineToken>
    );
    if (token.step !== undefined) {
      return (
        <span key={key} className={clsx('rd-code-step', `rd-code-step--${((token.step - 1) % 4) + 1}`)}>
          {el}
        </span>
      );
    }
    return el;
  });

  return (
    <span {...lineProps}>
      {showLineNumbers ? (
        <>
          <span className={styles.codeLineNumber} />
          <span className={styles.codeLineContent}>{lineTokens}</span>
        </>
      ) : (
        lineTokens
      )}
      <br />
    </span>
  );
}
