export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).send('Method Not Allowed');

  try {
    const { image } = req.body;

    const response = await fetch(`https://api.cloudinary.com/v1_1/${process.env.CLOUDINARY_NAME}/image/upload`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        file: image,
        upload_preset: process.env.CLOUDINARY_PRESET
      })
    });

    const data = await response.json();
    
    if (data.secure_url) {
      const hdUrl = data.secure_url.replace('/upload/', '/upload/e_upscale,f_auto,q_auto:best/');
      return res.status(200).json({ url: hdUrl });
    } else {
      // Ini bakal nampilin error asli dari Cloudinary di Logs Vercel
      console.error("Cloudinary Error:", data);
      return res.status(500).json({ error: data.error?.message || 'Upload failed' });
    }
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
