# Frontend Mentor - Time tracking dashboard solution

This is a solution to the [Time tracking dashboard challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/time-tracking-dashboard-UIQ7167Jw). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Switch between viewing Daily, Weekly, and Monthly stats

### Screenshot

![](./screenshot.png)

### Links

- Solution URL: [https://www.frontendmentor.io/solutions/time-tracking-dashboard-P07BzRDLYP](https://www.frontendmentor.io/solutions/time-tracking-dashboard-P07BzRDLYP)
- Live Site URL: [https://aiy7788.github.io/time-tracking-dashboard/](https://aiy7788.github.io/time-tracking-dashboard/)

## My process

### Built with

- Semantic HTML5
- Tailwind CSS
- CSS Grid
- Flexbox
- Mobile-first workflow
- [React](https://reactjs.org/) - React (with Vite)
TypeScript

### What I learned

This project helped reinforce several important concepts:

1. Avoiding dynamic Tailwind class pitfalls
Tailwind doesn’t support dynamic class names like:

```ts
const bgMap = {
  Work: "bg-orange-300",
  Play: "bg-blue-300",
  Study: "bg-pink-400",
  Exercise: "bg-green-400",
  Social: "bg-purple-700",
  "Self Care": "bg-yellow-300",
};
```
```tsx
<div className={`${bgMap[d.title]} ...`}></div>
```

### Continued development

In future projects, I want to:
- Improve reusable component structure
- Refine accessibility (ARIA roles for tabs)
- Improve animation transitions between timeframes
- Optimize layout architecture for scalability

### AI Collaboration

AI tools were used mainly for:
- Debugging TypeScript errors
- Understanding React state typing issues
- Improving Tailwind architecture decisions

What worked well:
- Fast debugging explanation for TS errors
- Clear guidance on union types and props typing

What didn’t:
- Sometimes over-suggesting unnecessary abstractions
- Overall, AI helped speed up development while still requiring manual understanding and implementation.

## Author

- Frontend Mentor - [@AIY7788](https://www.frontendmentor.io/profile/AIY7788)

## Acknowledgments

Thanks to the Frontend Mentor community for inspiration and reference implementations.
