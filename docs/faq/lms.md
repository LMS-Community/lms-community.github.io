---
layout: default
title: Lyrion Music Server FAQ
---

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

### What are logs?

:   Logs are records written by software modules. They generally record significant events and, in particular, problems
    They are often plain text files (and in the case of LMS and related applications, they are almost always plain text).

    The level of detail held within the log records is often configurable - with the default level usually only showing detected errors.
    Increasing the log level usually results in more details being recorded.
    The highest level of logging tends to be very verbose and is typically only used for short periods due to the amount of space consumed to store the data.

    Log data is usually automatically "rolled over" with the result that old information is discarded. This is to try to prevent storage space becoming full.

!!! warning
    Log entries can contain personal information such as user account names and possibly passwords and personal application access keys.
    So do not simply upload a full log file or copy/paste into a forum post without first checking the content and possibly replacing such material first.

### How can logs be accessed?

:   Each software application has its own way of recording and presenting log information.
    The individual log file entries can be very wide so viewing on a device with a small screen is not recommended.

- LMS:

    Log data is stored in server.log and scanner.log
    The location of these files is not the same for all installations, however, the location does not usually matter because LMS includes a log file viewer.
    For example:
    From the LMS "Default" web interface - Choose Settings (bottom right) then Information then links to the log files are shown at the bottom of the page.
    The built-in log viewer will automatically update the view as new entries are added. If this means that what you were studing suddently scrolls off the page then
    you can turn off the refresh function with a checkbox towards the top of the page.

    From the LMS "Material" web interface go to the "burger" menu in the top left, Settings / Server / Logging.

- piCorePlayer:

    If you are using piCorePlayer (pCP) then you can use the log viewer that is included in its web interface.
    From the "Main" tab select "Diagnostics" and then the "Logs" tab.
    There is a drop down menu on that page that you can use to select a particular log type.
    server/server is the LMS server.log, server/scanner is the LMS scanner log. Note - these logs can be very long.

### How should I provide a full log file if requested?

:   Sometimes a full version of the LMS log is requested to help diagnose an issue.
    The LMS web-based log viewer interface includes (certainly in the "Default" view) a "Download" link.
    Selecting this will download a zip file of the log to the browser download location.
    You can then provide that zip file to the requester - but note the privacy warning above.

### How should I paste log file information into the Lyrion forum?

:   Providing an extract from the logs as part of a discussion in the forum can be useful.
    It is best to enclose the log data inside code tags.
    This can be done from the forum editor by pressing the # symbol that is in the top bar of the editor window.
    The result in the editor will look something like:

    ```
    [CODE]
    [25-05-29 10:30:40.5277] Plugins::APluginName::Plugin:: (1234) problem with data source - 404
    [25-05-29 10:30:40.8888] Plugins::APluginName::Plugin:: (1238) Access problem
    [25-05-29 10:30:40.9321] Plugins::APluginName::Plugin:: (1238) giving up
    [/CODE]
    ```

    There are a number of benefits when using this style:

    * monospaced font
    makes it easier to view since the columns line up
    * scrollable window
    if a long extract is pasted in it does not dominate the fourm page which would makw the rest of the post difficult to read
    * raw text
    prevents the conversion of certain text sequences into emojis

### How is the level of detail in the logs adjusted?

:   Changing the level of detail in the logs is usually done following guidance of someone who is helping to resolve a problem.
    Including a lot of diagnostic detail in the log can sometimes generate so much information that it is difficult to read and understand.
    Changing the logging level often requires a restart of the application - although not in the case of LMS.

- LMS:
    From the LMS web interface you can change the logging level for many different components.
    To access the log level settings go to:
    "Default" interface: bottom right Settings / Advanced / Logging
    "Material" interface: top left menu selector (hamburger) / Server (bottom of list) / Logging

    Each item has a setting with an ascending level of detail - Off, Fatal, Error, Warn, Info, Debug
    Setting to Warn will include Fatal, Error and Warn levels

    There is an additional setting shown at the top of the page that can be useful.
    "Save logging settings for use at next application restart"
    If this is selected then changes made to the logging settings will be remembered for the next restart.
    This helps when the problem that is being researched is something that happens during the restart process.

    Do not forget to reset the log levels after diagnosing an issue otherwise you risk filling up the storage if running on a system with limited capacity.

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

### Why don't folders show artwork in Music Folder?

:   My Music / Music Folder reads each folder from disk as you open it, so that it always shows what is on
    disk right now. It shows artwork for the tracks in a folder, but not for the folders themselves: both
    the Default web interface and Material show a plain folder icon there, and there is no setting to change this.

    To browse with cover art, use the views built from the scanned tags instead, such as My Music / Albums
    or My Music / Artists. These work best when the tags are consistent, for example the same Album Artist
    spelling on every track of an album.

### Why is one album shown as several albums?

