---
layout: default
title: "Lyrion Music Server FAQ: Plugins & bridges"
---

## Installing and managing plugins

### How do I install, update or remove a plugin?

:   Go to Settings / Manage Plugins. The first time, and again after a year, LMS 9.2 first shows a page about the
    risks of plugins. Tick *I understand the risks and agree.* and click *Apply* to get to the list.

    The page lists *Updated plugins available* (if there are any), then *Active plugins* and *Inactive plugins*
    (the plugins you have, including those that come with LMS), and then *3rd party plugins*, which you can
    install. Use the search field or the category list to find one. *More Info* opens the plugin's own web page.

    - To install a plugin, tick it under *3rd party plugins* and click *Apply*.
    - To update one, tick it under *Updated plugins available* and click *Apply*.
    - To remove a plugin you installed, untick it and click *Apply*. Plugins that come with LMS can't be removed;
      unticking one turns it off.

    The changes take effect when LMS restarts. Where LMS can restart itself, the page has a link to do that. After
    the restart, *Settings* next to the plugin on Manage Plugins opens its settings, if it has any.

    For help with a plugin, ask in its thread in the
    [3rd Party Software forum](https://forums.lyrion.org/forum/user-forums/3rd-party-software).

### Do plugins update by themselves?

:   Only if you tick *Update plugins automatically* near the bottom of Settings / Manage Plugins. It's off by
    default. With it on, LMS checks for new versions when it starts and then once a day, and downloads them. An
    update takes effect at the next restart. Until then, the Default web interface shows "Plugins have been
    updated - Restart Required".

    With the setting off, LMS still checks, and the Default web interface shows "Plugin updates are available"
    with the names of the plugins. Click the message to go to Manage Plugins and install them.

    This covers the plugins you installed from Manage Plugins. Plugins that come with LMS are updated with LMS,
    and plugins you put in a plugin folder yourself aren't updated at all.

### Why does Manage Plugins show no plugins to install, or "Bad repository"?

:   LMS fetches the list of plugins from lyrion.org when you open Settings / Manage Plugins. When that fails, and
    LMS has no saved copy of the list, the *3rd party plugins* section is missing and the page shows "Bad
    repository" with the address of the list and the reason, for example "Couldn't resolve IP address for: ...".

    Check that the computer LMS runs on can reach the internet (network, DNS, firewall or proxy), and that its
    date and time are right: the list comes over HTTPS, which can fail when the clock is far off. Then open the
    page again.

    If the address in the message is one you added yourself under *Additional Repositories*, only that repository
    has a problem. Remove the address if the repository no longer exists.

### How do I install a plugin that isn't in the list?

:   - **From another repository.** If the author gives you a repository address (a URL that ends in `.xml`), enter
      it under *Additional Repositories* at the bottom of Settings / Manage Plugins and click *Apply*. The
      repository's plugins then appear in a section of their own, and you install, update and remove them like the
      others. Some authors offer test versions this way.
    - **By hand.** Settings / Information lists the *Plugin Folders*. Unzip the plugin into one of them, but not
      into the one with `InstalledPlugins` in its path, which Manage Plugins looks after. The plugin's
      `install.xml` must end up in a folder named after the plugin, for example `Plugins/MyPlugin/install.xml`.
      Restart LMS, and tick the plugin under *Inactive plugins* if it isn't active. To remove it, delete its
      folder and restart LMS.

    Only install plugins from authors you trust: a plugin can do anything that LMS itself can do on your computer.

    Don't put plugins in the `Slim/Plugin` folder of LMS itself. It's for the plugins that come with LMS, and an
    update can replace it.

### Should I turn off plugins I don't use?

:   You can. LMS doesn't load a plugin that is turned off. Untick it under *Active plugins* on Settings / Manage
    Plugins, click *Apply* and restart LMS. To turn it on again, tick it under *Inactive plugins*. A few plugins
    that LMS needs, such as Favorites, aren't listed and can't be turned off.

    Read a plugin's description before you turn it off, because some change how LMS works. Without *Full text
    search*, for example, LMS goes back to a simpler search.

    If LMS misbehaves after you installed a plugin, see
    [Why doesn't a plugin load?](logs.md#why-doesnt-a-plugin-load) and the `--failsafe` option under
    [How do I see what goes wrong while LMS starts?](logs.md#how-do-i-see-what-goes-wrong-while-lms-starts)

### How do I get my own plugin listed under Manage Plugins?

:   Zip the plugin and describe it in a repository file of your own, as explained in the
    [Repository File Reference](../reference/repository-dev.md). To test it, add the file's address under
    *Additional Repositories* on Settings / Manage Plugins.

    To have it listed for everyone, first start a thread for it in the
    [3rd Party Software forum](https://forums.lyrion.org/forum/user-forums/3rd-party-software). Then open a pull
    request that adds the address of your repository file to `include.json` in
    [lms-plugin-repository](https://github.com/LMS-Community/lms-plugin-repository), with a link to the thread.
    Once it's merged, the list picks up new versions from your repository file every few hours.

## Bridges and other devices

### How do I play music from LMS on AirPlay, Chromecast or UPnP/DLNA devices?

:   Install a bridge plugin. On Settings / Manage Plugins, choose the category *Hardware* to find them:

    - *AirPlay bridge*: AirPlay speakers and receivers
    - *Chromecast bridge*: Chromecast devices and speakers with Chromecast built in
    - *UPnP/DLNA bridge*: UPnP/DLNA players (renderers)

    The devices a bridge finds on your network appear in LMS as players. You choose and control them like any other
    player. Each bridge has its own settings page, for example for the formats and sample rates to send.

    What works with a particular device, such as synchronizing it with other players or playing high sample rates,
    depends on the device and the bridge. Before you buy a device for this, ask in the bridge's thread in the
    [3rd Party Software forum](https://forums.lyrion.org/forum/user-forums/3rd-party-software).

    Amazon Echo devices work differently: see the Alexa skills under
    [Voice Control](../extensions/applications/index.md#voice-control).

### What's the difference between the UPnP/DLNA Media Interface and the UPnP/DLNA bridge?

:   They work in opposite directions.

    - *UPnP/DLNA Media Interface* comes with LMS and is off by default. It lets UPnP/DLNA apps and devices browse
      and play your LMS library. It also offers your LMS players to those apps as devices they can play to. To use
      it, tick it under *Inactive plugins* on Settings / Manage Plugins, click *Apply* and restart LMS.
    - *UPnP/DLNA bridge* is a third-party plugin that brings UPnP/DLNA devices into LMS as players (see the previous
      question).

### Can I play to my players from my phone with AirPlay or Spotify Connect?

:   Not with LMS alone; you need a plugin.

    - AirPlay: *ShairTunes2 (fork)* makes your players appear as AirPlay devices, so that you can play to them from
      an iPhone, iPad or Mac.
    - Spotify Connect: this depends on the Spotify plugin and changes with Spotify's rules. Check what the plugin's
      web page (*More Info* on Settings / Manage Plugins) or its forum thread says about Connect.

## Plugins that come with LMS

### How do I scrobble to Last.fm or ListenBrainz?

:   Use the *Audioscrobbler* plugin, which comes with LMS but is off by default. ListenBrainz needs LMS 9.1 or later.

    1. On Settings / Manage Plugins, tick *Audioscrobbler* under *Inactive plugins*, click *Apply* and restart LMS.
    2. Under Settings / Advanced / Audioscrobbler, choose the API (Last.fm or ListenBrainz) and enter your username.
       Then enter your Last.fm password or your ListenBrainz token, and click *Apply*.
    3. Under Settings / Player / Audioscrobbler, choose the account for each player. A player doesn't scrobble until
       you do.

    LMS scrobbles a track when half of it has played, or after 4 minutes if it's longer than 8 minutes. It skips
    tracks shorter than 30 seconds. Internet radio is scrobbled only if you turn on *Scrobble Internet Radio.*, and
    music from a streaming service only if that service's plugin supports it.

    You can't edit an account. If your password changes, delete the account and add it again.

    If every track shows up twice, check whether something else scrobbles too, such as the streaming service itself
    or another plugin. Turn scrobbling off in one of them.

### How do I keep a music service's albums or playlists out of My Music?

:   The *Online Music Library Integration* plugin, which is on by default, adds the albums and playlists you saved at
    a music service to My Music. Go to Settings / Advanced / Online Music Library Integration:

    - To leave a service out, choose *Do not integrate online music collection* for it.
    - To leave out the playlists of all services, tick *Don't import playlists.*

    Then run *Clear library and rescan everything* under Settings / Basic Settings. Until you do, albums that LMS has
    already imported stay in the library.

    To keep the music but hide it on some players, use a library view instead: see
    [How do I give people or players separate libraries?](tags.md#how-do-i-give-people-or-players-separate-libraries)
