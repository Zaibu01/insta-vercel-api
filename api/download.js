export default async function handler(req, res) {

  const url = req.query.url;

  if (!url) {
    return res.status(400).json({ error: "URL required" });
  }

  try {

    const response = await fetch(
      "https://instagram-downloader-download-instagram-videos-stories.p.rapidapi.com/index?url=" + encodeURIComponent(url),
      {
        method: "GET",
        headers: {
          "X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
          "X-RapidAPI-Host": "instagram-downloader-download-instagram-videos-stories.p.rapidapi.com"
        }
      }
    );

    const data = await response.json();

    return res.status(200).json({
      video: data.media || data.url || data.video
    });

  } catch (err) {
    return res.status(500).json({ error: "Failed" });
  }
}
