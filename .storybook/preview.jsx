import '../src/styles/tokens.css'; // Підключаємо дизайн-токени (кольори, відступи)
import '../src/index.css';        // Підключаємо глобальні стилі

/** @type { import('@storybook/react-vite').Preview } */
const preview = {
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
    a11y: {
      test: "todo"
    }
  },
};

export default preview;