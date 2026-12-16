---
layout: default
title: "Lyrion Music Server FAQ: Local music library"
---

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

### Where does LMS get album covers from?

:   LMS uses the picture embedded in a track's file. Only when a track has no embedded picture does it look in
    the track's folder:

    1. For an image named `cover`, `folder`, `album` or `thumb` (`.jpg`, `.jpeg`, `.png` or `.gif`). If the
       folder has more than one of these, LMS takes the first one it finds, so keep only one.
    2. If there is none, for any other image in the folder.

    The album shows the cover of one of its tracks. If some tracks have an embedded picture and others don't, or
    the pictures differ, you can't tell which one the album gets. Embed the same picture in every track, or embed
    none and keep a single `cover.jpg` in the folder.

    To use another file name, enter it under Settings / Advanced / Formatting / *Artwork*:

    - A name without the extension, such as `front`. LMS then prefers `front.jpg` in the same way as
      `cover.jpg`. Don't enter `front.jpg`: with the extension the name never matches.
    - A pattern that starts with `%`, such as `%ALBUM`. LMS then first looks for an image named after the
      album, `Album title.jpg`. It looks in the *Artwork Folder* on the same page if you set one, otherwise in
      the track's folder. If there is no such image, it goes on as described above.

    After you add or change covers, run *Look for new and changed media files*. For albums without any cover,
    the *Music and Artist Information* plugin can download one.

### How do I add or change an artist's picture?

:   Save the picture as a `.jpg` or `.png` file named after the artist, such as `Nina Simone.jpg`, and run
    *Look for new and changed media files*. LMS looks in these places and takes the first picture it finds:

    1. The *Artwork Folder*, if you set one under Settings / Advanced / Formatting.
    2. For each of the artist's albums: the folder above the album folder, then the album folder, then the
       folder one more level up. Here the file can also be named `artist.jpg` or `contributor.jpg`.

    LMS doesn't look in the top level of a music folder, so with a `Music/Artist/Album` layout put the picture
    in the artist's folder.

    If the artist already has a picture, LMS keeps it for as long as that file exists, even when you add a better
    one elsewhere. To replace it, save the new picture over the old file under the same name, or delete the old
    file. Then run *Look for new and changed media files*.

    To have no artist pictures, set *Artist Portraits* on the same settings page to *Don't show pictures when
    browsing artists*.

### How do I see the tags in a file?

:   On a track, open *More Info* and choose *View Tags*. LMS reads the file again and lists every tag in it
    under its raw name, such as `TPE1` for the artist of an MP3 file. This is the place to check whether a tag
    is in the file at all and how it is spelled. If the list is right but the library shows something else, run
    a rescan.

    *More Info* also has *Tag Version*, which shows the tag format of the file. For MP3 files, LMS reads both
    ID3v2.3 and ID3v2.4 tags.

    *View Tags* is there for music files in your library, not for online tracks or radio.

    From the [CLI](../reference/cli/introduction.md), `tags track_id:<id>` returns the same list. To show a
    few chosen tags directly in the track information, enable the *Advanced Tag View* plugin under
    Settings / Manage Plugins.

### Why does my library show more artists than albums?

:   Because *All Artists* counts every name in every artist tag of every track: `ARTIST`, `ALBUMARTIST`,
    `COMPOSER`, `CONDUCTOR` and `BAND`. One compilation, or an album with guests or a composer on each track,
    can add many names.

    My Music has a second list, *Album Artists*. It holds only the artists that albums are filed under, so it
    is the better list for browsing albums. To choose the artist an album is filed under, set the same
    `ALBUMARTIST` tag on all its tracks.

    If you would rather have one list, set Settings / My Music / *Browse Artists* to *Use single,
    configurable list of artists*. *Select roles to include with Artists* then appears on that page. With
    nothing ticked, the list leaves out composers and guests named on single tracks; tick *Composer* or *Track
    Artist* to add them.

### Why is the artist name missing under some albums when I browse an artist in Material?

:   That is on purpose, and nothing is wrong with your tags. In an artist's list of albums, Material doesn't
    repeat the name of the artist you are browsing. It shows a name only under albums filed under another
    artist, such as compilations and guest appearances.

### How do I browse or search by a custom tag?

