---
layout: default
title: "Lyrion Music Server FAQ: General"
---

The FAQ is split into nine pages. This one has general questions; the others are:

- [Installing & updating](installing.md): choosing a download, NAS and Docker, updating, starting and stopping, moving to another computer and uninstalling
- [Logs](logs.md): what logs are, where to find them, how to share them and how to change their level of detail
- [Internet radio & podcasts](radio.md): streams that fail, stations that aren't in the menus, TuneIn, broadcaster plugins and station logos
- [Library scanning & files](scanning.md): rescans, missing or damaged files, scans that stall or fail, exporting a list, cue sheets, DSD and external drives
- [Tags, artwork & browsing](tags.md): covers, tags, how albums and artists are grouped, browsing and library views
- [Playback & playlists](playback.md): playing on your computer, live sources, ReplayGain, transcoding, Random Mix, the queue and playlist files
- [Players, sync & alarms](players.md): synchronizing players, volume and balance, power on, presets, alarms and screensavers
- [Plugins & bridges](plugins.md): installing, updating and removing plugins, AirPlay, Chromecast and UPnP/DLNA, scrobbling and music services in My Music

## Server and web interface

### How do I open the web interface?

:   Open a browser and go to `http://<server>:9000`. Replace `<server>` with the name or IP address of
    the computer that runs LMS. On that computer itself, `http://localhost:9000` works too. LMS runs in
    the background, so on most systems the web page is all you see of it. The first time, the page
    opens the setup wizard.

    If the page doesn't open, LMS may be using another port. When port 9000 is taken as LMS starts, it
    tries 9001 to 9010, then 9100, 8000 and 10000, and keeps the first free one. The port is shown, and
    can be changed, under Settings / Advanced / Network, *Web Server Port Number*.

### Why doesn't the web interface open at the address I used before?

