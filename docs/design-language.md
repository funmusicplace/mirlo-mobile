# Mirlo design language

## Purpose and scope

This file is the shared design spec for the Mirlo mobile app (this repo) and the Mirlo web app (`client/` in `funmusicplace/mirlo`). Each app builds its own components natively and follows these rules, so a screen reads as the same product on a phone and in a browser. Tokens are copied into each codebase and kept in sync by hand: a token change lands in both apps and in this file.

## Tokens

Tokens live in `constants/`. Screens read colors through `useColors()` from `constants/colors.ts`, which returns `colors.light` or `colors.dark` for the current `useColorScheme()`. Sizes come from `spacing`, `gutter`, `radius` and `touchTarget` in `constants/spacing.ts`, and text styles from `type` and `fonts` in `constants/typography.ts`.

- `useColors()` is the only theme system. `ThemedText` applies `colors.text`, and `app/_layout.tsx` maps the tokens into the React Navigation theme.
- Components read every color from `useColors()`. They don't import `mirloRed` or contain hex values.
- Use the spacing, radius and type tokens wherever one fits. Literal numbers stay only for fixed dimensions that aren't spacing, such as the 6.4 pt progress bar or a 40 pt artwork thumbnail.
- A new value gets a token in `constants/` and a row in this file in the same change.
- Light values are the CSS variables on mirlo.space, read with `getComputedStyle` at a 390 px viewport. Where the web source and the live site differ, the live site wins.

### Palette

`palette` holds the raw colors. Each one is the same in both themes.

| Mobile token | Web variable | Light | Dark | Use |
| --- | --- | --- | --- | --- |
| `palette.black` | `--mi-black` | `#111111` | same | Dark background and input fill, light-tone player foreground |
| `palette.white` | `--mi-white` | `#ffffff` | same | Light background, filled button text, light input fill |
| `palette.offWhite` | `--mi-off-white` | `#f5f0f0` | same | Light-tone player fill, dark text and input text |
| `palette.pink` | `--mi-pink`, default `--mi-button-color` | `#BE3455` (`mirloRed`) | same | Filled buttons, light accent |
| `palette.neutral500` | `--mi-neutral-500` | `#8b8083` | same | Inactive icons, dark placeholders |
| `palette.red700` | `--mi-red-700` | `#6e162d` | same | Light danger text |
| `palette.warning` | `--mi-warning-color` | `#f2897a` | same | Notice rule, dark danger text |

### Semantic colors

Each key exists as `colors.light.<key>` and `colors.dark.<key>`.

| Mobile token | Web variable | Light | Dark | Use |
| --- | --- | --- | --- | --- |
| `background` | `--mi-background-color` | `#ffffff` | `#111111` | Screen and list background, search result cards |
| `header` | `--mi-background-color` (the web header uses the page background) | `#ffffff` | `#111111` | Screen header fill |
| `border` | `--mi-tint-x-color`, as used by `--mi-border` | `rgba(50, 0, 0, 0.2)` | `rgba(255, 255, 255, 0.18)` | Borders, hairlines, input and search card outlines, modal title rule, footer button ripple |
| `text` | `--mi-text-color` | `#000000` | `#f5f0f0` | Primary text, close icons, `ThemedText` default |
| `secondaryText` | `--mi-light-foreground-color` (73% mix) | `#454545` | `#b7b4b4` | Contributors, release dates, player times, the footer artist, byline prefixes, search group headings and empty messages |
| `inactive` | `--mi-neutral-500` | `#8b8083` | `#8b8083` | Unselected nav icons, shuffle and repeat when off, disabled solid button label |
| `disabled` | `--mi-disabled-color` (13.3% mix) | `#dddddd` | `#2f2f2f` | Disabled button fill, label and border |
| `accent` | `--mi-button-color` used as text | `#BE3455` | `#e0607e` | Links, section labels, header and player icons, active nav icons, logo circle, progress fill, chip text, playing track title, search input border, spinners |
| `button` | `--mi-button-color` | `#BE3455` | `#BE3455` | Filled button and play circle fill |
| `buttonText` | `--mi-button-text-color` | `#ffffff` | `#ffffff` | Text and icons on filled buttons, logo glyph |
| `danger` | `--mi-red-700` (light), `--mi-warning-color` (dark) | `#6e162d` | `#f2897a` | Inline errors, the menu's "Delete account" link |
| `alert` | `Box variant="warning"` fill: warning at 30% over the background | `#fbdcd7` | `#553531` | Notice box fill |
| `alertBorder` | `--mi-warning-color` | `#f2897a` | `#f2897a` | Notice box left rule |
| `playerBackground` | `--mi-fixed-bg-color` in `Player` | `#f5f0f0` | `#111111` | `Footer` fill |
| `playerShadow` | `Player` drop-shadow color: fixed foreground at 30% | `rgba(17, 17, 17, 0.3)` | `rgba(245, 240, 240, 0.3)` | `Footer` top hairline |
| `tint` | `--mi-tint-color` | `rgba(50, 0, 0, 0.03)` | `rgba(255, 255, 255, 0.08)` | Tag chip and selected filter pill fill, cover and avatar placeholders, pressed search row |
| `tintX` | `--mi-tint-x-color` | `rgba(50, 0, 0, 0.2)` | `rgba(255, 255, 255, 0.18)` | Chip border, pressed fill, ripples, menu separators, Collection empty state border, slider track |
| `inputBackground` | `--mi-background-color` on `Input` | `#ffffff` | `#111111` | Text input fill |
| `inputText` | `--mi-text-color` on `Input` | `#000000` | `#f5f0f0` | Text input text, search icon |
| `inputPlaceholder` | none (browser default) | `#757575` | `#8b8083` | Placeholder text |
| `overlay` | `CommandSearch` backdrop (`bg-black/85`) | `rgba(0, 0, 0, 0.85)` | `rgba(0, 0, 0, 0.85)` | Search overlay fill |
| `scrim` | Header `Menu` backdrop (`rgba(0,0,0,.5)`) | `rgba(0, 0, 0, 0.5)` | `rgba(0, 0, 0, 0.5)` | Backdrop behind the album purchase dialog |
| `coverChip` | `Pill variant="cover"` fill: `--mi-black` at 80% | `rgba(17, 17, 17, 0.8)` | `rgba(17, 17, 17, 0.8)` | Chip fill on the search overlay |
| `coverChipBorder` | `Pill variant="cover"` border: `--mi-white` at 25% | `rgba(255, 255, 255, 0.25)` | `rgba(255, 255, 255, 0.25)` | Chip border and ripples on the search overlay |
| `coverChipText` | `Pill variant="cover"` text: `--mi-white` | `#ffffff` | `#ffffff` | Chip text, title and labels on the search overlay |

Dark values exist only on mobile, since the web has no system dark mode. They apply the web's dark tint profile (`SITE_THEME_PROFILE.tint.dark` in `client/src/utils/themeVariables.ts`: white at 0.08, 0.18 and 0.35) to a `#111111` background with `#f5f0f0` text, and recompute the web's `color-mix` percentages on that pair. `accent` changes to `#e0607e` in dark because `#BE3455` on `#111111` is 3.4:1. Filled buttons keep `#BE3455` with white text (5.5:1) in both themes.

### Web values without a mobile token

Add a token before using one of these on mobile.

