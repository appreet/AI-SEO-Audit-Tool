import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { fetchPage } from './crawler';
import { runSeoChecks } from './seoChecks';
import { getPageSpeed } from './pageSpeed';
import { generateAiReport } from './aiReport';

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/audit', async (req, res) => {
  try {
    const { url } = req.body;
    if (!url) return res.status(400).json({ error: 'URL is required' });

    const pageData = await fetchPage(url);
    const checks = runSeoChecks(pageData);
    const pageSpeed = await getPageSpeed(url);
    const aiReport = await generateAiReport(checks, pageSpeed, url);

    res.json({ url, pageData, checks, pageSpeed, aiReport });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Audit failed' });
  }
});

app.listen(3001, () => console.log('Server running on port 3001'));