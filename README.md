# Startpage

A browser start page for desktop and mobile. It shows the local time, the date
in French, and one of seven French greetings based on the time of day.

The wallpaper and favicon follow your browser’s light or dark theme.
The wallpaper also adapts to your screen orientation.

## Set Startpage as your new tab page in Helium

1. For offline use, open `index.html` in Helium and copy the full `file:///`
   URL from the address bar. If you host the page online, copy its `https://`
   URL instead.
2. Enter `helium://flags/#custom-ntp` in the address bar.
3. Enable the [`custom-ntp` flag](https://github.com/imputnet/helium/issues/183)
   and paste the URL into the text field.
4. Relaunch Helium and open a new tab to check that Startpage loads.

## Customization

- In [script.js](script.js), replace `Guillaume` with your name. Edit the
  `greeting` function to change the messages or when they appear.
- To change a wallpaper, replace its PNG source in `images/`, keep the filename,
  and [rebuild the WebP wallpapers](#build-the-webp-wallpapers).

| Orientation | Light theme | Dark theme |
| --- | --- | --- |
| Landscape | `Mac-Jour.png` | `Mac-Nuit.png` |
| Portrait | `iPhone-14-Pro-Jour.png` | `iPhone-14-Pro-Nuit.png` |

## Build the WebP wallpapers

The site loads the WebP files from `public/`. You only need to rebuild them when
you change the PNG sources.

If you don't have `cwebp`, install it on macOS with Homebrew.

```sh
brew install webp
```

From the repository root, run the following command in Bash or Zsh.

```sh
mkdir -p public
for file in images/*.png; do
  name=${file##*/}
  cwebp -q 92 -sharp_yuv "$file" -o "public/${name%.png}.webp"
done
```

This creates or replaces the four `.webp` files in `public/`
at quality 92, preserving the original dimensions. For example,
`images/Mac-Jour.png` produces `public/Mac-Jour.webp`. The PNG files stay unchanged.
