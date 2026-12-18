---
layout: default
title: "Lyrion Music Server FAQ: Logs"
---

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

### Which log set should I choose for my problem?

:   The list at the top of Settings / Advanced / Logging, *Please select log set...*, sets a whole group of log
    categories to *Debug* in one step:

    - *Server*: LMS start-up and plugins that don't load.
    - *Internet Radio*: radio stations and podcasts that don't play.
    - *Transcoder*: tracks that don't play, stop or skip, and how LMS converts them.
    - *Media Scanner*: library scans. Read the scanner log for these, not the server log.

    Choose a set, save the settings, make the problem happen again and then read the log. A log set also puts
    every category outside the set back to its normal level, and changes you make to single categories in the
    same step are ignored. So choose the set first and save, then change single categories and save again.

    If someone who is helping you asks for a single category, find it by the name in brackets. The usual ones for
    playback problems are:

    - `player.source`, *Player Source Audio & Conversion Logging*
    - `player.streaming.direct`, *Player Direct Streaming Logging*
    - `player.streaming.remote`, *Player Remote Streaming Logging*
    - `network.protocol.slimproto`, *SlimProto (Squeezebox / Transporter) Protocol*: what LMS and the player say
      to each other

    Many plugins have a category of their own in the same list.

    When you're done, choose *Reset logging preferences* in the list at the top and save. This puts every
    category back to normal.

### How do I see what goes wrong while LMS starts?

:   If the web interface still opens, tick *Save logging settings for use at next application restart* on
    Settings / Advanced / Logging, choose the *Server* log set and restart LMS. The server log then shows the
    start-up in detail. Reset the logging afterwards.

    If LMS doesn't get far enough to show the web interface, start it by hand in a terminal. Its messages then
    appear in the terminal as well as in the server log. With the Debian or Ubuntu package, for example:

    ```
    sudo systemctl stop lyrionmusicserver
    sudo -u squeezeboxserver /usr/sbin/squeezeboxserver --logging server,server.plugins
    ```

    `--logging` takes a list of log categories separated by commas. Each is set to *Debug*, unless you add a
    level, as in `server.plugins=INFO`.

    Add `--failsafe` to start LMS without plugins. If LMS starts that way, a plugin is the cause: see "Why
    doesn't a plugin load?".

    Stop LMS with Ctrl+C when you're done, and start the service again with
    `sudo systemctl start lyrionmusicserver`.

### Why doesn't a plugin load?

:   Settings / Manage Plugins shows such a plugin unticked, with the reason in bold where its description
    would be. The server log from the last start has the same reason, in a line that begins with
    "Couldn't load".

    - *Plugin failed to load*: the plugin's code stopped with an error. In the server log, look for
      "Module [Plugins::...] failed to load:". The lines after it are the error. Often they name a Perl module
      that is missing on your system.
    - *Plugin is incompatible with this version of Lyrion Music Server. Please update.*: the plugin needs a
      newer LMS than yours, or hasn't been updated for your version.
    - *Plugin is incompatible with your platform.*: the plugin doesn't work on your operating system.

    A line "Skipping plugin: ... requires mysqueezebox.com" in the server log means that the plugin depended on
    mysqueezebox.com, a service that no longer exists. Such a plugin can't work any more.

    Report a load error to the plugin's author, usually in the plugin's thread on the forums, and include the
    lines from the log.

### How big can the log files get, and how do I empty one?

:   On Windows and macOS, LMS checks its logs each time it starts. It renames a log larger than 100 MB to
    `server.log.0` or `scanner.log.0`, replacing the previous one, and begins a new log. In Docker the limit
    is 10 MB, on piCorePlayer and Synology 1 MB. On other Linux systems LMS never does this itself: the Debian,
    Ubuntu and RPM packages leave it to the system's `logrotate`.

    A log only grows fast while log categories are set to *Info* or *Debug*, so reset the logging when you've
    found the problem.

    There is no button that empties a log. Stop LMS, delete or rename the file and start LMS again. On
    Settings / Information the link to each log is the full path of the file on the server, so you can see
    there where it is. Often you don't have to empty the log at all: the *100*, *500* and *1000* links next to
    it show only that many of the newest lines.

### What does "Unable to get players: Invalid JSON response" in the server log mean?

:   Once a minute LMS asks the local network for other music servers, so that it can list their players. It
    then asks everything that answered for its players. When a reply isn't one LMS understands, it logs "Unable
    to get players:" followed by the reason, such as "Invalid JSON response from" with the name that device gave
    and what it replied, or "malformed JSON string" with the start of the reply.

    The message is harmless and has nothing to do with playback. LMS logs it at most once a day for the same
    reply, and there is no setting that turns the search off.

    To find the device, set *All Player Protocol Logging* (`network.protocol`) to *Debug* on Settings /
    Advanced / Logging and wait a few minutes. The server log then has a line "Discovered server" with the name
    and IP address of each one that answered. Set the category back to *Error* afterwards.
