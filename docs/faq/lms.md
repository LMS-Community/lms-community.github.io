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
