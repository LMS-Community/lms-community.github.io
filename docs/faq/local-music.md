---
layout: default
title: "Lyrion Music Server FAQ: Local music & library"
---

## Library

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

## Playback and playlists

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