:   Tell LMS to treat the tag as an artist role, like composer or conductor:

    1. Go to Settings / My Music / *User Defined Roles*.
    2. Enter the tag name, for example `CULTURE`, under *Role tag*, and the name to show under *Display text*.
    3. Save. LMS then clears the library and rescans everything.

    After the scan, the values of the tag are listed among the artists (in *All Artists* if you use the two
    artist lists) and the normal search finds them.

    - To keep them out of the artist list, untick the new role under *Select roles to include with Artists* on
      the same page. You can then still find them in Advanced Search by ticking the role under *Artist*.
    - To give the tag a menu of its own in My Music, go to Settings / Advanced / Additional Browse Modes. In
      the empty row, enter a name, set *Browse by* to *Artists*, enter the tag name under *Contributor Roles*
      and save.

### How do I browse by folder?

:   Use My Music / *Music Folder*. It shows your music folders, folder by folder, as they are on disk.

    If the menu is missing, go to Settings / Player / Additional Browse Modes and tick *Music Folder* for that
    player.

    Two things to know:

    - Music Folder has no search of its own. The normal search also finds tracks by words in their folder and
      file names. This needs the *Full Text Search* plugin, which is enabled by default.
    - Music Folder always shows everything in your music folders, also when the player uses a library view.

    See also "Why don't folders show artwork in Music Folder?".

### How do I sort albums by artist or year?

:   In the Default web interface, open My Music / *Albums* and open the view menu above the list, the one that
    also switches between list and gallery view. Under *Sort By*, choose one of *Album*, *Year, Album*,
    *Year, Artist, Album*, *Artist, Album* and *Artist, Year, Album*. LMS remembers the choice for that browser.

    There is no order by date added in this menu. Use My Music / *New Music* for that.

    Within these orders, an album is sorted by its title, without a leading article such as "The". To sort an
    album under something else, set an `ALBUMSORT` tag on all its tracks and run *Clear library and rescan
    everything*. For artists, see "Why is an artist sorted under the wrong letter?".

### How do I remove an album from New Music, or keep old albums out of it?

:   You can't remove a single album. New Music lists albums by the date their tracks were first added to the
    library. LMS remembers that date: changing tags, changing file dates and *Clear library and rescan
    everything* don't alter it. An album leaves the list as newer albums arrive. *New Music Limit* under
    Settings / My Music sets how many albums the list holds; the default is 100.

    If an old album jumps to the top, its files were probably renamed or moved, for example by a tag editor
    that also renames files. LMS recognises a file by its path, or by its MusicBrainz track ID if it has one,
    so a renamed file without that ID counts as new. See
    [New Music browsing changes in 9.0](../getting-started/new-music-help-faq.md) for more.

    Two related settings:

    - For a list by file date instead, go to Settings / Player / Additional Browse Modes and tick *Recently
      Updated Albums*. An album moves to the top of that list whenever its files change.
    - Albums you saved at a music service, such as Spotify, are in New Music too. To keep one service out of
      the library, go to Settings / Advanced / Online Music Library Integration and choose *Do not integrate
      online music collection* for it. To keep the albums but hide them on some players, tick *Create library
      view with local tracks only (no music services)* on that page. Then choose the view *Local tracks only
      (no music service)* for those players under My Music / *Library Views*.

### How do I give people or players separate libraries?

:   Use library views. A library view is a named part of the library, and each player can use a different one.

    To make a view in the Default web interface:

    1. Open Advanced Search (the link next to Search).
    2. Search for the music the view should hold, for example by *Genre* or by *Path* (the folder).
    3. Below the search fields, type a name for the view in the *Save as* field and click *As Library View*.

    To use it, open My Music / *Library Views* on the player, open the view and choose *Use '...'*. My Music
    then shows only that music on that player. Choose *All Library (Default)* in the same menu to go back.

    The *Library Views* menu appears once at least one view exists. To stop a player from switching views,
    untick *Library Views* for it under Settings / Player / Additional Browse Modes. Music Folder still shows
    everything; untick it there too if you want to hide the rest.

    LMS can also make some views for you: see "How do I hide lossy duplicates when I have a lossless copy?"
    and "How do I play audiobooks?". The *Virtual Library Creator* and *Simple Library Views* plugins make
    views that are easier to manage.

### Which rescan should I use?

:   Go to Settings / Basic Settings and find *Rescan Music Library* (*Rescan Media Library* before
    LMS 9.2). It has three choices, four with the *Online Music Library Integration* plugin enabled. Pick
    one and click *Rescan*.

    - *Look for new and changed media files*: use this after adding, changing or deleting music. It reads
      only the files that are new or have changed since the last scan, and removes tracks whose files are
      gone.
    - *Clear library and rescan everything*: use this when the library still looks wrong after you fixed
      the tags. It empties the library and reads every file again. Some changes are only picked up this
      way, such as an album's artist or an artist's sort name. A large library can take more than an hour.
    - *Only rescan playlists*: reads the playlist files again.
    - *Only rescan online music library*: reads your online music library again, the music you saved at
      your music services. Your music files are not scanned.

    To scan a single music folder, click the *Rescan* button next to it under *Music Folders*.

    Play counts and ratings are kept either way.

