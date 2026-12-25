---
layout: default
title: "Lyrion Music Server FAQ: Internet radio & podcasts"
---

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

### Where is TuneIn in LMS, and do I need a TuneIn account?

:   TuneIn is built into LMS as the *Radio* menu, so there is nothing to install, and you won't find it
    under *My Apps*. Most items in the *Radio* menu come from TuneIn's station directory: *Local Radio*,
    *Music*, *Sports*, *News*, *Talk*, *By Location*, *By Language*, *Podcasts* and *Search TuneIn*.
    Radio plugins you have installed, such as RadioNet or Radio Now Playing, add their own items to the
    same menu.

    You don't need a TuneIn account. If you have one, enter your TuneIn username in
    *Settings / Advanced / TuneIn Radio*. LMS doesn't ask for a password. The stations you saved in your
    TuneIn account then show up under *Radio / My Presets*.

    LMS only reads that list: it cannot save stations to your TuneIn account. To keep a station you found
    in LMS, add it to *Favorites*. This works from *My Presets* and from anywhere else in the *Radio* menu.
    Favorites are stored by LMS itself and are available on every player.

### Is there a plugin for the BBC or another broadcaster?

:   For many broadcasters, yes. Look under Settings / Manage Plugins or in the
    [plugin directory](../plugins/directory.md). Some examples:

    - Broadcasters: *BBC Sounds*, *Radio France*, *Sveriges Radio*, *CBC Radio-Canada Français*, *Planet Radio*,
      *Times Radio* and *Virgin Radio (UK)*.
    - Station directories: *RadioNet*, *Radio Browser*, *DK Radio* (Danish stations) and *RadioFeeds UK and Ireland*.

    These plugins often offer more than the live stream, such as catch-up programmes or track information. If you
    need help with one, ask in its thread in the
    [3rd Party Plugins forum](https://forums.lyrion.org/forum/user-forums/3rd-party-software).

### Why do TuneIn stations start with an advert, and how do I avoid it?

:   Stations played through TuneIn get TuneIn's own intro or advert before the stream starts, and LMS cannot
    remove it. Find the station's direct stream URL (see above) and save that as a favorite or preset instead
    of the TuneIn entry: the stream then plays without TuneIn in between.

### Can older Squeezebox players play HTTPS streams?

:   Yes. Older players such as the Squeezebox Classic, Boom, Receiver and Transporter cannot open
    `https://` connections themselves, but they don't have to: LMS fetches the stream and passes it on
    to the player. This works for radio stations and podcasts, and you don't need a separate relay or proxy.

    So when an `https://` stream doesn't play on one of these players, look at the LMS server, not at
    the player:

    - Check *Settings / Information*. It shows the version of `IO::Socket::SSL`, which LMS uses for HTTPS.
      If it says "unknown", this LMS installation cannot play HTTPS streams at all.
    - Update LMS and the operating system it runs on. Many stations today refuse connections from
      old TLS libraries.
    - Try the same address with `http://` in place of `https://`. Many stations still offer both.
    - If server.log shows a certificate error and nothing else helps, you can switch off certificate
      checks with *Insecure HTTPS* in *Settings / Advanced / Security*. LMS discourages this setting,
      so use it only as a last resort.

### Why won't a radio station play?

:   Most often the cause is the station, not LMS. Check these in turn:

    - Try the stream URL in another player, such as VLC. If it fails there too, the station is the
      problem, and LMS can't fix it.
    - Check that the URL is still right. Stations change their stream addresses, move from `http://` to
      `https://` or change format, so a favorite that played for years can stop from one day to the next.
      Look up the station's current URL (see "How do I find a station's direct stream URL?" above), then
      edit the favorite or create it again.
    - Check that the URL is complete. Web pages and forum posts often shorten long addresses with "…",
      and a URL copied from there will not work.
    - If the URL ends in `.m3u` or `.pls`, it is a playlist file. Open it in a text editor: it lists the
      actual stream URLs, and you can try each of them directly. A URL ending in `.m3u8` is different:
      it is an HLS stream, which LMS plays only with the PlayHLS plugin (see "How do I find a station's
      direct stream URL?").
    - Give slow stations more time. By default LMS waits 15 seconds for a station to answer. Raise
      *Radio Station Timeout* in *Settings / Advanced / Network* to 30 seconds and try again.
    - The station may be blocking you. Some stations only stream to listeners in their own country.
      server.log then shows "Can't connect to remote server" followed by "403 Forbidden".
    - For `https://` URLs, see "Can older Squeezebox players play HTTPS streams?" above.

    If the station still doesn't play, go to *Settings / Advanced / Logging*, choose the *Internet Radio*
    log set, play the station again and read server.log. The [Logs FAQ](logs.md) explains how.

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

### Why does a radio station show its logo and not the cover of the song that's playing?

:   Few stations send a picture with their song information. Most send only a line of text, and LMS then shows
    the station's logo.

    Since LMS 9.1 the *Find Artwork for Radio Stations* plugin, which comes with LMS and is switched on by
    default, looks for a cover in an online service of the LMS community. It can only do so when the station
    sends its text as "Artist - Title". Stations that put a programme name or a slogan there get no cover, or
    sometimes a wrong one.

    To stop the search for one station, play the station, open the *More Info* menu of the playing track and
    choose *Don't search for title artwork on this station*. The same place then offers *Search for title
    artwork if possible* to turn it on again. The stations you excluded are listed on the plugin's settings
    page, Settings / Advanced / Find Artwork for Radio Stations.

    A station that you play through a radio plugin gets its song information and covers from that plugin
    instead. Some plugins, such as Radio Now Playing, read them from the stations' own websites. Ask on the
    forums whether there is one for your station.

### Why does a radio station stutter or cut out?

:   Try these, one at a time:

    - Raise *Radio Station Buffer Seconds* on Settings / Advanced / Network. The player then collects more of
      the stream before it starts to play. The default is 3 seconds and the maximum is 30.
    - Set *Streaming Method* to *Proxied Streaming* on Settings / Player / Audio, if the player has this
      setting. With the default, *Direct Streaming*, the player connects to the station itself. With *Proxied
      Streaming*, LMS connects to the station and passes the audio on to the player. Synchronized players are
      always proxied.
    - Set *Streaming mode for HTTP(S)* on Settings / Advanced / Network to *Persistent mode*. LMS then opens
      the connection again when the station drops it. In this mode every player is proxied, whatever its
      *Streaming Method* says.

    If the station still cuts out, play its stream URL in another program on the same network, such as VLC.
    If it stutters there too, the cause is the station or your internet connection. See also "Why won't a radio
    station play?".

### Can I pause or rewind a radio station?

:   You can pause for a short while. The player keeps what it has in its buffer, and *Play* continues from
    there, so you are then a little behind the live broadcast. When the buffer is full, LMS stops the stream,
    and *Play* starts the station again at the live broadcast.

    You can't rewind or skip back in a live stream. Some station plugins offer catch-up or rewind of their own;
    ask on the forums.

    Podcasts are different, because they are files with a known length: you can pause them as long as you like
    and move around in them. While an episode from the Podcasts plugin plays, its *More Info* menu also has
    *Jump back 15 seconds*. Change the number of seconds with *Jump back seconds* in the Podcasts settings.

### Why won't an AAC station play on my Squeezebox Classic, Boom, Receiver or Transporter?

:   These players can't play AAC themselves, so LMS converts the stream on the server before it sends it to
    them. It does this with the `faad` program that comes with LMS. The Squeezebox Radio and Touch play AAC
    without help.

    If AAC stations are silent on these players only:

    - Go to Settings / Advanced / File Types and check that the AAC rows are not set to *Disabled*.
    - Set *Player Source Audio & Conversion Logging* to *Info* on Settings / Advanced / Logging, play the
      station and read the server log. It shows the conversion LMS chose, or why it found none. See "When does
      LMS convert (transcode) a file?" in the [Playback FAQ](playback.md).

    For stations in the *Radio* menu, LMS tells TuneIn which formats the player plays or LMS can convert, and
    TuneIn offers streams in those formats only.

### Why doesn't *Local Radio* show the stations where I live?

:   TuneIn makes this list, not LMS. LMS doesn't tell TuneIn where you are, so TuneIn has to work it out
    itself, normally from the public internet address that the request comes from. If LMS reaches the internet
    through a VPN, or your provider's addresses are registered in another region, you get the stations of that
    place.

    A TuneIn account doesn't change this: LMS uses your TuneIn username for *My Presets* only. Use
    *By Location* or *Search TuneIn* in the *Radio* menu to find your stations, and add them to *Favorites*.

### How do I find and subscribe to podcasts?

:   The *Podcasts* plugin comes with LMS but is switched off at first. Tick it on Settings / Manage Plugins.
    You then find *Podcasts* under *My Apps*.

    - To find a podcast, choose *Search feeds* and type a part of its name. Selecting a result lists its
      episodes.
    - To subscribe, open the *More Info* menu of the podcast in the result list and choose *Subscribe to
      '...'*. The podcast then has its own item in the *Podcasts* menu. The same menu has *Unsubscribe from
      '...'* for a podcast that you subscribe to.
    - *Recently played* lists the episodes you played, and lets you go on where you stopped.

    The search uses PodcastIndex. *Podcast provider* in the Podcasts settings changes that to GPodder.

    If the search doesn't find a podcast, look for the address of its RSS feed on the podcast's website. Paste
    it into *Add a new feed:* in the Podcasts settings and save. *Existing feeds:* on the same page lists your
    subscriptions. Tick *Delete* next to one and save to remove it. The page is at Settings / Advanced /
    Podcasts.

    *Podcasts* in the *Radio* menu is something else: TuneIn's podcast directory. See "Where is TuneIn in LMS,
    and do I need a TuneIn account?".

### Why does a podcast with very many episodes take so long to open?

:   LMS fetches and reads the podcast's whole feed every time you open it, and it can't read only the newest
    episodes. A feed with thousands of episodes is a large file: in a test, a feed with 3000 episodes took 15 to
    30 seconds to open each time on a fast computer, and longer on a less powerful server.

    There is no setting in LMS that changes this. Some publishers offer a second feed with only the recent
    episodes; check the podcast's website.
