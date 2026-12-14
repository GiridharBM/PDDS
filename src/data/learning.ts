// Free learning resources for the skills in the demo seed.
// Keys are normalizeSkill() output, so "React" and "reactjs" share one entry.

import { normalizeSkill } from '../lib/match';

export interface LearningResource {
  source: string; // shown next to the skill
  url: string;
}

const RESOURCES: Record<string, LearningResource> = {
  react: { source: 'react.dev', url: 'https://react.dev/learn' },
  typescript: { source: 'TS Handbook', url: 'https://www.typescriptlang.org/docs/handbook/intro.html' },
  javascript: { source: 'javascript.info', url: 'https://javascript.info/' },
  css: { source: 'web.dev', url: 'https://web.dev/learn/css' },
  'node.js': { source: 'Node.js Learn', url: 'https://nodejs.org/en/learn' },
  git: { source: 'Pro Git', url: 'https://git-scm.com/book/en/v2' },
  sql: { source: 'SQLBolt', url: 'https://sqlbolt.com/' },
  postgresql: { source: 'PG Exercises', url: 'https://pgexercises.com/' },
  redis: { source: 'Redis Learn', url: 'https://redis.io/learn/' },
  python: { source: 'Automate the Boring Stuff', url: 'https://automatetheboringstuff.com/' },
  java: { source: 'dev.java', url: 'https://dev.java/learn/' },
  'rest apis': { source: 'restfulapi.net', url: 'https://restfulapi.net/' },
  'machine learning': { source: 'Google ML Crash Course', url: 'https://developers.google.com/machine-learning/crash-course' },
  pytorch: { source: 'PyTorch Tutorials', url: 'https://pytorch.org/tutorials/' },
  statistics: { source: 'Khan Academy', url: 'https://www.khanacademy.org/math/statistics-probability' },
  excel: { source: 'Excel Easy', url: 'https://www.excel-easy.com/' },
  metabase: { source: 'Metabase Learn', url: 'https://www.metabase.com/learn/' },
  figma: { source: 'Figma Learn Design', url: 'https://www.figma.com/resources/learn-design/' },
  'design systems': { source: 'Design Systems', url: 'https://www.designsystems.com/' },
  'user research': { source: 'NN/g Articles', url: 'https://www.nngroup.com/articles/' },
  prototyping: { source: 'IxDF', url: 'https://www.interaction-design.org/literature/topics/prototyping' },
  docker: { source: 'Docker Get Started', url: 'https://docs.docker.com/get-started/' },
  linux: { source: 'Linux Journey', url: 'https://linuxjourney.com/' },
  'ci/cd': { source: 'GitHub Skills', url: 'https://skills.github.com/' },
  aws: { source: 'AWS Hands-On', url: 'https://aws.amazon.com/getting-started/hands-on/' },
  terraform: { source: 'HashiCorp Tutorials', url: 'https://developer.hashicorp.com/terraform/tutorials' },
  networking: { source: 'Cloudflare Learning', url: 'https://www.cloudflare.com/learning/' },
  'burp suite': { source: 'PortSwigger Academy', url: 'https://portswigger.net/web-security' },
  flutter: { source: 'Flutter Docs', url: 'https://docs.flutter.dev/' },
  dart: { source: 'Dart Language', url: 'https://dart.dev/language' },
  firebase: { source: 'Firebase Learn', url: 'https://firebase.google.com/learn' },
};

// Unknown skill (not in the seed): point at freeCodeCamp's free article search.
export function learningResource(skill: string): LearningResource {
  return (
    RESOURCES[normalizeSkill(skill)] ?? {
      source: 'freeCodeCamp',
      url: `https://www.freecodecamp.org/news/search/?query=${encodeURIComponent(skill)}`,
    }
  );
}