| Web variable | Value | Web use |
| --- | --- | --- |
| `--mi-lighter-foreground-color` (68.2% mix) | `#515151` | Spinner rings, disabled input text |
| `--mi-alternate-background-color` (6% mix) | `#f0f0f0` (dark mix `#1f1e1e`) | Alternate rows and surfaces |
| `--mi-tint-xx-color` | `rgba(50, 0, 0, 0.2)` (dark `rgba(255, 255, 255, 0.35)`) | Strongest tint |
| `--mi-fixed-fg-color` in `Player` | `#111111` / `#f5f0f0` | Text on the player fill, the app footer's title and artist lines use `text` and `secondaryText` instead |
| `--mi-lighten-background-color`, `--mi-lighten-x-background-color` | `rgba(255, 255, 255, 0.35)`, `rgba(255, 255, 255, 0.5)` | Modal title bar and inputs inside `Box`, default `Pill` fill |
| `--mi-red-100`, `--mi-red-800` | `#ffe5ea`, `#43141e` | Notification badges, destructive button text and hover |
| `--mi-blue-100`, `--mi-blue-700` | `#e1f4fc`, `#34515c` | Notification badges |
| `--mi-green-100`, `--mi-green-500`, `--mi-green-700` | `#dff2dc`, `#44633f`, `#21381d` | Success snackbar, publish button, fulfillment status |
| `--mi-info-background-color`, `--mi-success-background-color` | `#5c899c`, `#5b9762` | `Box` info and success variants |
| `Background` component (no variable) | `rgba(0, 0, 0, 0.6)` | `Modal` backdrop |

### Spacing

Values are points on mobile and CSS pixels on the web (16 px root).

| Mobile token | Web variable or value | Light | Dark | Use |
| --- | --- | --- | --- | --- |
| `spacing.xxs` | `0.125rem` | 2 | same | Fine offsets between stacked lines, filter pill side padding |
| `spacing.xs` | `0.25rem` | 4 | same | Chip vertical padding, compact button padding, cover to artist line |
| `spacing.sm` | `0.5rem` | 8 | same | Chip horizontal padding, chip gap, input and button vertical padding, row gaps, cover to title |
| `spacing.md` | `0.75rem` | 12 | same | Grid column gap, input and button horizontal padding, header button gap, page title margins |
| `spacing.lg` | `1rem`, `--mi-side-paddings-small` | 16 | same | Tag list margin, modal, menu and form padding |
| `spacing.xl` | `1.5rem` | 24 | same | Space after a form field, album title top padding |
| `spacing.xxl` | `2rem`, `--mi-side-paddings-normal` | 32 | same | Space between sections, list footer spinner margin |
| `gutter` | `--mi-side-paddings-xsmall` | 8 (`spacing.sm`) | same | Screen side padding at phone width |

### Radius

| Mobile token | Web variable or value | Light | Dark | Use |
| --- | --- | --- | --- | --- |
| `radius.sm` | `--mi-border-radius` | 3 | same | Buttons, inputs, notice and empty state boxes, search cards, menu links |
| `radius.md` | `--mi-border-radius-focus` | 8 | same | Album purchase dialog card. Web: focused inputs, `rounded` buttons, phone-width modal sheet corners |
| `radius.lg` | `--mi-border-radius-x` | 15 | same | Tag chips, top padding of the modal title bar |
| `radius.pill` | `9999px` | 9999 | same | `rounded` and icon-only buttons, play circles, avatars, filter pills |

### Touch target

| Mobile token | Web variable | Light | Dark | Use |
| --- | --- | --- | --- | --- |
| `touchTarget` | `--mi-touch-target-min` (30px) | 44 | same | Minimum hit area for every control, minimum height for inputs, track rows, menu links and search rows |

## Type scale

Body text uses the system font on both apps. The web stack (`--mi-font-family-stack`) starts with `system-ui`, and mobile sets no font family, which gives San Francisco on iOS and Roboto on Android. `fonts.display` is Cubano Sharp, bundled from the web's `client/public/fonts/cubano-sharp.otf` and loaded in `app/_layout.tsx`. Use it only where the web uses `SplashTitle`: the splash heading and the home section titles ("Explore music", "Sustained by", "Mailing list").

| Mobile style | Size / line height | Weight | Web source at 390 px | Use |
| --- | --- | --- | --- | --- |
| `type.display` | 28 / 35, `fonts.display` | 400 | `SplashTitle`: Cubano, 1.75rem, line height 1.25 | Home section title "Explore music" |
| `type.pageTitle` | 32 / 40 | 400 | `h1` at <= 768 px | Page titles: login, tag, collection and wishlist screens |
| `type.title` | 24 / 26.4 | 600 | Release `h1` in `ItemViewTitle` (fluid, 24 at 390 px) | Release, track and now playing titles |
| `type.heading` | 20.8 / 28.8 | 400 | `h2` at <= 768 px, `Modal` title | Modal and search titles, in-page headings such as "About", the menu's user name |
| `type.label` | 16 / 16, uppercase | 400 | `SectionHeader` heading (`h3.h5`) | Section labels such as "RECENT RELEASES", in `colors.accent`. The track page's "Lyrics" and "About this track" labels start from it |
| `type.body` | 16 / 24 | 400 | Body text and paragraphs | Body copy, inputs, button labels, menu links, empty states |
| `type.small` | 14 / 21 | 400 | `--mi-font-size-small`, artist links | Track titles and index, artist bylines, inline errors, notice messages |
| `type.caption` | 12.8 / 19.2 | 400 | `<small>` | Release dates, compact button labels |
| `type.xsmall` | 12 / 16 | 400 | `--mi-font-size-xsmall` | Track durations and contributors, player times, search group headings, filter pills |
| `type.cardTitle` | 14 / 19.25 | 400 | `ReleaseCard` title | Release grid titles |
| `type.cardMeta` | 12 / 18 | 400 | `ReleaseCard` artist link | Release grid artist names, in `colors.accent`. The footer title, artist and time lines |
| `type.chip` | 12.8 / 16 | 400 | `Pill` (0.8rem) | Tag chips |
| `type.formLabel` | 17.6 / 26.4 | 600 | Login form labels | Form labels |
| `type.large` | 19.2 / 22.4 | 400 | Artist name `h1`, big buttons (1.2rem) | Artist name (with weight 600), "Roster" and "Releases" tabs, `Button` size big |
| `type.listItem` | 15.2 / 24 | 400 | Search result rows (0.95rem) | Search result rows |

Measured elements without a style of their own start from the nearest style:

| Element | Web at 390 px | Mobile |
| --- | --- | --- |
| Track row | title 14 on a 28 line, index 14, duration 12 weight 700 | `type.small` for title and index, `type.xsmall` weight 700 for the duration |
| Player title | 12 / 18, weight 600 | `type.xsmall` with `lineHeight: 18`, `fontWeight: "600"` |
| Player meta | 10.4 | `fontSize: 10.4` |
| Track section label | "Lyrics" and "About this track" 16 / 20 uppercase, 0.05em tracking, secondary color. "Credits" 12 / 15 bold, same tracking | `type.label` with `lineHeight: 20` and `letterSpacing: 0.8`, then `type.xsmall` with weight 700, `lineHeight: 15` and `letterSpacing: 0.6`, both in `secondaryText` |
| Track lyrics | 16 / 26 italic, line breaks kept | `type.body` with `lineHeight: 26` and `fontStyle: "italic"` |
| Track credits lines | 14 / 20 in the secondary color, 6 between lines, links underlined | `type.small` with `lineHeight: 20` in `secondaryText`, underlined links in the same color |

Web heading defaults at <= 768 px, for elements without a measured value: `h1` 32 / 40, `h2` 20.8 / 28.8, `h3` 19.2, `h4` 20.8, `h5` 19.2 (16 at <= 430 px), `h6` 17.6.

- `type` styles carry no color. Pair them with `ThemedText` or a color from `useColors()`.
- Web headings use weight 400. Use 600 only where the web does: the release title, form labels, the artist name, the player title and search group headings.

## Spacing and layout

