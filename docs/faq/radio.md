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