:   LMS groups tracks into an album by their *Album* tag, but it also compares a few other tags and the
    folder. Tracks end up in the same album only when all of these are true:

    - The album title is identical on every track, including capitals and punctuation. Spaces at the
      start or end are ignored.
    - If the tracks are in more than one folder, such as `CD1` and `CD2`: every track has a disc number
      and total discs (`DISCNUMBER`, `DISCTOTAL`), and all tracks have the same album artist. Otherwise
      each folder becomes an album of its own.
    - The MusicBrainz album ID and the compilation flag are the same on all tracks that have them.

    Different track artists do not split an album.

    To find the odd track, select all the album's tracks in a tag editor and look for fields whose values
    differ (Mp3tag shows `<keep>` for those).

    After fixing the tags, run *Clear library and rescan everything* under Settings / Basic Settings.
    A scan for new and changed files only moves a track to another album when its album title has
    changed, so it is not enough for the other fixes.

    If each disc of a multi-disc set is shown as its own album, check *Group Discs* under
    Settings / My Music. The default is *Treat multi-disc sets as a single album*.

### Why is my album listed under "Various Artists"?

:   LMS makes an album a compilation, and lists it under *Various Artists*, when the album has no album
    artist (`ALBUMARTIST`) and its tracks have different artists. One track with an extra artist, such as
    a featured artist in its own `ARTIST` tag, is enough.

    This automatic check misses some albums (a two-track album, for example), so tags are the reliable way
    to decide. Set them on every track of the album:

    - To list the album under one artist, set the same `ALBUMARTIST` on every track.
    - To make the album a compilation, set `COMPILATION` to `1` and leave `ALBUMARTIST` empty.

    Setting `COMPILATION` to `0` also stops the album being a compilation, but without an album artist
    LMS then lists it under one of the track artists, so set an album artist too.

    After changing these tags, run *Clear library and rescan everything* under Settings / Basic Settings.
    A scan for new and changed files is not enough: it can leave an album under *Various Artists*, or move
    it there, even when its tags say otherwise.

    To change the *Various Artists* name in the artist list, for example to "(compilation)", go to
    Settings / My Music.

### Why do some podcasts or radio streams fail with "426 Upgrade Required"?

:   Some podcast hosts and content delivery networks refuse requests made with the old HTTP/1.0 protocol
    and reply with "426 Upgrade Required". LMS versions before 9.2.0 use HTTP/1.0 when they look up a remote stream,
    so these items fail to play and server.log shows something like:

    ```
    [26-11-01 21:11:39.2133] Slim::Utils::Scanner::Remote::__ANON__ (228) Error: Can't connect to remote server to retrieve playlist for, https://...: 426 Upgrade Required.
    ```

    LMS 9.2.0 and later notice this reply and try again with HTTP/1.1, so upgrading LMS fixes it.
    After the upgrade, check under Settings / Information that the new version is the one actually running:
    an old LMS process that is still running can hold on to the ports.

    To check whether a server is the culprit, run this on the LMS machine:

    ```
    curl -I --http1.0 <stream URL>
    curl -I --http1.1 <stream URL>
    ```

    If the first returns 426 and the second does not, the server needs HTTP/1.1.

### How do I play an internet radio station that isn't in the radio menus?

:   If you know the station's direct stream URL, LMS can play it without any directory service.
    A direct stream URL points at the audio itself (often ending in `.mp3`, `.aac`, `.pls` or `.m3u`),
    not at the station's web page or a TuneIn link.

    - Default web interface: Radio / Tune In URL, paste the URL and confirm. Playback starts at once.
    - Material skin: in the play queue's menu choose "Add URL to queue".

    To keep the station, save it as a favorite: open the Favorites editor (the edit icon next to Favorites
    in the Default web interface), choose "New Favorite", enter a name and the URL, and save.
    Favorites are available on every player and can be assigned to presets.

### How do I find a station's direct stream URL?

:   - Look for the station in a radio directory plugin such as RadioNet (radio.net) or Radio Now Playing
      (Settings / Plugins). Stations found there can be played and added to Favorites directly.
    - Many stations list their stream URLs on their website, often under "listen with other players".
    - Otherwise, open the station's web player in a desktop browser, open the developer tools (Network tab),
      start playback and copy the URL of the audio request. Try it without the trailing `?...` parameters
      first, as these are often tied to one browser session; some streams need them, so put them back
      if the shortened URL fails.

    A URL ending in `.m3u8` is an HLS stream. LMS does not play HLS by itself: install the PlayHLS plugin
    and use the station's master playlist URL, so that the plugin can choose the best bitrate.

### Why do TuneIn stations start with an advert, and how do I avoid it?

:   Stations played through TuneIn get TuneIn's own intro or advert before the stream starts, and LMS cannot
    remove it. Find the station's direct stream URL (see above) and save that as a favorite or preset instead
    of the TuneIn entry: the stream then plays without TuneIn in between.

### How do I give a favorite radio station its own logo?

