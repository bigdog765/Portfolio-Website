import React from 'react';
import Icon from './Icon.tsx';
import github from './assets/git-logo.png';
import linkedin from './assets/linked-logo.png';

export const GitHub = {
  name: 'GitHub',
  href: 'https://github.com/bigdog765',
  icon: <Icon silhouette={github} />,
};

export const LinkedIn = {
  name: 'LinkedIn',
  href: 'https://www.linkedin.com/in/aidan-van-gessel-19ba521b5',
  icon: <Icon silhouette={linkedin} />,
};
