import axios from 'axios';
import * as cheerio from 'cheerio';
import fs from 'fs';
import path from 'path';

const items = [
    { id: '1', name: 'Authentic Filter Kaapi', query: 'south indian filter coffee glass' },
    { id: '2', name: 'Kadak Masala Chai', query: 'indian masala chai cup' },
    { id: '3', name: 'Iced Kaapi', query: 'iced coffee glass' },
    { id: '4', name: 'Kulhad Chai', query: 'kulhad chai clay cup' },
    { id: '5', name: 'Rose Falooda', query: 'rose falooda drink glass' },
    { id: '6', name: 'Classic Samosa (2 pcs)', query: 'indian samosa plate' },
    { id: '7', name: 'Bun Maska', query: 'bun maska plate' },
    { id: '8', name: 'Bombay Vada Pav', query: 'vada pav plate' },
    { id: '9', name: 'Keema Pav', query: 'keema pav plate' },
    { id: '10', name: 'Gulab Jamun (2 pcs)', query: 'gulab jamun bowl' },
    { id: '11', name: 'Filter Kaapi Tiramisu', query: 'coffee tiramisu slice' },
    { id: '12', name: 'Saffron Pistachio Kulfi', query: 'saffron kulfi indian ice cream' },
];

async function fetchAndDownloadImages() {
    for (const item of items) {
        try {
            const url = `https://www.google.com/search?q=${encodeURIComponent(item.query)}&tbm=isch`;
            const { data } = await axios.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
            const $ = cheerio.load(data);
            let imgUrl = null;

            $('img').each((i, el) => {
                const src = $(el).attr('src');
                if (src && src.startsWith('http')) {
                    imgUrl = src;
                    return false; // break loop
                }
            });

            if (imgUrl) {
                const response = await axios.get(imgUrl, { responseType: 'arraybuffer' });
                const filePath = path.join(process.cwd(), 'public', `menu-${item.id}.jpg`);
                fs.writeFileSync(filePath, response.data);
                console.log(`Downloaded ${item.name}`);
            } else {
                console.log(`No image found for ${item.name}`);
            }
        } catch (e) {
            console.error(`Failed ${item.name}:`, e.message);
        }
    }
}

fetchAndDownloadImages();
