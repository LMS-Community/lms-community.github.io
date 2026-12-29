## Version 9.2.0

- [Upstream fixes from Logitech Media Server 9.1.x](http://raw.githubusercontent.com/v9.1.2)

- New Features:

	- Add WebSocket plugin providing a /ws endpoint for clients to send commands and receive server notifications.
	- Implement a WebSocket client in the Default skin, allowing for real-time status change pushes from the server to the web browser.
	- Allow plugins to provide custom fonts to be used when rendering non-latin text on ip3k based players.
	- Added Catalan translation - thanks @rroset!
	- Improved Norwegian (Bokmål) translation, add support for Nynorsk - thanks @LarsSimonsen!
	- Proxy https requests for applet downloads through LMS.
	- [#1679](https://github.com/LMS-Community/slimserver/pull/1679) \- CLI: the `alarms` query returns `usesdefaultvolume` (1 when an alarm follows the player's default alarm volume), and `alarm add|update` accept `usedefaultvolume:1` to return an alarm to it - so clients can show and reset an alarm's own volume (@michalstrelec)
	- [#1286](https://github.com/LMS-Community/slimserver/issues/1286) \- Display album cover for AudioAddict stations (inspired by some work by @mcduman)
	- [#1541](https://github.com/LMS-Community/slimserver/pull/1541) \- Add per-player timezone support: players can now display date and time, and fire alarms, in their own timezone rather than the server's. (@boudekerk)
	- [#1546](https://github.com/LMS-Community/slimserver/pull/1546) \- Add "Default Adjustment for Local Tracks" player option. (@SamInPgh)
	- [#1564](https://github.com/LMS-Community/slimserver/pull/1564) \- Add Dismiss option to Jive alarm popup (@boudekerk)
	- [#1605](https://github.com/LMS-Community/slimserver/pull/1605) \- MusicIP: add configurable host for remote MusicIP instances (@jonstahl)
	- [#1612](https://github.com/LMS-Community/slimserver/pull/1612) \- MusicIP: add configurable genre filter (@jonstahl)
	- [#1629](https://github.com/LMS-Community/slimserver/pull/1629) \- MusicIP: add host setting and Dynamic Path Conversion (@jonstahl)
	- [#1635](https://github.com/LMS-Community/slimserver/pull/1635) \- Return results technical data from transcoding in "status" query (@SamInPgh)
	- [#1660](https://github.com/LMS-Community/slimserver/pull/1660) \- Expose the LMS host's current UTC offset through the "date" query (@mfs-adam)
	- [#1741](https://github.com/LMS-Community/slimserver/issues/1741) \- Stream source for static FLAC MPEG-DASH manifests (e.g. TIDAL Hi-Res), for use by service plugins.

- Server Changes:

	- More aggressively cache DNS lookups, re-use cached data even if expired, but if lookup fails.
	- Removed CODE2000 font. Use the optional "Render non-latin text on the Squeezebox..." plugin instead.
	- Improve [HTTP/1.1 compatibility using keep-alive and SSL/TLS.](https://forums.lyrion.org/forum/developer-forums/developers/1823228-possible-issue-with-http-1-1-keep-alive-and-small-body)
	- Improve artwork matching based on track metadata.
	- Allow a plugin to provide custom bitrate/sample size handling by providing a Slim::Player::Song::handleSampleAndBitrate() method.
	- The plugin manager now shows a warning about the potential security implications of installing third-party plugins on first access.
	- Try to fix a few memory leaks in various places.
	- Updated Chinese translation - thanks @pchun9527!
	- Updated French translation - thanks @Franck-Berry!
	- Updated Slovak translation - thanks @majko96!
	- Updated Swedish translation - thanks @JohanSaaw!
	- [#1548](https://github.com/LMS-Community/slimserver/pull/1548) \- Updated Czech translation (@mipa87)
	- [#1549](https://github.com/LMS-Community/slimserver/pull/1549) \- Update CODE2000 font to 1.176 (@mipa87)
	- [#1550](https://github.com/LMS-Community/slimserver/pull/1550) \- Update wizard plugin JSON encoding to use UTF-8 for HTML templates (@mipa87)
	- [#1593](https://github.com/LMS-Community/slimserver/pull/1593) \- Make external scanner startup failures visible (@maxxi-bit)
	- [#1615](https://github.com/LMS-Community/slimserver/pull/1615) \- Improve UPnP/DLNA Media Renderer compatibility: use HTTP/1.1 (@stsichler)
	- [#1619](https://github.com/LMS-Community/slimserver/pull/1619) \- Switch from JSON::XS::VersionOneAndTwo to JSON::XS (@mavit)
	- [#1620](https://github.com/LMS-Community/slimserver/pull/1620) \- Add current track's technical information to status query (@SamInPgh)
	- [#1638](https://github.com/LMS-Community/slimserver/pull/1638) \- MUSICBRAINZ\_TRACKID is not unique, so use MUSICBRAINZ\_RELEASETRACKID if present. (@darrel-k, @mikes)
	- [#1644](https://github.com/LMS-Community/slimserver/issues/1644) \- Improve check for writable folder, use more robust File::Copy::move() rather than rename().
	- [#1750](https://github.com/LMS-Community/slimserver/pull/1750) \- Don't parse a saved playlist once per remote track (@stiefenm)
	- [#1782](https://github.com/LMS-Community/slimserver/issues/1782) \- Cache images found during contributor picture scan in a temporary table to speed up scan.

- Platform Support:

	- Improve SSL support for Windows and macOS builds, updating Mozilla::CA to the latest version.
	- Update Audio::Scan module to version 1.13 (macOS, Linux Perl 5.32 x86\_64) (@ralphy, @arigit, @cheesestraws)
	- Update Audio::Scan module to version 1.14 (Windows, Linux Perl 5.34/5.36/5.40, macOS arm64) (@ralphy)
	- Add support for Perl 5.44 on x86\_64 Linux.
	- RPM packages cleanup to better integrate with system standards (@mavit)
	- Removed unused Mac/Windows code from the auto-rescan process (@mavit)
	- [#106](https://github.com/LMS-Community/slimserver-platforms/pull/106) \- Removal of SYSV Init support and better systemd support in the RPM package for Red Hat/SUSE (@JohanSaaw, @mavit)
	- [#1606](https://github.com/LMS-Community/slimserver-platforms/pull/1606) \- Improve compatibility with newer DBIx::Class::Schema versions (@paulgevers)
	- [#1640](https://github.com/LMS-Community/slimserver/issues/1640) \- Don't include any file in CPAN or lib for the "noCPAN" tarball.
	- [#129](https://github.com/LMS-Community/slimserver-platforms/pull/129) \- Upgrade Docker base image to Debian 13 (trixie) - (@osnieh)

- Bug Fixes:

	- Fix an issue with the image resizer where an explicitly requested format was not honored when padding was needed.
	- On Debian based systems avoid downloading packages for unsupported Perl versions.
	- Do not try to decode http responses if Content-Encoding is "identity" (@505)
	- Fix TitleFormatter UTF8 encoding (@darrel-k)
	- Make sure we utf8 encode/decode strings when storing them in our disk cache.
	- [#10](https://github.com/LMS-Community/Audio-Scan/pull/10) \- id3: Never add undef to tag hash for empty or invalid TXXX key (@cheesestraws)
	- [#1121](https://github.com/LMS-Community/slimserver/issues/1121) \- Try to catch "426 - Upgrade Required" HTTP responses in the remote scanner
	- [#1140](https://github.com/LMS-Community/slimserver/pull/1140) \- Fix stat returning an empty size for most files (@jecaro)
	- [#1517](https://github.com/LMS-Community/slimserver/pull/1517) \- Fix work images and artwork precaching (@darrell-k)
	- [#1553](https://github.com/LMS-Community/slimserver/pull/1553) \- Allow plugins to shut down before closing the database (@SamInPgh)
	- [#1555](https://github.com/LMS-Community/slimserver/issues/1555) \- Scanner: stop-gap to prevent contributor row poisoning when the MusicBrainz ID count does not match the artist name count. (@Rouzax)
	- [#1558](https://github.com/LMS-Community/slimserver/pull/1558) \- Add album link for imported remote tracks (@SamInPgh)
	- [#1563](https://github.com/LMS-Community/slimserver/pull/1563) \- Fix restoration of pre-alarm volume when changing the alarm volume while playing (@boudekerk)
	- [#1571](https://github.com/LMS-Community/slimserver/pull/1571) \- Guard ReplayGain and URL tag processing against arrayrefs (@Rouzax)
	- [#1587](https://github.com/LMS-Community/slimserver/pull/1587) \- Fix RSS feed parsing when a podcast URL contains wide characters (@robho)
	- [#1611](https://github.com/LMS-Community/slimserver/pull/1611) \- Include album-link roles in unified artist list roles (@darrell-k)
	- [#1651](https://github.com/LMS-Community/slimserver/pull/1651) \- An artist could be shown with another artist's picture, if they shared the role on a common album.
	- [#1656](https://github.com/LMS-Community/slimserver/pull/1656) \- Resume transcode pipeline feed when stdin pipe drains - #1656. (@jbylsma)
	- [#1662](https://github.com/LMS-Community/slimserver/pull/1662) \- Fix disappearing library\_track rows on metadata updates (@darrell-k)
	- [#1669](https://github.com/LMS-Community/slimserver/pull/1669) \- Fix library view artist lists (@darrell-k)
	- [#1696](https://github.com/LMS-Community/slimserver/pull/1696) \- Fix slow start of remote playlists (eg. HLS) (@falkenhawk)
	- [#1700](https://github.com/LMS-Community/slimserver/pull/1700) \- Fix memory leak on every proxied HTTPS stream (@benroeder)
	- [#1710](https://github.com/LMS-Community/slimserver/issue/1710) \- Fix play queue save and restore on server restart with synced group (@mavit)
	- [#1711](https://github.com/LMS-Community/slimserver/pull/1711) \- keep the NO\_ARTIST fallback contributor when updating a track (@jochen)
	- [#1722](https://github.com/LMS-Community/slimserver/pull/1722) \- Fix for smart crossfade not working across albums (@oreillymj)
	- [#1735](https://github.com/LMS-Community/slimserver/pull/1735) \- don't unescape a remote URL because of an escaped URL in its query
	- [#1736](https://github.com/LMS-Community/slimserver/pull/1736) \- Podcasts: don't split an episode title containing " - " into artist and title (@arakeis)
	- [#1738](https://github.com/LMS-Community/slimserver/pull/1738) \- Don't let a next track that failed to resolve block the queue (@oreillymj)
	- [#1740](https://github.com/LMS-Community/slimserver/pull/1740) \- Fix Radio France podcasts (remote mp4 with an empty atom before mdat) (@arakeis)
	- [#1760](https://github.com/LMS-Community/slimserver/issues/1760) \- BMF tries to parse a FLAC file as ASX playlist, flooding the log file
	- [#1761](https://github.com/LMS-Community/slimserver/pull/1761) \- Keep a saved playlist's #CURTRACK line when editing it (@LarsSimonsen)
	- [#1764](https://github.com/LMS-Community/slimserver/pull/1764) \- Fix 100% CPU loop in RemoteStream::syswrite on socket errors (@PioteruR)
	- [#1768](https://github.com/LMS-Community/slimserver/pull/1768) \- Decode file names as UTF-8 when LC\_CTYPE is not set (@pchun9527)
	- [#1773](https://github.com/LMS-Community/slimserver/pull/1773) \- Lossless preferred library: compare the album title of the lossless track (@LarsSimonsen)
	- [#1779](https://github.com/LMS-Community/slimserver/pull/1779) \- UPnP: fix Search with upnp:class criteria (@hleroy)
	- [#1780](https://github.com/LMS-Community/slimserver/pull/1780) \- Don't stop a remote playlist when the playing entry gets replaced (@gitze)
	- [#1781](https://github.com/LMS-Community/slimserver/pull/1781) \- Don't undo a pause when a track start arrives late (@gitze)
	- [#1783](https://github.com/LMS-Community/slimserver/pull/1783) \- Fix favorite add/del when browsing long album lists in Default skin (@darrell-k)
	- [#1789](https://github.com/LMS-Community/slimserver/pull/1789) \- Fix handling of illegal characters in artwork filenames (@tosspot-red)
	- [#1794](https://github.com/LMS-Community/slimserver/pull/1794) \- Fix rescan aborting if changed files have no album (@LarsSimonsen)
	- [#1804](https://github.com/LMS-Community/slimserver/pull/1804) \- Fix single folder rescan removing tracks from other folders (@LarsSimonsen)

- Other:

	- Run more unit tests on each push to Github
	- [#1713](https://github.com/LMS-Community/slimserver/pull/1713) \- Avoid a warning with recent versions of DBIx::Class (@mavit)
	- [#1714](https://github.com/LMS-Community/slimserver/pull/1714) \- Improve scanner compatibility with current DBIx::Class (@mavit)
	- [#1719](https://github.com/LMS-Community/slimserver/issues/1719) \- Scanner: log files and folders it cannot read as errors, with a total per scan (@Rouzax)

## Version 9.1.2

- New Features:

- Server Changes:

- Platform Support:

	- Add ARM64 sox binary for macOS (@ralphy)

- Bug Fixes:

	- Make sure we encode user input in search queries to prevent XSS attacks.
	- [#1357](https://github.com/LMS-Community/slimserver/issues/1357) \- Random Mix: continuous mode could stop adding tracks right after the first batch, as the plugin didn't recognise its own `loadtracks` request (@michalstrelec).
	- [#1689](https://github.com/LMS-Community/slimserver/pull/1689) \- Random Mix: continuous mode could still end right after the first batch while a web client (eg. Material) was connected, as Cometd overwrote the source of the notified request.
	- [#1641](https://github.com/LMS-Community/slimserver/issues/1641) \- Trying to play a folder for which exists a playlist of the same name, the playlist would be played.
	- [#1676](https://github.com/LMS-Community/slimserver/issues/1676) \- Cannot save Media Folders if invalid value is still in the list (eg. removed folder).
	- [#1680](https://github.com/LMS-Community/slimserver/pull/1680) \- Don't crash the info menus on an id that doesn't exist (@jonstahl).
	- [#1685](https://github.com/LMS-Community/slimserver/pull/1685) \- MusicMagic: don't double-encode non-ASCII paths when asking MusicIP about a track (@jonstahl)
	- [#1692](https://github.com/LMS-Community/slimserver/issues/1692) \- Incorrect YEAR values for M4A files when DAY is an array reference.
	- [Fix error downloading plugin updates from Github due to excessively long headers.](https://forums.lyrion.org/forum/user-forums/logitech-media-server/1839647-error-downloading-plugin-updates)
	- [Fix TLS 1.3 delays](https://forums.lyrion.org/forum/developer-forums/developers/1843047) (thanks for the investigation, @crystalgipsy)

- Other:

## Version 9.1.1 - 2026-06-17 (1ceeaf1d6)

- Server Changes:

	- Enable caching for radio artwork lookups.

- Platform Support:

	- [#1562](https://github.com/LMS-Community/slimserver/pull/1562) \- Improve compatibility with newer versions of DBIx::Class (@paulgevers)

- Bug Fixes:

	- Some radio streams would redirect to web page when using a "Mozilla" user agent string.
	- Fix software update check for Debian on i686 and older systems.
	- Fix scheduling scans to run at midnight.
	- [#1567](https://github.com/LMS-Community/slimserver/issues/1567) \- Fix addition/deletion of favorites when the "item\_id" comes with a session ID.
	- [#1527](https://github.com/LMS-Community/slimserver/pull/1527) \- YAML::XS would turn booleans into read-only values on Perl 5.42
	- [#1528](https://github.com/LMS-Community/slimserver/pull/1528) \- Fix FLAC to MP3 transcoding for mono tracks (@jbylsma)
	- [#1573](https://github.com/LMS-Community/slimserver/pull/1573) \- Fix release types for Squeezeplay/Touch etc. (@darrell-k)

## Version 9.1.0 - 2026-02-19 (d19d25040)

- New Features:

	- Optionally navigate playlists by folders, allowing you to organise your playlists hierarchically.
	- Implement an artist portrait picture handler. This will read images from folders where you've stored them under the artist's name, or from the artist folder in a typical artist/album/track hierarchy.
	- Add a plugin to try to fetch artwork for radio stations which don't provide track artwork.
	- Add new scan modes "album" and "track" to re-scan individual albums or tracks. Album scan is available from an album's Info menu.
	- [#1425](https://github.com/LMS-Community/slimserver/pull/1425) \- Add playlist drag and drop support to the Classic skin (thanks @oreillymj)
	- [#1426](https://github.com/LMS-Community/slimserver/pull/1426) \- add support for ListenBrainz to AudioScrobbler plugin (thanks @vysmaty & AI)
	- Allow GETting the JSONRPC.js handler with a "request" parameter to simplify access by limited clients.
	- [#1294](https://github.com/LMS-Community/slimserver/issues/1294) \- Bring back list view in the Manage Plugins section. The view can be toggled between grid an list view.
	- [#1422](https://github.com/LMS-Community/slimserver/issues/1422) \- Add new sort orders "playcount", "popular", and "recentlyplayed" to "albums" and "artists" queries.
	- Provide a hook which would allow a plugin or other to register a method to display track artwork for radio stations which don't provide their own.
	- [#1468](https://github.com/LMS-Community/slimserver/issues/1468) \- Add support for SUBTITLE to Advanced Search.
	- [#1510](https://github.com/LMS-Community/slimserver/pull/1510) \- Give option to use ID3 tag TIT1 either as grouping or work.

- Server Changes:

	- Improve support for 3rd party player icons, add some for piCorePlayer, SqueezeAMP, WiiM players.
	- Update downloader now validates the installers checksum.
	- Updated Czech translation - thanks @mipa87!
	- Updated French translation - thanks @Franck-Berry!
	- Updated Chinese translation - thanks @xdsnet!
	- Updated Swedish translation - thanks @JohanSaaw!
	- Improve cache purging reliability to avoid unnecessary growth.
	- Update the custom user agent string: pretending to be iTunes probably caused more problems than it solved.
	- Enable log rotation on Docker based systeme.
	- Don't re-encode lossy streams when bitrate limiting if original stream is of lower or equal bitrate already (thanks @ralphy!)
	- Add prefs folder to search list for custom types/convert/strings files (macOS/Windows).
	- Use online service to convert WEBP images to JPEG if needed (only works with online images).
	- Change the minimum sync adjustment to 5ms (from 10ms)
	- [#1216](https://github.com/LMS-Community/slimserver/pull/1216) \- Reset playing position to first track once a playlist or album has ended (@ml-1)
	- [#1245](https://github.com/LMS-Community/slimserver/pull/1245) \- Added a Simple WebSocket client capability for 3rd Party Plugins to support this protocol (@expectingtofly)
	- [#1356](https://github.com/LMS-Community/slimserver/pull/1356) \- Use ORIGINALDATE tag with Flac (@jbylsma)
	- [#1363](https://github.com/LMS-Community/slimserver/pull/1363) \- Allow item removal even if playlist has only 1 item (@mw9)
	- [#1364](https://github.com/LMS-Community/slimserver/pull/1364) \- store/return playqueue entry context flag ("addedFromWork")
	- [#1377](https://github.com/LMS-Community/slimserver/pull/1377) \- Provide new /time/tz endpoint for Squeezeplay to fetch the local timezone (@mw9)
	- [#1399](https://github.com/LMS-Community/slimserver/pull/1399) \- Use artwork appropriate for a Work if multiple album covers
	- [#1487](https://github.com/LMS-Community/slimserver/pull/1487) \- Improve CJK search support (@xxbin)
	- [#1489](https://github.com/LMS-Community/slimserver/pull/1489) \- Allow Replay Gain to be modified in a plugin's onStream() protocol handler routine (@SamInPgh)
	- [#1490](https://github.com/LMS-Community/slimserver/pull/1490) \- Fix incorrect ICY stream title sent during track change (@maniac103)
	- [#1494](https://github.com/LMS-Community/slimserver/pull/1494) \- Use metadata from the library for remote tracks when possible (@SamInPgh)
	- [#1500](https://github.com/LMS-Community/slimserver/pull/1500) \- Fix FLAC transcoding to MP3 for embedded cuesheets and when seeking in a stream (@jbylsma)

- Platform Support:

	- Make Docker a first class citizan: add Slim::Utils::OS::Docker instead of a Custom.pm
	- Add support for Perl 5.42 on x86\_64 Linux.
	- Remove Win32 legacy support files, code, control panels, build pipeline, etc.
	- Remove legacy Mac installer from build pipeline.
	- Remove code dealing with Perl < 5.10.
	- Remove support for older Perl versions from the RPM (thanks @mavit!) and DEB packages.
	- Stop building i386 DEB package.
	- Updated Audio::Scan to v1.11 on Linux Perl 5.36/5.40, and Windows - thanks @ralphy!
	- Upgrade DBD::SQLite to v1.75 for Perl 5.40 (Linux x86\_64, aarch64), 5.38 (Linux x86\_64), 5.36 (Linux x86\_64, aarch64, armv7), 5.34 (Linux x86\_64, aarch64; macOS), 5.32 (Linux x86\_64, aarch64, armv7).
	- [#73](https://github.com/LMS-Community/slimserver-platforms/pull/73) \- Add a note about setting the hostname in a Docker container (thanks @hartzell!)
	- [#86](https://github.com/LMS-Community/slimserver-platforms/pull/86) \- Add more tags to Docker images to better support automated updates (thanks @stavros-k!)
	- [#101](https://github.com/LMS-Community/slimserver-platforms/pull/101) \- Add package opus-tools to docker image (thanks @terual!)

- Bug Fixes:

	- The AudioScrobbler failed to report tracks from online music services when they were integrated with the local library.
	- Let the image proxy tell the upstream server what image formats we support, because we don't support WEBP.
	- [#1287](https://github.com/LMS-Community/slimserver/pull/1287) \- fix method name for spdr protocol handler.
	- [#1359](https://github.com/LMS-Community/slimserver/pull/1359) \- Update UPnP ConnectionManager.pm to add checks for Wav and Opus (@BoringName15).
	- [#1362](https://github.com/LMS-Community/slimserver/pull/1362) \- Update UPnP AVTransport.pm to move LMS event registration (@BoringName15).
	- [#1367](https://github.com/LMS-Community/slimserver/pull/1367) \- Update UPnP support to fix gapless playback (setNextAVTransport) (@BoringName15).
	- [#1414](https://github.com/LMS-Community/slimserver/pull/1414) \- Make sure custom image proxy handlers are always called (fixes incompatibility with Radio Now Playing's SVG handler).
	- [#1442](https://github.com/LMS-Community/slimserver/pull/1442) \- Avoid log flood when player discovery JSON is empty (@mikecappella).
	- [#1444](https://github.com/LMS-Community/slimserver/pull/1444) \- Fix search using terms with quotes in the Default skin (@darrell-k).
	- [#1460](https://github.com/LMS-Community/slimserver/pull/1460) \- Don't close HTTP when 1.1, unless explicit asked (@philippe44).
	- [#1471](https://github.com/LMS-Community/slimserver/pull/1471) \- Consider all of a track's genres for scrobbling exclusion (@jbylsma).
	- [#1486](https://github.com/LMS-Community/slimserver/pull/1486) \- Replay gain is sometimes not applied to remote tracks (@SamInPgh).

- Other:

	- Remove more left-overs from removed picture/video scanning.
	- Remove more left-overs from removed MySqueezebox integration.
	- Remove support for MySQL. Existing configurations using it will log an error.
	- [#1458](https://github.com/LMS-Community/slimserver/pull/1458) \- Add devcontainer configuration with Dockerfile and docker-compose setup (@LMSSonos).

## Version 9.0.4

- Server Changes:

	- Updated Czech translation - thanks @mipa87!

- Platform Support:

	- Add Homebrew's binary path to OSX search paths.
	- [#1441](https://github.com/LMS-Community/slimserver/issues/1441) \- Install procps package Docker image in support of plugins which need the tools to manage their helper processes.
	- Make piCorePlayer a first class citizan: add Slim::Utils::OS::pCP to support it

- Bug Fixes:

	- Classic/Transporter/Boom [would not navigate down the artist](https://forums.lyrion.org/forum/user-forums/logitech-media-server/1794277) of the currently playing track.
	- [#1280](https://github.com/LMS-Community/slimserver/issues/1280) \- persists current song on last track (thanks @MrC!).

## Version 9.0.3 - 2025-10-03 (9977737c1)

- Server Changes:

	- [#1386](https://github.com/LMS-Community/slimserver/pull/1386) \- Store the calculated replay gain in the song object when beginning playback (@SamInPgh)

- Platform Support:

	- Add support for Perl 5.40 on aarch64/armv7 Linux.
	- [#1339](https://github.com/LMS-Community/slimserver/issues/1339) \- Add ghcr.io as an alternative container registry in addition to Docker Hub.
	- Download Strawberry Perl for Windows from our own download site. strawberryperl.com has been unstable recently.

- Bug Fixes:
	- [#1373](https://github.com/LMS-Community/slimserver/issues/1373) \- Transcoding of some APE files does not work with LMS 9 - upgrade the mac binary to v10 (thanks @ralphy!).
	- [#1378](https://github.com/LMS-Community/slimserver/issues/1378) \- Rescanning a track with MusicBrainz ID can lead to corrupted ID value in database.
	- [#1423](https://github.com/LMS-Community/slimserver/pull/1423) \- Fix compatibility with Squeezer app (thanks @darrell-k).
	- [#1429](https://github.com/LMS-Community/slimserver/pull/1429) \- Make sure work is removed from track if removed in tags (thanks @darrell-k).

## Version 9.0.2 - 2025-03-13 (1470c9412)

- New Features:

	- Add a few more alarm clock sounds to the Sounds & Effects plugin.

- Platform Support:

	- Improve Windows installer to give better feedback on service start failure.
	- [#85](https://github.com/LMS-Community/slimserver-platforms/pull/85) \- Change permissions of user running LMS in Docker. Use "squeezeboxserver" group instead of "nogroup" (thanks @osnieh!)

- Bug Fixes:

	- Mitigate an [issue with uppercase umlauts and other non-latin characters](https://forums.lyrion.org/forum/developer-forums/developers/1747258) in the full text search on Windows.
	- [#1193](https://github.com/LMS-Community/slimserver/issues/1193) \- Don't throw error when fulltext search is being used before the end of a scan.
	- [#1214](https://github.com/LMS-Community/slimserver/issues/1214) \- If item in queue can't be played, StreamingController leaves player in a bad state, failing further playback.
	- [#1288](https://github.com/LMS-Community/slimserver/issues/1288) \- Update Carp::Assert to latest to fix compatibility with recent Perl versions.
	- [#1303](https://github.com/LMS-Community/slimserver/pull/1303) \- Fix an issue where browsing releases would sometimes create thousands of parameters (and more - thanks @darrell-k!).
	- [#1306](https://github.com/LMS-Community/slimserver/pull/1306) \- Don't run the scanner before we're done with the setup wizard.
	- [#1307](https://github.com/LMS-Community/slimserver/pull/1307) \- Fix scanner progress information in the web UI.
	- [#1309](https://github.com/LMS-Community/slimserver/pull/1309) \- Limit works advanced search to discovered albums. (@darrell-k)
	- [#1314](https://github.com/LMS-Community/slimserver/issues/1314) \- The server would seemingly hang when trying to connect to the Material skin as long as no work has been found.
	- [#1319](https://github.com/LMS-Community/slimserver/pull/1319) \- Don't filter by release types if user pref is ignoreReleaseTypes (@darrell-k).
	- [#1320](https://github.com/LMS-Community/slimserver/pull/1320) \- Scanner crashes on unexpected system folders.
	- [#1325](https://github.com/LMS-Community/slimserver/pull/1325) \- Fix scanning multiple MusicBrainz IDs (@darrell-k).
	- Improve compatibility with modern HTML/JS and more strict browsers (eg. Safari).

- Other:

	- [#1315](https://github.com/LMS-Community/slimserver/pull/1315) \- Return contiguous/non-contiguous flag in statusQuery (thanks @darrell-k).

## Version 9.0.1 - 2025-01-09 (e3effbe91)

- New Features:

	- [#1267](https://github.com/LMS-Community/slimserver/issues/1267) \- Provide easy installation of Date and Time screensaver for Classic/Boom/Transporter users.

- Server Changes:

	- Analytics: only check a small, well defined list of pref changes to decide whether a disconnected player had been active recently.
	- Initialize autoincrement start value for contributors table to prevent ID re-use on full wipe & rescans.
	- [#1259](https://github.com/LMS-Community/slimserver/issues/1259) \- Improve the way in which we initialize a "track added" timestamp. Use the file's timestamp on initial imports.

- Platform Support:

	- Fix helper search path initialisation on older macOS using Perl 5.18.
	- [#74](https://github.com/LMS-Community/slimserver-platforms/issues/74) \- Speed up Perl installation during an initial installation on Windows.
	- [#75](https://github.com/LMS-Community/slimserver-platforms/issues/75) \- Make sure newly installed LMS on Windows is running before sending the user to the web page.
	- [#76](https://github.com/LMS-Community/slimserver-platforms/issues/76) \- Start/stop LMS on Mac when the menu bar item is started/stopped.
	- [#77](https://github.com/LMS-Community/slimserver-platforms/issues/77) \- Add instructions to the macOS DMG file. Improve overall user experience.
	- [#78](https://github.com/LMS-Community/slimserver-platforms/issues/78) \- Fix crypto library linking issues in the Docker image.
	- [#80](https://github.com/LMS-Community/slimserver-platforms/issues/80) \- Reset update status when updating fromt he macOS menu bar item.
	- Have a newly installed LMS on Windows use "Lyrion" as the data path, rather than "Squeezebox".

- Bug Fixes:
	- Only re-initialize menu settings for connected players - otherwise Analytics considers them "active" due to a prefs change.
	- Fix display of final "Scan done" message in Material skin.
	- Fix track count caching in "titles" query.
	- [#1235](https://github.com/LMS-Community/slimserver/pull/1235) \- Need to utf8Decode album title for new & changed (thanks @darrell-k!)
	- [#1237](https://github.com/LMS-Community/slimserver/pull/1237) \- Fix create table syntax for MySQL (MariaDB) (thanks @JKDingwall!)
	- [#1238](https://github.com/LMS-Community/slimserver/pull/1238) \- Merge multiple works per track into one single work (thanks @darrell-k!)
	- [#1240](https://github.com/LMS-Community/slimserver/pull/1240) \- Add option to limit works scanning to classical genre(s) (thanks @darrell-k!)
	- [#1242](https://github.com/LMS-Community/slimserver/issues/1242) \- Fix plugin download - must wait for the download to finish before restarting the server
	- [#1247](https://github.com/LMS-Community/slimserver/issues/1247) \- Fix display of final "Scan done" message and "Abort scan" link in Material/Classic skins.
	- [#1250](https://github.com/LMS-Community/slimserver/issues/1250) \- Radio stations wouldn't show album artwork any more.
	- [#1246](https://github.com/LMS-Community/slimserver/issues/1264) \- Windows registry value "DataPath" is in the wrong place.
	- [#1273](https://github.com/LMS-Community/slimserver/pull/1273) \- Remove grouping & discsubtitle in new & changed scan if tags were removed (thanks @darrell-k!)

## Introducing... Lyrion Music Server Version 9.0.0! - 2024-11-29 (2ed5e147e)

- [Upstream fixes from Logitech Media Server 8.5.x](changelog-lms8.md)

- New Features:

	- New product name! Welcome Lyrion Music Server!
	- New visuals - thanks @gobuleberbu & @mikes!
	- Default skin refresh (the old version is still available as "Logic Teal")
	- [Massive upgrade for (Classical) music lovers](https://github.com/LMS-Community/slimserver/pull/930): add support for Works, Performances, Disc Subtitles, Roles. Thanks a ton @darrell-k!
	- Improved first start setup: suggest a few plugins to install on initial startup.
	- Add new "Recently Changed" browse mode to complement the "New Music" menu. The latter is no longer based on the file's timestamp, but on the time added to the collection, as stored in the persistant track table.
	- [#1095](https://github.com/LMS-Community/slimserver/issues/1095) \- Link from online tracks and albums to local library (if possible).
	- [#1115](https://github.com/LMS-Community/slimserver/pull/1115) \- Add option to show tracks from a given year, even if their album would be listed in a different year.
	- [#1132](https://github.com/LMS-Community/slimserver/pull/1132) \- Allow user defined contributor roles (thanks @darrell-k!).
	- [#1228](https://github.com/LMS-Community/slimserver/issues/1228) \- Allow user to define how many HTTP requests to follow.

- Server Changes:

	- Added Hungarian translations - thanks @ambrits!
	- Updated Czech translation - thanks @mipa87!
	- Updated Danish translation - thanks @cfuttrup!
	- Updated Dutch translation - thanks @terual!
	- Updated French translation - thanks @Franck-Berry!
	- Updated Portuguese translation - thanks @DuLac!
	- Improved Plugin Manager: add categories, icons, and search.
	- [#1124](https://github.com/LMS-Community/slimserver/pull/1124) \- Return 'Random Mix' state in player status message (thanks @CraigD!)
	- [#1144](https://github.com/LMS-Community/slimserver/pull/1144) \- Remove unnecessary delay reporting volume changes (thanks @SamInPgh!)

- Platform Support:

	- Replace the macOS Preference Pane with a menubar item (requires macOS 10.11 El Capitan).
	- [#64](https://github.com/LMS-Community/slimserver-platforms/pull/64) \- Upgrade Docker base image to Debian 12 (Bookworm) - thanks @mavit!
	- [#1198](https://github.com/LMS-Community/slimserver/issues/1198) \- Add support for Perl 5.40 on x86\_64 Linux.
	- Much improved RPM packages to better integrate with system standards (thanks @JohanSaaw!)
	- Update Windows 64-bit installer to be compatible with new Windows on ARM machines.
	- Updated Audio::Scan to v1.09 on Windows 32-bit, v1.10 on Windows 64-bit and Linux Perl 5.36/5.38 - thanks @ralphy!
	- Dropped support for Windows 32-bit and macOS < 10.11.

- Bug Fixes:

	- [#1027](https://github.com/LMS-Community/slimserver/issues/1027) \- Play count increase with in-track jumps (thanks @darrell-k!)
	- [#1116](https://github.com/LMS-Community/slimserver/pull/1116) \- Fix album info track count when there are more than 50 tracks in an album (thanks @darrell-k!)
	- [#1138](https://github.com/LMS-Community/slimserver/issues/1138) \- "Add all songs" from search not working (thanks @darrell-k!)
	- [#1146](https://github.com/LMS-Community/slimserver/pull/1146) \- Restore partial Cometd support for CLI clients (thanks @sodface!)
	- [#1203](https://github.com/LMS-Community/slimserver/pull/1203) \- Fix display of album roles in the playlist (thanks @darrell-k!)
	- [#1213](https://github.com/LMS-Community/slimserver/issues/1213) \- Modify #CURRTRACK to first track when playlist finishes
	- [#1229](https://github.com/LMS-Community/slimserver/pull/1229) \- Only allow audio tracks for RandomPlay (thanks @jbylsma!)

- Other:

	- Move CLI documentation out of the server code to [lyrion.org](https://lyrion.org/reference/cli/introduction/).
	- Allow a caller (plugin) of Slim::Networking::SimpleAsyncHTTP to disable HTTPS certificate validation.

