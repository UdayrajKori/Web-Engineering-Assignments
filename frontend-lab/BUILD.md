# Build Optimization Report

## 1. Before and After Comparison

### Before Optimization

- JavaScript files: 1
- Initial JavaScript bundle: 366.07 kB
- Gzip size: 113.45 kB

### After Optimization

- JavaScript files: 13
- Initial JavaScript entry: 7.19 kB
- Initial entry gzip size: 2.91 kB
- Total JavaScript size: 370.95 kB
- Total JavaScript gzip size: 119.22 kB

### Comparison

| Measurement        |    Before |     After |
| ------------------ | --------: | --------: |
| Initial JavaScript | 366.07 kB |   7.19 kB |
| Initial gzip       | 113.45 kB |   2.91 kB |
| Total JavaScript   | 366.07 kB | 370.95 kB |
| JavaScript files   |         1 |        13 |

### Observation

After optimization, the initial JavaScript entry became much smaller.
React, React Router, and TanStack Query were separated into vendor chunks.
This allows the application to load code in smaller parts when required.

The total JavaScript size increased slightly because the code was split into multiple chunks.

## 2. Chunk Map

The production build separates application code and third-party libraries into different JavaScript chunks.

| Chunk            | Purpose                              |
| ---------------- | ------------------------------------ |
| index            | Main application entry               |
| react-vendor     | React and React DOM                  |
| router-vendor    | React Router                         |
| query-vendor     | TanStack Query                       |
| Home             | Home page                            |
| Users            | Users list page                      |
| UserDetail       | User details page                    |
| Login            | Login page                           |
| Profile          | Profile page                         |
| NotFound         | Not found page                       |
| useUsers         | Users data hook                      |
| Card             | Reusable Card component              |
| rolldown-runtime | Runtime support for generated chunks |

### Code Splitting

React.lazy() and Suspense are used to load page components when needed.

This reduces the initial JavaScript entry size and avoids loading every page at the beginning.

## 3. Bundle Treemap

The bundle visualizer generates a treemap report at:

`dist/stats.html`

The treemap helps identify large modules and understand how much space each dependency uses.

The report can be viewed in a web browser.

It helps developers identify large dependencies and find opportunities for bundle optimization.

## 4. Top 3 Bundle Contributors

The three largest JavaScript chunks in the optimized production build are:

| Rank | Chunk         |      Size | Gzip Size |
| ---- | ------------- | --------: | --------: |
| 1    | react-vendor  | 218.80 kB |  68.32 kB |
| 2    | router-vendor |  91.66 kB |  30.25 kB |
| 3    | query-vendor  |  35.39 kB |  10.41 kB |

### Analysis

1. React vendor is the largest chunk because it contains React and React DOM.
2. Router vendor contains React Router functionality.
3. Query vendor contains TanStack Query functionality.

These libraries are separated into different chunks to improve code organization and caching.

## 5. Webpack Equivalent Configuration

In Webpack, code splitting and vendor chunk separation can be configured using `optimization.splitChunks`.

Example:

```js
module.exports = {
  optimization: {
    splitChunks: {
      chunks: "all",
      cacheGroups: {
        vendors: {
          test: /[\\/]node_modules[\\/]/,
          name: "vendors",
          chunks: "all",
        },
      },
    },
  },
};
```

## 6. Vendor Chunk Caching

Vendor chunks contain third-party libraries such as React, React Router, and TanStack Query.

Separating vendor libraries into different chunks helps browser caching.

For example, if we update only the Home page, the browser may reuse the previously downloaded React vendor chunk instead of downloading it again.

This can reduce unnecessary downloads and improve loading performance for returning users.

## 7. Short Answers

### 1. How is Vite development different from Webpack?

Vite serves source files using native ES modules during development. It transforms files when the browser requests them.

Webpack generally builds modules into bundles and serves them through its development server.

### 2. Why does tree shaking need ES modules?

ES modules use static `import` and `export` statements. This allows build tools to identify which exports are used and remove unused code.

CommonJS uses dynamic `require()` calls, which are harder to analyze.

### 3. Why separate vendor chunks?

Vendor chunks contain third-party libraries. Separating them helps browsers cache unchanged libraries and reuse them when application code changes.