:   Enter the web address (URL) of an image as the favorite's icon. It must be a full `http://` or
    `https://` URL, such as the logo on the station's website.

    - Default web interface: open the Favorites editor (the edit icon next to *Favorites*) and click the
      edit icon of the favorite. Paste the image URL into the third box, after the name and the stream
      URL, then click *Save*.
    - Material skin: choose *Edit* in the favorite's menu and paste the image URL into *Icon*.

    LMS cannot upload images. Keep your own logos on a web server you control, such as a NAS, not in
    LMS's own program folders: the next LMS update may delete them there, and on piCorePlayer those
    folders are read-only.

### How do I play music on my computer?

:   Install a software player on the computer; it then shows up in LMS like any other player.

    - On the computer that runs LMS: install the *Local Player* plugin under Settings / Manage Plugins.
      It uses Squeezelite to play through that computer's audio output.
    - In any web browser: install the *LyrionJS* plugin under Settings / Manage Plugins and open its page;
      the browser then shows up as a player.
    - On a Windows PC: *Squeezelite-X* (Microsoft Store) or *WinSqueeze*.
    - On macOS: *LyrionPlay*, or *Fidelia* (paid).
    - On any system: *Squeezelite*, a command-line player.

    See [Software based players](../players-and-controllers/index.md#software-based-players) and
    [Applications](../extensions/applications/index.md) for links to these and more.

### How do I make all tracks play at the same volume (ReplayGain)?

:   LMS evens out loudness with the ReplayGain tags in your files; it doesn't analyze the audio itself.
    Add the tags with a ReplayGain scanner (see [ReplayGain tags](../medialibhelp/getting-the-most-out-of-metadata-in-lyrion.md#replaygain)),
    rescan, then turn volume adjustment on for each player under Settings / Player / Audio, in the
    *Volume Adjustment/Replay Gain* setting. It is off ("No Volume Adjustment") by default. The other choices are:

    - *Track Gain*: every track plays equally loud.
    - *Album Gain*: every album plays equally loud, and the loudness differences between its tracks are kept.
    - *Smart Gain*: album gain while successive tracks are from the same album, track gain in a mixed playlist.

    Local tracks without ReplayGain tags get the *Default Adjustment for Local Tracks* (0 dB unless you change it).

    Radio and other remote streams only ever get track gain. A stream with no gain value of its own
    gets the *Default Adjustment for Remote Streams*, which is −5 dB unless you change it. If radio
    sounds quieter than your own music, raise that value. Some streaming-service plugins supply their own
    gain values.

### How do I make or edit a playlist file?

:   LMS reads `.m3u` playlists from the *Playlists Folder* set under Settings / Basic Settings. The simplest
    playlist is a text file with one track per line:

    ```
    /music/David Bowie/ChangesBowie/01 Space Oddity.mp3
    David Bowie/ChangesBowie/03 Changes.mp3
    ```

    A line can hold a full path, a path relative to the folder the playlist is in, or a path relative to one
    of your music folders. Stream URLs work too. A `#EXTM3U` header is not needed.

    LMS does not see a new or changed playlist file until it rescans. Under Settings / Basic Settings, choose
    *Only rescan playlists* in the *Rescan Media Library* list and click *Rescan*.

    Playlists saved by LMS have an `#EXTURL:` line above each track. LMS plays the file that line points to
    and only uses the path below it when that file is missing. So if you change a path while the old file
    still exists, change or remove its `#EXTURL:` line as well.

### Why is my playlist empty?

:   - LMS hasn't rescanned the playlist since you made or edited it. Run *Only rescan playlists* under
      Settings / Basic Settings.
    - The tracks aren't at the paths in the file. LMS skips every line whose file it can't find. This can
      empty a playlist after you move your music to another disk or share, or when the playlist was made on
      a computer that sees the music under a different path. Fix the paths with search and replace in a text
      editor, then rescan the playlists.
      Paths relative to a music folder keep working after the next move.

    Each skipped line is reported in the scanner log (Settings / Information) with "doesn't exist on disk - skipping!".

### Why can't I save a playlist?

:   LMS saves playlists as `.m3u` files in the *Playlists Folder*. Set one under Settings / Basic Settings
    and make sure LMS has permission to write to it. Without a Playlists Folder, the Default web interface
    shows no *Save* button for the current playlist. The button is also hidden while a scan is running.

    Deleting a saved playlist in LMS also deletes its file from the *Playlists Folder*.

### Why is my frequently asked question not answered here?

:   That is a good question.
    Probably this is because people who know the answer have answered it somewhere else many times over and did not think of adding it to a FAQ and answering by linking to the FAQ entry.

    It might also be because your question is too hard to answer and despite everyone and their dogs asking it, no-one has worked it out yet.

### Why does this FAQ contain mildly humorous comments?

:   FAQ contents are often written by people who would rather be doing something else.
    Injecting a bit of humour lightens the load when creating the entries and might make it more fun for the reader
    who has probably been struggling for some time before finally arriving at the FAQ.

    Some readers might find it condescending but it is not the intention. If you do then you could either lighten up or submit edits.
