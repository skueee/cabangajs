# cabangajs

This is an API wrapper for [Cabanga](https://scolares.be/solution/cabanga/), a school app used mostly in Belgium (in Wallonia).

## Installing

Add to your project with this:

```
npm install cabangajs
```

## Usage

There is no docs yet, but here is some instructions:

To start, you need to create a "session". Import Cabanga from the cabangajs and create a new session with this:

```
const session = await Cabanga.fromRefreshToken(refreshToken);
```

You need to provide a refreshToken, of course.

Then, you can call any function in [the Cabanga class](https://github.com/skueee/cabangajs/blob/main/src/structures/Cabanga.ts) and get datas.
