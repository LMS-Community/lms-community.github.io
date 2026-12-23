---
layout: default
title: "Lyrion Music Server FAQ: Players, sync & alarms"
---

## Synchronization

### How do I synchronize players?

:   In the Default web interface, open the player list at the top right and choose *Synchronize...*, or go to
    Settings / Player / *Synchronize* and choose a player or group in the *Synchronize* list. Choose
    *No Synchronization* to end it. The menu item is greyed out, and the settings page is missing, when there is no
    other player to synchronize with. The [`sync` CLI command](../reference/cli/players.md#sync) does the same.

    Synchronized players share one queue and play the same music at the same time. LMS tells all the players when
    to start each track and, while they play, keeps track of how far each one has got and corrects a player that
    drifts (*Maintain Synchronization*, on by default).

    Each player gets its own stream from LMS. For a radio station or a streaming service, LMS fetches the stream
    once and passes it on to every player in the group, whatever the players' *Streaming Method* says. The music
    must suit every player in the group: if one of them can't play the format or the sample rate, LMS converts it
    for all of them (see [When does LMS convert (transcode) a file?](playback.md#when-does-lms-convert-transcode-a-file)).

    A sync group stays in place when LMS or a player restarts.

### Why do synchronized players drop out, stutter or drift apart?

:   Usually one player is the cause, most often because of its network connection. To find it:

    1. Unsynchronize the players and play to each one on its own. Settings / Information shows the *Wireless
       Signal Strength* of players that report it.
    2. Synchronize the players again two at a time, until you find the one that causes the trouble.
    3. For details, set *Multi-Player Synchronization Logging* (`player.sync`) to *Info* under
       Settings / Advanced / Logging and read the server log (see
       [Logs](logs.md#how-is-the-level-of-detail-in-the-logs-adjusted)).

    High-resolution files make it harder: every player in the group then needs much more data over the network.

    These settings, under Settings / Player / *Synchronize* for each player, can help:

    - *Player Start Delay (ms)* and *Player Audio Delay (ms)*, for a player that is heard later than the others,
      for example because of a digital output or a software player.
    - *Minimum Synchronization Adjustment (ms)*: the smallest correction LMS makes when a player drifts. A larger
      value means fewer corrections, but the players may drift further apart.
    - *Maintain Synchronization*: *Don't maintain synchronization* stops corrections while a track plays.
    - *Network Packet Latency (ms)*, if LMS can't measure the network delay to the player reliably.

    On a congested network, raise *Synchronized Players Startup Delay (ms)* under Settings / Advanced / Network
    (200 ms by default). LMS sends the start command this much ahead of time.

### What do *Synchronize Power* and *Synchronize Volume* do?

:   Both are set for each player under Settings / Player / *Synchronize*.

    - *Synchronize Power*: with *Power off/on with group*, the player turns on and off when another player in its
      group does. With *Power off/on separately* (the default), it doesn't.
    - *Synchronize Volume*: with *Sync player's volume*, a volume change on one player is passed on to the other
      players in the group that have this setting too. The default is *Don't sync player's volume*.

    A player you turn off stays in its group. When you turn it on again, it joins in with what the group is
    playing. Starting music on another player in the group doesn't turn it on. So to have a player join in only
    when you want it, keep it synchronized with *Power off/on separately* and turn it on and off as you need.

### How do I move what's playing to another player?

:   - In Material, the queue's menu has *Transfer queue to another player*: it copies, moves or swaps the queue.
    - In any interface: synchronize the other player with the one that's playing; it joins in at the same point.
      Then turn the first player off. With *Synchronize Power* at *Power off/on separately* (the default), the
      other player plays on.
    - The *Music Walk With Me* plugin adds a menu for this. Install it under Settings / Manage Plugins.

### How do I use two players as a stereo pair (left and right)?

:   Synchronize the two players. Then, under Settings / Player / Audio, set *Output Channel Mode* to
    *Left Channel* on one player and *Right Channel* on the other. Each player then plays its channel through
    both of its outputs.

    *Left Channel* and *Right Channel* only work while the player is synchronized with another player that is on.
    On its own, the player plays stereo again. *Both Channels (Mono)* works all the time.

    Set *Synchronize Power* to *Power off/on with group* on both players if they should always go on and off
    together (see [What do Synchronize Power and Synchronize Volume
    do?](#what-do-synchronize-power-and-synchronize-volume-do)).

## Volume and sound

### How do I set the balance between left and right?

:   Use *Balance* under Settings / Player / Audio. It goes from −25 to +25: a positive value turns the left channel
    down, a negative value the right channel, and at +25 or −25 that channel is silent. A player without a
    *Balance* setting doesn't support it; the Squeezebox Boom, for example, doesn't.

### Can LMS swap the left and right channels?

:   No, LMS has no setting for this. *Output Channel Mode* plays one channel on both sides (see
    [How do I use two players as a stereo pair?](#how-do-i-use-two-players-as-a-stereo-pair-left-and-right)), and
    *Polarity Inversion* inverts the signal; neither swaps the channels. Swap the cables, or do it in the player
    software or the DAC if they can.

### How do I limit how loud a player can go?

:   LMS has no setting for a maximum volume. The *VolumeLock* plugin can set one, or lock the volume. Install it
    under Settings / Manage Plugins and ask in its forum thread if you need help with it.

### How do I use my amplifier's or DAC's volume control instead of the player's?

:   Under Settings / Player / Audio, set *Volume Control* to *Output level is fixed at 100%*. The player then
    always plays at full level, the audio passes through unchanged, and you set the loudness on the amplifier.
    This applies to the analog and the digital outputs alike. The setting is only there for players with a
    digital output, Squeezelite included.

    Squeezelite can also use the volume control of the sound card or DAC: start it with `-V` and the name of the
    ALSA control (`-L` lists them). LMS's volume then sets that control instead of changing the audio in software.
    See the [Squeezelite manual](../players-and-controllers/squeezelite-manpage.md).

### Why does the volume go to zero when I pause?

:   LMS fades the volume down to zero in about a third of a second before it pauses a player, so that the music
    doesn't stop with a click, and fades it back in when you resume. There's no setting for this.

    You don't normally notice, because the player's volume setting doesn't change. You may notice when the volume
    is a hardware control: for example
    [Squeezelite started with `-V`](#how-do-i-use-my-amplifiers-or-dacs-volume-control-instead-of-the-players), or a device
    added through a bridge plugin that passes the volume on to the device. That control may then show zero at
    every pause. For a bridge, look at the bridge's own volume settings and ask in its forum thread.

### Does LMS have an equalizer?

:   No. *Bass* and *Treble* under Settings / Player / Audio are only there for players with tone controls of their
    own, such as the Squeezebox Boom. For other players, use an equalizer in the player software or the operating
    system, or the tone controls of your amplifier.

## Power, presets, alarms and screensavers

### How do I stop a player from starting to play by itself when it's turned on?

:   Change *Power On Resume* under Settings / Player / Audio. With the default, *Pause at power off / Resume at
    power on*, a player that was playing when you turned it off carries on where it stopped when you turn it on
    again. Choose *Pause at power off / Remain paused at power on* or *Stop at power off / Remain stopped at power
    on* to keep it quiet. The other choices restart the song or the playlist at power on, or reset the playlist to
    the start without playing.

    The same setting applies when a player that was playing loses power or its network connection and comes back
    more than 5 minutes later, unless it's synchronized with other players that are on. A player that comes back
    within 5 minutes carries on with the song, whatever the setting says.

    If a player still starts by itself, look for something that sends it commands: an alarm, a plugin, a remote
    or home automation.

### How do I set and play presets?

:   Each player has ten presets. Set them under Settings / Player / *Presets Editor*: choose a favorite or
    playlist from the list, or enter a name and a URL. You can also save a favorite to a preset from the player's
    own menus (*Set Preset 1* to *Set Preset 10*).

    To play a preset, press the preset button on the player. The Squeezebox Boom and Radio have six preset
    buttons. On a player with an infrared remote, such as the Squeezebox Classic or Transporter, hold a number key
    on the remote to play that preset (0 is preset 10); hold it for more than five seconds to save what's playing
    to it.

### How do I play something at a set time, and how long does an alarm play?

:   Use an alarm: Settings / Player / *Alarm Clock*, *Add Alarm*. An alarm turns the player on at the time and on
    the days you choose, and plays the current playlist, a favorite (a radio station, for example), a saved
    playlist, a Random Mix or one of the sounds that come with LMS. A player can have several alarms, each with
    its own music, so you can also switch to other music at set times.

    *Alarm Timeout (in minutes)* on the same page sets how long an alarm plays: 60 minutes by default, up to 240
    in the web interface, and 0 plays until you stop it. When it times out, the player pauses and goes back to the
    power state it had before the alarm. Pausing, stopping, skipping to another track or turning the player off
    also ends the alarm.

    LMS has no other scheduler. For anything else, such as several players at once or stopping at a set time,
    send [CLI commands](../reference/cli/alarms.md) from a scheduler or home automation system.

### Why do all my synchronized players sound the alarm?

:   An alarm plays on its player like any other music, so every player in the sync group that is on plays along.
    The alarm turns its own player on, and players set to *Power off/on with group* turn on with it. A player
    that is off and set to *Power off/on separately* stays off. To keep a player out of the alarm, turn it off
    with that setting, or unsynchronize it.

    If nothing is playing 90 seconds after an alarm went off, for example because a radio station didn't start,
    LMS plays its *Backup Alarm* sound instead. A Squeezebox Radio or Touch plays a fallback sound of its own.

### Where are the screensavers for the Squeezebox Classic, Boom and Transporter?

:   Since LMS 9.0 the *Date and Time* screensaver isn't enabled by default. If no screensaver is installed,
    Settings / Player / *Basic Settings* offers to install it: click *Install*. The *Visualizer Screensaver* and
    *Snow Screensaver* can be enabled under Settings / Manage Plugins.

    Then choose the screensavers on the same *Basic Settings* page: *Screensaver when playing*, *when stopped*,
    *when off* and *when alarm is playing*.

## Moving players

### How do I move a player to another LMS server?

:   - From the server you want it on: in the Default web interface, the player list at the top right also shows
      the players connected to other LMS servers on your network, under each server's name. Choose the player and
      confirm.
    - From the server it is on now: *Extras* / *Music Source* in the Default web interface lists the other servers
      for the selected player.
    - On a Squeezebox Classic, Boom or Transporter: *Settings* / *Music Source* on the player.
    - The [`connect` CLI command](../reference/cli/players.md#connect).

    Each server keeps its own settings and queue for the player. A player that is set to a fixed server address,
    such as Squeezelite started with `-s`, goes back to that server when it restarts.
