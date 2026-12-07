//this will help to get all video trans script 

import { YoutubeTranscript } from 'youtube-transcript';

export const subtitles = async (yt_url) => {
    try {
        const data = await YoutubeTranscript.fetchTranscript(
            yt_url
        )
        // here data with time came so  i need to merge then for getting full subtitles 

        const fullText = data.map(e => e.text).join(' ');

        // this will return full text and segment_data 
        return { fullText, segments: data };
    } catch (error) {
        // console.log(error.message)
        throw error;
    }
}

