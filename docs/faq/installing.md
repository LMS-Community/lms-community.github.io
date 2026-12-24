---
layout: default
title: "Lyrion Music Server FAQ: Installing & updating"
---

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
    [Where are the preferences and cache folders?](lms.md#where-are-the-preferences-and-cache-folders)) to a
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
    [How do I open the web interface?](lms.md#how-do-i-open-the-web-interface).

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
      [How do I open the web interface?](lms.md#how-do-i-open-the-web-interface)), or a firewall blocks it.
      The Windows installer adds a firewall rule for LMS itself.

### How do I move LMS to another computer and keep my settings?

:   Copy the preferences folder: it holds your settings, favorites, the players' settings, and the play
    counts and ratings. The library itself is in the cache folder and doesn't need to move. When LMS
    starts with an empty library, it scans your music on its own.

    1. Install LMS on the new computer and start it once. Don't skip this: LMS then makes its library
       database, and if it does that after the move, it empties the play counts and ratings. Look up the
       *Preferences Folder* under Settings / Information (see
       [Where are the preferences and cache folders?](lms.md#where-are-the-preferences-and-cache-folders)),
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
