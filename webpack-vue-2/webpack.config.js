const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const VueLoaderPlugin = require('vue-loader/lib/plugin')

module.exports = {
  target: ['es5'],
  entry: './src/index.tsx',
  module: {
    rules: [
      {
        test: /\.(js|jsx|tsx|ts)$/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: [
              '@babel/preset-env',
              '@babel/preset-typescript',
              '@vue/babel-preset-jsx',
            ],
          },
        },
        exclude: /node_modules/,
      },
      {
        test: /\.pug$/,
        oneOf: [
          {
            exclude: /\.vue$/,
            use: [
              'raw-loader',
              'pug-plain-loader'
            ]
          },
          {
            use: ['pug-plain-loader']
          }
        ]
      },
      {
        test: /\.vue$/,
        loader: 'vue-loader'
      },
      {
        test: /\.css$/,
        use: [
          'style-loader',
          'css-loader'
        ]
      }
    ],
  },
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist')
  },

  plugins: [
    new VueLoaderPlugin(),
    new HtmlWebpackPlugin({
      template: 'src/index.pug'
    }),
  ]
};
