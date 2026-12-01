const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyPlugin = require('copy-webpack-plugin');

const pages = [
  { folder: 'home', title: 'Sylvarion — Minecraft City Server', route: '/' },
  { folder: 'start-guide', title: 'Start Guide — Sylvarion', route: '/start-guide/' },
  { folder: 'information', title: 'Information — Sylvarion', route: '/information/' },
  { folder: 'transport', title: 'Transport — Sylvarion', route: '/transport/' },
  { folder: 'donate', title: 'Support Us — Sylvarion', route: '/donate/' },
];

module.exports = {
  entry: {
    app: './js/app.js',
  },
  output: {
    path: path.resolve(__dirname, 'dist'),
    clean: true,
    filename: './js/app.js',
  },
  module: {
    rules: [
      { test: /\.ejs$/, loader: require.resolve('html-webpack-plugin/lib/loader.js') },
      { test: /\.html$/, include: path.resolve(__dirname, 'src'), type: 'asset/source' },
    ],
  },
  plugins: [
    ...pages.map(({ folder, title, route }) => new HtmlWebpackPlugin({
      filename: `${route.slice(1)}index.html`,
      template: './src/layouts/site.ejs',
      templateParameters: { folder, title, route },
      inject: false,
    })),
    new CopyPlugin({
      patterns: [
        { from: 'img', to: 'img', globOptions: { ignore: ['**/.gitkeep'] } },
        { from: 'css', to: 'css' },
        { from: 'robots.txt', to: 'robots.txt' },
        { from: '404.html', to: '404.html' },
        { from: 'site.webmanifest', to: 'site.webmanifest' },
      ],
    }),
  ],
};