### Why are some of my files or folders missing from the library?

:   First browse My Music / Music Folder down to the missing folder. It shows what LMS can see on disk
    right now.

    If the folder is missing or empty there, LMS can't read it. On Linux, LMS runs as its own user
    (`squeezeboxserver` with the Debian and Ubuntu packages). That user needs read access to every file.
    To open a folder, it also needs the `x` permission on that folder. Fix the permissions from the top
    of the music folder down.

    Other things to check:

    - Music on a USB or other external drive. The drive letter or mount point can change when the drive
      is reconnected, so check that its path is still listed under Settings / Basic Settings /
      *Music Folders* (*Media Folders* before LMS 9.2). If a scan runs while the drive is unplugged, LMS
      finds an empty folder and removes those tracks. To get them back, reconnect the drive and run
      *Look for new and changed media files*. Their play counts and ratings come back too. On Linux,
      mount the drive at a fixed place in `/etc/fstab` rather than relying on auto-mount.
    - Accents or other alphabets in file names. On Windows, LMS can only open file names that fit the
      Windows code page. Letters such as č may fail on a Western European Windows. Rename such files and
      folders with plain letters and keep the accents in the tags. On Linux, run LMS with a UTF-8 locale
      (the Debian and Ubuntu packages do) and mount network shares with `iocharset=utf8`.
    - Downloads still in a `.zip` file. LMS doesn't read inside zip files, so unpack them first.

    If the folder shows up in Music Folder but its tracks are not in the library, check the scanner log:

    1. Go to Settings / Advanced / Logging and choose *Media Scanner* in the list at the top.
    2. Run *Look for new and changed media files*.
    3. Look for the missing files in the scanner log (Settings / Information).

### Why does the same artist appear more than once?

:   LMS uses artist names exactly as they are tagged. It doesn't merge different spellings: "a-ha" and
    "A-Ha" are two artists, and so are a name with accents and the same name without them.

    To fix this, use a tag editor to make the name the same on every track. Then run
    *Clear library and rescan everything*.

    Also look for tags that hold two names in one field, such as `Artist A; Artist B`. LMS splits a tag
    into separate artists only at the characters listed in *Separator for Multiple Items in Tags* under
    Settings / My Music.

### Why is an artist sorted under the wrong letter?

:   There are two things to check.

    - Leading articles. LMS skips them when sorting, so "Les Paul" sorts under P. The skipped words are
      listed in *Articles to Ignore When Sorting* under Settings / My Music. The default list is
      "The El La Los Las Le Les". Remove an article from the list if you don't want this. After changing
      the list, start the rescan from the link LMS shows.
    - Sort tags. When a track has an `ARTISTSORT` or `ALBUMARTISTSORT` tag, LMS sorts the artist by it.
      In MP3 files these tags are `TSOP` and `TSO2`. `MUSICBRAINZ_SORTNAME` counts as `ARTISTSORT`.
      LMS keeps one sort name per artist. So a single track with a different sort tag, for example on a
      compilation, can move all of that artist's albums. Find that track and fix or remove the tag.

    After changing sort tags, run *Clear library and rescan everything*. This is needed because LMS
    doesn't reset an artist's sort name when you remove the sort tag.

### How do I delete music from the library?

:   There is no delete button in LMS. LMS only reads your music: it never deletes, moves or retags files.
    Many installs give LMS read access only, so the music folder may look read-only to it.

    To remove an album or a track:

    1. Find its files. *More Info* on a track shows its *Location*.
    2. Delete or move the files with your own file manager.
    3. Run *Look for new and changed media files*.

    The scan removes the missing tracks, and an album disappears with its last track. If an empty album
    entry stays behind, run *Clear library and rescan everything*.

    To add music, copy it into one of your music folders the same way and make sure LMS can read it.

### How do I hide lossy duplicates when I have a lossless copy?

:   Go to Settings / Advanced / Additional Browse Modes and tick *Hide lossy duplicates if lossless
    track is available*. This doesn't hide anything by itself: it creates a library view of that name.
    Choose that view for the player, or in Material choose it as the library in the browse view.

    In that view, a lossy track is hidden when a lossless track with the same title, main artist, track
    number, year and album title exists. Both copies need a track number; tracks without one are never
    matched. Before LMS 9.2 the album title is not compared.

