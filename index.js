import { description } from "./videoInfo/description.js";
import { subtitles } from "./videoInfo/subtitles.js";

function isYouTubeLink(text) {
    const regex = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+$/i;

    return regex.test(text.trim());
}

const ytExtract = async (yt_url) => {
    const verifyYtLink = isYouTubeLink(yt_url)
    if (!verifyYtLink) { return "pls add a yt link " }

    try {
        const descriptionData = await description(yt_url)
        const subtitlesData = await subtitles(yt_url)
        console.log(descriptionData)
        //this will return two type of extractions
        return { descriptionData, subtitlesData }

    } catch (error) {
        console.log(error.message)
    }

}

export default ytExtract;

