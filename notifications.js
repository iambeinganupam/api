export default async function handler(req, res) {
  // InfinityFree backend URL
  const url = "https://sai-dummy.infinityfree.me/get_notifications.php";

  try {
    const response = await fetch(url);
    const text = await response.text(); // InfinityFree sends plain text sometimes

    // Add CORS headers here
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Headers", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");

    return res.status(200).send(text);

  } catch (err) {
    return res.status(500).json({ error: "Proxy Error", details: err.message });
  }
}
