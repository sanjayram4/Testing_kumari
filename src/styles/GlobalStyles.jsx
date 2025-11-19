import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  /* Resets */
  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  /* Base styles */
  body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    line-height: 1.6;
    color: #333;
    background-color: #f8f8f8;
  }

  a {
    text-decoration: none;
    color: #007bff; /* Example link color */
  }

  ul, ol {
    list-style: none;
  }

  /* Add more global styles as needed */
`;

export default GlobalStyles;