### How do I schedule a rescan, and why does LMS sometimes scan on its own?

:   LMS doesn't watch your music folders, so new music shows up only after a scan. To scan every day at a fixed
    time:

    1. Go to Settings / Manage Plugins, enable the *Rescan Music Library* plugin and restart LMS.
    2. Open the plugin's settings. Set *Rescan Timer* to *On*, enter the time under *Set Rescan Time* and pick a
       *Rescan Type*.

    The timer runs once a day. For any other schedule, such as weekdays only, let the operating system's
    scheduler (cron, Windows Task Scheduler) send the `rescan` or `wipecache` command to LMS (see
    [the CLI database commands](../reference/cli/database.md)).

    If a scan starts when you didn't ask for one, it is usually one of these:

    - The *Rescan Music Library* plugin's timer.
    - A setting that needs a rescan. Some settings under Settings / My Music, such as *Group Discs* or
      *Articles to Ignore When Sorting*, and any change to *Music Folders*, only take effect after a scan.
      By default LMS doesn't start that scan. It shows "Some settings require a rescan of your library to take
      effect" with a link that starts it. If you don't click the link, the scan waits and runs after the next
      scan you start. To have LMS scan as soon as you save, set *Trigger Scan on Preference Changes* under
      Settings / Advanced / Performance to *Trigger scan automatically*.
    - The *Online Music Library Integration* plugin. Once an hour it checks your music services and reads your
      online library again when something changed there. Your music files are not scanned.
    - Another plugin, such as *AutoRescan*.

### I moved or renamed my music folder. How do I fix the library?

:   Go to Settings / Basic Settings / *Music Folders* (*Media Folders* before LMS 9.2), replace the old path
    with the new one and save. LMS then shows a message that a rescan is needed. Click the link in the message:
    LMS clears the library and scans the new folder.

    Two things don't follow the move by themselves:

    - Play counts and ratings. LMS finds them by a track's MusicBrainz track ID tag, and by the file path when
      there is no such tag. After the move, only tracks with a MusicBrainz track ID get them back.
    - Playlists saved by LMS. They hold the full path of every track, so they are empty after the move. Open
      each `.m3u` file in the *Playlist Folder* in a text editor, replace the old path with the new one, then
      run *Only rescan playlists*. Each track has two lines: the path itself and an `#EXTURL:` line above it.
      If the old folder still exists, fix the `#EXTURL:` lines too; there the path is written as a URL, so a
      space is `%20`. See "Why is my playlist empty?" for more.

### How do I make a library scan faster?

:   First check that you run the right scan: *Look for new and changed media files* reads only new and changed
    files, so it is much faster than *Clear library and rescan everything* (see "Which rescan should I use?").

    To see where the time goes, open Settings / Information during or after a scan. *Media Scan Details* lists
    each step of the scan with the time it took. The usual causes of a slow scan:

    - The LMS cache folder is on a slow disk. Keep it on a local disk, ideally an SSD, not on a network share.
      Settings / Information shows where the *Cache Folder* is.
    - A virus scanner checks every file LMS reads. Exclude the music folders and the cache folder.
    - Artwork. LMS resizes every cover during the scan. To skip this, set *Artwork Pre-caching* under
      Settings / Advanced / Performance to *Do not pre-cache artwork*. The scan is faster, but covers can be
      slower to appear the first time.
    - A very large library. *Database Memory Config* on the same page is set to *High* by default on most
      computers. *Maximum* is meant for libraries with more than 50,000 tracks on a computer with at least
      2 GB of memory. Restart LMS after changing it.

### What do I do when a scan stalls or never finishes?

:   A scan that stays on one step, often *Pre-caching Artwork*, is usually stuck on a damaged music or image
    file, or the disk is full or failing. To find the file:

    1. Check that the disk with the LMS cache folder has free space.
    2. Go to Settings / Advanced / Logging and choose *Media Scanner* in the list at the top.
    3. Run the scan again and wait until it stalls.
    4. Open the scanner log from Settings / Information. The last files it names show where the scan stopped.
    5. Move that file out of the music folder, or repair it, and run *Clear library and rescan everything*.

    To stop a running scan, click *Abort scan* under *Media Scan Details* on Settings / Information. The
    library is incomplete after that, so run a full rescan when the problem is fixed.

    If the scan only ever stalls at *Pre-caching Artwork*, you can also turn that step off: see *Artwork
    Pre-caching* in "How do I make a library scan faster?".

### What does "Media scan terminated unexpectedly" mean?

