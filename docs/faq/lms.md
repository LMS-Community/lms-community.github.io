---
layout: default
title: "Lyrion Music Server FAQ: General"
---

The FAQ is split into seven pages. This one has general questions; the others are:

- [Logs](logs.md): what logs are, where to find them, how to share them and how to change their level of detail
- [Internet radio & podcasts](radio.md): streams that fail, stations that aren't in the menus, TuneIn adverts and station logos
- [Library scanning & files](scanning.md): rescans, missing files, scans that stall or fail, cue sheets, DSD and external drives
- [Tags, artwork & browsing](tags.md): covers, tags, how albums and artists are grouped, browsing and library views
- [Playback & playlists](playback.md): playing on your computer, ReplayGain, transcoding, Random Mix, the queue and playlist files
- [Players, sync & alarms](players.md): synchronizing players, volume and balance, power on, presets, alarms and screensavers

## Server and web interface

### How do I open the web interface?

:   Open a browser and go to `http://<server>:9000`. Replace `<server>` with the name or IP address of
    the computer that runs LMS. On that computer itself, `http://localhost:9000` works too. LMS runs in
    the background, so on most systems the web page is all you see of it. The first time, the page
    opens the setup wizard.

    If the page doesn't open, LMS may be using another port. When port 9000 is taken as LMS starts, it
    tries 9001 to 9010, then 9100, 8000 and 10000, and keeps the first free one. The port is shown, and
    can be changed, under Settings / Advanced / Network, *Web Server Port Number*.

### How do I switch between the Default and Material interfaces?

:   LMS comes with the *Default* web interface. The setup wizard on first start also offers the
    *Material Skin* plugin. If you leave it ticked, Material is the interface you get. To switch:

    - For good: change Settings / Interface, *Web Interface*.
    - For the page you open now: add the name to the address, as in `http://<server>:9000/default/` or
      `http://<server>:9000/material/`.

    The address also gets you back to Default when you can't find the settings in another skin.
    Material is a third-party plugin, not part of LMS. Install or update it under
    Settings / Manage Plugins.

### Where are the preferences and cache folders?

:   Go to Settings / Information and look for *Folders*. It lists the *Cache Folder*, the
    *Preferences Folder* and the plugin folders. The paths differ from one kind of install to the
    next, so check there instead of relying on a path from a forum post.

    The preferences folder holds your settings, your favorites and the plugins' settings. The cache
    folder holds the music library database, the artwork cache and downloaded plugins.

### Where are my favorites stored, and how do I move them to another server?

