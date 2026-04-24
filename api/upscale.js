export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).send('Method Not Allowed');

  try {
    const { image } = req.body; // Base64 string dari frontend

    const formData = new URLSearchParams();
    formData.append('file', image);
    formData.append('upload_preset', process.env.CLOUDINARY_PRESET);

    const response = await fetch(`https://api.cloudinary.com/v1_1/${process.env.CLOUDINARY_NAME}/image/upload`, {
      method: 'POST',
      body: formData
    });

    const data = await response.json();
    
    if (data.secure_url) {
      // AI Magic: Upscale HD
      const hdUrl = data.secure_url.replace('/upload/', '/upload/e_upscale,f_auto,q_auto:best/');
      return res.status(200).json({ url: hdUrl });
    }

    return res.status(500).json({ error: 'Upload failed' });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