| Pattern | Mobile | Web source |
| --- | --- | --- |
| Screen side padding | `gutter` (8), the web page gutter at 390 px | `--mi-side-paddings-xsmall` at <= 768 px |
| Release cover | Square, window width minus 2 x `gutter` (372 at 390) | Release page cover |
| Release grid | 2 columns, `spacing.md` (12) column gap, `spacing.lg` (16) below each card | `TrackgroupGrid` at <= 768 px (181 px columns at 390), `ReleaseCard` |
| Grid card | Cover, `spacing.sm` (8), title, `spacing.xs` (4), artist link | `ReleaseCard` |
| Page title | `type.pageTitle` with `spacing.md` above and below | Profile `h1` (margin 0.7rem 0) |
| Between sections | `spacing.xxl` (32) | `SectionHeader` top margin (2rem) |
| Section label | 14 padding above, 10 below, then `spacing.sm` (8) to the content | `SectionHeader`: 0.85rem and 0.65rem padding, 0.25rem margin, plus the grid's 0.25rem top padding |
| Track page sections | `spacing.xxl` (32) above the first, under a 44 pt track row. Then `spacing.xxl`, a 1 pt `border` rule and `spacing.xl` (24) between sections. `spacing.md` (12) from a label to its content, `spacing.sm` (8) for "Credits" | `TrackSections`: 2.5rem above the first, under a 36 px row. Then 2rem, a 1 px tint-x rule and 1.5rem between sections. 0.75rem from a label to its content, 0.5rem for "Credits" |
| Tag chip list | `spacing.sm` (8) gap, `spacing.lg` (16) above and below | `TrackGroupPills` |
| Track row | 44 minimum (`touchTarget`), `gutter` left padding and `gutter` + `spacing.md` right padding, 28 index box, `spacing.sm` gaps | `TrackRow`: 36 tall, 4 vertical padding, 28 line |
| Form column | 300 wide and centered, `spacing.lg` (16) side padding, 10% of the window height above | Login page, `--mi-container-small` |
| Form field | Label, `spacing.sm` (8), input, `spacing.xl` (24) before the next field | `FormComponent` |
| Modal title bar | `radius.lg` (15) top padding, `spacing.lg` sides, `spacing.sm` bottom | `Modal` header, sheet padded by `--mi-border-radius-x` |
| Modal content | `spacing.lg` (16) padding | `Modal` at <= 576 px |
| Screen header | 50 tall, `gutter` side padding | `Header` |

## Radii and borders