:   All favorites are in one file, `favorites.opml`, in the preferences folder (see
    [Where are the preferences and cache folders?](#where-are-the-preferences-and-cache-folders)).
    Each time LMS saves it, the version before is kept beside it as `favorites.opml.backup`.

    To move your favorites to another server, or to put back a saved copy:

    1. Stop LMS on the server that will get the favorites.
    2. Copy `favorites.opml` into its preferences folder. This replaces the favorites already there.
    3. Start LMS again.

    Stop LMS first if you edit the file by hand, too. LMS reads the file only when it starts, and
    writes it again after every change you make to the favorites in LMS. An edit made while LMS runs
    isn't seen, and is lost at the next such change.

    To add favorites from a file and keep the ones you have, open the favorites editor in the Default
    web interface and use *Import*.

### Does LMS need an internet connection?

:   No. LMS plays your own music, your playlists and the favorites that point to your own music
    without one. The server and the players only need to reach each other on your home network.

    You need the internet for what comes from outside: internet radio, podcasts, streaming services,
    installing and updating plugins, and the artwork or artist information that some plugins fetch
    online.

### How do I use Spotify, TIDAL, Qobuz, Deezer or Pandora with LMS?

:   These services used to run through MySqueezebox.com. Since LMS 8.5.0 nothing depends on MySqueezebox.com
    any more: each service is a plugin that runs in your own LMS. Install it under Settings / Manage Plugins,
    restart LMS when asked, and then set up your account in the plugin's settings.

    - Spotify: Spotty or SpotOn
    - TIDAL: TIDAL local
    - Qobuz: Qobuz
    - Deezer: Deezer local
    - Pandora: Pyrrha (a third-party plugin that plays your Pandora stations; it is not approved by Pandora)

    The [plugin directory](../plugins/directory.md) lists these and other services, such as SoundCloud,
    Mixcloud and YouTube. If you're unsure which plugin suits you, ask in the
    [forums](https://forums.lyrion.org).

## Installing and updating

### What kind of computer does LMS need?

:   LMS runs on Windows, macOS and Linux, on a NAS that can run Docker, and on a Raspberry Pi. Your
    players need it whenever they play, so a small computer that stays on is a common choice.

    - For internet radio and streaming services, a Raspberry Pi Zero 2 W is enough: see the
      [Beginner's Guide for LMS on Raspberry Pi](../getting-started/beginners-guide-lms-on-raspberry-pi.md).
    - To play your own music collection, use a Raspberry Pi 3B+ or better: see the
      [Beginner's Guide for a full-featured LMS on Raspberry Pi](../getting-started/beginners-guide-full-featured-lms-on-raspberry-pi.md).

    A large library runs better with more memory for the database. Under Settings / Advanced / Performance,
    *Database Memory Config* offers *High* for computers with 1 GB of memory or more, and *Maximum* for
    libraries with more than 50,000 tracks on computers with 2 GB or more. Restart LMS after changing it.

### Which download do I need?

:   The downloads are on [Getting Started](../getting-started/index.md).

    - Windows: the Windows package needs 64-bit Windows. The first installation downloads its own Perl
      (Strawberry Perl), which takes a few minutes. For 32-bit Windows the last version is LMS 8.5, in the
      [downloads museum](../downloads/archive.md).
    - macOS: one app for Macs with Intel and Apple silicon. See
      [Getting started on macOS](../getting-started/mac-install.md).
    - Debian, Ubuntu and Raspberry Pi OS: the `amd64` package for PCs, the `arm` package for a Raspberry Pi
      and other ARM computers. Install it with `sudo apt install` as shown on Getting Started, so that
      the packages it depends on are installed too.
    - Fedora, openSUSE and other RPM-based Linux: the `rpm` package.
    - A NAS or another Docker host: see
      [Can I run LMS on a NAS or in Docker?](#can-i-run-lms-on-a-nas-or-in-docker).

    The Linux packages use the system's Perl, plus modules built for each Perl version. Check your Perl
    version with `perl -v`:

    - With Perl older than 5.28, use the `_all.deb` package from [Other Downloads](../downloads/index.md).
    - The `arm` package has no modules for Perl 5.38 (as in Ubuntu 24.04), nor for Perl newer than 5.40.
      On such a system, use the Docker image, which brings its own Perl.

    If the modules don't match your Perl, the package still installs, but LMS stops at start-up with
    "The following modules failed to load". With systemd, `journalctl -u lyrionmusicserver` shows the
    message.

### Can I run LMS on a NAS or in Docker?

:   Yes, if the NAS can run Docker containers. Use the LMS Community's image
    `lmscommunity/lyrionmusicserver` from [Docker Hub](https://hub.docker.com/r/lmscommunity/lyrionmusicserver)
    or the [GitHub Container Registry](https://github.com/LMS-Community/slimserver/pkgs/container/lyrionmusicserver).
    The older `lmscommunity/logitechmediaserver` image is for versions before LMS 9. To move to LMS 9,
    create a new container from the new image and give it your existing data folders.

    There are step-by-step guides for [Synology](../getting-started/beginners-guide-synology-docker.md),
    [QNAP](../getting-started/beginners-guide-qnap-docker.md) and
    [OpenMediaVault](../getting-started/beginners-guide-omv-docker.md). A ReadyNAS can run LMS without
    Docker: see [LMS on ReadyNAS](../getting-started/lms-on-readynas.md).

    Three things to get right:

    - Map the container's `/config` (settings, cache and logs), `/music` and `/playlist` to folders on the
      NAS. Keep the `/config` folder when you update or recreate the container.
    - Use `host` networking if you can. In the default `bridge` mode, map ports 9000 and 9090 (TCP) and
      3483 (TCP and UDP) to the same numbers, and tell LMS the NAS's IP address with the environment
      variable `EXTRA_ARGS=--advertiseaddr=<NAS IP address>`.
    - If port 9000 is taken on the NAS, don't map another port to 9000 inside the container. Set the
      environment variable `HTTP_PORT` to the new port and map that port to the same number. LMS tells the
      players which port to use, so it must be the same inside and outside the container.

    If your NAS can't run Docker, run LMS on a small computer such as a Raspberry Pi, and let it read the
    music from the NAS over the network.

### Which version of LMS am I running?

:   Go to Settings / Information. The first line under *Lyrion Music Server* shows the version, as in
    *Lyrion Music Server Version: 9.2.0 - 1797282385 @ …*. The number after the version identifies the
    build, followed by its date.

    The same page shows the *Operating system* and *Platform Architecture*, and under
    *Perl and Module Versions* the *Perl Version* and modules such as Audio::Scan. Include this
    information when you ask for help in the forums.

    Apps and scripts can ask for the version with the CLI command `version ?`.

### How do I update LMS?

:   Install the new version over the old one. Your settings, favorites, playlists and plugins stay. LMS
    doesn't change your music files.

    When a new version is out, LMS shows a message in the web interface. Settings / Advanced /
    Software Updates sets how often it checks and has a *Check for updates now* button. With
    *Automatic Download*, LMS also downloads the new version for you. You still install it yourself:

    - Windows: run the new installer. It stops LMS, updates it and starts it again. An old 32-bit LMS is
      removed, and its settings are kept.
    - macOS: in the menu bar item, choose *Stop Server* and quit the menu bar item. Copy the new app to
      the Applications folder, open it and choose *Start Server*. See
      [Getting started on macOS](../getting-started/mac-install.md).
    - Linux packages: install the new package the same way as the first one, for example
      `sudo apt install ./lyrionmusicserver_<version>_arm.deb`.
    - Docker: pull the new image and recreate the container with the same `/config` folder.
    - piCorePlayer: update LMS in piCorePlayer's web interface, on its LMS page.

    If the new version changes how the library database is laid out, LMS scans the whole library again
    the first time it starts. Play counts and ratings are kept.

    You don't have to install every update. To be able to go back, copy the preferences folder (see
    [Where are the preferences and cache folders?](#where-are-the-preferences-and-cache-folders)) to a
    safe place before you update.

### How do I start and stop LMS, and make it start automatically?

:   - Windows: LMS runs as a Windows service named *Lyrion Music Server*. It starts
      automatically with Windows. There's no tray icon or control panel. To change how it starts, run
      *Manage Lyrion Music Server Service* from the Start menu. It can start LMS automatically, start it
      automatically with your Windows user name and password (needed when the music is on a network
      share), or turn the service off. Without the service, start LMS with
      *Start Lyrion Music Server (if not configured to run as a service)* in the Start menu. To start or
      stop the service, use the Windows *Services* app (the service name is `squeezesvc`), or a tool
      such as [ServiceTray](https://www.coretechnologies.com/products/ServiceTray/).
    - macOS: use the menu bar item. It has *Start Server* and *Stop Server*. With
      *Run Server automatically* ticked, LMS starts when you log in. Quitting the menu bar item doesn't stop
      the server.
    - Linux packages: LMS is a systemd service named `lyrionmusicserver`, set to start at boot when it's
      installed. Use `sudo systemctl stop lyrionmusicserver`, and likewise `start`, `restart` and
      `status`. `sudo systemctl disable lyrionmusicserver` stops it from starting at boot.
    - Docker: the container's restart policy decides, for example `--restart unless-stopped`.
    - piCorePlayer: set *Set Autostart* to *Yes* on piCorePlayer's LMS page.

    To check that LMS is running, open its web interface: see
    [How do I open the web interface?](#how-do-i-open-the-web-interface).

### What do I do when LMS doesn't start?

:   First check that it really isn't running (see
    [the previous question](#how-do-i-start-and-stop-lms-and-make-it-start-automatically)). Then look at
    what LMS reports as it starts: see
    [How do I see what goes wrong while LMS starts?](logs.md#how-do-i-see-what-goes-wrong-while-lms-starts).
    Common causes:

    - Another LMS already runs on the same computer, for example an old installation next to a new one,
      or a Docker container next to an installed package. Only one of them can use port 3483. The other
      stops at start-up with "Can't listen on port 3483 for Slim protocol". Stop or remove one of them.
    - "The following modules failed to load": the package doesn't match your Perl version. See
      [Which download do I need?](#which-download-do-i-need).
    - LMS runs, but the web page doesn't open: LMS may be using another port than 9000 (see
      [How do I open the web interface?](#how-do-i-open-the-web-interface)), or a firewall blocks it.
      The Windows installer adds a firewall rule for LMS itself.

### How do I move LMS to another computer and keep my settings?

:   Copy the preferences folder: it holds your settings, favorites, the players' settings, and the play
    counts and ratings. The library itself is in the cache folder and doesn't need to move. When LMS
    starts with an empty library, it scans your music on its own.

    1. Install LMS on the new computer and start it once. Don't skip this: LMS then makes its library
       database, and if it does that after the move, it empties the play counts and ratings. Look up the
       *Preferences Folder* under Settings / Information (see
       [Where are the preferences and cache folders?](#where-are-the-preferences-and-cache-folders)),
       then stop LMS.
    2. Stop LMS on the old computer. Empty the preferences folder on the new computer and copy
       everything from the old one into it.
    3. In the copied `server.prefs`, delete the three lines that start with `cachedir:`,
       `librarycachedir:` and `dbsource:`. They point to the cache folder on the old computer. If you
       leave them in, LMS may not start, or may put its cache in the wrong place. LMS adds them again
       with the right folder.
    4. Start LMS on the new computer. If your music is in a different place now, correct the
       *Music Folders* and the *Playlist Folder* under Settings / Basic Settings, and see
       [I moved or renamed my music folder](scanning.md#i-moved-or-renamed-my-music-folder-how-do-i-fix-the-library)
       for what that means for play counts and playlists.
    5. Connect your players to the new server: see
       [How do I move a player to another LMS server?](players.md#how-do-i-move-a-player-to-another-lms-server).

    In Docker, the preferences folder is the `prefs` folder inside the folder you mapped to `/config`.
    With the Debian package, give the copied files to the user LMS runs as:
    `sudo chown -R squeezeboxserver:nogroup /var/lib/squeezeboxserver/prefs`.

    Plugins you installed yourself are in the cache folder, so they don't come along, and LMS doesn't
    download them again. Install them again under Settings / Manage Plugins. Their settings are in the
    preferences folder and do move.

### How do I uninstall LMS?

:   - Windows: run *Uninstall Lyrion Music Server* from the Start menu. It removes the program and the
      cache folder, with the library database and the plugins you installed. It then asks "Do you want
      to delete all preferences and log files as well?" Answer *No* to keep your settings for a later
      installation. Play counts and ratings are lost even then, because LMS empties them when it makes a
      new library database.
    - macOS: in the menu bar item, choose *Stop Server*, untick *Run Server automatically* and quit the
      menu bar item. Then delete the app from the Applications folder. The settings, cache and logs are
      in your home folder, in `Library/Application Support/Squeezebox`, `Library/Caches/Squeezebox` and
      `Library/Logs/Squeezebox`; delete them too for a fresh start. A settings pane from before LMS 9 is
      removed separately: see
      [How to uninstall the legacy Mac Settings Pane Item](../reference/uninstall-legacy-mac.md).
    - Debian, Ubuntu and Raspberry Pi OS: `sudo apt remove lyrionmusicserver` keeps the settings and the
      library. `sudo apt purge lyrionmusicserver` also deletes the cache and the logs. The settings stay
      in `/var/lib/squeezeboxserver/prefs` either way.
    - Docker: remove the container. The settings stay in the folder mapped to `/config` until you delete
      it.

## Network

### How do players find the server?

:   A player that looks for a server sends a broadcast on UDP port 3483 to the local network. Every
    LMS that hears it answers with its name and web port, and the player can then connect.

    Broadcasts don't pass through routers. The player won't see the server if it's on another subnet
    or VLAN, or if a firewall on the server blocks UDP 3483. Most players then let you enter the
    server's IP address by hand.

    If you enter the address by hand, make sure it stays the same: give the server a fixed IP
    address, for example with a DHCP reservation in your router.

### Which ports does LMS use?

:   | Port | Used for |
    |---|---|
    | TCP 9000 | Web interface, apps, and the audio stream to players |
    | TCP 3483 | Player control (the SlimProto protocol) |
    | UDP 3483 | Finding servers and players on the local network |
    | TCP 9090 | Command-line interface (CLI), used by some apps and home automation |

    Port 9000 is the default and can be another number on your server: see
    [How do I open the web interface?](#how-do-i-open-the-web-interface)

    If the players are on their own VLAN, let them reach the server on TCP 9000, TCP 3483 and
    UDP 3483. Players can't find the server by themselves across VLANs, so enter the server's address
    on each player by hand. Let the players reach the internet as well: a player can fetch a radio
    station's stream itself instead of through LMS.

    Don't open these ports on your router to reach LMS from outside: see
    [Can I use LMS when I'm away from home?](#can-i-use-lms-when-im-away-from-home)

### Can I use LMS when I'm away from home?

:   Yes. The safe way is a VPN into your home network. Don't open LMS's ports (9000 TCP and
    3483 TCP/UDP) on your router.

    LMS isn't built to be reached from the internet. Its web interface uses plain HTTP, which is not
    encrypted. The *Password Protection* setting is optional, and without it anyone who reaches LMS can
    control your players and library. With it, the username and password still travel unencrypted,
    because it uses HTTP Basic authentication.

    A VPN connects your phone or laptop securely to your home network. WireGuard, Tailscale and OpenVPN
    are common choices, and many routers and NAS devices have one built in. Your phone or laptop then
    reaches LMS at the same address as at home. A Squeezebox Radio or Touch can join a VPN too: see the
    [OpenVPN guide](../getting-started/advanced-guide-openvpn.md).

    If you open the ports anyway, go to Settings / Advanced / Security and at least turn on
    *Password Protection* and *Block Incoming Connections*. Keep the list of *Allowed IP Addresses* short.
    *Block Incoming Connections* covers the web interface and the command-line interface (CLI). Also put
    a reverse proxy with HTTPS in front of LMS, so that the connection and the password are encrypted.

## About this FAQ

### Why is my frequently asked question not answered here?

:   That is a good question.
    Probably this is because people who know the answer have answered it somewhere else many times over and did not think of adding it to a FAQ and answering by linking to the FAQ entry.

    It might also be because your question is too hard to answer and despite everyone and their dogs asking it, no-one has worked it out yet.

    Before asking in the forums, check the other FAQ pages listed at the top of this page.

### Why does this FAQ contain mildly humorous comments?

:   FAQ contents are often written by people who would rather be doing something else.
    Injecting a bit of humour lightens the load when creating the entries and might make it more fun for the reader
    who has probably been struggling for some time before finally arriving at the FAQ.

    Some readers might find it condescending but it is not the intention. If you do then you could either lighten up or submit edits.
