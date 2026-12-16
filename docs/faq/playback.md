---
layout: default
title: "Lyrion Music Server FAQ: Playback & playlists"
---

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

### When does LMS convert (transcode) a file?

:   LMS sends a file unchanged when the player can play its format. Each player tells LMS which formats it plays,
    and in a sync group the file must suit all the players. LMS converts the file on the server when:

    - the player can't play the format: AAC and ALAC files are sent as FLAC, and FLAC files are decoded and sent
      uncompressed to a player without FLAC support;
    - the file's sample rate is higher than the player's maximum (see the next entry);
    - you set *Bitrate Limiting* for the player, which sends MP3;
    - you changed the conversion rules.

    The rules are listed under Settings / Advanced / File Types, one row per conversion. Leave them as they are
    unless you have a specific problem to solve. Your own rules go in a file named `custom-convert.conf` in the
    LMS folder (`/etc/squeezeboxserver` for the Debian and Ubuntu packages).

    To see what LMS does with a track, set *Player Source Audio & Conversion Logging* to *Info* under
    Settings / Advanced / Logging, play the track and look in the server log. "Matched: flc->flc via: -" means
    the file was sent unchanged; otherwise the log shows the command LMS used. Tick *Save logging settings for
    use at next application restart* to keep the setting.

### How do I play high-resolution files on a player with a lower maximum sample rate?

:   Normally you don't have to do anything. Each player tells LMS the highest sample rate it can play, and when a
    FLAC file has a higher rate, LMS resamples it on the server and sends it as FLAC. For a player with a 48 kHz
    maximum, a 96 kHz file is sent at 48 kHz and an 88.2 kHz file at 44.1 kHz. In a sync group, the lowest maximum
    in the group applies to all the players.

    A player doesn't know what the DAC or amplifier behind it can take. If 96 kHz fails but 48 kHz plays, for
    example over an optical input, set a lower maximum on the player:

    - Squeezelite: use the `-r` option, for example `-r 48000`
      (see the [Squeezelite manual](../players-and-controllers/squeezelite-manpage.md)).
    - Chromecast through the Cast bridge plugin: set *Max sample rate* for the device in the bridge's settings.

    Resampling FLAC needs the FLAC → FLAC row under Settings / Advanced / File Types, which is enabled by default.

### How do I send MP3 to one player, for example over a slow network?

:   Under Settings / Player / Audio, set *Bitrate Limiting* for that player. LMS then converts the music to MP3 at
    that bitrate for this player.

    This needs the LAME encoder. The page tells you whether LMS found it, and the setting is greyed out when it
    didn't. LMS for Windows includes LAME; on other systems you may have to install it (on Debian and Ubuntu:
    `sudo apt install lame`).

    Devices added through the UPnP/DLNA Bridge or AirPlay Bridge plugins have a *Codecs* setting in the bridge's
    own settings.

### How do I make LMS decode FLAC on the server instead of on the player?

:   - For one Squeezelite player: start Squeezelite with `-e flac`. The player then no longer offers FLAC, so LMS
      decodes FLAC files for it on the server.
    - For all players: under Settings / Advanced / File Types, disable the FLAC → FLAC row.

    A per-player rule in `custom-convert.conf` that converts FLAC to PCM doesn't do this: a player that plays FLAC
    still gets FLAC.

    With the FLAC → FLAC row disabled, LMS can no longer resample FLAC, so a high-resolution FLAC file for a
    player with a lower maximum sample rate is sent as MP3.

### Why are there gaps between my MP3 tracks?

:   The MP3 encoder adds a little padding at the start and end of each track. A player can only remove it if the
    file says how much there is: Squeezelite reads this from the LAME tag in the file, while it plays. Files
    without that tag, for example from old encoders, keep the padding, and you hear it as a short gap. A rescan
    doesn't help, because LMS stores nothing about it; re-encode the files with LAME from the original.

### Why do I hear a pop, or miss the start of a track, when the sample rate changes?

:   Many DACs need a moment to switch to a new sample rate. Squeezelite can wait at each switch: add the delay in
    milliseconds after the rates in the `-r` option, separated by a colon. `-r 44100-192000:1000` allows 44.1 to
    192 kHz and waits 1000 ms; `-r :1000` sets only the delay
    (see the [Squeezelite manual](../players-and-controllers/squeezelite-manpage.md)).

### How do I keep a Random Mix playing?

:   You don't have to do anything: *Add new items when old ones finish* is on by default, so Random Mix adds new
    tracks to the queue as old ones finish. The setting is on the Random Mix page (under My Music), together with
    how many upcoming and recently played songs Now Playing shows. These settings apply to all players.

    Starting a mix with *Play* replaces the current queue; *Add* adds the mix to the end of it.

    *Don't Stop The Music* is a different feature: a setting for each player that adds more music when the queue
    ends, whatever you played. It can use a Random Mix as its source.

### Does it matter whether I tick all genres or none in Random Mix?

:   No. With every genre ticked, or with none ticked, Random Mix doesn't filter by genre at all.

    A track is included when at least one of its genres is ticked. If you untick Jazz, tracks tagged only Jazz are
    left out, but a track tagged Rock and Jazz still plays as long as Rock is ticked.

    LMS remembers the genres you unticked, not the ones you ticked, so a genre that is new to your library is
    included until you untick it.

