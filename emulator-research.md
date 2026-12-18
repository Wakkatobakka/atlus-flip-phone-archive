# Emulator research

December 2026 · These projects help decide what to test when a phone copy turns up. None of the results below establishes that an original Atlus game has become playable.

## au EZweb and ColdBREW

On December 14, [Keitai Archive announced](https://x.com/keitaiarchive/status/2132407152623116621) that [Yuvi’s Keitai World Launcher](https://github.com/Yuvi-App/Keitai-World-Launcher) 1.1 added support for Japanese EZweb BREW games through ColdBREW. The announcement also lists custom ZIP imports. See the [announcement mirror](https://teapawt.org/keitaiarchive/status/2132407152623116621) and [Windows downloads](https://keitaiarchive.org/downloads.html).

The [ten documented trials](edition-guide.md) give researchers specific screens to look for. For example, an au copy of [A’s TEST Server](games/dds-as-test-server.md) might reach 1F and then ask for payment. Record the exact prompt. A trial boundary, a connection failure and an emulator crash have different implications.

The launcher announcement covers desktop testing. The separate [Brew2Droid project](https://www.reddit.com/r/J2MEgaming/comments/1xnst37/brew2droid_a_brew_cellphone_and_zeebo_emulator/) describes Android work on BREW and Zeebo. Compatibility with Japanese au editions needs its own test.

## DoCoMo and FreeJ2ME-Plus

The most useful diagnostic for a frozen picture came from another game. On December 17, AShiningRay [separated DoJa screen refresh from the game’s drawing loop](https://github.com/TASEmulators/freej2me-plus/commit/240ca7fa13bedbf86a5608596bc2dce2ce9c6f5a). The developer reports that the original phone version of *Final Fantasy* started updating its display, with an RGB565 image problem still open. If sound continues behind a frozen frame, compare the game’s drawing activity with the frames the emulator presents.

The links below identify the changes to compare. Use the same game files, a copy of the same save and the same phone profile on both builds.

| Symptom | Relevant work | What to record |
| --- | --- | --- |
| Redownload on the second launch | [Scratchpad read length](https://github.com/TASEmulators/freej2me-plus/commit/20163fa864879067895e331657fb6ef9412cecd3) and [directory naming](https://github.com/TASEmulators/freej2me-plus/commit/e1059a9dcfb2af0c520ef26ddbcb9548f4fff4a6) | Check the last byte of a known save. A 40,960-byte read once returned 40,959 bytes. A renamed directory can also hide a save. |
| Wrong device or startup path | [Panasonic profiles](https://github.com/TASEmulators/freej2me-plus/commit/ad0c6735449a983834f31c23d748d11950a623a3) and [early STAR support](https://github.com/TASEmulators/freej2me-plus/commit/6b07dec83ddd74a261a49eb2bb4ea8ceb7376faf) | Record the model, DoJa or STAR version and last screen. The STAR examples include Taiko no Tatsujin 4 and Panasonic Reversi. |
| Shifted or transparent sprites | [Pixel drawing](https://github.com/TASEmulators/freej2me-plus/commit/bd18c3f56138ab9bbd3bc082d9a3f2d73d66f3c8), [blending](https://github.com/TASEmulators/freej2me-plus/commit/dfc720efdabe54fa2ab20444781383a55f36d796) and [transforms](https://github.com/TASEmulators/freej2me-plus/commit/0d20748da517cc823817ba61b94c7809d756f96a) | Compare menus, rotated sprites and clipped edges against the same scene on a handset. |
| Camera or texture distortion | [Fixed-point math](https://github.com/TASEmulators/freej2me-plus/commit/4bb36c9db316a18884b2c2e81a5df866d49b345b), [camera transforms](https://github.com/TASEmulators/freej2me-plus/commit/d80d290afe87c44a5a9821db7fc76d483acb2ffc), [3D utilities](https://github.com/TASEmulators/freej2me-plus/commit/21dd9f619186e37ee32d51102c503863d9b06540), [perspective](https://github.com/TASEmulators/freej2me-plus/commit/54e98397413a51a158e0494337109a6add79d962) and [MascotCapsule clipping](https://github.com/TASEmulators/freej2me-plus/commit/218b1de6e8f5b7bcaf4596b1d53d017155004dcc) | Identify which 3D API the game actually uses. Keep the same viewpoint for each capture. |
| Stuttering or disappearing scenery | [M3G rendering](https://github.com/TASEmulators/freej2me-plus/commit/e2a1921b04fdaa400c958924cb517108697e3cb7), [fog](https://github.com/TASEmulators/freej2me-plus/commit/dcd6cc9b2e9dfaedb9b187e849ab0f0d4cc1094a) and [texture repeat](https://github.com/TASEmulators/freej2me-plus/commit/acfcd621fb15afbcf478aae62979144f334f0fc5) | Compare frame times and the same distant objects. Applies to M3G titles. |
| Missing samples or broken loops | [G.726](https://github.com/TASEmulators/freej2me-plus/commit/395576153fbf5f1c155cf3b212c14625a3d672e5), [vendor ADPCM](https://github.com/TASEmulators/freej2me-plus/commit/9aeafb3128624ef96be5a38096b949b91d27fc18), [loops](https://github.com/TASEmulators/freej2me-plus/commit/d73af3a94053a16e911424d358848c9e00c073b2) and [port priority](https://github.com/TASEmulators/freej2me-plus/commit/16f8b0b123cf8685265eff90a5184a9256a8217f) | Note whether the first event plays, whether it repeats and which other channel falls silent. |

The [Interactive Brains credit](games/dds-as-test-server.md) documents the origin of the DDS engine. That credit alone cannot identify the graphics API in any particular build.

## Android and other carriers

- **AbyssME.** The [Beta 5 handset log](https://github.com/EriArk/JavaEmulator/blob/v0.9.0-beta.5/docs/checks/2026-12-04-doja-games.md) covers Android 14 on a Retroid Pocket Classic. *Futari Tennis* reached a serve and *Zuma Quick* reached a network screen. Compare those specific milestones with the [later releases](https://github.com/EriArk/JavaEmulator/releases). A network prompt still leaves offline play open.
- **J-PHONE and Vodafone.** [Yuvi’s projects](https://github.com/Yuvi-App) include ReMEXA and ReMEXA-Android. FreeJ2ME-Plus also added [vendor package aliases](https://github.com/TASEmulators/freej2me-plus/commit/de3601169dc0d8f7c20412467c57761d1159a1aa). For [Hazama Chapter](games/smt-if-hazama-chapter.md), first identify whether the handset shows Vodafone or au. That choice determines which runtime to investigate.
- **Game-specific work.** [masuexe’s Rockman EXE project](https://github.com/masuexe/rmexe-mobile-recomp) is a useful comparison for DoJa save overlays and Yamaha audio on Android. Its results apply to *Phantom of Network* and *Legend of Network*.

## Reporting a test

Include the game title, edition, build or file hash, runtime version, phone profile, last working screen and the first error. Separate booting, starting play, saving, reloading and advancing past the trial boundary. A screenshot of the last successful step makes a failed test useful too.

[Trial guide](edition-guide.md) · [Research and contributions](research-guide.md) · [Game catalog](catalog.md)
