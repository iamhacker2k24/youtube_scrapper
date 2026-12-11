module.exports = async function ytExtract(yt_url) {
    const { default: fn } = await import("./index.js");
    return fn(yt_url);
};
