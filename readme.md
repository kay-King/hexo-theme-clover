# Clover
## [Preview](https://esappear.github.io/clover/)
![preview](https://media.githubusercontent.com/avatars/8626321?orig=1&token=ANM6mziZ-bdE9fPaDWu1LVN0JQ-Vz-k_ks5b0I9FwA%3D%3D)

## Prerequisite
You got a blog project built by [Hexo](https://hexo.io). Your project directory should like this:
```
_config.yml  node_modules  package.json  public  scaffolds  source  themes
```
## Installation
- Clone the repository.
```
git clone https://github.com/esappear/hexo-theme-clover themes/clover
```
- Set theme in `_config.yml` file of the project root:
```
theme: clover
```
- Add `hexo-renderer-sass`
```
npm install hexo-renderer-sass --save
```
- Add `hexo-renderer-ejs` and `lodash` (the theme's scripts and templates need them)
```
npm install hexo-renderer-ejs lodash --save
```

## Compatibility

Requires Hexo 7.x (tested with Hexo 7.3.0) and Node 18+. The theme was written for Hexo 3, so the fork carries the Hexo 7 fixes: lodash is a declared dependency and injected into templates via `scripts/lodash-shim.js` (Hexo 7 no longer provides `_` in templates), and the Sass output style is `expanded` because dart-sass does not accept `nested`.

Code highlighting is done client-side with highlight.js 11.9.0 from CDN (see `layout/_partial/head.ejs`). Hexo's built-in highlighting must be off, otherwise posts render as `<figure class="highlight">` tables and the theme's init script never matches anything. In Hexo 7 the switch is `syntax_highlighter:` left empty in the site `_config.yml` — note that the old `highlight: enable: false` setting no longer does anything (Hexo 7's `backtick_code_block` filter only checks `syntax_highlighter`), so an empty `syntax_highlighter` is required; the dead `highlight:`/`prismjs:` blocks can be removed.

## Fork additions

This fork (maintained, upstream unmaintained since 2019) adds, on top of the original theme:

- Home cards: a post's front-matter `cover:` is used as the card image when `photos` is empty, and a ~150 character excerpt is auto-generated from the post body when no excerpt is set.
- Article table of contents (h1–h3) above the article body, only when the post has headings.
- Mermaid diagrams: ```` ```mermaid ```` blocks render on demand (mermaid@10 from jsdelivr, only on posts that use it).
- Word count and reading time in the article meta line (needs `hexo-wordcount` on the site).
- Copy button on code blocks; click article images to zoom (custom lightbox, no new dependency).
- Pinned posts: front-matter `top: N` sorts first on the home page (also works with `hexo-generator-topindex`).
- Footer: only GitHub + RSS (`rss: /atom.xml` in theme config; the site needs `hexo-generator-feed` for the feed itself).

## Features
### Free home page.
You can set posts of specific categories or tags in home page.
```
home:
  # set card style of home page
  # card: project-card
  category: Projects
  tag:
    - js
    - css
  except_category: Something
  except_tag: 'someTag'
```
Post which belongs to `category` or `tag` and don't belongs to `except_category` or `except_tag` will be filtered.

### Page excerpt and photos
You can set an excerpt or photos in `Front-matter`.
```
---
layout: post
title: my_post_title
excerpt: my_post_excerpt
photos: [my_photo_url]
---
```
### Tags page.
- Create a page named tags
  ```
  hexo new page "tags"
  ```
- Edit tags page, set page layout to `tag`.
  ```
  ---
  layout: tag
  title: tags
  date: 2018-10-05 12:12:53
  ---
  ```
### Categories page.
- Create a page named categories
  ```
  hexo new page "categories"
  ```
- Edit categories page, set page layout to `category`.
  ```
  ---
  layout: category
  title: categories
  date: 2018-10-05 12:12:53
  ---
  ```
### About page.
- Create a page named about
  ```
  hexo new page "about"
  ```
- Edit categories page, set page layout to `about`.
  ```
  ---
  layout: about
  title: about
  date: 2018-10-05 12:12:53
  ---
  ```

### Social Media
```
social:
  GitHub: your-url
  Dribbble: your-url
  Behance: your-url
  Lofter: your-url
  Instagram: your-url
```

### Custom Menu
```
menu:
  Project: /
  Stuffs: /tags/Stuffs
  Archive: /archives
  About: /about
```

### Card Style
Two kinds of card style: `project-card` and `article-card`. (Never mind the name.)
```
card_style:
  home: project-card
  archive: article-card
  tag: article-card
  category: article-card
```

### Code Highlight
- You should disable Hexo's built-in highlighting in the site `_config.yml` and let the theme's client-side highlight.js 11.9.0 do it. In Hexo 7 the switch is an empty `syntax_highlighter:` (the old `highlight: enable: false` no longer does anything):
```
syntax_highlighter:
```
- declare language of code
```md
```js
console.log('hello world);
```