### How do I make a Random Mix from only part of my library?

:   Use a library view. To make one, open Advanced Search (the link next to Search), search for the tracks you want,
    and save the result with *Save as* … *As Library View*. Then choose that view under *Use library view* on the
    Random Mix page.

    For example, for a mix of online tracks only, set *Path* to "starts with" the service's prefix, such as `qobuz:`.
    The *Audiobooks* and *All Music without Audiobooks* views (see "How do I play audiobooks?") work the same way.

### How do I put a Random Mix on a preset or favorite?

:   Make a favorite with a `randomplay://` URL: in the Favorites editor, choose "New Favorite", give it a name and
    enter the URL. Favorites can then be assigned to presets.

    - `randomplay://track` plays a song mix. Instead of `track` you can use `album`, `contributor`, `year` or
      `work`.
    - `randomplay://track?genres=Rock,Blues` plays a song mix from those genres. Separate genre names with commas.
    - `randomplay://track?dontContinue=1` plays one set of songs and adds no more when they finish.

    `genres` and `dontContinue` are the only options: you can't filter by artist or leave a genre out. For mixes
    like that, look at the Dynamic Playlists plugin.

### How do I shuffle?

:   On the remote, press *Shuffle*. Each press moves to the next mode: off, by song, by album. Holding *Shuffle*
    starts a Random Mix instead.

### How do I play audiobooks?

:   Audiobooks play like any other music. To keep them apart from your music, go to Settings / Advanced /
    Additional Browse Modes and tick "Create an Audiobooks library view and a view without audio books based on the
    following genres:". The default list is Audiobook, Audiobooks, Spoken, Speech, Comedy, Spoken & Audio, Books &
    Spoken, Cabaret, Humour and Podcast; change it to match the genre tags in your files.

    You then get two library views, *Audiobooks* and *All Music without Audiobooks*, and two new menus,
    *Audiobooks* and *Authors*.

    The Bookmarks plugin (Settings / Manage Plugins) is useful for audiobooks and radio dramas.

### Why do I only see 50 tracks, and how long can the queue be?

:   These are two different settings. *Items Per Page* under Settings / Interface sets how many items a list shows
    on one page; the default is 50. Raise it to see more on one page.

    *Maximum Playlist Length* under Settings / Advanced / Performance sets how many tracks the queue can hold: 2500
    by default, or 500 on Linux computers with little memory, and at least 10. When you add tracks to a full queue,
    LMS first removes tracks that have already played, then adds as many of the new ones as fit.

### How do I make or edit a playlist file?

:   LMS reads `.m3u` playlists from the *Playlist Folder* set under Settings / Basic Settings. The simplest
    playlist is a text file with one track per line:

    ```
    /music/David Bowie/ChangesBowie/01 Space Oddity.mp3
    David Bowie/ChangesBowie/03 Changes.mp3
    ```

    A line can hold a full path, a path relative to the folder the playlist is in, or a path relative to one
    of your music folders. Stream URLs work too. A `#EXTM3U` header is not needed.

    LMS does not see a new or changed playlist file until it rescans. Under Settings / Basic Settings, choose
    *Only rescan playlists* in the *Rescan Music Library* list (*Rescan Media Library* before
    LMS 9.2) and click *Rescan*.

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

:   LMS saves playlists as `.m3u` files in the *Playlist Folder*. Set one under Settings / Basic Settings
    and make sure LMS has permission to write to it. Without a Playlist Folder, the Default web interface
    shows no *Save* button for the current playlist. The button is also hidden while a scan is running.

    Deleting a saved playlist in LMS also deletes its file from the *Playlist Folder*.

### Why does a saved playlist lose its place when I edit it?

:   When you save the queue as a playlist, LMS writes the position of the playing track into the file, in a
    `#CURTRACK` line. Since LMS 9.2, editing the saved playlist keeps that line.

    Older versions remove it when you add, remove or move a track in the saved playlist. There, load the playlist,
    make the change in the queue, and save the queue under the same name: LMS then writes the position again.

### What are the clientplaylist files in the prefs folder?

:   Each `clientplaylist_<player>.m3u` file holds the queue of one player, named after the player's MAC address
    without colons. LMS writes it when the queue changes, except while a Random Mix is playing, and loads it when
    the player starts, unless the player is synced with another one. This is the *Maintain Client Playlists*
    setting under Settings / My Music, set to *Remember playlist* by default.

    Deleting the file only clears that player's saved queue; LMS writes a new one the next time the queue changes.

### How do I group or sort my playlists?

:   LMS has no playlist folders. Use Favorites instead: add your playlists as favorites, make folders with
    "New Folder" in the Favorites editor, and put the playlists in them in the order you want.

### How can I tell whether LMS found my playlists?

:   Go to Settings / Information. Under *Library Statistics*, *Total Playlists* shows how many playlists LMS found.
    If it says 0, check the *Playlist Folder* under Settings / Basic Settings, then choose *Only rescan playlists*
    and click *Rescan*.
