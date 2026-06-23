# Medium Clone

A static Medium-style clone built with HTML, CSS, and JavaScript.

## Overview

This project recreates a simple Medium-like reading and writing experience with a multi-page site. It includes a home feed, saved articles library, profile page, stories page, stats page, and a write page.

## Pages

- `index.html` — Home feed with posts, search, topic filtering, save/share actions, and navigation.
- `library.html` — Saved articles page that reads saved stories from LocalStorage.
- `profile.html` — User profile page with a profile card and edit button.
- `stories.html` — Story manager listing published stories.
- `stats.html` — Performance dashboard with view and story stats.
- `write.html` — Story editor page for publishing stories to LocalStorage.

## Features

- Search posts by keyword
- Save posts and store them locally in browser storage
- Copy current page URL to clipboard via share buttons
- Click recommended topics to filter posts
- Toggle between feed tabs and navigate site pages
- Publish stories using the write page
- Responsive layout for smaller screens

## Built with

- HTML
- CSS
- JavaScript

## How to use

1. Open `index.html` in your browser.
2. Use the search box to filter posts.
3. Click `Save` on a post to add it to saved articles.
4. Use `Write` to create a new story and publish it locally.
5. Navigate between pages using the sidebar.

## Notes

- The interactive behavior is powered by `app.js`.
- Styling is defined in `style.css`.
- `write.html` stores published stories in LocalStorage.

Enjoy exploring the Medium-style clone!