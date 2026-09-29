/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 * @oncall relay
 */

// Globally available MDX components (no import needed in .mdx files).
// Mirrors react.dev's src/components/MDX/MDXComponents.tsx.
import MDXComponents from '@theme-original/MDXComponents';
import {FbInternalOnly, OssOnly} from 'docusaurus-plugin-internaldocs-fb/internal';
import Callout, {
  Note,
  Pitfall,
  Deprecated,
  Wip,
  Canary,
  Experimental,
  NextMajor,
} from '@site/src/components/mdx/Callout';
import {
  Intro,
  YouWillLearn,
  YouWillLearnCard,
  Recap,
  LearnMore,
  ReadBlogPost,
  Tag,
  ExperimentalBadge,
  CanaryBadge,
  NextMajorBadge,
  FullWidth,
  MaxWidth,
} from '@site/src/components/mdx/Structure';
import {DeepDive} from '@site/src/components/mdx/DeepDive';
import {Challenges, Recipes, Hint, Solution} from '@site/src/components/mdx/Challenges';
import {
  CodeStep,
  ConsoleBlock,
  ConsoleBlockMulti,
  ConsoleLogLine,
  TerminalBlock,
  PackageImport,
  GraphQLBlock,
  GeneratedFileNote,
  CodeTabs,
  CodeTab,
} from '@site/src/components/mdx/CodeBlocks';
import {
  Diagram,
  DiagramGroup,
  Illustration,
  IllustrationBlock,
  YouTubeIframe,
  Image,
} from '@site/src/components/mdx/Media';
import {TeamMember} from '@site/src/components/mdx/Community';
import {InlineToc} from '@site/src/components/mdx/InlineToc';
import RelaySandbox from '@site/src/components/mdx/RelaySandbox';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

export default {
  ...MDXComponents,
  // internaldocs-fb helpers (kept for the Meta-internal build)
  FbInternalOnly,
  FBInternalOnly: FbInternalOnly,
  OssOnly,
  OSSOnly: OssOnly,
  // structure
  Intro,
  YouWillLearn,
  YouWillLearnCard,
  Recap,
  LearnMore,
  ReadBlogPost,
  InlineToc,
  FullWidth,
  MaxWidth,
  // callouts
  Callout,
  Note,
  Pitfall,
  Deprecated,
  Wip,
  Canary,
  Experimental,
  NextMajor,
  DeepDive,
  Tag,
  ExperimentalBadge,
  CanaryBadge,
  NextMajorBadge,
  // challenges
  Challenges,
  Recipes,
  Hint,
  Solution,
  // code
  CodeStep,
  ConsoleBlock,
  ConsoleBlockMulti,
  ConsoleLogLine,
  TerminalBlock,
  PackageImport,
  GraphQLBlock,
  GeneratedFileNote,
  CodeTabs,
  CodeTab,
  Tabs,
  TabItem,
  RelaySandbox,
  Sandpack: RelaySandbox,
  // media
  Diagram,
  DiagramGroup,
  Illustration,
  IllustrationBlock,
  YouTubeIframe,
  Image,
  // community
  TeamMember,
};
