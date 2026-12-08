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