:   The scanner stopped before it was done. The words in brackets name the step it was in. Open the scanner log
    from Settings / Information and read the last lines: they usually name the file the scanner was reading,
    or show a database error.

    - If the log points to a file, move the file out of the music folder and run *Clear library and rescan
      everything*.
    - If the log shows a database error, such as "no such table" or "database disk image is malformed", or if
      the full rescan fails again, make LMS build a new database as described below.

    *Clear library and rescan everything* keeps your play counts and ratings. Deleting the database file does
    not: LMS empties them when it builds a new database. So save them first and put them back afterwards:

    1. Stop LMS.
    2. Copy `persist.db` from the *Preferences Folder* to a safe place. This file holds the play counts and
       ratings.
    3. In the *Cache Folder*, delete `library.db`, and `library.db-shm` and `library.db-wal` if they are there.
       Leave all other files alone. Settings / Information shows where both folders are.
    4. Start LMS. It makes a new database and scans the whole library. Wait until the scan has finished.
    5. Stop LMS again. Copy your saved `persist.db` back over the one in the *Preferences Folder*, and delete
       `persist.db-shm` and `persist.db-wal` there if they exist.
    6. Start LMS and run *Look for new and changed media files*.

    Don't put the copy back before LMS has made the new database in step 4, or it is emptied again.

### Why does library.db get smaller after a scan?

:   This is normal and you don't need to do anything. At the end of a scan LMS tidies up its database (SQLite
    `VACUUM`). That removes unused space from the file, so `library.db` can shrink.

### Why does the scanner log show errors for .cue files?

:   LMS reads every `.cue` file in your music folders as a cue sheet: a list of the tracks inside one long
    audio file. The `FILE` line of the sheet names that audio file. When LMS can't find it, the scanner log
    shows `Couldn't find referenced FILE: [...] on disk! Skipping!`. The tracks from the sheet are then missing,
    and the audio file, if it is there under another name, shows up as one long track.

    Open the sheet in a text editor and compare the name on the `FILE` line with the real file. Common causes:

    - The sheet still names the file from the rip, such as a `.wav`, but the music was converted to FLAC.
    - The audio file was renamed later.
    - The name has spaces but no quotes around it. Write `FILE "My Album.flac" WAVE`.
    - Accents in the name don't match. On Linux and macOS, save the sheet as UTF-8.

    Correct the `FILE` line, or delete the sheet if you don't need it. Then run *Look for new and changed media
    files*.

### How do I make LMS read a changed .cue file, or ignore .cue files?

:   After you change a cue sheet, run *Look for new and changed media files*. LMS notices the change and reads
    the sheet's tracks again; a full rescan is not needed. Only the file name on the `FILE` line has to be
    right. The word after it (`WAVE`, `FLAC`, `MP3`) makes no difference to LMS.

    To make LMS ignore all cue sheets:

    1. Go to Settings / Advanced / File Types.
    2. Enter `cue` under *Disabled Audio File Extensions* and save. Don't use *Disabled Playlist File
       Extensions*: that one is for the *Playlist Folder*.
    3. Run *Clear library and rescan everything*. Changing the setting doesn't start a scan, and a scan for new
       and changed files is not enough here.

    The audio files the sheets pointed to are then listed as ordinary tracks, one per file.

### Can LMS play DSD and SACD files?

:   Yes, with one exception. LMS scans `.dsf` and `.dff` files and reads their tags, so they are listed like
    any other music. SACD `.iso` images are not: LMS ignores them. Convert them to `.dsf` files first.

    A player that plays DSD gets the files unchanged. For other players, and for DACs that need DSD over PCM
    (DoP), install the *DSDPlayer* plugin under Settings / Manage Plugins.

### How do I use music on an external drive with a Mac?

:   1. Give LMS access to external drives. In the Mac's privacy settings, add the `perl` program inside the
       LMS app to *Full Disk Access*. [The Mac install guide](../getting-started/mac-install.md) says where
       to find it.
    2. Go to Settings / Basic Settings / *Music Folders* (*Media Folders* before LMS 9.2) and add the folder on
       the drive. External drives are found under `/Volumes/<drive name>`.
    3. Save. Then click the link in the message LMS shows to scan the new folder, or run *Look for new and
       changed media files*.

    LMS only reads the music drive, so a drive that the Mac can read but not write, such as one in NTFS format,
    works too. Saved playlists don't go to the music drive: LMS writes them to the *Playlist Folder* set on
    Basic Settings, which is on the Mac's own disk by default.

    Keep the drive connected while LMS scans. See "Why are some of my files or folders missing from the
    library?" for what happens when it isn't.