Borders are 1 pt in `colors.border`, which holds the same value as `tintX` (the web's `--mi-border` is `solid 1px var(--mi-tint-x-color)`). The edges of the screen header, the footer and the artist page strip use `StyleSheet.hairlineWidth`. Mobile has no shadow tokens: where the web draws a shadow (header, player bar), mobile draws a hairline.

| Element | Radius | Border |
| --- | --- | --- |
| Solid button | `radius.sm` | None |
| Outlined button | `radius.sm` | 1 pt in the label color (`accent`) |
| Icon-only button (`onlyIcon`) | `radius.pill`, 30 pt circle | 1 pt `accent` when outlined |
| Play/pause circle | `radius.pill`, 40 in the footer, 64 on now playing | 1 pt `accent` |
| Release play button | `radius.pill` | 1 pt `button` (`disabled` without playable tracks) |
| Release purchase button | `radius.pill` | 1 pt `accent` |
| Input | `radius.sm` | 1 pt `border`, 1 pt `accent` on the search input |
| Notice box | `radius.sm` | 4 pt left rule in `alertBorder` |
| Empty state box | `radius.sm` | 1 pt `tintX` on Collection, none on Wishlist |
| Search card | `radius.sm` | 1 pt `border` |
| Tag chip | `radius.lg` | 1 pt `tintX`, `coverChipBorder` on the search overlay |
| Avatar | `radius.pill` | None |
| Covers and artwork | 0 | None |
| Screen header | 0 | Hairline bottom edge in `border` |
| Modal title bar | 0 | 1 pt `border` under a titled bar |
| Footer | 0 | Hairline top edge in `playerShadow`, and the same hairline above the nav row while a track shows |

## Component inventory

Web paths are relative to `client/src/components/`. Status describes the mobile code today.

| Web component | Mobile counterpart | Status |
| --- | --- | --- |
| `common/Button.tsx` | `components/Button.tsx` | Matches, with the differences below |
| `common/Pill.tsx` in `TrackGroup/TrackGroupPills.tsx` | `TagPill` (`tint`, `cover`), `TagPillList` | Matches |
| `TrackGroup/PurchaseAlbumModal.tsx` | `AddAlbumButton` | Matches the label and its order: "Add to collection" without a price, "Back this project" for an all-or-nothing fundraiser, "Pre-order", "Name your price" at 0, otherwise "Buy". The tap opens the free release dialog only without a price, otherwise the "Purchase Info" card or the email flow |
| `common/DownloadAlbumButton.tsx` | `DownloadButton`, `app/downloadModal.tsx` | Matches the formats, their order and labels, the build wait and the strings. Without track downloads, the purchase-link token and the fixed and dropdown variants |
| `Profile/UserNotificationFeed/FilterGroup.tsx` | `FilterGroup`, used by `app/wishlist.tsx` | Matches, without the `overlay` variant, `compact` size and `noMargin` |
| `Player/index.tsx`, `PlayingTrackDetails.tsx`, `PlayerActions.tsx` | `Footer` | Matches, with the [platform differences](#intentional-platform-differences) |
| `Header/Header.tsx`, `common/Logo.tsx` | `ScreenHeader`, `HeaderButton`, `BackButton`, `MirloLogo`, `SearchButton`, `MenuButton` | Matches, without the Donate button |
| `common/SectionHeader.tsx` | `SectionHeader` in `components/ScreenHeader.tsx` | Matches |
| `common/TrackList/TrackRow.tsx` | `TrackItem` in `PlayPauseWrapper`, `FavoriteTrackButton` | Matches, with 44 pt rows |
| `TrackGroup/TrackSections.tsx`, `TrackGroup/TrackCredits.tsx` | `TrackSections` in `app/artist/[id]/album/[slug]/tracks/[trackId].tsx` | Matches "Lyrics", "About this track" (plain text) and "Credits": length, place in the release, release date, credited artists with roles, license, ISRC. Without the section links, the purchase button, Flag content, the artist card and the other releases strip |
| `common/ReleaseCard.tsx` in `TrackgroupGrid` | `TrackGroupItem`, `useGridColumnWidth()`, `CollectionPurchase` | Matches |
| `common/Box.tsx` | `ErrorNotification` (warning), `CollectionEmpty` (empty state, `bordered` on Collection only) | Matches |
| `common/Modal.tsx`, `ConfirmDialog.tsx` | Modal routes with `DismissModalBar`, the `deleteAccount.tsx` button row | Matches, with native presentation |
| `common/CommandSearch/CommandSearch.tsx` via `Header/HeaderSearch.tsx` | `app/search.tsx`, `SearchHeader`, `SearchInput`, `SearchItem`, `SearchGroupHeading` | Matches, without filters or "More results" |
| `Header/Menu.tsx`, `Header/MenuLink.tsx` | `app/menu.tsx` with `MenuLink` and `Separator` | Matches |
| `Footer.tsx` link columns ("Mirlo", "Legal", "Connect") | `app/about.tsx` | Matches: 14 / 21 bold headings, 14 pt underlined accent links with brand icons, two columns, 44 pt rows. The web route `/pages/about` redirects to docs.mirlo.space |
| `Artist/ArtistHeaderActionsStrip.tsx`, `ArtistTourDates.tsx`, `ManageArtist/ArtistFormLinks.tsx`, the bar in `ManageArtist/ManageArtistDetails/ManageArtistAnnouncement.tsx` | The strip, the announcement bar and the footer sections in `app/artist/[id]/artist-page.tsx` | Matches, see [Artist page](#artist-page) |
| `Artist/ArtistSquare.tsx`, `Artist/ArtistFallbackComposite.tsx` | `ArtistTile` in the roster tab of `app/artist/[id]/artist-page.tsx` | Matches, see [Artist page](#artist-page) |
| `common/Input.tsx`, `FormComponent.tsx`, `LogInForm.tsx`, `EmailVerification.tsx` | `app/login.tsx` | Sign-in happens on mirlo.space, see the login [platform differences](#intentional-platform-differences) |
| `common/Spinner.tsx`, `LoadingSpinner.tsx`, `FullPageLoadingSpinner.tsx` | `ActivityIndicator` in `colors.accent` | Matches: the web artist, release and track pages also load behind a centered spinner |
| `common/Snackbar.tsx` | None | `ErrorNotification` covers request errors |
| None | `app/now-playing.tsx` with `Player` | Mobile only |
| `common/ScrollRail.tsx` in `TrackGroup/RecommendedAlbums.tsx` and `TrackGroup/ReleaseArtistBlock.tsx` | `app/playNext.tsx`, `PlayNextPrompt` | Mobile only screen, see [Modal](#modal) for its rail titles |

### Button

`Button` takes `title` or `children`, `onPress`, `variant`, `size`, `rounded`, `onlyIcon`, `startIcon`, `endIcon`, `disabled`, `loading`, `fullWidth`, `style`, `textStyle` and the accessibility props.

| Variant | Web look and use | Mobile `Button` and use |
| --- | --- | --- |
| Default (`solid` on mobile) | `--mi-button-color` fill, `--mi-button-text-color` text. "Log in", "Sign up", "More releases" | `button` fill, `buttonText` label. "Log in with Mirlo", "Log out", "Play album", purchase modal actions, "Delete account" |
| `outlined` | 1 px border and text in the button color, bold. "Browse tags", "View all artists" | 1 pt border and label in `accent`, weight 700. "Cancel", "Close", the wishlist circle and the release purchase button |
| `link` | Button color text, underlined, no padding | `accent` label, underlined, no padding. "Sign up" under the login form |
| `transparent` | Button color text and icon, bold, no border. Header and player icon buttons | `accent` label, weight 700, no border. The artist page strip buttons (Dates, About, Links), with a `text` label, weight 400 and uppercase |
| `dashed`, `pill`, `chip` | Artist management, embed widgets, artist header chips (`ArtistButton`) | Not used on mobile |

- Sizes: the web default is 16 px text with 8 by 11.2 padding (40 tall), `compact` is 12.8 px with 4.8 by 8, `tiny` is 12.8 px and 24 tall, and `big` is 19.2 px with 16 by 20.8. Mobile snaps these to the scale: default `type.body` with 8 by 12 (40 tall), `compact` `type.caption` with 4 by 8, `big` `type.large` at a 19.2 line with 16 by 24.
- Modifiers: web `rounded` sets radius 8, `onlyIcon` makes a circle (30 px at <= 768 px), and `buttonRole="warning"` uses `--mi-warning-color`. Mobile `rounded` uses `radius.pill`, `onlyIcon` makes a 30 pt circle, `fullWidth` stretches the button, and icons take the label color and size.
- States: web hover dims solid buttons and fills outlined and transparent ones, disabled sets opacity 0.6, and `isLoading` swaps the start icon for `LoadingSpinner`. Mobile shows opacity 0.6 on iOS and a `tintX` ripple on Android while pressed. Disabled solid buttons get a `disabled` fill with an `inactive` label, and other variants a `disabled` label and border. `loading` hides the label behind a spinner in the label color and sets `busy`. `hitSlop` brings every button to 44.

### Tag chip

| | Web `Pill` in `TrackGroupPills` | Mobile `TagPill` |
| --- | --- | --- |
| Size | 26 tall, padding 4 by 8, text 12.8 / 16 | Same with `type.chip`, plus `hitSlop` of 9 above and below and 4 at the sides (44 tall) |
| `tint` | Accent text, tint fill, 1 px tint-x border, radius 15 | `accent`, `tint`, `tintX`, `radius.lg`. Release tags on the album screen |
| `cover` | 80% black fill, white text, 25% white border | `coverChip`, `coverChipText`, `coverChipBorder`. Popular tags on the search overlay |
| List | Wrapping row, gap 8, margin 16 above and below | `TagPillList`: gap 8, 9 padding plus 7 margin above and below, so Android keeps the slop inside the parent |
| States | Hover: tint-x fill. Links to `/releases?tag=` | Pressed: `tintX` fill on iOS, `tintX` ripple on Android. `link` role, opens `/tags/[tag]` |

### Filter group

| | Web `FilterGroup` on the wishlist page | Mobile `FilterGroup` in `app/wishlist.tsx` |
| --- | --- | --- |
| Options | Radios "All", "Albums" and "Tracks" under the h1, in a fieldset with a screen-reader legend "Filter wishlist" | Same strings from `profile.wishlistFilter*`. `radiogroup` role labeled with the legend, `radio` pills with the `checked` state |
| Size | 26 tall, padding 4 by 10, text 12 / 16, 1 px border, full radius, gap 4 | `type.xsmall`, `spacing.xs` by `spacing.sm` + `spacing.xxs` padding, 1 pt border, `radius.pill`, `spacing.xs` gap, plus `hitSlop` of 9 above and below and 2 at the sides (44 tall) |
| Selected | `--mi-button-color` border and text, weight 600, `--mi-button-tint-color` fill | `accent` border and text, weight 600, `tint` fill |
| Not selected | `--mi-tint-x-color` border, `--mi-secondary-text-color` text (the text color by default) at weight 400, no fill | `tintX` border, `text` at weight 400, no fill |
| Spacing | 12 under the h1, 16 below the pills | Same. The group pads by the slop and takes it back in margin, so Android keeps the slop inside the parent |
| States | Hover: border and text in the text color on pills that aren't selected | Pressed: `tintX` fill on iOS, `tintX` ripple on Android |

### Player bar

| | Web `Player` | Mobile `Footer` |
| --- | --- | --- |
| Size | 59 tall | Idle: the 56 nav row. Playing: 6.4 progress line, a 64 player row (48 art, `spacing.sm` padding above and below), a hairline divider and the 56 nav row, 126.4 plus one hairline in all. The bottom inset comes on top of both |
| Colors | `--mi-fixed-bg-color` and `--mi-fixed-fg-color` by page tone: off-white on light pages, `#111` on dark | `playerBackground` by system theme |
| Edge | Drop shadow, 1.6 px blur, foreground at 30% | Hairline top border in `playerShadow`, and the same hairline between the player row and the nav row |
| Progress | 6.4 accent fill on the top edge, 16 px hit area, `slider` role, 5 s and 30 s keyboard steps | 6.4 accent fill, 16 pt hit area on top of the content's top edge. The art and title button gives up its top 1.6 pt, the transport buttons keep their full area. Drag to seek, `adjustable` role with 10 s steps |
| Track info | 48 px art, title 12 / 18 weight 600, meta 10.4. At phone width the by-line ends with `ElapsedTime`: right-aligned "00:11 / 03:12" in tabular figures, the total at 60% opacity, 8 px gap | 48 pt art on the left, then the title over the artist, both `type.cardMeta`: the title in `text` at weight 600, the artist in `secondaryText`. Each line is a `MarqueeText` and scrolls on its own when it overflows. The artist line ends with the elapsed and total time (`FooterTime`): `formatTime`, `type.cardMeta`, tabular figures, one `secondaryText` color, right-aligned after a `spacing.sm` gap. The artist marquee shrinks to make room, down to nothing at 2x text on a 320 pt phone, where the time then ellipsizes. Screen readers skip the time, because the progress bar reports the position. The art and both lines form one button that opens now playing, also when the track has no art |
| Controls | Skip: 30 px buttons with 22 px `MdSkipPrevious` and `MdSkipNext`. Play/pause: 40 circle, 1 px accent border, 17.6 glyph (`VscPlay`, `TfiControlPause`) | Skip: `MaterialIcons` at 22 in 44 pt buttons. Play/pause: 40 circle, 1 pt `accent` border, Ionicons `play-outline` and `pause-outline` at 18. Previous, play/pause and next sit on the right of the player row at every width |
| Navigation | None | Recent Releases, Your Collection, Your Wishlist: Ionicons at 26, filled in `accent` when active, outlined in `inactive` otherwise. The 56 nav row sits below the player row with `gutter` side padding. Each button takes a third of the row and the full 56 height, with the icon centered |
| Visibility | Shown while a track is loaded | The player row and the divider show while a track is loaded, except on `/now-playing`. The nav row always shows, alone while idle |
| Pressed | Hover only | Opacity 0.6 on iOS. On Android a ripple in `border`: borderless (radius 22) on the buttons, bounded over the art and title, which are one button |
| Extras | `PlayerActions`: floating wishlist, support and buy buttons. Loop and shuffle hide at <= 576 px | None |
| End of queue | Stops on the last track, unless the queue loops | With repeat off, playback stops on iOS and Android: the player pauses and rewinds to the first track, which stays loaded |
| Play next | None | Once the queue has ended and something can follow it, a 44 pt row at the top of the footer, above the progress line, with a hairline `playerShadow` divider below: "Play next" in `type.small` and `accent`, an Ionicons `chevron-forward` at 16 on the right, `gutter` side padding. A `button` named "Play next suggestions", with the hint "Opens releases to play next", that opens the Play next modal. Hidden on now playing and on Play next, gone once anything plays |

`app/now-playing.tsx` (mobile only) shows `DismissModalBar`, the centered cover at the container width minus 2 x `gutter`, or smaller so the rest of the screen fits without scrolling (`coverSize`, 120 pt at the least, below that the screen scrolls), a `Slider` (`accent` fill, `tintX` track), times in `type.xsmall` and `secondaryText` with tabular figures, the title in `type.title`, album and artist links in `type.small` and `accent` on 44 pt rows (plain `type.small` text when the track lacks an id the link needs), and `Player`: Feather shuffle and repeat at 22 (`accent` on, `inactive` off), `MaterialIcons` skip at 36, and a 64 pt play circle with a 1 pt `accent` border and an Ionicons glyph at 28. When the footer's Play next row would show, an outlined `rounded` "Play next" `Button`, named "Play next suggestions", with a `chevron-forward` end icon sits centered under `Player`, `spacing.lg` above. It closes now playing, then opens Play next.

### Screen header

| | Web `Header` | Mobile `ScreenHeader` |
| --- | --- | --- |
| Size | 50 tall, sticky, 8 side padding | 50 tall below the top inset, `gutter` side padding, `spacing.md` between buttons |
| Fill and edge | Page background, `box-shadow: 0 1px 5px rgba(0, 0, 0, 0.1)` | `header` fill, hairline bottom border in `border` |
| Left | Logo, 32 px, pink | Home, collection and wishlist: `MirloLogo` (32, `accent` circle, `buttonText` glyph), scrolls the list to the top. Pushed screens: `BackButton` (FontAwesome5 `chevron-left` at 20 in `accent`) |
| Right | Donate now, search (`FaSearch` 20), log in (`FaUserAlt`) or menu (16 by 14 bars), 30 px buttons, all pink | `SearchButton` (`search` at 20) and `MenuButton` (`user-alt` at 16 signed out, the web's three-bar SVG signed in), in `accent`, in 30 pt `HeaderButton`s with `hitSlop` up to 44. The menu screen shows a close X here |
| States | Hover: tint fill | Pressed: opacity 0.6 on iOS, borderless `tintX` ripple on Android |

### Track row

| | Web `TrackRow` at phone width | Mobile `TrackItem` |
| --- | --- | --- |
| Size | 36 tall: 4 vertical padding, 28 line height | 44 minimum, `gutter` left padding and `gutter` + `spacing.md` right padding, `spacing.sm` gaps |
| Index | 14 px in a 28 box, play glyph on hover, pause glyph while playing | `type.small`, centered in a 28 box like the web. The trailing heart has no web counterpart. The row adds `spacing.md` of right padding so the heart's margin matches the digit's inset |
| Title | 14, co-authors after it | `type.small`, wraps, contributors below in `type.xsmall` and `secondaryText` |
| Trailing | Duration 12 bold, 28 px options menu (wishlist, links, embed, lyrics, download) | Duration in `type.xsmall` weight 700, then the wishlist heart when signed in: the release's outlined `onlyIcon` `Button` (30 pt circle, Ionicons `heart` at 16 in `accent`, "Add to wishlist" or "Remove from wishlist") |
| States | Playing: weight 600. Not playable: opacity 0.6. Hover: tint-x fill | Playing: title in `accent`, weight 600. Not playable: opacity 0.6 and disabled. Pressed: opacity 0.6 on iOS, `tintX` ripple on Android |
| Accessibility | Play and pause buttons in the index box | `button` role with `selected` and `disabled` state. The wishlist heart sits outside the row button so screen readers reach it |

### Release grid item

| | Web `ReleaseCard` in `TrackgroupGrid` | Mobile `TrackGroupItem` |
| --- | --- | --- |
| Layout | 2 columns at phone width: 181 px columns, 12 gap, 8 gutters, 16 below each card | `numColumns={2}`, `useGridColumnWidth()` for the column width, `spacing.md` gap, `gutter` padding, `spacing.lg` below each card |
| Cover | Square, full column width, no radius | Square, 600 px image, `tint` placeholder |
| Title | 14 / 19.25, weight 400, text color, one line, 8 below the cover | `type.cardTitle`, one line, `spacing.sm` above |
| Artist | 12 / 18 link in the button color, one line | `type.cardMeta` in `accent`, one line, `spacing.xs` above. `showArtist={false}` drops it on the artist page |
| Link | Release page | Album screen, or `href` when set. `CollectionPurchase` points purchased and favorited tracks at the track screen |
| Track caption | None, `TrackCard` shows the title only and the hover label says "Go to track" | `caption`, "Track" (`sales.track`), under the title in `type.cardMeta` and `secondaryText`. Wishlist tracks only, so a track and its single-track release read differently |
| Wishlist actions | Overlay on the cover: wishlist heart, then play | `actions` under the card and outside the link, so each control stays reachable to screen readers: the remove control (`WishlistButton` for a release, `FavoriteTrackButton` for a track), then the filled play circle (`PlayFeaturedButton`), `spacing.lg` apart in a 44 pt row at the bottom of the card, so rows stay level across a grid row. A release plays whole and a track alone, and the circle shows pause while its track plays. Wishlist only |
| Collection actions | None | `actions` under the card of an owned release: the outlined `onlyIcon` Download circle (`DownloadButton`) in a 44 pt row, which opens the download dialog. Releases only, not tracks or the wishlist |
| States | Hover shows play, buy and wishlist actions over the cover | Pressed: opacity 0.6 on iOS, foreground `tintX` ripple on Android. `link` role, labeled with title, artist and caption |
| Deleted release | Empty grayscale square, title and artist as plain text, no link or actions, tooltip "This album was deleted by the artist" | A release with `deletedAt` (a wishlist still lists it): empty `tint` square, title and artist in `secondaryText`, the tooltip's text (`playableCover.deletedByArtist`) as the caption with no line cap. No link, ripple or actions, and screen readers get one element labeled with title, artist and that text |

### Artist page

| | Web | Mobile |
| --- | --- | --- |
| Announcement | `AnnouncementWrapper`: a full-width bar between the header and the artist name, 16 padding, 16 / 24 Markdown with underlined links, the full text, in the artist's colors | A bar between the banner and the name row: `button` fill, `buttonText` text and links (the instance palette stands in for the artist's colors, 5.5:1 in both themes), 16 padding, the Markdown and `linkifyUrls` of the About section. Cut at four lines, scaled with the text size, with a "Read more" / "Show less" toggle under it (`ReadMore`: a compact `link` `Button` in `buttonText`). Hidden when the text is blank |
| Strip | Dates, About and Links buttons, then contact, RSS and share icons | `transparent` compact buttons for Dates, About and Links when the artist has them, in that order, then share. Each scrolls to its section. The row wraps at large text sizes |
| Sections | A modal for Dates and About, a page for Links | The list footer, under both tabs: Tour dates, About and Links, `spacing.xxl` (32) apart, each under a `type.heading` heading. Only the sections the artist has |
| Tabs | `ArtistTabs`: the visible tabs in the artist's `properties.tabOrder`, each label in the button color at 1.2rem, 1rem apart, over a 4 px bottom border that is transparent on inactive tabs and the button color on the active one. The first visible tab shows at the artist's address. A label's Releases tab lists every release of every artist on it (`GET v1/labels/{slug}/trackGroups`), newest first, each card with the artist's name | Roster and Releases in `type.large` and `accent`, `spacing.lg` (16) apart, each over a 4 pt rule (`TAB_RULE`): `accent` on the active tab, `transparent` on the other. `spacing.lg` above and below. Titles: `properties.titles.roster` or "Roster" (`artist.roster`), `properties.titles.releases` or "Releases" (`artist.releases`). An artist without a roster keeps the single Releases label, with the `header` role. A label with a roster gets a `tablist` of `tab` elements, each with `selected` state and a 44 pt target by hit slop. The order follows `tabOrder` (`sortTabsByOrder`) and a tab it leaves out goes last. Roster shows when the label has artists, Releases when the artist has releases of its own or the label list has results or is still loading. The first tab shows on arrival and a tap swaps the list in place, between the same header and footer. A label's Releases list is `queryLabelTrackGroups` with `showArtist`: a spinner while it loads, the label's own releases if it fails |
| Roster | A tab on a label profile that has artists, titled by `properties.titles.roster` or "Roster" (`artist.roster`). `ArtistSquare` tiles in a 2 column `TrackgroupGrid` at phone width, in the API order. A square shows the avatar (300 px), else the background (625 px), contained. Without either, `ArtistFallbackComposite` shows up to four release covers (300 px) with a 2 px gap on the tint color: one fills the square, two sit side by side, three or four make two rows, and none leaves an empty square. The name is a 12 / 18 link in the button color without underline, one line, in a 40 px block under the image, 16 px below each square | A tab beside Releases, titled the same way and placed by the label's `tabOrder`. It comes first when `tabOrder` lists it first or is missing. Only for a label (`type` `LABEL`, or `isLabelProfile` from servers before 2026-12-10) with `user.artistLabels` filled, because the API sends the owner's roster on every profile the owner has. `ArtistTile` fills the same 2 column list as the releases, at the Release grid's column width (`useGridColumnWidth()`), `spacing.md` gap and `spacing.lg` below each tile. The image rules and the 2 pt composite gap are the web's, on a `tint` square. The name is `type.cardMeta` in `accent`, one line, `spacing.sm` (8) under the image in a 40 pt minimum block. One `link` per tile labeled with the artist's name, with the images hidden from screen readers. Opens the artist page, also on another source |
| Tour date row | A 56 wide box with the short month over the day, the location in 14 weight 500, the long date in 12 `secondaryText`, a solid "Get tickets" button, "Event page" once the date has passed | The same box (`radius.sm`, 1 pt `border`), the location in `type.small` weight 500, the long date in `type.xsmall` and `secondaryText`, then "Get tickets" or "Event page" as an underlined `accent` `type.small` line. Rows keep the API's order, as the web does. A row with a ticket link is one `link` element, 44 pt minimum. The day is the UTC day the API stores |
| Link row | A card per link with a brand icon and its label, every link including those left out of the header | A 44 pt row per link in underlined `accent` `type.body`, every link, labeled like the web (the artist's label, "Email", the link type) with the host as the fallback, also for the generic "Website" type. Legacy `links` come first. Opens in the browser, mail in the mail app. No brand icons |

### Notices and errors

| | Web | Mobile |
| --- | --- | --- |
| Notice | `Box` success, info and warning: color at 30% over the background, 4 px left rule, radius 3, text color, padding 8 by 11.2 at <= 768 px | `ErrorNotification`: `alert` fill, 4 pt `alertBorder` rule, `radius.sm`, padding 8 by 12, title in `type.body` weight 600 ("Something went wrong" from `trackGroupCard.error`, "Connection Issue" for a connection failure), message in `type.small`, `alert` role on the title and message together, announced with `announceForAccessibility` when the box appears, dismiss X (FontAwesome5 `times` at 16) with `hitSlop` up to 44. With `onRetry` a compact `Button` "Try again" (`emailConfirmation.tryAgain`) sits under the text, outside the `alert` element. It's outlined with no solid button beside it, since a solid one would outweigh the notice, and its label and border are in `text` because `accent` is under 4.5:1 on `alert`. `retrying` sets `loading` on it, which makes it busy and disabled, and the box announces again after a failed retry. `deleteAccount.tsx` uses the same box for its warning |
| Field error | 14 px `--mi-red-700` text with `role="alert"`. `FormError`: warning fill, white text, padding 8 by 16 | `type.small` in `danger` under the input |
| Toast | `Snackbar`: warning (`#f2897a`, black text), error (pink, white), success (`--mi-green-500`, white bold), radius 4 | None |

### Modal

| | Web `Modal` at <= 576 px | Mobile |
| --- | --- | --- |
| Presentation | Bottom sheet, full width, radius 8 on the top corners, slide up over 300 ms, backdrop `rgba(0, 0, 0, 0.6)`. `size="small"` is 90% wide and centered | Native modal routes (`presentation: "modal"`, slide from bottom): now playing, Play next, menu, about, delete account, purchase, play limit and verification flows. The album purchase dialog is a React Native `Modal` card on `scrim` (`radius.md`, `spacing.lg` padding and gap) |
| Header | Title `h2` (20.8 / 28.8), close button (`FaTimes`), 1 px tint-x border under a title | `DismissModalBar`: optional title in `type.heading` (85% wide at most), FontAwesome5 `times` at 20 in `text` in a 30 pt `HeaderButton`, 1 pt `border` under a titled bar. Without a title the X sits on the right |
| Content | Padding 16 on the sides and bottom | `spacing.lg` padding |
| Dismiss | Close button, backdrop tap, Escape, focus trap | Close button, swipe down on iOS, back on Android |
| Confirm | `ConfirmDialog`: right-aligned row, outlined Cancel then solid confirm, 8 apart, 24 above | `deleteAccount.tsx`: the same row with `Button`s, then `Alert.alert` with a destructive action |
| Download | `DownloadAlbumButton`: "Download" title, "Download FLAC" once a format is picked, the question over seven format buttons, a spinner while the zip builds, then Download and "Choose another format" | `app/downloadModal.tsx`: the same steps and titles, centered text, outlined full-width format buttons `spacing.md` apart, an `accent` spinner, a solid Download and an outlined "Choose another format". iOS saves the zip to the cache and opens the share sheet, Android hands the link to the browser. Failures show `trackGroupCard.downloadFailed` in `danger` under the buttons |
| Play next | None. The release page shows "{{artistName}} recommends" and "Other releases by {{artistName}}" as snapping `ScrollRail`s | `app/playNext.tsx`, titled "Play next", for the release of the track that ended the queue, kept while a suggestion plays, in this order: the artist's picks ("Recommended by {{artistName}}"), up to 20 other releases by the artist ("Other releases by {{artistName}}"), then up to 10 "Similar releases" from its first three tags, on the default instance only. A release shows once, in its first section, and only once it's out. Each section is a `header` in `type.body` weight 600 over a horizontal rail of `TrackGroupItem` cards at 42% of the modal's width, `spacing.md` apart and `spacing.lg` in, snapping card by card, each with the filled play circle (`PlayFeaturedButton`) in a 44 pt row under it to play the whole release. A cover tap closes the modal, then opens the release. A large `accent` spinner until every list settles, one `type.body` line in `secondaryText` when nothing is left |

### Search overlay

| | Web `CommandSearch` | Mobile `app/search.tsx` |
| --- | --- | --- |
| Surface | `bg-black/85`, dialog `min(90vw, 640px)` wide, 10vh from the top, 12 gap | `overlay` fill with a light status bar, top padding the larger of the inset and 10% of the window height, 20 sides, `spacing.md` gap |
| Header | Title in 20 px semibold white, close button | `SearchHeader`: title in `type.heading` and `coverChipText`, FontAwesome5 `times` at 20 in a 44 pt `HeaderButton` with a `coverChipBorder` ripple |
| Input | 16.8 px, padding 10 by 40, 1 px border (button color on focus), radius 3, search icon on the left | `SearchInput`: 47 tall, 16.8 text, padding 10 by 40, 1 pt `accent` border, `radius.sm`, FontAwesome5 `search` at 16 in `inputText`, trailing spinner or clear X in a 44 pt slot |
| Empty query | Type filter radios | "Search by popular" (`type.label`, `coverChipText`) and `cover` tag chips |
| Results | Card on the page background, radius 3, groups with 12 px semibold uppercase headings, 15.2 px rows with 14 px insets, "More results" link | `SectionList` card (`background`, `radius.sm`, 1 pt border). Groups: Tags, Artists, Releases, Tracks, Labels. `SearchGroupHeading`: `type.xsmall`, weight 600, uppercase, 0.05em tracking, `secondaryText`. `SearchItem`: `type.listItem`, 44 minimum, "Artist · Title", `tint` pressed fill |
| No results | 14.4 px centered message, 24 vertical padding | Card with a centered `type.small` message in `secondaryText`, `spacing.xl` vertical padding |

### Menu

| | Web `Menu` dialog | Mobile `app/menu.tsx` |
| --- | --- | --- |
| Frame | Full-width dialog at phone width, 16 padding, close button at the top right, backdrop `rgba(0,0,0,.5)` | Modal route, `ScreenHeader` with a close X (FontAwesome5 `times` at 20 in `text`), `spacing.lg` padding |
| Links | `MenuLink`: padding 0.5em, radius 3, hover inverts to a text-color fill with an underlined background-color label | `MenuLink`: `type.body`, 44 tall, `radius.sm`, inverts the same way while pressed |
| Groups | 1 px tint-x separators, 8 above and below | 1 pt `tintX` separators, `spacing.sm` above and below, user name in `type.heading` |
| Actions | Solid "Log out" at the bottom | Solid "Log out" (and "Log in" when signed out), `fullWidth`, and a "Delete account" link in `danger` |

### Login

| | Web `LogInForm` | Mobile `app/login.tsx` |
| --- | --- | --- |
| Layout | 300 column on the page background | 300 column, centered, on `background`, below a `ScreenHeader` with `BackButton`, title in `type.pageTitle` |
| Fields | Email and password inputs | None. A `secondaryText` line says the login happens on mirlo.space |
| Submit | Solid, 40 tall, spinner while pending | Solid "Log in with Mirlo" `Button`, `fullWidth`, `loading` while the browser sign-in runs. Errors show in an `ErrorNotification` above it, and closing the browser shows none |
| More | "or" divider, the email code form, password reset and sign up links | Sign up `link` button with the `link` role, `spacing.xxl` above |

### Loading

| | Web | Mobile |
| --- | --- | --- |
| Page | `Spinner`: two expanding rings, 4 px `--mi-lighter-foreground-color`, 80 px (60 small), centered in a 200 px minimum height. `FullPageLoadingSpinner`: tint overlay | `ActivityIndicator size="large"` in `accent`. `collections.tsx` and `wishlist.tsx` show it below the screen header, other screens return it before the header renders |
| In a button | `LoadingSpinner` (`AiOutlineLoading`, one turn per 0.5 s) replaces the start icon | `Button` `loading`: spinner in the label color over the hidden label. `PlayFeaturedButton`: small spinner in `buttonText` |
| Search | Spinner at the end of the input | Small `accent` spinner in the input's trailing slot |
| Next page | Not applicable | Large `ActivityIndicator` in the list footer with `spacing.xxl` above and below |
| Skeleton | `LoadingBlocks`: tint to tint-x shimmer, radius 5, on roster, search and post pages | Not used: no mobile screen maps to those pages |

## Usage rules

### Buttons

- One solid `Button` carries the primary action of a screen or form, such as "Log in with Mirlo" or "Play album".
- `outlined` buttons carry secondary actions beside a solid one, such as "Cancel" next to "Delete account". On the release page the wishlist heart is an outlined `onlyIcon` circle and share is a solid one. The purchase button is an outlined `rounded` button at the right edge of that row, as on the web. An owned release shows the Download button there instead, also outlined and `rounded`.
- `link` buttons sit inside running text or below a form. `transparent` buttons label a strip or toolbar, and header icons use `HeaderButton`.
- The release play button is a solid `rounded` button, 70% wide, with a 1 pt `button` border, as "Play album" is on the web.
- Confirmations follow the web `ConfirmDialog`: a right-aligned row with the outlined cancel first and the solid confirm second, `spacing.sm` apart and 24 above. A destructive action then confirms with `Alert.alert` (`style: "destructive"`). Deleting the account is the exception: `deleteAccount.tsx` opens mirlo.space, which asks for the confirmation. Destructive links use `colors.danger`.

### Forms

- Labels sit above inputs in `type.formLabel` and `colors.text`, with `spacing.sm` below.
- Inputs have a 44 pt minimum height (web 42), an `inputBackground` fill, `inputText` at 16, `spacing.sm` by `spacing.md` padding, a 1 pt `colors.border` border and `radius.sm`, with `inputPlaceholder` placeholders.
- `spacing.xl` separates fields. The submit button is a `fullWidth` solid `Button` below the last field.
- Chain fields with `returnKeyType="next"` and submit from the last one with `returnKeyType="go"`.

| Field | Props |
| --- | --- |
| Email | `keyboardType="email-address"` (or `inputMode="email"`), `autoCapitalize="none"`, `autoCorrect={false}`, `autoComplete="email"`, `textContentType="emailAddress"` |
| Password | `secureTextEntry`, `autoComplete="password"`, `textContentType="password"` |
| Verification code | `inputMode="numeric"`, `autoComplete="one-time-code"`, `textContentType="oneTimeCode"`, as on the web |
| Search | `returnKeyType="search"`, `autoCorrect={false}`, `autoCapitalize="none"`, `autoFocus` |

### Errors

- Field errors: one line of `type.small` in `colors.danger` under the input, with `accessibilityRole="alert"`, matching the web's 14 px `--mi-red-700` text.
- Request and network errors: `ErrorNotification` at the top of the content. There are no toasts.
- A release, track, artist or tag screen whose request fails keeps its header (`ScreenError`), and the home screen keeps its own, with a Try again button in the box. Pulling down or returning from the background tries again too. The box stays during a retry with Try again busy, and a dismissed box stays hidden until the next failure. The release, track and artist screens pass the website's 404 text as `notFound` (`trackGroupDetails.doesNotExist`, `artist.doesNotExist`) and `ScreenError` shows it in `CollectionEmpty`. An artist route with no id shows the same text without a request. Any other failure, and every failure on the tag screen, shows `ErrorNotification`. A failed refresh keeps the loaded content.
- Report failures after a confirmed destructive action with `Alert.alert`.
- Report a web link that can't open with `Alert.alert`, as `openInBrowser` and `openInSystemBrowser` do on Android.

### Empty states

- Grids use `CollectionEmpty` as `ListEmptyComponent`: the web's `Box` with `radius.sm`, 8 by 12 padding and `type.body`. Collection passes `bordered` for the web's 1 pt `tintX` border. Wishlist stays plain like the web and shows the same text under every filter. The header and footer stay in place.
- Search shows its no-results message as a card, matching the web's centered message.
- Other lists show one plain sentence in `type.body` and `colors.secondaryText`, with `gutter` side padding and `spacing.lg` above, as the artist page does.
- Use text only, as the web does.

### Loading states

- Screen load: `ActivityIndicator size="large"` in `colors.accent`, centered below the screen header, as `collections.tsx` and `wishlist.tsx` do.
- Next page: a large `ActivityIndicator` in `ListFooterComponent` with `spacing.xxl` above and below.
- Buttons: pass `loading` to `Button`. It keeps its size, shows a spinner in the label color and sets `disabled` and `busy`. The web keeps the label and swaps the start icon for a spinner.
- Skeletons: none today. A new one follows `LoadingBlocks` with a `tint` to `tintX` shimmer and respects reduced motion.

### Press feedback

Use `Pressable` with a `style` callback, as `Button`, `HeaderButton`, `TagPill` and `Footer` do.

| Platform | Icon buttons | Buttons and surfaces (chips, cards, rows, links) |
| --- | --- | --- |
| Android | `android_ripple` with `borderless: true` and radius 22 in `colors.tintX` or `colors.border` (same value), or `coverChipBorder` on the search overlay. Opacity stays 1 | `android_ripple={{ color: colors.tintX }}`, with `foreground: true` over images |
| iOS | Opacity 0.6 while pressed | Opacity 0.6. Chips switch to a `tintX` fill, search rows add a `tint` fill, and menu links invert to a `text` fill, as the web hover does |

### Icons

- Use the web's glyph when `@expo/vector-icons` ships its set: `FontAwesome5` for `react-icons/fa` (search, `user-alt`, `chevron-left`, `times`), `MaterialIcons` for `react-icons/md` (skip), and Ionicons for `react-icons/io` and `io5` (heart, add).
- Sets with no Expo equivalent get the closest glyph: Ionicons `play-outline` and `pause-outline` for `VscPlay` and `TfiControlPause`, Feather `repeat` and `shuffle` for `RxLoop` and `RxShuffle`, FontAwesome5 `share-alt` for `BsShare`.
- Mobile-only controls, such as the footer navigation, use Ionicons.

### Accessibility

- Give every icon-only control an `accessibilityLabel`, plus an `accessibilityHint` when the label doesn't make the result clear. Both come from `t()`, and so does the `text` of an `accessibilityValue`.
- Set roles: `button` for actions, `link` for navigation to content, `adjustable` for the progress bar, `alert` for errors, `header` for screen titles and section labels, `radiogroup` with `radio` pills for filters.
- Set states: `selected` on the active footer item, the playing track row and active shuffle and repeat, `checked` on the selected filter pill, `disabled` on disabled controls, `busy` while loading. Repeat also reports its mode through `accessibilityValue`.
- Every control gets a 44 pt hit area (`touchTarget`). When the visual is smaller, add `hitSlop` up to 44, and pad the parent by the slop where Android would clip it, as `TagPillList` and `FilterGroup` do.
- Text needs 4.5:1 against its background and icons need 3:1. `inactive` is 3.8:1 on white, so it's for icons and inactive states only. `border` and `tintX` are decorative and sit under 3:1, so the unfilled part of a slider or progress bar uses `track`, which reaches it.
- `__tests__/colors.test.ts` computes the ratio of every pair in both themes and fails under 4.5:1 for text and 3:1 for icons, tracks and meaningful borders. Add a pair there when a token gets a new job.
- `eslint-plugin-react-native-a11y` runs with the rest of lint (the `all` preset, hints excepted), so a pressable without a role or an image without a label fails `npx eslint .`.
- Layouts hold up to the accessibility text sizes, 3.1x on iOS and 2x on Android: button labels wrap inside the button, and About stacks its columns above a 1.5 font scale. Check a new screen at the largest size with `xcrun simctl ui <udid> content_size accessibility-extra-extra-extra-large` and `adb shell settings put system font_scale 2.0`.
- Overlays that cover the screen, such as search, set `accessibilityViewIsModal` so VoiceOver can't reach what's beneath. Sliders report their position through `accessibilityValue`.

## Intentional platform differences

| Topic | Web | Mobile |
| --- | --- | --- |
| Touch targets | 30 px (`--mi-touch-target-min`) | 44 pt (`touchTarget`), with `hitSlop` when the visual is smaller |
| Refreshing the home feed | "Refresh" button on the recent releases row | Pull to refresh, the row keeps the play-all button |
| Rows and inputs | Track rows 36, inputs 42 | 44 minimum for track rows, menu links, search rows and inputs |
| Donate | "Donate now" button in the header | None, to follow App Store rules |
| Artist colors | Artist and release pages apply each artist's colors (`ArtistColorsProvider`) | Instance palette everywhere |
| Artist dates and links | Dates open a modal and Links a page of cards | Sections at the end of the artist page, reached from the strip, see [Artist page](#artist-page) |
| Artist tabs | Roster, Releases, Posts, Support and Merch, each on its own page and placed by the artist's `tabOrder` (Constellation: Releases, Artists, Posts, Support, Merch), with a Purchase entire catalogue button under the releases | Roster and Releases only, placed by `tabOrder` the same way and swapping the list in place. Posts, Support and Merch have no mobile tab, and there is no Purchase entire catalogue button |
| Release tags | The web source renders `TrackGroupPills` after the about text, the live World Wore page showed none | The album screen renders its tag chips in the same place |
| Player and navigation | Player bar, navigation in the header and menu | `Footer` stacks a player row, like the web player strip, over a nav row of three buttons (Recent Releases, Your Collection, Your Wishlist) spread across the width. The nav row is mobile only on purpose, for quick access to the collection and the wishlist. The player row hides on now playing |
| Now playing | None | Full-screen `now-playing` modal opened from the footer art or title |
| Artist's picks | "{{artistName}} recommends" rail on the release page | "Recommended by {{artistName}}" rail in Play next |
| Search | `CommandSearch` with type filters and a "More results" link to the search page | Overlay with popular tags and grouped results, without type filters or "More results" |
| Login | Email and password, an "or" divider, the email code form and the password reset link | One "Log in with Mirlo" button that signs in on mirlo.space in the system browser, and the sign up link. Purchase and wishlist flows open the same screen |
| Dark mode | None | Follows the system setting through `useColorScheme()`, with the derived dark tokens |
| Safe areas | Not applicable | Screen headers pad by the top inset, `Footer` by the bottom inset. Screen `SafeAreaView`s skip the bottom edge on Android through `screenEdges`, because `Footer` already pads it |
| Body font | `--mi-font-family-stack` (`system-ui`, `sans-serif`, emoji fonts) | Platform default, Cubano only through `fonts.display` |
| Press states | Hover and focus styles | Android ripple, iOS opacity 0.6 or a tinted fill |
| Header edge | `box-shadow: 0 1px 5px rgba(0, 0, 0, 0.1)` | Hairline bottom border in `colors.border` |
| Player edge | Drop shadow, foreground at 30% | Hairline top border in `colors.playerShadow` |

## Reference implementations

| Platform | Files | Imitate |
| --- | --- | --- |
| Web | `client/src/components/common/Button.tsx`, `Button.stories.tsx` | One component whose `variant`, `size` and `buttonRole` props cover every look, with colors from CSS variables and the hover, disabled and loading states built in. |
| Mobile | `components/Button.tsx`, `components/TagPill.tsx`, `components/Footer.tsx` | Colors and sizes from tokens only, 44 pt targets through computed `hitSlop` or a fixed 44 pt wrapper, an Android ripple with an iOS fallback, and labels, roles and states on every control. |

Before committing UI changes, run `npx eslint . --ext .ts,.tsx`. The baseline is 0 errors, and UI changes add none.

Text typed straight into JSX fails `react/jsx-no-literals`: put it in `translation/en.json` and read it through `t()`. That rule checks JSX children only, so string props such as `title` need `t()` by hand. Literal `accessibilityLabel`, `accessibilityHint` and `accessibilityValue` text fails `no-restricted-syntax`, except in stories and tests. The one constant is `LOGO_LABEL`, the product name on the logo.