:   Most often your router gave the server a new IP address. To find the new one:

    - On the computer that runs LMS, open `http://localhost:9000`. Settings / Information shows the
      *Server IP Address* and the *Server HTTP Port Number*. In Docker this can be the container's own
      address; then look up the address of the computer itself.
    - Or look for the server in your router's list of connected devices.
    - Or type `ipconfig` in a Command Prompt if the server runs Windows. The *IPv4 Address* is the
      computer's address on your network.

    Then give the server a fixed address, for example with a DHCP reservation in your router. Bookmarks,
    apps, and players where you typed in the address then keep working.

    If the address hasn't changed, check that LMS is running (see
    [What do I do when LMS doesn't start?](installing.md#what-do-i-do-when-lms-doesnt-start)) and that it still uses
    the same port (see [How do I open the web interface?](#how-do-i-open-the-web-interface)).

### How do I switch between the Default and Material interfaces?

:   LMS comes with the *Default* web interface. The setup wizard on first start also offers the
    *Material Skin* plugin. If you leave it ticked, Material is the interface you get. To switch:

    - For good: change Settings / Interface, *Web Interface*.
    - For the page you open now: add the name to the address, as in `http://<server>:9000/default/` or
      `http://<server>:9000/material/`.

    The address also gets you back to Default when you can't find the settings in another skin.
    Material is a third-party plugin, not part of LMS. Install or update it under
    Settings / Manage Plugins.

### How do I change how the web interface looks?

:   Choose another interface under Settings / Interface, *Web Interface*. LMS comes with:

    - *Default*, the standard interface
    - *Logic Teal*, the Default interface on a dark teal background
    - *Classic*, the standard interface of older LMS versions
    - *Light*, plain pages with lists of links and almost no styling

    The Default interface has no color settings of its own. Material, which you can install as a plugin
    (see the previous question), has more choices: look for *Theme* and *Color* in Material's own settings.

### How do I change the time and date format?

:   Under Settings / Interface, choose a *Time Format*, a *Short Date Format* and a *Long Date Format* from
    the lists. The default time format depends on the language LMS uses. In English it's the 12-hour clock
    with AM and PM.

    The clock on a Squeezebox Classic, Boom or Transporter can have its own format: choose it under
    Settings / Player / *Date and Time*. *Server Default* there means the format you chose under
    Settings / Interface.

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

### How do I sort my favorites or put them in folders?

:   Open the favorites editor (the edit icon next to *Favorites* in the Default web interface). There you
    can:

    - drag a favorite up or down to change the order
    - make a folder with *New Folder*, and drag favorites onto it to move them in

    Players and apps show the favorites in this order. LMS can't sort them by name. Material can: turn on
    *Sort favorites list* in Material's own settings. That changes only what Material shows in that browser,
    not the order LMS keeps.

### What should I back up?

:   - **Your music.** LMS plays your music files where they are; it doesn't keep a copy. Keep at least one
      copy on another disk or computer, and ideally one somewhere else. A RAID or a mirrored disk is not a
      backup: a file you delete or damage is deleted or damaged on every disk at once.
    - **The preferences folder.** It holds your settings, your favorites and the plugins' settings. It also
      holds `persist.db`, with your play counts and ratings and the dates your tracks were added, which
      *New Music* uses. Stop LMS before you copy the folder, so that the database files are complete.
    - **Your playlists**, if you saved any. They are files in the *Playlist Folder* set under
      Settings / Basic Settings.

    You don't need to back up the cache folder. LMS makes a new library database by scanning your music.
    Plugins you installed are in the cache folder too, and you install them again after a restore.

    To find the folders, see
    [Where are the preferences and cache folders?](#where-are-the-preferences-and-cache-folders)
    To put a backup back on a new installation, follow
    [How do I move LMS to another computer and keep my settings?](installing.md#how-do-i-move-lms-to-another-computer-and-keep-my-settings),
    also when it's the same computer. Start LMS once before you copy the preferences back, as described
    there: LMS empties the play counts, ratings and added dates when it makes a new library database.

### Does LMS need an internet connection?

:   No. LMS plays your own music, your playlists and the favorites that point to your own music
    without one. The server and the players only need to reach each other on your home network.

    You need the internet for what comes from outside: internet radio, podcasts, streaming services,
    installing and updating plugins, and the artwork or artist information that some plugins fetch
    online.

### How do I use Spotify, TIDAL, Qobuz, Deezer or Pandora with LMS?

:   These services used to run through MySqueezebox.com. Since LMS 8.5.0 nothing depends on MySqueezebox.com
    any more: each service is a plugin that runs in your own LMS. Install it under Settings / Manage Plugins,
    restart LMS when asked, and then set up your account in the plugin's settings. See also
    [How do I install, update or remove a plugin?](plugins.md#how-do-i-install-update-or-remove-a-plugin)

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

### Does the music go through LMS, or does the player fetch it itself?

:   Your own music goes through LMS: LMS reads the file and sends it to the player over the network, on
    the web port (9000 by default). If LMS stops, the player plays the music it has already received and
    then goes silent.

    Internet radio can go either way. With the default *Streaming Method*, *Direct Streaming*
    (Settings / Player / Audio), the player connects to the station itself, and it keeps playing if LMS
    stops. LMS passes the stream on instead when, for example:

    - the player can't play the station's format, so LMS has to convert it
    - the player is synchronized with others
    - *Proxied Streaming* is chosen

### Why does my own music drop out or stutter?

:   Most often the network between the server and the player can't keep up. Check these in turn:

    - Settings / Information lists your players under *Player Information*. It shows the *Wireless Signal
      Strength* of players that report it.
    - Connect the player with a network cable for a while, and the server too if it uses wireless. If the
      dropouts stop, the wireless network is the cause: move the router or the player, or try another
      channel.
    - Send less data: with *Bitrate Limiting* LMS sends MP3 to that player (see
      [How do I send MP3 to one player, for example over a slow network?](playback.md#how-do-i-send-mp3-to-one-player-for-example-over-a-slow-network)).

    For synchronized players, see
    [Why do synchronized players drop out, stutter or drift apart?](players.md#why-do-synchronized-players-drop-out-stutter-or-drift-apart)
    For internet radio, see
    [Why does a radio station stutter or cut out?](radio.md#why-does-a-radio-station-stutter-or-cut-out)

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

### Can LMS use HTTPS, and why does my browser say "Not secure"?

:   LMS's own web server only uses plain HTTP, and browsers mark every plain HTTP page "Not secure". On
    your home network this only means that the connection isn't encrypted. LMS works as it should.

    If you want HTTPS, put a reverse proxy, such as nginx, Caddy or Apache, in front of LMS. The proxy
    handles the encryption and the certificate, and passes the requests on to LMS on port 9000. Players
    still connect to LMS directly, not through the proxy.

    - With Apache, add `AllowEncodedSlashes NoDecode` to the proxy's `VirtualHost`. Without it, images that
      LMS fetches from the internet, such as station logos, are missing: their addresses contain encoded
      slashes (`%2F`), which Apache refuses by default.
    - To LMS, every request through the proxy comes from the proxy's address. *Block Incoming
      Connections* then can't tell your devices apart: if the proxy is allowed, so is everyone who can
      reach the proxy. Use *Password Protection* or the proxy's own access control instead.

    HTTPS alone doesn't make it safe to open LMS to the internet: see
    [Can I use LMS when I'm away from home?](#can-i-use-lms-when-im-away-from-home)

## About Lyrion and this FAQ

### Is LMS still being developed, and where is the source code?

:   Yes. Volunteers in the Lyrion community develop it, and new versions come out regularly: see the
    [LMS 9 changelog](../getting-started/changelog-lms9.md).

    LMS is open source. Its Perl code is licensed under the GNU General Public License, version 2. The code
    is on GitHub under [LMS-Community](https://github.com/LMS-Community):

    - [slimserver](https://github.com/LMS-Community/slimserver): LMS itself
    - [slimserver-platforms](https://github.com/LMS-Community/slimserver-platforms): the installers and the
      Docker image
    - [lms-plugin-repository](https://github.com/LMS-Community/lms-plugin-repository): the list of plugins
      shown under Settings / Manage Plugins
    - [lms-community.github.io](https://github.com/LMS-Community/lms-community.github.io): this website

    LMS already knows the official plugin list, so you don't need to add its address. *Additional
    Repositories* on the Manage Plugins page is only for plugin lists from other sources.

### Where can I find the Lyrion logo, and may I use the name?

:   The logos and banners are in the
    [assets folder](https://github.com/LMS-Community/lms-community.github.io/tree/main/assets) of this
    website's repository. The text in the banners uses the Montserrat font, which isn't included in the SVG
    files. Install it from `Montserrat.zip` in the same folder, or the text won't look right.

    The name and the logo belong to Lyrion. You may not use "Lyrion" in the name of your own app, product
    or service. See [Trademark and Brand Assets](../terms.md#7-trademark-and-brand-assets) in the Terms of
    Service.

### Where is the documentation, and what happened to the old wiki?

:   The documentation is here, on lyrion.org. The Help pages in LMS link here too.

    The old Squeezebox wiki is kept as an archive at [wiki.lyrion.org](https://wiki.lyrion.org). Links to
    `wiki.slimdevices.com` lead there. It can't be edited any more, and much of it is out of date. For the
    [command-line interface (CLI)](../reference/cli/introduction.md), the
    [SlimProto protocol](../reference/slimproto-protocol.md) and other technical topics, use the Reference
    pages on this site.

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
