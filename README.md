# transcription-yt

Fetch YouTube video metadata (`Title`, `Description`, `Thumbnail`, `Channel`, `Views`, `Duration`, `Likes`) and transcript/subtitles (`fullText`, `segments`).

## Installation

```bash
npm install transcription-yt
```

## Usage

Make sure your project uses ES Modules (`"type": "module"` in `package.json`).

```js
import ytExtract from "transcription-yt";

const data = await ytExtract("https://www.youtube.com/watch?v=dQw4w9WgXcQ");
console.log(data.descriptionData);
console.log(data.subtitlesData.fullText);
```
