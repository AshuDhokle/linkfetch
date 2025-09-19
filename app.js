"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_1 = __importDefault(require("http"));
const https_1 = __importDefault(require("https"));
const main = async (url) => {
    const links = await fetchHtml(url);
    const results = await Promise.allSettled(links.map(checkUrl));
    console.log(results);
};
const fetchLinks = (html) => {
    const regex = /href="(http[s]?:\/\/[^"]+)"/g;
    const links = [];
    let match;
    while ((match = regex.exec(html)) !== null) {
        if (match && match[1]) {
            links.push(match[1]);
        }
    }
    return links;
};
const fetchHtml = (url) => {
    return new Promise((resolve, reject) => {
        const client = url.startsWith('https') ? https_1.default : http_1.default;
        client.get(url.toString(), (res) => {
            let data = '';
            let links = [];
            res.on('data', (chunk) => {
                data += chunk;
            });
            res.on('end', () => {
                links = fetchLinks(data);
                resolve(links);
            });
        }).on('error', (err) => {
            reject(err);
        });
    });
};
const checkUrl = (url) => {
    return new Promise((resolve, reject) => {
        const client = url.startsWith('https') ? https_1.default : http_1.default;
        client.get(url.toString(), (res) => {
            if (res.statusCode >= 200 && res.statusCode < 400) {
                resolve({ url, status: res.statusCode });
            }
            else {
                resolve({ url, status: res.statusCode });
            }
        }).on('error', (err) => {
            resolve({ url, status: err.message });
        });
    });
};
main('https://developer.mozilla.org/en-US/').then(() => {
    console.log('Done');
    process.exit(0);
}).catch((err) => {
    console.error(err);
    process.exit(1);
});
//# sourceMappingURL=app.js.map