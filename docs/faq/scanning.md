---
layout: default
title: "Lyrion Music Server FAQ: Library scanning & files"
---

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
      space is `%20`. See "Why is my playlist empty?" in the [Playback FAQ](playback.md) for more.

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

### How do I see which files a scan added, changed or removed?

:   The scanner log (Settings / Information) always shows how many new and changed files the last scan found, as in
    "Scanning new audio files (4)". To see the files themselves:

    1. Go to Settings / Advanced / Logging and set *Media & Playlist Folder Scanning* to *Info*.
    2. Run *Look for new and changed media files*.
    3. Open the scanner log. It has a line for each file, such as "Handling new audio track", "Handling changed
       audio track" or "Handling deleted audio file", followed by the file's path.
    4. Set the logging back to *Error*.

    LMS sees a file as changed when its modification time or size is different. If your tag editor keeps the old
    modification time, LMS can miss a change. Run *Clear library and rescan everything* then.

### How do I find damaged music files?

:   LMS can't tell you. A scan reads the tags, not the audio, so a damaged file is usually listed like any other. Test
    your files with a program that decodes them completely:

    - FLAC: `flac -t -s file.flac`. The `flac` program is in LMS's `Bin` folder.
    - Any format: `ffmpeg -v error -i file.m4a -f null -`.

    Both print nothing when the file is good.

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

### How do I export a list of my music, for example to a spreadsheet?

:   LMS has no export, but its library is an SQLite database that you can query with the `sqlite3` program:

    1. Stop LMS, copy `library.db` from the *Cache Folder* to another folder, and start LMS again. Settings /
       Information shows where the *Cache Folder* is.
    2. In the folder with the copy, make a text file named `export.sql`:

        ```sql
        .headers on
        .mode csv
        .once --bom music.csv
        SELECT contributors.name AS artist, albums.title AS album, tracks.disc, tracks.tracknum, tracks.title
        FROM tracks
        JOIN albums ON albums.id = tracks.album
        LEFT JOIN contributors ON contributors.id = tracks.primary_artist
        WHERE tracks.audio = 1 AND tracks.remote = 0
        ORDER BY artist, album, tracks.disc, tracks.tracknum;
        ```

    3. In that folder, run `sqlite3 library.db ".read export.sql"`.

    This writes `music.csv`, with one line for each track, which spreadsheet programs can open. See
    [Database structure](../reference/database-structure.md) for the other tables and columns.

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
