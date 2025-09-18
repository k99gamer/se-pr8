import { defineConfig } from 'vite';
import { createHtmlPlugin } from 'vite-plugin-html';
import path from 'path';
import { fileURLToPath } from 'url';

// Helper to mimic __dirname in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Log paths to verify they are correct
console.log('Filename:', __filename);
console.log('Dirname:', __dirname);
console.log('Root path:', path.join(__dirname, 'src'));

// Basic configuration
export default defineConfig({
  root: path.join(__dirname, '/src'),

  plugins: [
    createHtmlPlugin({
      minify: true,
      pages: [
        {
          filename: 'index.html',
          template: 'index.html',
        },
        {
          filename: 'home.html',
          template: 'home.html',
        },
        {
          filename: 'join.html',
          template: 'join.html',
        },
        {
          filename: 'explore.html',
          template: 'explore.html',
        },
        {
          filename: 'challenge.html',
          template: 'challenge.html',
        },
        {
          filename: 'search.html',
          template: 'search.html',
        },
        {
          filename: 'workout.html',
          template: 'workout.html',
        },
      ],
    }),
  ],
  // build: {
  //   rollupOptions: {
  //     input: {
  //       main: ['scripts/fbload.js', 'scripts/index.js', 'scripts/theme.js'],
  //       view: ['scripts/fbload.js', 'scripts/view.js', 'scripts/theme.js'],
  //       allapps: ['scripts/fbload.js', 'scripts/allappspage.js'],
  //     },
  //   },
  // },
});



// import { defineConfig } from 'vite';
// import { createHtmlPlugin } from 'vite-plugin-html';
// import path from 'path';
// import { fileURLToPath } from 'url';

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// console.log('Filename:', __filename);
// console.log('Dirname:', __dirname);
// console.log('Root path:', path.join(__dirname, 'src'));

// export default defineConfig({
//   root: path.join(__dirname, 'src'),


//   plugins: [
//     createHtmlPlugin({
//       minify: true,
//       pages: [
//         {
//           entry: 'scripts/index.js',
//           filename: 'index.html',
//           template: 'index.html',
//         },
//         {
//           entry: 'scripts/view.js',
//           filename: 'view.html',
//           template: 'view.html',
//         },
//         {
//           entry: 'scripts/allappspage.js',
//           filename: 'allapps.html',
//           template: 'allapps.html',
//         },
//       ],
//     }),
//   ],
//   build: {
//     rollupOptions: {
//       input: {
//         main: ['scripts/fbload.js', 'scripts/index.js', 'scripts/theme.js'],
//         view: ['scripts/fbload.js', 'scripts/view.js', 'scripts/theme.js'],
//         allapps: ['scripts/fbload.js', 'scripts/allappspage.js'],
//       },
//     },
//   },
// });
