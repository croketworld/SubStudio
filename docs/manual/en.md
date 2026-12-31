---
title: SubStudio
subtitle: User manual
lang: en-GB
---

# What it does

SubStudio turns transcripts copied from YouTube into `.srt` subtitles in English and Spanish. You can correct them, see them over your video and download a script that adds them with FFmpeg.

It works in the browser. Neither your texts nor your videos leave your computer. It does not translate: it needs the text in each language.

# Download

The [downloads](https://github.com/croketworld/SubStudio/releases/latest) page has one file for Windows and one for Linux, both 64-bit (x64). There is nothing to install.

- **Windows:** extract `SubStudio-<version>-win-x64.zip` to a folder and open `SubStudio.exe`.
- **Linux:** extract the file and run the program:

```
tar -xzf SubStudio-*-linux-x64.tar.gz
cd SubStudio-*-linux-x64
./SubStudio
```

Your browser opens with SubStudio at `http://127.0.0.1:47810`. It can only be reached from your computer. Keep the console window open while you use it; to finish, close it. If another program uses that port, choose another one with `--port 47811`: the saved project does not move from one port to another.

To add the subtitles to the video you also need [FFmpeg](https://ffmpeg.org/download.html) and, on Linux, [PowerShell](https://learn.microsoft.com/powershell/scripting/install/installing-powershell).

The program is not digitally signed, so Windows may warn that it does not know the publisher.

## Use from the source code

You need [Git](https://git-scm.com/downloads) and [Node.js](https://nodejs.org/) 22.12 or later. Open a console and type:

```
git clone https://github.com/croketworld/SubStudio.git
cd SubStudio
npm install
npm run dev
```

Open `http://localhost:3000` in the browser. The console must stay open while you use it; to finish, press **Ctrl+C** in it.

# Make some subtitles

## 1. Import the texts

1. On YouTube, open the transcript of the video and copy it with its timestamps.
2. In SubStudio, press **Import transcripts**.
3. Paste the English text and the Spanish text. You can also choose `.txt` or `.srt` files with **Load file**, and use only one language.
4. Type the name of the files and press **Generate subtitles**.

A transcript looks like this:

```
0:00
Hello everyone
0:04
The train leaves at 10:30
```

> Importing another transcript replaces your earlier work. Download the `.srt` files first if you need them.

## 2. Check and correct

![SubStudio editor](../img/editor-en.png)

- Click a text or a time to change it.
- The **Reading** column warns about subtitles that are hard to read: too fast, long or short. The **With alerts** filter shows only those.
- The search box finds texts in both languages, and times such as `13:25`.

In **Generation settings** you can change:

| Setting | What it does |
| --- | --- |
| Smart splitting | Splits long blocks into two-line subtitles |
| Characters per line | Maximum length of each line |
| Max cue duration | Maximum time of each subtitle |
| Global sync offset | Moves all the subtitles earlier or later at once |
| Revert manual edits | Goes back to the imported text |

## 3. See them over the video

![SubStudio preview](../img/vista-previa-en.png)

Open **Preview** and press **Load real video (.mp4)**, or drag the video in. Choose Spanish, English or both languages. Without a video, it uses a simulated screen.

## 4. Download

Press **Download both SRTs**. To copy the text or download only one language, open **SRT Files**.

# Add them to the video

![FFmpeg script generator](../img/ffmpeg-en.png)

1. Open **PowerShell FFmpeg** and choose **Windows** or **Linux**.
2. Choose the type of subtitles:
   - **Softsub track:** fast and without losing quality. You turn it on or off in the player.
   - **Burned-in:** always visible, on any device. It takes longer.
3. Type the name of your video in **Source video** and download the script.
4. Put the video, the two `.srt` files and the script in the same folder.
5. Open a console in that folder and type:

On Windows:

```
powershell -ExecutionPolicy Bypass -File .\embed_subtitles_win.ps1
```

On Linux:

```
pwsh ./embed_subtitles_linux.ps1
```

It creates a new video for each language. The original does not change.

# If something goes wrong

| What happens | What you can do |
| --- | --- |
| It finds no timestamps | Copy the transcript with its times, or use an `.srt` file. |
| The video does not show in the preview | Try an MP4 (H.264). The script may work even if the browser cannot play it. |
| All the subtitles are early or late | Change **Global sync offset**. |
| The script cannot find FFmpeg | Type its path in **PowerShell FFmpeg** and download the script again. |
| The softsub track gives an error | The video format does not fit in an MP4: use **Burned-in**. |
| The TV does not show the subtitles | Use **Burned-in**. |
| It warns that it cannot save your work | Download the `.srt` files before closing the page. |
| Something else | Tell us on [GitHub](https://github.com/croketworld/SubStudio/issues). |

Your work is saved only in that browser, and it is a single project.

# Uninstall

Close the console and delete the `SubStudio` folder. To remove your saved work too, clear the data of `127.0.0.1` in the browser, or of `localhost` if you used it from the source code.
