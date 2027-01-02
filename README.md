# Acacia UI

Acacia UI is a component system for building products that are consistent & scalable. It is a work-in-progress design system, meant for developers to scale up quickly with customized components for enterprise use. 

It wraps around Ant Design, with further capabilities and complex components, using Ant Design's components as the base.

## Features

- Fully TypeScript
- Storybook for interactive component documentation
- Storybook tests run in CI on pull requests targeting `dev`
- Chromatic integration for visual regression testing
- SAST scanning and security analysis via Aikido Security and SonarQube

UI components are deployed [here](https://acacia-ui.vercel.app) in a Storybook.

## Content Security Policy

When your application uses a nonce-based `style-src` policy, pass the request's
nonce to `ConfigProvider` so the bundled Fontsource styles can be applied:

```tsx
<ConfigProvider csp={{ nonce: cspNonce }}>
	<App />
</ConfigProvider>
```


## Roadmap

Features that will be worked on:

- [x] Moving from webpack to Rollup or vite for bundling
- Integration of all Ant Design's components into Acacia UI
- AI-native components meant for AI development
- Add Storybook MCP and inbuild SKILLS.MD for agent use
- Responsive layout templates with color token support for theming
- Documentation website to document the components (and probably moving to a monorepo)

## Security
Acacia UI is continuously scanned for vulnerabilities using Aikido Security. This includes dependency vulnerability scanning and static code analysis.

Acacia UI is also scanned through Sonarqube Cloud for code quality and SAST. You can view the dashboard [here](https://sonarcloud.io/project/overview?id=skimkoh_acacia-ui).

We aim to address identified issues promptly and keep the dependency tree secure for downstream applications.

## Credits

Background images used in Acacia UI are from stock websites such as Unsplash and Pexels.